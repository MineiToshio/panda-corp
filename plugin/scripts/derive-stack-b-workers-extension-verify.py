"""Derives stack-b-workers-extension/verify.sh from stack A's canonical verify.sh (BL-0339/BL-0340).

Usage: python3 plugin/scripts/derive-stack-b-workers-extension-verify.py \
         plugin/templates/stack-a-nextjs/verify.sh plugin/templates/stack-b-workers-extension/verify.sh
Re-run it after ANY change to stack A's verify.sh; test-stack-b-workers-extension-harness.sh fails
when the committed template differs from a fresh derivation (the two gates can never drift apart).

Every shared mechanism (owner lock, report, host slot, scope flags, ledger, policy, stamp) is kept
byte-identical; only the stack-specific gates are replaced. Each replacement asserts its anchor exists
exactly once so a drift in stack A's file fails loudly instead of producing a silently wrong gate.
"""
import sys

src, dst = sys.argv[1:3]
s = open(src).read()


def sub(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        raise SystemExit(f"anchor found {n}x (want {count}): {old[:90]!r}")
    s = s.replace(old, new)


def cut(start, end, new):
    """Replace the span [start, end) (end exclusive) with new."""
    global s
    i = s.index(start)
    j = s.index(end, i)
    s = s[:i] + new + s[j:]


sub("""# Canonical MAXIMUM fail-closed gate (DR-059) for the Next.js stack.
# Installed VERBATIM into projects by /pandacorp:architecture; re-synced + conformance-checked
# (drift => regenerate/fail) by /pandacorp:upgrade. Do NOT hand-edit per project — drift is RED.""",
"""# Canonical MAXIMUM fail-closed gate (DR-059) for stack-b-workers-extension: a pnpm workspace with a
# Cloudflare Workers + Hono + D1/Drizzle API (packages/api), a WXT + Preact Chrome MV3 extension
# (packages/extension) and runtime-neutral shared code (packages/shared). BL-0339.
# Installed VERBATIM into projects by /pandacorp:architecture; re-synced + conformance-checked
# (drift => regenerate/fail) by /pandacorp:upgrade. Do NOT hand-edit per project — drift is RED.
# Derived from stack A's canonical verify.sh: every shared mechanism below (owner lock, gate report,
# host slot, scope flags, ledger, owner exclusions, budgets, green stamp) is kept identical; the
# stack-specific gates are multi-package: source roots are packages/*/src, the data-layer guard
# protects packages/api/src/queries/, the API-contract guard reads Hono responses, tsc runs in build
# mode over project references, Vitest runs the root projects (Workers pool via
# @cloudflare/vitest-plugin), the database-clean stage proves no persisted Wrangler state was used,
# and three extra stages run: migration-drift, seed-validate and manifest. The browser layer loads
# the built extension (e2e/ext-server.mjs) instead of a Next production server.""")

sub('KNOWN_GATES="live-data-asserts structure-guard data-layer api-error-contract doc-lint residual-ambiguity biome tsc knip madge vitest playwright"',
    'KNOWN_GATES="live-data-asserts structure-guard data-layer api-error-contract doc-lint residual-ambiguity biome tsc knip madge migration-drift seed-validate manifest surfaces vitest playwright"')
sub("""        playwright) ;;
        vitest) [ "${#SCOPE_TESTS_ARR[@]}" -gt 0 ] && ONLY_GATES="$ONLY_GATES,vitest" ;;""",
"""        playwright|manifest) ;;
        vitest) [ "${#SCOPE_TESTS_ARR[@]}" -gt 0 ] && ONLY_GATES="$ONLY_GATES,vitest" ;;""")
sub("""UI = (
    'src/app/*', 'src/components/*', 'src/hooks/*', 'src/styles/*', 'src/tokens/*',
    'src/i18n/*', 'src/messages/*', 'messages/*', 'styles/*', 'tokens/*',
    'e2e/*', 'playwright.config.*', 'next.config.*', 'public/*',
    'package.json', '*lock*', 'docs/design/*', 'prisma/*',
    '*.tsx', '*.jsx', '*.css', '*.scss', '*.sass', '*.less', '*.svg',
)
DATA_ONLY = ('src/queries/*.ts', 'src/worker/*.ts')""",
"""UI = (
    'packages/extension/*', 'packages/shared/*', 'packages/api/src/routes/*',
    'packages/api/src/lib/*', 'packages/api/migrations/*', 'packages/api/wrangler.*',
    'e2e/*', 'playwright.config.*', 'docs/design/*',
    '*package.json', '*lock*', '*tsconfig*', 'pnpm-workspace.yaml',
    '*.tsx', '*.jsx', '*.css', '*.scss', '*.html', '*.svg',
)
DATA_ONLY = ('packages/api/src/queries/*.ts', 'packages/api/ops/*.ts', 'packages/api/seeds/*')""")

cut("# Type definitions are generated after cleanup/rebase, before any static checks (full or light).",
    "# --- Structure guard (file placement isn't lintable; DR-059) -------------------",
"""# WXT type definitions (.wxt/, extended by packages/extension/tsconfig.json) are generated after
# cleanup/rebase, before any static check (full or light), when the install did not produce them.
gate_wxt_prepare() {
  pnpm --filter extension exec wxt prepare
}
_static_selected=0
for _static_gate in $KNOWN_GATES; do
  case "$_static_gate" in vitest|playwright) continue ;; esac
  if gate_selected "$_static_gate"; then _static_selected=1; break; fi
done
if [ "$_static_selected" -eq 1 ] && [ -f packages/extension/wxt.config.ts ] && [ ! -f packages/extension/.wxt/tsconfig.json ]; then
  _typegen_rc=0
  run_gate wxt-prepare plain gate_wxt_prepare || _typegen_rc=$?
  if [ "$_typegen_rc" -ne 0 ]; then
    if [ "$DIAGNOSE_UNIT" -eq 1 ] || [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" = 1 ]; then CHEAP_GATES_FAILED=1; LAST_CHEAP_RC="$_typegen_rc";
    else write_gate_report "$_typegen_rc"; exit "$_typegen_rc"; fi
  fi
fi

""")

cut("# --- Structure guard (file placement isn't lintable; DR-059) -------------------",
    "run_cheap_gate structure-guard pathlist gate_structure_guard",
"""# --- Structure guard (file placement isn't lintable; DR-059) -------------------
# The workspace layout is part of the contract: packages/{api,extension,shared}/src must exist (a
# missing source root would make every source-scanning gate below pass vacuously). Fail if any
# unit/component test sits loose outside a _tests/ folder in any package source root.
PACKAGE_SRC_ROOTS="packages/api/src packages/extension/src packages/shared/src"
gate_structure_guard() {
  local stray missing="" root
  for root in $PACKAGE_SRC_ROOTS; do
    [ -d "$root" ] || missing="$missing  $root"$'\\n'
  done
  if [ -n "$missing" ]; then
    echo "✗ workspace layout (ADR monorepo contract): missing package source root(s):"; printf '%s' "$missing"; return 1
  fi
  # shellcheck disable=SC2086
  stray=$(find $PACKAGE_SRC_ROOTS \\( -name '*.test.ts' -o -name '*.test.tsx' -o -name '*.spec.ts' -o -name '*.spec.tsx' \\) 2>/dev/null | grep -v '/_tests/' || true)
  if [ -n "$stray" ]; then
    echo "✗ tests must live in a _tests/ folder, not beside source:"; echo "$stray"; return 1
  fi
  return 0
}
""")

sub("""patterns = os.environ.get('PANDACORP_CURATED_DATA_GLOBS', 'docs/**/*.json,content/**,prisma/seed*,**/*frozen*.json,**/*snapshot*.json').split(',')
excluded = {'node_modules', '.git', '.next', 'dist', 'coverage', '.pandacorp', '.claude'}""",
"""patterns = os.environ.get('PANDACORP_CURATED_DATA_GLOBS', 'docs/**/*.json,packages/*/seeds/**,**/seeds/*.json,**/*frozen*.json,**/*snapshot*.json').split(',')
excluded = {'node_modules', '.git', '.output', '.wxt', '.wrangler', 'dist', 'coverage', '.pandacorp', '.claude'}""")

cut("# --- Data-layer isolation (structure.md STRUCT-2) — DB access only in src/queries/ -------",
    "# --- Doc-structure lint (DR-077",
r'''# --- Data-layer isolation (structure.md STRUCT-2) — DB access only in packages/api/src/queries/ -------
# Drizzle and D1 are touched ONLY by the API's data layer: packages/api/src/queries/ (one file per
# model) plus packages/api/src/db/ (the Drizzle schema and the client factory the queries consume).
# RED on: any import from drizzle-orm (any subpath, value or type) or a named `D1Database` import
# anywhere else in packages/*/src, raw D1 access (`.DB.prepare/batch/exec/dump`) outside the data
# layer, and — fail-closed — Drizzle declared as a dependency while packages/api/src/queries/ is
# missing. The ambient `D1Database` type in an Env interface is fine (no import, no access).
# Vacuous only when no package depends on drizzle-orm and no source touches D1.
gate_data_layer() {
  python3 - <<'PY'
import json, re, sys
from pathlib import Path

ALLOWED = ('packages/api/src/queries/', 'packages/api/src/db/')
drizzle_dep = any(
    'drizzle-orm' in {**json.loads(p.read_text()).get('dependencies', {}), **json.loads(p.read_text()).get('devDependencies', {})}
    for p in Path('packages').glob('*/package.json'))
problems = []
if drizzle_dep and not Path('packages/api/src/queries').is_dir():
    problems.append('packages/api/src/queries/: missing although drizzle-orm is a dependency (the data layer must exist)')
imports = re.compile(r"""(?:\bimport\b[^;]*?\bfrom\s*|\bimport\s*\(\s*|\brequire\s*\(\s*|\bexport\b[^;]*?\bfrom\s*)['"](drizzle-orm(?:/[^'"]*)?)['"]""", re.S)
d1_named = re.compile(r"""\bimport\b[^;]*\bD1Database\b[^;]*\bfrom\s*['"]""", re.S)
raw_d1 = re.compile(r"""\.DB\s*\.\s*(prepare|batch|exec|dump)\s*\(""")
for path in sorted(Path('packages').glob('*/src/**/*')):
    if path.suffix not in ('.ts', '.tsx', '.mts', '.cts') or not path.is_file():
        continue
    rel = path.as_posix()
    if rel.startswith(ALLOWED):
        continue
    text = path.read_text(errors='replace')
    for match in imports.finditer(text):
        line = text.count('\n', 0, match.start()) + 1
        problems.append(f'{rel}:{line}: imports {match.group(1)} outside the data layer')
    for match in d1_named.finditer(text):
        line = text.count('\n', 0, match.start()) + 1
        problems.append(f'{rel}:{line}: imports D1Database outside the data layer')
    for match in raw_d1.finditer(text):
        line = text.count('\n', 0, match.start()) + 1
        problems.append(f'{rel}:{line}: raw D1 access (.DB.{match.group(1)}) outside the data layer')
if problems:
    print('✗ Data-layer isolation (STRUCT-2): DB access outside packages/api/src/queries/ (routes/services/extension call queries/, never Drizzle/D1):')
    print('\n'.join(problems))
    sys.exit(1)
PY
}
run_cheap_gate data-layer pathlist gate_data_layer

# --- API error contract (api-design.md API-1, RFC 9457) ----------------------------------
# Every Hono 4xx/5xx response goes through the shared problem() helper (packages/api/src/lib/
# problem.ts, application/problem+json). The scan is paren-balanced, so a status argument on its own
# line is still seen: c.json/text/body/html/newResponse(..., 4xx|5xx) whose call is not problem()'s
# own body, c.status(4xx|5xx), and new Response(..., { status: 4xx|5xx }) are RED anywhere in
# packages/api/src outside problem.ts and tests. Fail-closed: Hono as a dependency with no
# problem.ts is RED (an API without the helper cannot satisfy the contract). HTTPException is
# allowed: app.onError must map it through problem() (reviewed in the blueprint, canaried here).
gate_api_error_contract() {
  python3 - <<'PY'
import json, re, sys
from pathlib import Path

api = Path('packages/api')
manifest = api / 'package.json'
deps = {}
if manifest.exists():
    data = json.loads(manifest.read_text())
    deps = {**data.get('dependencies', {}), **data.get('devDependencies', {})}
if 'hono' not in deps:
    sys.exit(0)
helper = api / 'src/lib/problem.ts'
problems = []
if not helper.is_file() or 'problem' not in helper.read_text():
    problems.append('packages/api/src/lib/problem.ts: missing — the shared problem() helper is required (STACK.md, API error contract)')

ERROR_STATUS = re.compile(r'^\s*(4\d\d|5\d\d)\s*$')
CALL = re.compile(r'\b(?:c|ctx|context)\s*\.\s*(json|text|body|html|newResponse|status)\s*\(|\bnew\s+Response\s*\(')

def args_of(text, open_index):
    """Top-level comma-split arguments of the call whose '(' is at open_index."""
    depth, start, parts, i, quote = 0, open_index + 1, [], open_index, None
    while i < len(text):
        ch = text[i]
        if quote:
            if ch == '\\':
                i += 2
                continue
            if ch == quote:
                quote = None
        elif ch in '\'"`':
            quote = ch
        elif ch in '([{':
            depth += 1
        elif ch in ')]}':
            depth -= 1
            if depth == 0:
                parts.append(text[start:i])
                return parts
        elif ch == ',' and depth == 1:
            parts.append(text[start:i])
            start = i + 1
        i += 1
    return parts

for path in sorted((api / 'src').rglob('*.ts')) if (api / 'src').is_dir() else []:
    rel = path.as_posix()
    if path == helper or '/_tests/' in rel:
        continue
    text = path.read_text(errors='replace')
    for match in CALL.finditer(text):
        parts = [p.strip() for p in args_of(text, match.end() - 1)]
        method = match.group(1)
        bad = False
        if method == 'status':
            bad = bool(parts) and bool(ERROR_STATUS.match(parts[0]))
        elif method is None:  # new Response(body, init)
            bad = len(parts) >= 2 and re.search(r'\bstatus\s*:\s*(4\d\d|5\d\d)\b', parts[1]) is not None
        else:
            bad = len(parts) >= 2 and bool(ERROR_STATUS.match(parts[1]))
        if bad:
            line = text.count('\n', 0, match.start()) + 1
            problems.append(f'{rel}:{line}: 4xx/5xx response without the shared problem() helper')
if problems:
    print('✗ API error contract (RFC 9457): Hono responses with 4xx/5xx must use problem() (see STACK.md — API error contract):')
    print('\n'.join(problems))
    sys.exit(1)
PY
}
run_cheap_gate api-error-contract pathlist gate_api_error_contract

''')

sub("run_cheap_gate tsc tsc pnpm tsc --noEmit", """# Build mode over the root project references (packages/shared is composite; api/extension are
# noEmit leaves). tsc --noEmit at the root would check nothing: the root tsconfig has no files.
run_cheap_gate tsc tsc pnpm tsc -b""")
sub("run_cheap_gate madge pathlist pnpm madge --circular --extensions ts,tsx src",
"""# madge's API per package with the package's tsconfig path aliases and every workspace export
# resolved (.pandacorp/check-cycles.mjs); an unresolved local import is RED, never a silent skip.
run_cheap_gate madge pathlist node .pandacorp/check-cycles.mjs

# --- Migration drift (stack-b-workers-extension) — schema ↔ snapshot ↔ applied SQL, empty→N, N-1→N
run_cheap_gate migration-drift pathlist node .pandacorp/check-migrations.mjs

# --- Seed authorities parse against their registered Zod schemas (ADR seed files) ----------------
run_cheap_gate seed-validate pathlist node --import tsx .pandacorp/check-seeds.mjs

# --- MV3 manifest vs the reviewed permission policy (production build) -------------------------
gate_manifest() {
  pnpm --filter extension exec wxt build || return $?
  node .pandacorp/check-manifest.mjs
}
run_cheap_gate manifest pathlist gate_manifest

# --- Surface completeness (BL-0341 incremental landing) — pending surfaces are allowed while the
# build lands in waves and RED at build close-out (PANDACORP_REQUIRE_COMPLETE_SURFACES=1) and at
# phase: release; an invalid or stale pending declaration is always RED.
run_cheap_gate surfaces pathlist node --import tsx .pandacorp/check-surfaces.mjs""")

sub("""# `--report-all`: all 9 cheap gates above""", """# `--report-all`: all cheap gates above""")

# DB-clean: fingerprint persisted Wrangler state before any test runner.
sub("""# --- Behavior -----------------------------------------------------------------
# shellcheck disable=SC2086""", r'''# --- Wrangler state fingerprint (database-clean, DR-140 intent for D1) --------------------------
# Tests use per-test isolated in-memory storage (Workers pool) and the browser gates a throwaway
# state OUTSIDE the repository. Any change under packages/*/.wrangler/state during this run means a
# test or server read/wrote persisted development state: RED in database-clean below.
wrangler_state_fingerprint() {
  python3 - <<'PY'
import hashlib
from pathlib import Path
digest = hashlib.sha256()
for path in sorted(Path('.').glob('packages/*/.wrangler/state/**/*')):
    if path.is_file():
        stat = path.stat()
        digest.update(f'{path.as_posix()}\0{stat.st_size}\0{stat.st_mtime_ns}\n'.encode())
print(digest.hexdigest())
PY
}
WRANGLER_STATE_BEFORE=""
if gate_selected vitest || gate_selected playwright; then
  WRANGLER_STATE_BEFORE=$(wrangler_state_fingerprint)
fi

# --- Behavior -----------------------------------------------------------------
# shellcheck disable=SC2086''')

cut("# --- Browser gates (DR-055/056/074/075) — FAIL-CLOSED: a missing harness is RED ---",
    "# Same `set -e` hazard as vitest above: `|| PLAYWRIGHT_RC=$?`, not a bare call.",
'''# --- Browser gates (DR-055/056/074/075) for the MV3 extension — FAIL-CLOSED: a missing harness is RED ---
# ONE playwright invocation, ONE `wrangler dev` (fresh throwaway state, e2e/ext-server.mjs serve) for
# the whole layer. The e2e extension build is re-made on EVERY run (`ext-server.mjs build`: fresh
# loopback port + `wxt build --mode e2e`), so a stale build can never be what the gates judge.
# smoke = the extension loads and every declared host-page fixture mounts clean (no console error);
# shell = single mounts + the popup renders; visual = Shadow-DOM captures against the prototype via
# the design's oracle-states.json; responsive = the DECLARED desktop-only scope (RED on a mobile
# target). Hydration is N/A (no server-rendered forms) and the header scan is N/A for the extension
# (the API's headers are covered by its own route tests). `--since` (per-FRD) runs smoke + shell
# only (DR-106), the full run every spec.
gate_playwright() {
  [ -f playwright.config.ts ]     || { echo "✗ Browser gates missing: no playwright.config.ts (DR-055)."; return 1; }
  [ -f e2e/ext-server.mjs ]       || { echo "✗ Browser gates missing: no e2e/ext-server.mjs (extension build + wrangler dev)."; return 1; }
  [ -f e2e/_extension.ts ]        || { echo "✗ Browser gates missing: no e2e/_extension.ts (extension fixtures + host-page router)."; return 1; }
  [ -f e2e/routes.ts ]            || { echo "✗ Browser gates missing: no e2e/routes.ts (HOST_PAGES, POPUP, ORACLE)."; return 1; }
  [ -f e2e/smoke.spec.ts ]        || { echo "✗ Preview Smoke Gate missing (DR-055): add e2e/smoke.spec.ts — the extension loads and every host page mounts clean."; return 1; }
  [ -f e2e/visual.spec.ts ]       || { echo "✗ Visual-Fidelity Gate missing (DR-056): add e2e/visual.spec.ts — Shadow-DOM captures vs the prototype oracle."; return 1; }
  [ -f e2e/responsive.spec.ts ]   || { echo "✗ Responsive Gate missing (DR-074): add e2e/responsive.spec.ts — the declared desktop-only scope."; return 1; }
  [ -f e2e/shell.spec.ts ]        || { echo "✗ Shell-Presence Gate missing (DR-075): add e2e/shell.spec.ts — single mounts + popup render."; return 1; }
  node e2e/ext-server.mjs build || return $?
  if [ -n "$SINCE" ]; then
    pnpm exec playwright test ${PLAYWRIGHT_REPORTERS[@]+"${PLAYWRIGHT_REPORTERS[@]}"} e2e/smoke.spec.ts e2e/shell.spec.ts
  else
    pnpm exec playwright test ${PLAYWRIGHT_REPORTERS[@]+"${PLAYWRIGHT_REPORTERS[@]}"} e2e/
  fi
}
''')

cut("# --- Bless-provenance advisory (DR-080) — non-blocking -------------------------",
    "if [ \"$NIGHTLY_RED\" -eq 1 ]",
r'''# --- database-clean (DR-140 intent for D1, ADR test strategy) — no persisted Wrangler state ------
# Static: no Vitest config or test may opt into persisted Miniflare/Wrangler storage, and every
# Vitest config that uses cloudflareTest() wraps its options in pandacorpWorkersOptions() (the
# runtime guard in .pandacorp/vitest-policy.ts). Dynamic: packages/*/.wrangler/state is unchanged
# by this run (fingerprint taken before the first test runner).
gate_database_clean() {
  local after
  python3 - <<'PY' || return 1
import re, sys
from pathlib import Path
persist = re.compile(r'\b(persist|persistTo|d1Persist|kvPersist|r2Persist|cachePersist|durableObjectsPersist|workflowsPersist|defaultPersistRoot)\s*:|--persist-to|\.wrangler/state')
configs = [p for p in [*Path('.').glob('vitest.config.*'), *Path('packages').glob('*/vitest.config.*'), *Path('packages').glob('*/vitest.*.ts')] if p.is_file()]
tests = [p for p in Path('packages').glob('*/test/**/*') if p.is_file()] + [p for p in Path('packages').glob('*/src/**/_tests/**/*') if p.is_file()]
problems = []
for path in configs + tests:
    text = path.read_text(errors='replace')
    for match in persist.finditer(text):
        line = text.count('\n', 0, match.start()) + 1
        problems.append(f'{path.as_posix()}:{line}: persisted Wrangler/Miniflare state ({match.group(0).strip()})')
for path in configs:
    text = path.read_text(errors='replace')
    if 'cloudflareTest(' in text and 'pandacorpWorkersOptions(' not in text:
        problems.append(f'{path.as_posix()}: cloudflareTest() options must be wrapped in pandacorpWorkersOptions() (.pandacorp/vitest-policy.ts)')
if problems:
    print('✗ database-clean: tests must use per-test isolated in-memory D1/DO storage, never persisted state:')
    print('\n'.join(problems))
    sys.exit(1)
PY
  after=$(wrangler_state_fingerprint)
  if [ "$after" != "$WRANGLER_STATE_BEFORE" ]; then
    echo "✗ database-clean: packages/*/.wrangler/state changed during this run — a test or the browser gate used persisted development state."
    return 1
  fi
  echo "✓ database-clean: no persisted Wrangler state used"
}
if gate_selected vitest || gate_selected playwright; then
  DB_CLEAN_RC=0
  run_gate database-clean pathlist gate_database_clean || DB_CLEAN_RC=$?
  if [ "$DB_CLEAN_RC" -ne 0 ]; then
    write_gate_report "$DB_CLEAN_RC"
    exit "$DB_CLEAN_RC"
  fi
fi

''')

for gone in ("prod-server.mjs", "next typegen", "@prisma/client", "src/app/api"):
    for line in s.splitlines():
        if gone in line:
            raise SystemExit(f"stack-A residue left ({gone}): {line}")
open(dst, "w").write(s)
print("verify.sh written:", len(s.splitlines()), "lines")
