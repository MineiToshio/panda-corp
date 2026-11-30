#!/usr/bin/env bash
# Gate canary (DR-079) for stack-b-workers-extension — prove each fail-closed gate STILL goes RED on a
# deliberately-broken input. A gate that stays GREEN on broken input has ROTTED (a disabled lint rule,
# a swallowed exit code, a guard that passes vacuously on the workspace layout) and THAT is the failure
# this catches (constitution principle 24).
#
# Invoked ONLY by `verify.sh --canary` (which /pandacorp:upgrade and architecture step 6a run), NEVER on
# a normal build. It keeps NO broken files in the repo: each check GENERATES its fixture inside a
# `__canary__` sandbox (or a temporary copy for whole-file inputs), feeds it to the REAL gate function
# or script, asserts the gate REJECTS it, then restores everything (a trap cleans up even on
# interrupt). Exit code IS the verdict: 0 = every canaried gate correctly went RED; 1 = a gate rotted.
#
# Managed by Pandacorp — installed VERBATIM to `.pandacorp/canary.sh` and conformance-checked by
# /pandacorp:upgrade. Don't hand-edit (drift fails conformance). The workspace guards (structure,
# data-layer, API contract, database-clean) are exercised by extracting their functions from the
# installed verify.sh itself, so the canary can never drift from the gate it proves.
#
# COVERAGE (the negative corpus) — every fail-closed gate verify.sh runs:
#   biome (lint+format) · biome PERF-3 barrel ban · structure guard (stray test, missing package
#   root) · data-layer (drizzle import outside queries/, named D1Database import, raw env.DB access,
#   Drizzle without queries/) · api-error-contract (multi-line c.json 4xx, c.status 5xx,
#   new Response status, missing problem.ts) · DR-100 readiness · tsc -b (types, through project
#   references) · madge (cycle inside a package, relative and through the path alias) · vitest (failing test in the Workers-pool project
#   AND in a Node project) · knip (orphan file) · migration-drift (schema change without a migration;
#   hand-edited migration; N-1→N row loss) · seed-validate (invalid seed; unregistered seed) ·
#   manifest (unreviewed permission; MV3 version 2) · computed styles (sub-pixel property drift) ·
#   axe (critical violation on the build) · database-clean (persisted storage option;
#   cloudflareTest without pandacorpWorkersOptions; mutated .wrangler/state) · Playwright spec
#   DISCOVERY (smoke/visual/responsive/shell) · surfaces (pending at close-out / at phase release; stale,
#   double-declared or unmatched pending entries) · visual comparator (a prototype that differs from the
#   build must RED; run in a real browser) · responsive scope (a mobile target must RED) ·
#   doc-lint `.env.example` per-variable descriptions (CONV-16).
set -uo pipefail   # NOT `-e`: these gates are SUPPOSED to fail here; we check their exit codes ourselves.

SBX="__canary__"
TSCONFIG_SBX="packages/shared/src/$SBX"
BACKUP_DIR=$(mktemp -d)
checks=0
rotted=0

# Whole files a check mutates are backed up first and restored by the trap, byte for byte.
backup() { local f="$1"; mkdir -p "$BACKUP_DIR/$(dirname "$f")"; cp -p "$f" "$BACKUP_DIR/$f"; }
restore_all() {
  (cd "$BACKUP_DIR" && find . -type f) | while IFS= read -r f; do cp -p "$BACKUP_DIR/$f" "$f"; done
}
cleanup() {
  restore_all
  rm -rf packages/api/src/$SBX packages/extension/src/$SBX packages/shared/src/$SBX docs/$SBX \
    packages/api/migrations/9998_canary.sql packages/api/seeds/canary.json "$BACKUP_DIR" \
    packages/api/.wrangler/state/__canary__.sqlite
}
trap cleanup EXIT
cleanup
BACKUP_DIR=$(mktemp -d)

pass() { echo "✓ canary: gate '$1' correctly REJECTED its broken fixture."; checks=$((checks + 1)); }
rot() {
  echo "✗ CANARY: gate '$1' stayed GREEN on a deliberately-broken input — it has ROTTED (it can no longer fail). Fix the GATE, not this canary."
  checks=$((checks + 1)); rotted=$((rotted + 1))
}
# A canary passes only when the gate exits non-zero AND its output names the planted defect — a red
# for a collateral reason (no test files found, a crashed server, a missing tool) is NOT proof the
# gate still detects the defect, so it counts as rotted.
expect_red() {
  local label="$1" because="$2" out rc=0
  shift 2
  out=$("$@" 2>&1) || rc=$?
  if [ "$rc" -eq 0 ]; then rot "$label"; return; fi
  if grep -Eq -- "$because" <<<"$out"; then pass "$label"; return; fi
  echo "$out" | tail -n 15
  rot "$label (went red, but not because of the planted defect: expected /$because/)"
}

