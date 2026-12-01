#!/usr/bin/env bash
# BL-0339 — proves the canonical stack-b-workers-extension gate harness end to end.
#
# 1. Installs the fixture monorepo (plugin/scripts/fixtures/stack-b-workers-extension/) into a temp
#    git repository with every canonical template copied VERBATIM (cmp-checked) plus the shared
#    overlay helpers, then `pnpm install --frozen-lockfile` and the Playwright Chromium.
# 2. RED-before evidence: stack A's data-layer and API-contract guards PASS on this layout even with a
#    planted Drizzle leak and an ad-hoc 500 (fail-open) — the reason this harness exists.
# 3. The full `verify.sh` exits 0 with a green, full-scope gate report naming every sub-gate.
# 4. `verify.sh --canary` exits 0: every gate rejects its generated broken input for the planted
#    reason (the negative corpus), and the tree is clean afterwards.
# BL-0340 additions: the committed verify.sh equals a fresh derivation from stack A's (no drift);
# the pristine managed overlay markdown (AGENTS.md, CLAUDE.md, README.md from templates/shared/) sits
# at the fixture root, so a Biome scope that formats markdown goes RED here; the madge CLI is shown
# to MISS a cycle through the WXT `@/` alias that check-cycles.mjs catches.
# BL-0341 addition: a surface declared pending (popup) lands green with its states reported, not
# compared, and the surfaces stage is RED for it once completeness is required (close-out).
# BL-0348 addition: the full gate compares a query route and an async js action. A wrong store query
# makes the visual spec RED on pixels, and a throwing action makes it RED with the action error.
# Needs network for the first install (pnpm store, Chromium). Exit 0 = proven, 1 = failed.
set -euo pipefail

PLUGIN="$(cd "$(dirname "$0")/.." && pwd)"
TEMPLATE="$PLUGIN/templates/stack-b-workers-extension"
SHARED="$PLUGIN/templates/shared/.pandacorp"
FIXTURE="$PLUGIN/scripts/fixtures/stack-b-workers-extension"
WORK=$(mktemp -d "${TMPDIR:-/tmp}/stack-b-we-harness.XXXXXX")
LOGS=$(mktemp -d "${TMPDIR:-/tmp}/stack-b-we-harness-logs.XXXXXX")
KEEP="${PANDACORP_KEEP_HARNESS_WORKDIR:-0}"
cleanup() { if [ "$KEEP" = 1 ]; then echo "workdir kept: $WORK (logs: $LOGS)"; else rm -rf "$WORK" "$LOGS"; fi; }
trap cleanup EXIT

fail() { echo "✗ $*"; exit 1; }
ok() { echo "✓ $*"; }

DERIVED="$LOGS/derived-verify.sh"
python3 "$PLUGIN/scripts/derive-stack-b-workers-extension-verify.py" "$PLUGIN/templates/stack-a-nextjs/verify.sh" "$DERIVED" >/dev/null
cmp -s "$DERIVED" "$TEMPLATE/verify.sh" || fail "templates/stack-b-workers-extension/verify.sh drifted from its derivation of stack A's verify.sh (re-run plugin/scripts/derive-stack-b-workers-extension-verify.py)"
ok "verify.sh equals a fresh derivation from stack A's canonical gate"
cp -R "$FIXTURE/." "$WORK/"
cd "$WORK"
mkdir -p .pandacorp e2e
mv pandacorp-status.yaml .pandacorp/status.yaml
install_verbatim() { cp "$1" "$2"; cmp -s "$1" "$2" || fail "not byte-identical: $2"; }
for f in verify.sh canary.sh check-migrations.mjs check-seeds.mjs check-manifest.mjs check-cycles.mjs check-surfaces.mjs vitest-policy.ts; do
  install_verbatim "$TEMPLATE/$f" ".pandacorp/$f"
