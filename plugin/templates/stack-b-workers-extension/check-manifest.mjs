// MV3 manifest stage (stack-b-workers-extension). Managed VERBATIM as .pandacorp/check-manifest.mjs and
// conformance-checked by /pandacorp:upgrade. verify.sh runs it after a PRODUCTION `wxt build`.
//
// Contract: the shipped manifest (packages/extension/.output/chrome-mv3/manifest.json) is checked
// against the project-owned, reviewed packages/extension/manifest-policy.json — the list that the
// store disclosure is written from. RED on: a missing build/policy, manifest_version != 3, an invalid
// version, a missing service worker / content-script / icon file, permissions, optional permissions,
// host permissions, content-script matches or web-accessible matches that differ from the policy
// (either direction: an unreviewed addition or a stale disclosure), a local-development host in the
// production manifest, a weakened extension-pages CSP, or remotely loaded code in the built JS.
// Exit 0 = green, 1 = red.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "packages/extension/.output/chrome-mv3";
const MANIFEST = join(OUT, "manifest.json");
const POLICY = "packages/extension/manifest-policy.json";
const failures = [];

if (!existsSync(MANIFEST)) {
  console.log(`✗ manifest: ${MANIFEST} not found — the production build did not run or wrote elsewhere`);
  process.exit(1);
}
if (!existsSync(POLICY)) {
  console.log(
    `✗ manifest: ${POLICY} is missing — commit the reviewed permission list ({"permissions", "optional_permissions", "host_permissions", "content_script_matches", "web_accessible_matches"})`,
  );
  process.exit(1);
}
const manifest = JSON.parse(readFileSync(MANIFEST, "utf8"));
const policy = JSON.parse(readFileSync(POLICY, "utf8"));
const POLICY_KEYS = [
  "permissions",
  "optional_permissions",
  "host_permissions",
  "content_script_matches",
  "web_accessible_matches",
];
for (const key of POLICY_KEYS) {
  if (!Array.isArray(policy[key]) || policy[key].some((v) => typeof v !== "string")) {
    failures.push(`${POLICY}: "${key}" must be an array of strings (use [] when none)`);
  }
}
for (const key of Object.keys(policy)) {
  if (!POLICY_KEYS.includes(key)) failures.push(`${POLICY}: unknown key "${key}"`);
}

const sameSet = (label, shipped, reviewed) => {
  const s = new Set(shipped);
  const r = new Set(reviewed ?? []);
  const extra = [...s].filter((v) => !r.has(v));
  const stale = [...r].filter((v) => !s.has(v));
  if (extra.length) failures.push(`${label}: shipped but not in ${POLICY} (unreviewed): ${extra.join(", ")}`);
  if (stale.length) failures.push(`${label}: in ${POLICY} but not shipped (stale disclosure): ${stale.join(", ")}`);
};
const fileExists = (label, rel) => {
  if (!rel || !existsSync(join(OUT, rel))) failures.push(`${label}: file not in the build: ${rel}`);
};

if (manifest.manifest_version !== 3) failures.push(`manifest_version must be 3, got ${manifest.manifest_version}`);
if (!/^\d+(\.\d+){0,3}$/.test(String(manifest.version ?? ""))) failures.push(`invalid version "${manifest.version}"`);
if (!manifest.name) failures.push("manifest has no name");
if (manifest.background) {
  if (manifest.background.scripts || manifest.background.page) failures.push("MV3 background must be a service_worker");
  fileExists("background.service_worker", manifest.background.service_worker);
}
const contentScripts = manifest.content_scripts ?? [];
for (const cs of contentScripts) {
  for (const js of cs.js ?? []) fileExists("content_scripts.js", js);
  for (const css of cs.css ?? []) fileExists("content_scripts.css", css);
}
for (const icon of Object.values(manifest.icons ?? {})) fileExists("icons", icon);
if (manifest.action?.default_popup) fileExists("action.default_popup", manifest.action.default_popup);

sameSet("permissions", manifest.permissions ?? [], policy.permissions);
sameSet("optional_permissions", manifest.optional_permissions ?? [], policy.optional_permissions);
sameSet("host_permissions", manifest.host_permissions ?? [], policy.host_permissions);
sameSet(
  "content_scripts.matches",
  contentScripts.flatMap((cs) => cs.matches ?? []),
  policy.content_script_matches,
);
sameSet(
  "web_accessible_resources.matches",
  (manifest.web_accessible_resources ?? []).flatMap((w) => w.matches ?? []),
  policy.web_accessible_matches,
);

const localHost = /(localhost|127\.0\.0\.1|\[::1\])/;
for (const host of [...(manifest.host_permissions ?? []), ...contentScripts.flatMap((cs) => cs.matches ?? [])]) {
  if (localHost.test(host)) failures.push(`production manifest grants a local development host: ${host}`);
}
const csp = manifest.content_security_policy?.extension_pages ?? "";
if (/unsafe-eval|unsafe-inline/.test(csp)) failures.push(`extension_pages CSP is weakened: ${csp}`);
if (/script-src[^;]*https?:/.test(csp)) failures.push(`extension_pages CSP allows remote scripts: ${csp}`);

const remoteCode = /(importScripts\s*\(\s*["'`]https?:|import\s*\(\s*["'`]https?:|<script[^>]+src=["']https?:)/;
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
for (const file of walk(OUT).filter((f) => /\.(m?js|html)$/.test(f))) {
  if (remoteCode.test(readFileSync(file, "utf8"))) failures.push(`remotely hosted code loaded by ${file}`);
}

if (failures.length) {
  console.log("✗ manifest: the production MV3 build does not match its reviewed policy:");
  for (const failure of failures) console.log(`  ${failure}`);
  process.exit(1);
}
console.log(
  `✓ manifest: MV3 ${manifest.name}@${manifest.version} matches ${POLICY} (${(manifest.permissions ?? []).length} permission(s), ${(manifest.host_permissions ?? []).length} host permission(s))`,
);