# Pull a gate function (and the variables it needs) out of the installed verify.sh, so the canary
# runs the REAL guard code. A missing function is itself a rotted gate.
VERIFY=".pandacorp/verify.sh"
load_gate() {
  local fn="$1" body
  body=$(awk -v fn="$fn" '$0 ~ "^"fn"\\(\\) \\{" {p=1} p {print} p && /^\}$/ {exit}' "$VERIFY")
  if [ -z "$body" ]; then echo "missing function $fn in $VERIFY"; return 1; fi
  eval "$body"
}
eval "$(grep -E '^PACKAGE_SRC_ROOTS=' "$VERIFY")"
for fn in gate_structure_guard gate_data_layer gate_api_error_contract gate_database_clean wrangler_state_fingerprint gate_manifest; do
  load_gate "$fn" || { rot "verify.sh function $fn present"; exit 1; }
done

# --- 1) biome (lint + format) ------------------------------------------------------------------------
mkdir -p "packages/api/src/$SBX"
printf 'export function canaryRot(value:any){return value}\n' > "packages/api/src/$SBX/lint_violation.ts"
expect_red "biome (lint+format)" "noExplicitAny" pnpm biome check "packages/api/src/$SBX/lint_violation.ts" --error-on-warnings
rm -f "packages/api/src/$SBX/lint_violation.ts"

# --- 1b) biome PERF-3 barrel ban -----------------------------------------------------------------------
mkdir -p "packages/shared/src/$SBX/barrel"
printf 'export * from "./concrete";\n' > "packages/shared/src/$SBX/barrel/index.ts"
printf 'export const canaryBarrelSource = 1;\n' > "packages/shared/src/$SBX/barrel/concrete.ts"
expect_red "biome (PERF-3 barrel file)" "noBarrelFile|noReExportAll" pnpm biome check "packages/shared/src/$SBX/barrel" --error-on-warnings
rm -rf "packages/shared/src/$SBX/barrel"

# --- 2) structure guard -------------------------------------------------------------------------------
mkdir -p "packages/extension/src/$SBX"
printf 'export const canary = 1;\n' > "packages/extension/src/$SBX/stray.test.ts"
expect_red "structure-guard (stray test outside _tests/ in a package)" "__canary__/stray.test.ts" gate_structure_guard
rm -f "packages/extension/src/$SBX/stray.test.ts"
_roots="$PACKAGE_SRC_ROOTS"
PACKAGE_SRC_ROOTS="$PACKAGE_SRC_ROOTS packages/__canary_missing__/src"
expect_red "structure-guard (missing package source root)" "__canary_missing__" gate_structure_guard
PACKAGE_SRC_ROOTS="$_roots"

# --- 3) data-layer isolation (STRUCT-2) --------------------------------------------------------------
mkdir -p "packages/api/src/$SBX" "packages/extension/src/$SBX"
printf 'import { eq } from "drizzle-orm";\nexport const canaryLeak = eq;\n' > "packages/api/src/$SBX/route_leak.ts"
expect_red "data-layer (drizzle-orm import in api outside queries/)" "route_leak.ts:1: imports drizzle-orm" gate_data_layer
rm -f "packages/api/src/$SBX/route_leak.ts"
printf 'import type { D1Database } from "@cloudflare/workers-types";\nexport type CanaryDb = D1Database;\n' > "packages/extension/src/$SBX/d1_leak.ts"
expect_red "data-layer (named D1Database import outside the data layer)" "d1_leak.ts:1: imports D1Database" gate_data_layer
rm -f "packages/extension/src/$SBX/d1_leak.ts"
printf 'export const canaryRaw = (env: { DB: { prepare(q: string): unknown } }) =>\n  env.DB\n    .prepare("select 1");\n' > "packages/api/src/$SBX/raw_d1.ts"
expect_red "data-layer (raw env.DB.prepare outside queries/)" "raw_d1.ts:[0-9]+: raw D1 access" gate_data_layer
rm -f "packages/api/src/$SBX/raw_d1.ts"
if [ -d packages/api/src/queries ]; then
  mv packages/api/src/queries "packages/api/src/$SBX-queries-moved"
  expect_red "data-layer (drizzle dependency without packages/api/src/queries/)" "queries/: missing" gate_data_layer
  mv "packages/api/src/$SBX-queries-moved" packages/api/src/queries