done
chmod +x .pandacorp/verify.sh .pandacorp/canary.sh
install_verbatim "$TEMPLATE/biome.json" biome.json
install_verbatim "$TEMPLATE/knip.json" knip.json
install_verbatim "$TEMPLATE/e2e/playwright.config.ts" playwright.config.ts
for f in _extension.ts _oracle-route.ts _types.ts ext-server.mjs tsconfig.json smoke.spec.ts shell.spec.ts visual.spec.ts responsive.spec.ts; do
  install_verbatim "$TEMPLATE/e2e/$f" "e2e/$f"
done
[ -f e2e/routes.ts ] || fail "fixture must carry its project-owned e2e/routes.ts"
for f in green-stamp.sh doc-lint.sh test-gate-policy.mjs check-project-skills.mjs; do
  install_verbatim "$SHARED/$f" ".pandacorp/$f"
done
for f in AGENTS CLAUDE README; do
  install_verbatim "$PLUGIN/templates/shared/$f.md.tpl" "$f.md"
done
ok "templates installed verbatim into $WORK (with the pristine managed AGENTS/CLAUDE/README markdown)"

git init -q
git add -A
git -c user.email=harness@example.invalid -c user.name=harness commit -qm "harness fixture"
pnpm install --frozen-lockfile >"$LOGS/install.log" 2>&1 || { tail -30 "$LOGS/install.log"; fail "pnpm install"; }
pnpm exec playwright install chromium >"$LOGS/playwright-install.log" 2>&1 \
  || { tail -30 "$LOGS/playwright-install.log"; fail "playwright install chromium"; }
[ -z "$(git status --porcelain)" ] || { git status --short; fail "install dirtied the tree (gitignore incomplete)"; }
ok "dependencies installed, tree clean"

# --- RED-before evidence: stack A's guards are fail-open on this layout ----------------------------
STACK_A="$PLUGIN/templates/stack-a-nextjs/verify.sh"
extract() { awk -v fn="$1" '$0 ~ "^"fn"\\(\\) \\{" {p=1} p {print} p && /^\}$/ {exit}' "$2"; }
mkdir -p packages/api/src/__probe__
printf 'import { eq } from "drizzle-orm";\nexport const leak = eq;\n' > packages/api/src/__probe__/leak.ts
printf 'import type { Context } from "hono";\nexport const bad = (c: Context) => c.json({ error: "x" }, 500);\n' > packages/api/src/__probe__/bad.ts
eval "$(extract gate_data_layer "$STACK_A")"
eval "$(extract gate_api_error_contract "$STACK_A")"
if gate_data_layer >/dev/null 2>&1 && gate_api_error_contract >/dev/null 2>&1; then
  ok "RED-before: stack A's data-layer + api-error-contract guards pass vacuously on the workspace layout (fail-open)"
else
  fail "expected stack A's guards to be fail-open here (did stack A change? update this evidence)"
fi
unset -f gate_data_layer gate_api_error_contract
eval "$(extract gate_data_layer .pandacorp/verify.sh)"
eval "$(extract gate_api_error_contract .pandacorp/verify.sh)"
if ! gate_data_layer >/dev/null 2>&1 && ! gate_api_error_contract >/dev/null 2>&1; then
  ok "the stack-b-workers-extension guards reject the same planted leak and ad-hoc 500"
else
  fail "new guards did not reject the planted leak / ad-hoc 500"
fi
rm -rf packages/api/src/__probe__

# --- RED-before evidence (BL-0340): Biome without the markdown exclusion reds the pristine overlay --
mkdir -p "$LOGS/biome-without-md-exclusion"
grep -v '"!\*\*/\*\.md",' biome.json > "$LOGS/biome-without-md-exclusion/biome.json"
if ! pnpm biome check --config-path="$LOGS/biome-without-md-exclusion" AGENTS.md CLAUDE.md README.md --error-on-warnings >/dev/null 2>&1 \
  && pnpm biome check AGENTS.md CLAUDE.md README.md --error-on-warnings --files-ignore-unknown=true --no-errors-on-unmatched >/dev/null 2>&1; then
  ok "RED-before: Biome formatting the managed overlay markdown is red; the canonical biome.json leaves it to doc-lint"
