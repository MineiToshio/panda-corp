// Surface completeness stage (stack-b-workers-extension, BL-0341). Managed VERBATIM as
// .pandacorp/check-surfaces.mjs and conformance-checked by /pandacorp:upgrade; verify.sh runs it as
// `node --import tsx` so it can read the project's e2e/routes.ts.
//
// Incremental-landing contract. An extension's surfaces (host-page mounts, popup, static pages) land
// over several waves, but the frozen oracle-states.json describes all of them from day one. The work
// order that has NOT built a surface yet declares it in e2e/routes.ts:
//   ORACLE.pendingProfiles = { "<oracle build profile>": "<WO id that builds it>" }
//   ORACLE.pendingStates   = { "<state key or key prefix ending in />": "<WO id>" }
//   POPUP.pending          = "<WO id>"
// and the work order that builds it REMOVES the entry (mapping the profile / adding HOST_PAGES).
// The browser gates report pending surfaces instead of comparing them, so every wave lands green.
// This stage is the fail-closed end of that contract:
//   - always RED on an invalid declaration: an empty reason, a pending profile that is not in the
//     oracle (stale), a profile both mapped and pending, a pending state key that matches no state,
//     or an oracle profile neither mapped, non-visual nor pending;
//   - RED on ANY pending surface when completeness is required: `PANDACORP_REQUIRE_COMPLETE_SURFACES=1`
//     (the build close-out's full gate) or `.pandacorp/status.yaml` at `phase: release` (every gate
//     after construction, including /pandacorp:release's own gate run);
//   - otherwise green, printing every pending surface with its work order (the gate report's log).
// Exit 0 green, 1 red.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const routesFile = resolve("e2e/routes.ts");
if (!existsSync(routesFile)) {
  console.log("✗ surfaces: e2e/routes.ts is missing (HOST_PAGES, POPUP, ORACLE)");
  process.exit(1);
}
const { ORACLE, POPUP } = await import(pathToFileURL(routesFile).href);
const failures = [];
const statesFile = resolve(ORACLE?.states ?? "");
if (!ORACLE?.states || !existsSync(statesFile)) {
  console.log(`✗ surfaces: oracle states missing: ${ORACLE?.states}`);
  process.exit(1);
}
const states = JSON.parse(readFileSync(statesFile, "utf8")).states ?? [];
const oracleProfiles = new Set(states.map((s) => s.build.profile));
const mapped = ORACLE.profiles ?? {};
const nonVisual = ORACLE.nonVisualProfiles ?? {};
const pendingProfiles = ORACLE.pendingProfiles ?? {};
const pendingStates = ORACLE.pendingStates ?? {};

const reasonOk = (value) => typeof value === "string" && value.trim().length > 0;
for (const [profile, reason] of Object.entries(pendingProfiles)) {
  if (!reasonOk(reason)) failures.push(`pendingProfiles["${profile}"]: give the work order that builds it`);
  if (!oracleProfiles.has(profile)) failures.push(`pendingProfiles["${profile}"]: stale — no oracle state uses this profile`);
  if (mapped[profile]) failures.push(`pendingProfiles["${profile}"]: also mapped in ORACLE.profiles — the building WO must remove the pending entry`);
}
for (const [key, reason] of Object.entries(pendingStates)) {
  if (!reasonOk(reason)) failures.push(`pendingStates["${key}"]: give the work order that builds it`);
  const matches = states.filter((s) => (key.endsWith("/") ? s.key.startsWith(key) : s.key === key));
  if (matches.length === 0) failures.push(`pendingStates["${key}"]: stale — matches no oracle state`);
}
if (POPUP?.pending !== undefined && !reasonOk(POPUP.pending)) failures.push("POPUP.pending: give the work order that builds the popup");
for (const profile of oracleProfiles) {
  if (!mapped[profile] && !nonVisual[profile] && !pendingProfiles[profile]) {
    failures.push(`oracle profile "${profile}" is neither mapped, non-visual nor pending in e2e/routes.ts`);
  }
}

const pending = [
  ...Object.entries(pendingProfiles).map(([p, r]) => {
    const n = states.filter((s) => s.build.profile === p).length;
    return `profile ${p} (${n} state(s)) — ${r}`;
  }),
  ...Object.entries(pendingStates).map(([k, r]) => `state ${k} — ${r}`),
  ...(POPUP?.pending ? [`popup — ${POPUP.pending}`] : []),
];

const status = existsSync(".pandacorp/status.yaml") ? readFileSync(".pandacorp/status.yaml", "utf8") : "";
const phase = /^phase:\s*["']?([\w-]+)/m.exec(status)?.[1];
const required = process.env.PANDACORP_REQUIRE_COMPLETE_SURFACES === "1" || phase === "release";
if (required && pending.length) {
  const why =
    process.env.PANDACORP_REQUIRE_COMPLETE_SURFACES === "1"
      ? "PANDACORP_REQUIRE_COMPLETE_SURFACES=1 (build close-out)"
      : "phase: release";
  failures.push(`${pending.length} pending surface(s) with completeness required by ${why}:`);
  failures.push(...pending.map((p) => `  pending ${p}`));
}

if (failures.length) {
  console.log("✗ surfaces: incremental-landing contract violated:");
  for (const failure of failures) console.log(`  ${failure}`);
  process.exit(1);
}
if (pending.length) {
  console.log(`⚠ surfaces: ${pending.length} pending surface(s), allowed until build close-out (BL-0341):`);
  for (const p of pending) console.log(`  pending ${p}`);
} else {
  console.log(`✓ surfaces: every oracle surface is built (${oracleProfiles.size} profile(s))`);
}