else
  rot "data-layer (fixture project has no packages/api/src/queries/ to canary the fail-closed branch)"
fi

# --- 4) API error contract (API-1) ---------------------------------------------------------------------
mkdir -p "packages/api/src/$SBX"
cat > "packages/api/src/$SBX/bad_json.ts" <<'TS'
import type { Context } from "hono";
export const canaryJson = (c: Context) =>
  c.json(
    { error: "not_found" },
    404,
  );
TS
expect_red "api-error-contract (multi-line c.json 404 without problem())" "bad_json.ts:3:" gate_api_error_contract
rm -f "packages/api/src/$SBX/bad_json.ts"
printf 'import type { Context } from "hono";\nexport const canaryStatus = (c: Context) => {\n  c.status(503);\n  return c.body(null);\n};\n' > "packages/api/src/$SBX/bad_status.ts"
expect_red "api-error-contract (c.status 503)" "bad_status.ts:3:" gate_api_error_contract
rm -f "packages/api/src/$SBX/bad_status.ts"
printf 'export const canaryResponse = () => new Response("x", { status: 429 });\n' > "packages/api/src/$SBX/bad_response.ts"
expect_red "api-error-contract (new Response status 429)" "bad_response.ts:1:" gate_api_error_contract
rm -f "packages/api/src/$SBX/bad_response.ts"
if [ -f packages/api/src/lib/problem.ts ]; then
  backup packages/api/src/lib/problem.ts
  rm -f packages/api/src/lib/problem.ts
  expect_red "api-error-contract (Hono API without the shared problem.ts)" "problem.ts: missing" gate_api_error_contract
  restore_all
else
  rot "api-error-contract (fixture project has no packages/api/src/lib/problem.ts)"
fi

# --- 5) DR-100 residual-ambiguity -----------------------------------------------------------------------
mkdir -p "docs/$SBX"
printf -- '---\nstatus: ACTIVE\n---\n[NEEDS CLARIFICATION: canary fixture]\n' > "docs/$SBX/active-with-marker.md"
dr100=""
while IFS= read -r f; do
  [ -n "$f" ] || continue
  if grep -Eq '^status:[[:space:]]*ACTIVE' <<<"$(head -n 25 "$f")"; then dr100="found"; fi
done < <(grep -rIl 'NEEDS CLARIFICATION' docs 2>/dev/null || true)
if [ -n "$dr100" ]; then pass "DR-100 readiness (marker in an ACTIVE doc)"; else rot "DR-100 readiness (marker in an ACTIVE doc)"; fi
rm -rf "docs/$SBX"

# --- 6) tsc -b through project references ----------------------------------------------------------------
mkdir -p "$TSCONFIG_SBX"
printf 'export const canaryType: number = "not a number";\n' > "$TSCONFIG_SBX/type_error.ts"
expect_red "tsc -b (type error inside a referenced package)" "type_error.ts.*TS2322" pnpm tsc -b
rm -f "$TSCONFIG_SBX/type_error.ts"