else
  fail "expected the pre-BL-0340 Biome scope to red on the managed markdown and the canonical one to pass"
fi

# --- RED-before evidence (BL-0340): the madge CLI skips alias imports, so an alias cycle passes -----
mkdir -p packages/extension/src/__probe__
printf 'import { b } from "@/__probe__/b";\nexport const a = b;\n' > packages/extension/src/__probe__/a.ts
printf 'import { a } from "@/__probe__/a";\nexport const b = a;\n' > packages/extension/src/__probe__/b.ts
if pnpm madge --circular --extensions ts,tsx packages/extension/src >/dev/null 2>&1 \
  && ! node .pandacorp/check-cycles.mjs >/dev/null 2>&1; then
  ok "RED-before: the madge CLI misses a cycle through the @/ alias; check-cycles.mjs rejects it"
else
  fail "expected the madge CLI to miss the alias cycle and check-cycles.mjs to reject it"
fi
rm -rf packages/extension/src/__probe__

# --- Full gate ---------------------------------------------------------------------------------------
export PANDACORP_HOST_DIR="$LOGS/host"
set +e
bash .pandacorp/verify.sh >"$LOGS/verify.log" 2>&1
verify_rc=$?
set -e
[ "$verify_rc" -eq 0 ] || { tail -60 "$LOGS/verify.log"; fail "full verify.sh exited $verify_rc"; }
grep -Fq 'visual · frd-04-site/landing' "$LOGS/verify.log" || fail "the static-site oracle state did not run in the visual gate"
for key in frd-01-panel/product-store-cl frd-02-popup/demo-off; do
  grep -Fq "visual · $key" "$LOGS/verify.log" || fail "$key did not run in the visual gate"
done
python3 - <<'PY' || fail "gate report incomplete"
import json, sys
report = json.load(open('.pandacorp/run/gate-report.json'))
want = ['structure-guard', 'live-data-asserts', 'data-layer', 'api-error-contract', 'doc-lint',
        'residual-ambiguity', 'biome', 'tsc', 'knip', 'madge', 'migration-drift', 'seed-validate',
        'manifest', 'surfaces', 'vitest', 'playwright', 'database-clean']
got = {g['name']: g['exit'] for g in report['subgates']}
missing = [n for n in want if got.get(n) != 0]
if report['scope'] != 'full' or report['green'] is not True or missing:
    print('scope', report['scope'], 'green', report['green'], 'missing/red', missing)
    sys.exit(1)
print('✓ full verify.sh green: ' + ', '.join(want))
PY

# --- BL-0341 incremental landing: an unbuilt popup declared pending lands green, then reds at close-out --
cp e2e/routes.ts "$LOGS/routes.ts.orig"
cat >> e2e/routes.ts <<'TS'

POPUP.pending = "WO-harness-popup";
ORACLE.pendingProfiles = { "chrome-action-popup": "WO-harness-popup" };
delete ORACLE.profiles["chrome-action-popup"];
TS
node --import tsx .pandacorp/check-surfaces.mjs >"$LOGS/surfaces.log" 2>&1 || { cat "$LOGS/surfaces.log"; fail "surfaces stage red on a valid pending declaration"; }
grep -q "pending profile chrome-action-popup" "$LOGS/surfaces.log" || fail "surfaces stage did not report the pending popup"
pnpm exec playwright test e2e/smoke.spec.ts e2e/shell.spec.ts e2e/visual.spec.ts --reporter=list >"$LOGS/pending-e2e.log" 2>&1 \
  || { tail -40 "$LOGS/pending-e2e.log"; fail "browser gates red while the popup is declared pending"; }