# --- 7) madge (circular deps inside a package; relative AND through the package's path alias) --------------
mkdir -p "packages/extension/src/$SBX"
printf 'import "./cycle_b";\nexport const a = 1;\n' > "packages/extension/src/$SBX/cycle_a.ts"
printf 'import "./cycle_a";\nexport const b = 1;\n' > "packages/extension/src/$SBX/cycle_b.ts"
expect_red "madge (circular deps in packages/*/src)" "cycle_a.ts" node .pandacorp/check-cycles.mjs
rm -f "packages/extension/src/$SBX/cycle_a.ts" "packages/extension/src/$SBX/cycle_b.ts"
ALIAS=$(node -e '
const fs = require("fs"), path = require("path");
const strip = (t) => t.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m, s) => s ?? "").replace(/,(\s*[}\]])/g, "$1");
const seen = new Set();
function paths(file) {
  if (!fs.existsSync(file) || seen.has(file)) return {};
  seen.add(file);
  const c = JSON.parse(strip(fs.readFileSync(file, "utf8")));
  const ext = [c.extends ?? []].flat().filter((e) => e.startsWith("."));
  return Object.assign({}, ...ext.map((e) => paths(path.resolve(path.dirname(file), e))), c.compilerOptions?.paths ?? {});
}
const p = paths("packages/extension/tsconfig.json");
const key = Object.keys(p).find((k) => k.endsWith("/*") && p[k].some((t) => /src\/\*$/.test(t)));
process.stdout.write(key ? key.slice(0, -1) : "");
')
if [ -n "$ALIAS" ]; then
  printf 'import "%s%s/alias_b";\nexport const a = 1;\n' "$ALIAS" "$SBX" > "packages/extension/src/$SBX/alias_a.ts"
  printf 'import "%s%s/alias_a";\nexport const b = 1;\n' "$ALIAS" "$SBX" > "packages/extension/src/$SBX/alias_b.ts"
  expect_red "madge (cycle through the package path alias $ALIAS)" "alias_a.ts" node .pandacorp/check-cycles.mjs
  rm -f "packages/extension/src/$SBX/alias_a.ts" "packages/extension/src/$SBX/alias_b.ts"
else
  echo "• canary: gate 'madge (alias cycle)' skipped — packages/extension/tsconfig.json declares no src path alias."
fi

# --- 8) vitest — a failing test in the Workers-pool project AND in a Node project -----------------------
mkdir -p "packages/api/src/$SBX/_tests" "packages/shared/src/$SBX/_tests"
cat > "packages/api/src/$SBX/_tests/fail.test.ts" <<'TS'
import { expect, test } from "vitest";

test("canary — failing assertion in the Workers pool", () => {
  expect(1).toBe(2);
});
TS
expect_red "vitest (failing test in the Workers-pool project)" "canary — failing assertion in the Workers pool" pnpm vitest run "packages/api/src/$SBX"
rm -rf "packages/api/src/$SBX/_tests"
cat > "packages/shared/src/$SBX/_tests/fail.test.ts" <<'TS'
import { expect, test } from "vitest";

test("canary — failing assertion in a Node project", () => {
  expect(1).toBe(2);
});
TS
expect_red "vitest (failing test in a Node project)" "canary — failing assertion in a Node project" pnpm vitest run "packages/shared/src/$SBX"
rm -rf "packages/shared/src/$SBX/_tests"

# --- 9) knip (dead code across workspaces) --------------------------------------------------------------
mkdir -p "packages/extension/src/$SBX"
printf 'export const canaryOrphan = 42;\n' > "packages/extension/src/$SBX/orphan.ts"
expect_red "knip (orphan file in a workspace)" "__canary__/orphan.ts" pnpm knip
rm -f "packages/extension/src/$SBX/orphan.ts"

# --- 10) migration drift ---------------------------------------------------------------------------------
SCHEMA=$(sed -nE 's/.*schema:[[:space:]]*["'"'"'`]\.?\/?([^"'"'"'`]+)["'"'"'`].*/\1/p' packages/api/drizzle.config.ts 2>/dev/null | head -n1)
if [ -n "$SCHEMA" ] && [ -f "packages/api/$SCHEMA" ]; then
  backup "packages/api/$SCHEMA"
  printf '\nexport const canaryDrift = sqliteTable("canary_drift", { id: integer("id").primaryKey() });\n' >> "packages/api/$SCHEMA"
  expect_red "migration-drift (schema changed without a migration)" "pending migration" node .pandacorp/check-migrations.mjs
  restore_all
  LAST=$(find packages/api/migrations -maxdepth 1 -name '[0-9][0-9][0-9][0-9]_*.sql' | sort | tail -n1)
  backup "$LAST"
  printf '\nCREATE TABLE `canary_hand_edit` (`id` integer PRIMARY KEY NOT NULL);\n' >> "$LAST"
  expect_red "migration-drift (hand-edited migration no longer matches the schema)" "does not reproduce the Drizzle schema" node .pandacorp/check-migrations.mjs
  restore_all
  N=$(find packages/api/migrations -maxdepth 1 -name '[0-9][0-9][0-9][0-9]_*.sql' | wc -l | tr -d ' ')
  FIRST_TABLE=$(sed -nE 's/^CREATE TABLE `([^`]+)`.*/\1/p' packages/api/migrations/0000_*.sql | head -n1)
  if [ "$N" -ge 1 ] && [ -n "$FIRST_TABLE" ]; then
    printf 'DELETE FROM `%s`;\n' "$FIRST_TABLE" > packages/api/migrations/9998_canary.sql
    expect_red "migration-drift (N-1 → N migration loses rows)" "lost rows" node .pandacorp/check-migrations.mjs
    rm -f packages/api/migrations/9998_canary.sql
  else
    rot "migration-drift (fixture project has no 0000_*.sql CREATE TABLE to canary row loss)"
  fi
else
  rot "migration-drift (no literal schema path in packages/api/drizzle.config.ts)"
fi

# --- 11) seed validation ------------------------------------------------------------------------------------
if [ -f packages/api/seeds/schemas.ts ]; then
  SEED=$(find packages/api/seeds -maxdepth 1 -name '*.json' | sort | head -n1)
  if [ -n "$SEED" ]; then
    backup "$SEED"
    printf '{"canary": "not the registered shape"}\n' > "$SEED"
    expect_red "seed-validate (seed file violates its Zod schema)" "do not match their Zod schemas" node --import tsx .pandacorp/check-seeds.mjs
    restore_all
  fi
  printf '[]\n' > packages/api/seeds/canary.json
  expect_red "seed-validate (unregistered seed file)" "canary.json: no Zod schema registered" node --import tsx .pandacorp/check-seeds.mjs
  rm -f packages/api/seeds/canary.json
else
  echo "• canary: gate 'seed-validate' skipped — no packages/api/seeds/schemas.ts (no seed authorities)."
fi

# --- 12) manifest vs the reviewed policy (production build) -------------------------------------------------
if [ -f packages/extension/manifest-policy.json ]; then
  backup packages/extension/manifest-policy.json
  python3 - <<'PY'
import json
p = 'packages/extension/manifest-policy.json'
d = json.load(open(p))
d['permissions'] = [x for x in d['permissions']][:-1] if d['permissions'] else []
d.setdefault('permissions', [])
json.dump(d, open(p, 'w'))
PY
  if cmp -s packages/extension/manifest-policy.json "$BACKUP_DIR/packages/extension/manifest-policy.json"; then
    rot "manifest (canary could not derive a policy without one shipped permission)"
  else
    expect_red "manifest (shipped permission missing from the reviewed policy)" "permissions: shipped but not in" gate_manifest
  fi
  restore_all
  backup packages/extension/.output/chrome-mv3/manifest.json
  python3 - <<'PY'
import json
p = 'packages/extension/.output/chrome-mv3/manifest.json'
d = json.load(open(p)); d['manifest_version'] = 2; json.dump(d, open(p, 'w'))
PY
  expect_red "manifest (manifest_version 2)" "manifest_version must be 3" node .pandacorp/check-manifest.mjs
  restore_all
else
  rot "manifest (fixture project has no packages/extension/manifest-policy.json)"
fi

# --- 13) database-clean ---------------------------------------------------------------------------------------
API_VITEST=$(find packages/api -maxdepth 1 -name 'vitest.config.*' | head -n1)
if [ -n "$API_VITEST" ]; then
  WRANGLER_STATE_BEFORE=$(wrangler_state_fingerprint)
  backup "$API_VITEST"
  printf '\n// canary\nexport const canaryPersist = { d1Persist: true };\n' >> "$API_VITEST"
  expect_red "database-clean (persisted Miniflare storage option)" "d1Persist" gate_database_clean
  restore_all
  backup "$API_VITEST"
  python3 - "$API_VITEST" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read().replace('pandacorpWorkersOptions(', '(')
open(p, 'w').write(s)
PY
  expect_red "database-clean (cloudflareTest without pandacorpWorkersOptions)" "must be wrapped in pandacorpWorkersOptions" gate_database_clean
  restore_all
  _created_state=""
  [ -d packages/api/.wrangler/state ] || _created_state=1
  mkdir -p packages/api/.wrangler/state
  printf 'canary' > packages/api/.wrangler/state/__canary__.sqlite
  expect_red "database-clean (persisted .wrangler/state mutated during the run)" "wrangler/state changed during this run" gate_database_clean
  rm -f packages/api/.wrangler/state/__canary__.sqlite
  if [ -n "$_created_state" ]; then rmdir packages/api/.wrangler/state packages/api/.wrangler 2>/dev/null || true; fi