if grep -Fq "visual · frd-02-popup" "$LOGS/pending-e2e.log"; then fail "a pending popup state was still compared"; fi
if PANDACORP_REQUIRE_COMPLETE_SURFACES=1 node --import tsx .pandacorp/check-surfaces.mjs >/dev/null 2>&1; then
  fail "a pending surface passed with completeness required (build close-out)"
fi
cp "$LOGS/routes.ts.orig" e2e/routes.ts
[ -z "$(git status --porcelain)" ] || { git status --short; fail "incremental-landing probe left the tree dirty"; }
ok "incremental landing: pending popup lands green (reported, not compared) and is RED at close-out"

# --- BL-0348: the store query must change the prototype pixels ----------------------------------------
ORACLE_STATES=docs/design/prototype/reference/oracle-states.json
cp "$ORACLE_STATES" "$LOGS/oracle-states.json.orig"
python3 - "$ORACLE_STATES" <<'PY'
import json, sys
from pathlib import Path

path = Path(sys.argv[1])
oracle = json.loads(path.read_text())
state = next(state for state in oracle["states"] if state["key"] == "frd-01-panel/product-store-cl")
state["prototype"]["route"] = "?store=AR#product:good"
path.write_text(json.dumps(oracle) + "\n")
PY
query_rc=0
pnpm exec playwright test e2e/visual.spec.ts --grep 'visual · frd-01-panel/product-store-cl' --reporter=list \
  >"$LOGS/wrong-store-e2e.log" 2>&1 || query_rc=$?
cp "$LOGS/oracle-states.json.orig" "$ORACLE_STATES"
[ -z "$(git status --porcelain)" ] || { git status --short; fail "wrong store query probe left the tree dirty"; }
if [ "$query_rc" -eq 0 ] || ! grep -Fq 'differing pixels' "$LOGS/wrong-store-e2e.log"; then
  tail -40 "$LOGS/wrong-store-e2e.log"
  fail "expected the wrong store query to fail the visual spec on differing pixels"
fi
ok "wrong store query is RED on pixels; tree restored"

# --- BL-0348: a throwing design action must fail the recipe --------------------------------------------
python3 - "$ORACLE_STATES" <<'PY'
import json, sys
from pathlib import Path

path = Path(sys.argv[1])
oracle = json.loads(path.read_text())
state = next(state for state in oracle["states"] if state["key"] == "frd-02-popup/demo-off")
state["prototype"]["actions"] = [{"js": 'throw new Error("BL-0348 probe");'}]
path.write_text(json.dumps(oracle) + "\n")
PY
js_rc=0
pnpm exec playwright test e2e/visual.spec.ts --grep 'visual · frd-02-popup/demo-off' --reporter=list \
  >"$LOGS/throwing-js-e2e.log" 2>&1 || js_rc=$?
cp "$LOGS/oracle-states.json.orig" "$ORACLE_STATES"
[ -z "$(git status --porcelain)" ] || { git status --short; fail "throwing js probe left the tree dirty"; }
if [ "$js_rc" -eq 0 ] || ! grep -Eq 'frd-02-popup/demo-off: js action failed: .*BL-0348 probe' "$LOGS/throwing-js-e2e.log"; then
  tail -40 "$LOGS/throwing-js-e2e.log"
  fail "expected the throwing js action to fail the visual spec with its state key and error"
fi
ok "throwing js action is RED in the visual spec; tree restored"

# --- Canary: the negative corpus must go RED ------------------------------------------------------------
set +e
bash .pandacorp/verify.sh --canary >"$LOGS/canary.log" 2>&1
canary_rc=$?
set -e
grep -E '^(✓|✗|──)' "$LOGS/canary.log" || true
[ "$canary_rc" -eq 0 ] || fail "verify.sh --canary exited $canary_rc (a gate rotted)"
grep -q 'canary passed' "$LOGS/canary.log" || fail "canary verdict line missing"
[ -z "$(git status --porcelain)" ] || { git status --short; fail "canary left the tree dirty"; }
ok "canary: every gate rejected its broken fixture; tree restored"
echo "✓ BL-0339 harness proven"