else
  rot "database-clean (no packages/api/vitest.config.* — the Workers pool project is missing)"
fi

# --- 14) Playwright spec discovery ---------------------------------------------------------------------------
if [ -f playwright.config.ts ]; then
  listing=$(pnpm exec playwright test e2e/ --list 2>/dev/null || true)
  missing=""
  for spec in smoke visual responsive shell; do
    grep -qF -- "${spec}.spec.ts" <<<"$listing" || missing="$missing $spec"
  done
  if [ -z "$missing" ]; then pass "playwright (spec discovery: smoke/visual/responsive/shell)"; else rot "playwright (specs NOT discovered:$missing)"; fi
else
  rot "playwright (no playwright.config.ts — the browser gates are mandatory for this stack)"
fi

# --- 15) visual comparator + responsive scope (real browser) ----------------------------------------------------
# The visual gate must RED when the prototype and the build differ: a copy of the prototype with one
# extra block is swapped in for one run. The responsive gate must RED on a mobile target.
PROTO=$(node -e 'const s=require("fs").readFileSync("e2e/routes.ts","utf8");const m=/prototype:\s*"([^"]+)"/.exec(s);process.stdout.write(m?m[1]:"")')
if [ -n "$PROTO" ] && [ -f "$PROTO" ]; then
  backup "$PROTO"
  python3 - "$PROTO" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
s = s.replace('<body>', '<body><div style="height:120px;background:#e11">canary drift</div>', 1)
open(p, 'w').write(s)
PY
  node e2e/ext-server.mjs build >/dev/null 2>&1
  expect_red "visual (prototype differs from the build)" "differing pixels|size [0-9]+x[0-9]+ != prototype" pnpm exec playwright test e2e/visual.spec.ts
  restore_all
else
  rot "visual (e2e/routes.ts ORACLE.prototype missing or not found)"
fi
# Computed styles (L1/L2): a color change on a referenced component must be named by the
# property comparison (small text areas stay under the per-slice pixel threshold).
COMPUTED=$(node -e 'const s=require("fs").readFileSync("e2e/routes.ts","utf8");const m=/computedStyles:\s*"([^"]+)"/.exec(s);process.stdout.write(m?m[1]:"")')
if [ -n "$COMPUTED" ] && [ -f "$COMPUTED" ] && [ -n "$PROTO" ] && [ -f "$PROTO" ]; then
  backup "$PROTO"
  python3 - "$PROTO" "$COMPUTED" <<'PY'
import json, sys
proto, computed = sys.argv[1:3]
components = json.load(open(computed))["components"]
selector = next(c["selector"] for c in components.values() if c["route"].startswith("#"))
s = open(proto).read()
rule = "<style>" + selector + "{color:rgb(1, 2, 3) !important}</style>"
s = s.replace("</head>", rule + "</head>", 1)
open(proto, "w").write(s)
PY
  expect_red "visual (computed style drift on a referenced component)" "computed style: .* color" pnpm exec playwright test e2e/visual.spec.ts
  restore_all
else
  echo "• canary: gate 'visual (computed styles)' skipped — no ORACLE.computedStyles in e2e/routes.ts."
fi
# axe (L4): an unnamed button in the popup is a critical violation on the build capture.
POPUP_HTML=packages/extension/src/entrypoints/popup/index.html
if [ -f "$POPUP_HTML" ]; then
  backup "$POPUP_HTML"
  python3 - "$POPUP_HTML" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read().replace("<body>", "<body><button></button>", 1)
open(p, "w").write(s)
PY
  node e2e/ext-server.mjs build >/dev/null 2>&1
  expect_red "visual (axe critical violation on the build)" "axe: button-name" pnpm exec playwright test e2e/visual.spec.ts
  restore_all
  node e2e/ext-server.mjs build >/dev/null 2>&1
else
  echo "• canary: gate 'visual (axe)' skipped — no popup entrypoint at $POPUP_HTML."
fi
if [ -f .pandacorp/status.yaml ]; then
  backup .pandacorp/status.yaml
  sed -i.bak -E 's/^target_platforms:.*/target_platforms: responsive/' .pandacorp/status.yaml && rm -f .pandacorp/status.yaml.bak
  expect_red "responsive (mobile/responsive target on a desktop-only harness)" "desktop-only" pnpm exec playwright test e2e/responsive.spec.ts
  restore_all
fi

# --- 15b) surfaces — the incremental-landing contract (BL-0341) is fail-closed at the end ---------------
# A pending surface is appended to the project's e2e/routes.ts for one run each, then restored.
FIRST_STATE=$(node -e 'const s=require("fs").readFileSync("e2e/routes.ts","utf8");const m=/states:\s*"([^"]+)"/.exec(s);const o=JSON.parse(require("fs").readFileSync(m[1],"utf8"));process.stdout.write(o.states[0].key)' 2>/dev/null)
FIRST_PROFILE=$(node -e 'const s=require("fs").readFileSync("e2e/routes.ts","utf8");const m=/states:\s*"([^"]+)"/.exec(s);const o=JSON.parse(require("fs").readFileSync(m[1],"utf8"));process.stdout.write(o.states[0].build.profile)' 2>/dev/null)
if [ -n "$FIRST_STATE" ] && [ -n "$FIRST_PROFILE" ]; then
  pend() { backup e2e/routes.ts; printf '\n%s\n' "$1" >> e2e/routes.ts; }
  pend "ORACLE.pendingStates = { ...(ORACLE.pendingStates ?? {}), \"$FIRST_STATE\": \"WO-canary\" };"
  expect_red "surfaces (pending surface at build close-out)" "completeness required by PANDACORP_REQUIRE_COMPLETE_SURFACES" \
    env PANDACORP_REQUIRE_COMPLETE_SURFACES=1 node --import tsx .pandacorp/check-surfaces.mjs
  backup .pandacorp/status.yaml
  sed -i.bak -E 's/^phase:.*/phase: release/' .pandacorp/status.yaml && rm -f .pandacorp/status.yaml.bak
  expect_red "surfaces (pending surface at phase: release)" "completeness required by phase: release" \
    node --import tsx .pandacorp/check-surfaces.mjs
  restore_all
  pend "ORACLE.pendingProfiles = { ...(ORACLE.pendingProfiles ?? {}), \"__canary_stale__\": \"WO-canary\" };"
  expect_red "surfaces (stale pending profile)" "__canary_stale__.*stale" node --import tsx .pandacorp/check-surfaces.mjs
  restore_all
  pend "ORACLE.pendingProfiles = { ...(ORACLE.pendingProfiles ?? {}), \"$FIRST_PROFILE\": \"WO-canary\" };"
  if grep -Eq "\"$FIRST_PROFILE\":" e2e/routes.ts; then
    expect_red "surfaces (profile both mapped and pending)" "also mapped in ORACLE.profiles" node --import tsx .pandacorp/check-surfaces.mjs
  fi
  restore_all
  pend "ORACLE.pendingStates = { ...(ORACLE.pendingStates ?? {}), \"__canary__/missing\": \"WO-canary\" };"
  expect_red "surfaces (pending state key matching no oracle state)" "__canary__/missing.*stale" node --import tsx .pandacorp/check-surfaces.mjs
  restore_all
else
  rot "surfaces (cannot read the oracle through e2e/routes.ts ORACLE.states)"
fi

# --- 16) doc-lint `.env.example` descriptions (CONV-16) ----------------------------------------------------------
if [ -f .pandacorp/doc-lint.sh ]; then
  env_sbx=$(mktemp -d)
  printf '# Google OAuth client.\nGOOGLE_CLIENT_ID=\nGOOGLE_CLIENT_SECRET=\n' > "$env_sbx/.env.example"
  lint_abs="$(pwd)/.pandacorp/doc-lint.sh"
  expect_red "doc-lint (.env.example descriptions)" "GOOGLE_CLIENT_SECRET" bash -c 'cd "$1" && bash "$2"' _ "$env_sbx" "$lint_abs"
  rm -f "$env_sbx/.env.example"; rmdir "$env_sbx"
else
  echo "• canary: gate 'doc-lint (.env.example descriptions)' skipped — no .pandacorp/doc-lint.sh (older overlay)."
fi

# --- Verdict ----------------------------------------------------------------------------------------------------
echo "── canary: $((checks - rotted))/$checks gate check(s) proven still-RED on broken input (DR-079) ──"
if [ "$rotted" -gt 0 ]; then
  echo "✗ CANARY FAILED: $rotted gate check(s) did not reject broken input — they have rotted and no longer protect the build."
  exit 1
fi
echo "✓ canary passed: every canaried gate still goes RED on a broken input."
exit 0
