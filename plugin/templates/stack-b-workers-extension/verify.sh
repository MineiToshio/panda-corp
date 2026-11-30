#!/usr/bin/env bash
# Canonical MAXIMUM fail-closed gate (DR-059) for stack-b-workers-extension: a pnpm workspace with a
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
# the built extension (e2e/ext-server.mjs) instead of a Next production server.
# Every gate is fail-closed: a missing harness (smoke/visual) is RED, never a skip (DR-019/055/056).
# This script is ALWAYS strict — it never softens itself. The build engine drives it (`--since`
# per FRD, full at close-out). The PHASE-AWARENESS lives in the Stop hook (verify-before-stop.sh,
# DR-063): that wrapper skips THIS gate while a build is active so it doesn't block every turn;
# the engine keeps running this strictly. So: hook = phase-aware; verify.sh = always strict.
#
# WP-05 additions — SCOPE and DATA only, nothing here ever softens what counts as red:
#   `--report-all`: the 9 cheap sub-gates below (structure guard through madge) accumulate ALL
#   their failures before aborting, instead of stopping at the very first one. vitest and
#   Playwright fail fast by default; --no-bail (or PANDACORP_VERIFY_NO_BAIL=1) accumulates failures.
#   Without the flag, the cheap gates keep today's exact fail-fast behavior.
#   ALWAYS (every run, every mode, green or red, with or without `--report-all`) writes
#   `.pandacorp/run/gate-report.json` — a machine-readable verdict for Mission Control or any other
#   reader, so nobody has to scrape this script's human stdout. LESSON-0155: a stale report from a
#   previous run must never be read as this run's verdict, so it is deleted before anything runs.
#
# WP-08 additions — SCOPE only, nothing here ever softens what counts as red:
#   `--only=<subgate>[,<subgate>...]`: run ONLY the named sub-gates (names exactly as they appear in
#   the gate report: structure-guard data-layer api-error-contract doc-lint residual-ambiguity biome
#   tsc knip madge vitest playwright). An unknown name is FAIL-CLOSED — non-zero exit before any gate
#   runs, never a silent fallback to the full suite.
#   `--files=<path>[,<path>...]`: narrow the two file-addressable gates — biome runs on exactly those
#   paths, and vitest switches to `vitest related <paths>` (the tests those files affect). tsc, knip
#   and madge stay WHOLE-PROJECT by design: they are whole-program analyses whose whole value is
#   catching what a scoped run cannot see, and they are the cheap ones anyway (~2.5s/1.6s/3.1s).
#   EITHER flag stamps the report `"scope":"partial"`. That label is load-bearing: the build engine
#   REFUSES to promote a work order to VERIFIED or advance `last_green_sha` on a partial report, so a
#   scoped run can never be mistaken for a full green by a later reader. A scoped run writes nothing
#   but the report (which, being partial, is self-describing), so it leaves no other artifact behind.
#
# DR-146 additions — SCOPE, ORDER and PROVENANCE only, nothing here ever softens what counts as red:
#   `--affected`: iteration only; omit browser ONLY for proven data-only diffs (queries/worker).
#   UI, unknown paths or uncertain Git keep the browser. Always partial, never certification.
#   `--light`: the Stop hook's per-turn gate — every cheap static sub-gate (structure guard through
#   madge, whole project), NEVER Playwright and NEVER the whole vitest suite. Exclusive with `--only`.
#   `--tests=<test-file>[,...]`: vitest runs EXACTLY these test files (`vitest run <files>`), nothing
#   inferred. With `--light` it adds vitest to the light set. Both flags stamp `"scope":"partial"`.
#   Vitest always runs in a shuffled order with an explicit seed, printed before the run and recorded
#   as `vitest_seed` in gate-report.json; `PANDACORP_VITEST_SEED=<n>` replays that exact order.
#   Certified tree: a FULL run (no --since/--only/--files/--light/--tests) that exits 0 on a tree
#   that was clean when it started records that tree via `.pandacorp/green-stamp.sh`; every red exit
#   drops the stamp. merge-queue.sh and the Stop hook trust ONLY that stamp to skip a re-run.
set -euo pipefail
shopt -s inherit_errexit 2>/dev/null || true  # bash 4.4+; no-op on macOS' bash 3.2 (avoids "invalid shell option")

# DR-158: one verification owner per physical checkout, BEFORE touching reports/stamps/builds.
# The kernel releases this advisory lock after the owner and its children exit, including crashes.
# Keep the inode: unlinking a lock file would let a third owner lock a different inode.
if [ "${PANDACORP_VERIFY_OWNER_PID:-}" != "$$" ]; then
  exec python3 - "$0" "$@" <<'OWNERPY'
import fcntl
import os
from pathlib import Path
import sys

run = Path('.pandacorp/run')
run.mkdir(parents=True, exist_ok=True)
lock = os.open(run / 'verify.lock', os.O_RDWR | os.O_CREAT, 0o600)
try:
    fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
except BlockingIOError:
    owner = os.read(lock, 4096).decode(errors='replace').strip() or 'initializing'
    print(f'verify: verification owner busy in {Path.cwd()}: {owner}; wait for it to exit, then retry (exit 75; no project verdict)', file=sys.stderr)
    sys.exit(75)
os.ftruncate(lock, 0)
os.write(lock, f'pid={os.getpid()} checkout={Path.cwd()}'.encode())
os.dup2(lock, 9, inheritable=True)
if lock != 9:
    os.close(lock)
os.environ['PANDACORP_VERIFY_OWNER_PID'] = str(os.getpid())
os.execvp('bash', ['bash', *sys.argv[1:]])
OWNERPY
fi

# --- Optional scope: `verify.sh --since <sha>` (the fast per-FRD gate) ----------
# Runs only the vitest tests CHANGED since <sha>; biome/tsc/knip/madge stay global
# (fast enough, and they scale). ALSO scopes the browser layer (DR-106): in --since mode
# only smoke + shell run (correctness + gross structure — exactly what the DR-072 gate may
# block on); visual + responsive belong to the FULL unscoped suite at close-out + the
# end-of-build Visual QA pass (fidelity is ADVISORY at the per-FRD gate, never a block).
# Before DR-106 every FRD gate ran the WHOLE serialized e2e suite (workers:1) — the single
# biggest wall-clock cost of a build (11 gates x full Playwright in the personal-page-v2 run).
AFFECTED=0
AFFECTED_BASE="origin/main"
for _affected_arg in "$@"; do
  [ "$_affected_arg" != "--affected" ] || AFFECTED=1
done
SINCE=""
if [ "${1:-}" = "--since" ] && [ -n "${2:-}" ]; then SINCE="$2"; fi
# In affected mode --since is the diff base (any argument position); all OTHER gates stay full.
# Without --affected, preserve the legacy positional --since behavior and command lines exactly.
if [ "$AFFECTED" -eq 1 ]; then
  _affected_expect=0
  for _affected_arg in "$@"; do
    if [ "$_affected_expect" -eq 1 ]; then
      AFFECTED_BASE="$_affected_arg"
      _affected_expect=0
    elif [ "$_affected_arg" = "--since" ]; then
      AFFECTED_BASE=""  # Missing/invalid ref makes the classifier retain the full browser layer.
      _affected_expect=1
    fi
  done
  SINCE=""
fi
# D11: --since is ONLY recognised at position $1 (above) — anywhere else it silently no-ops
# (REV2-H characterised this; the engine's own contract already never emits it elsewhere). Warn so a
# caller sees why the run went unscoped instead of just noticing scope isn't "since" later.
if [ "$AFFECTED" -eq 0 ] && [ "${1:-}" != "--since" ]; then
  for _wp11_arg in "$@"; do
    if [ "$_wp11_arg" = "--since" ]; then
      echo "⚠ --since ignored: it must be the first argument"
      echo "⚠ --since ignored: it must be the first argument"
      break
    fi
  done
fi

# --- Gate-report scaffolding (WP-05) — the stale-report DELETE runs before ANY branch below,
# including --canary (REV-C/LESSON-0155): a report left by a PREVIOUS verify run must never survive
# to be misread as a canary/current run's verdict. Only the mkdir/rm belong here — the rest of the
# report machinery (timestamps, fragments dir, the trap) stays below, after the --canary early exit,
# since --canary never generates a gate-report.json of its own (see that block's comment).
REPORT_DIR=".pandacorp/run"
REPORT_FILE="$REPORT_DIR/gate-report.json"
mkdir -p "$REPORT_DIR"
rm -f "$REPORT_FILE" "$REPORT_DIR/stamp-record-result.json"

# DR-159: inventory drift is advisory; selection remains serial + both platforms.
# Opt in independently on each axis by keeping its project-owned inventory.
python3 - <<'INVENTORYPY'
import json
from pathlib import Path
import re

root = Path('e2e')
specs = sorted(p.relative_to(root).as_posix() for p in root.rglob('*')
               if p.is_file() and re.search(r'\.(spec|test)\.[cm]?[jt]sx?$', p.name))
def load(name):
    return json.loads((root / name).read_text())
def warn(message):
    print('WARN DR-159: ' + message)
if any((root / name).exists() for name in ['parallel-safe.json', 'isolated-specs.json', 'serial-specs.json']):
    try:
        safe = load('parallel-safe.json') if (root / 'parallel-safe.json').exists() else []
        serial = load('serial-specs.json') if (root / 'serial-specs.json').exists() else {}
        isolated = load('isolated-specs.json') if (root / 'isolated-specs.json').exists() else {}
        if (not isinstance(safe, list) or any(not isinstance(x, str) for x in safe)
                or not isinstance(serial, dict) or not isinstance(isolated, dict)
                or any(not isinstance(v, str) or not v.strip() for v in [*serial.values(), *isolated.values()])):
            raise ValueError('expected parallel array and serial/isolated {spec: reason} objects')
        missing = sorted(set(specs) - set(safe) - set(serial) - set(isolated))
        if missing:
            warn('unclassified parallel/serial specs (kept serial):\n  ' + '\n  '.join(missing)
                 + '\n  Review transitive writes; update parallel-safe.json, isolated-specs.json or serial-specs.json with reasons.')
        overlap = sorted((set(safe) & set(serial)) | (set(safe) & set(isolated)) | (set(serial) & set(isolated)))
        if overlap:
            warn('conflicting parallel/serial classifications: ' + ', '.join(overlap))
        stale = sorted((set(safe) | set(serial) | set(isolated)) - set(specs))
        if stale:
            warn('stale parallel/serial entries: ' + ', '.join(stale))
    except (OSError, ValueError, TypeError) as error:
        warn('cannot audit parallel/serial inventory: ' + str(error))
if (root / 'mobile-specs.json').exists():
    try:
        mobile = load('mobile-specs.json')
        included, excluded = mobile['include'], mobile['desktopOnly']
        if (not isinstance(included, list) or not isinstance(excluded, list)
                or any(not isinstance(x, str) for x in included + excluded)):
            raise ValueError('expected include/desktopOnly string arrays')
        missing = sorted(set(specs) - set(included) - set(excluded))
        if missing:
            warn('unclassified mobile specs (kept on both platforms):\n  ' + '\n  '.join(missing)
                 + '\n  Update mobile-specs.json and its review document with viewport evidence.')
    except (OSError, ValueError, TypeError, KeyError) as error:
        warn('cannot audit mobile inventory: ' + str(error))
INVENTORYPY

# --- Canary mode (DR-079): prove each fail-closed gate STILL goes RED on a broken input ---------
# `verify.sh --canary` runs the project's deliberately-broken fixtures through the gates and asserts
# each gate REJECTS its fixture — a gate that stays GREEN on a broken input has rotted (a renamed
# selector, a disabled rule, a swallowed exit code) and THAT is a RED. Invoked by /pandacorp:upgrade,
# never on a normal build. Vacuous until the fixtures + runner are installed (like doc-lint, DR-077),
# so it can never red-lock a normal run. UNTOUCHED by WP-05: canary.sh is its own standalone runner
# (it mirrors these checks directly against generated fixtures) — this script hands off to it before
# any of the report-all/gate-report GENERATION machinery below even runs, so `--canary` never produces
# a gate-report.json from THIS script (the "canary" value in the report's `scope` enum is reserved for
# canary.sh's own future use, not emitted here) — but the stale-report DELETE above already ran, so a
# canary run never leaves a PRIOR run's report readable as if it were canary's own verdict.
if [ "${1:-}" = "--canary" ]; then
  if [ -f .pandacorp/canary.sh ]; then exec bash .pandacorp/canary.sh; fi
  echo "✓ canary: no .pandacorp/canary.sh installed yet (DR-079 — vacuous pass)"; exit 0
fi

# --- Report-all mode (WP-05) ----------------------------------------------------------------
# Detected ANYWHERE in argv (order-independent), so it composes with `--since` in either order —
# `--since`'s own detection above is untouched, and this scan never changes what it resolves to.
# WP-08 rides the SAME scan for `--only` / `--files` (both the `--only=x,y` and the `--only x,y`
# spelling, so a plausible invocation can never be silently ignored and degrade to a full run).
NO_BAIL="${PANDACORP_VERIFY_NO_BAIL:-0}"
REPORT_ALL=0
NIGHTLY_RED=0
[ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ] || REPORT_ALL=1
DIAGNOSE_UNIT=0
ONLY_GATES=""
SCOPE_FILES=""
LIGHT=0
SCOPE_TESTS=""
_wp08_expect=""
for _wp05_arg in "$@"; do
  if [ -n "$_wp08_expect" ]; then
    case "$_wp08_expect" in
      only)  ONLY_GATES="$_wp05_arg" ;;
      files) SCOPE_FILES="$_wp05_arg" ;;
      tests) SCOPE_TESTS="$_wp05_arg" ;;
    esac
    _wp08_expect=""
    continue
  fi
  case "$_wp05_arg" in
    --report-all) REPORT_ALL=1 ;;
    --diagnose-unit) DIAGNOSE_UNIT=1; REPORT_ALL=1 ;;
    --no-bail) NO_BAIL=1 ;;
    --affected) AFFECTED=1 ;;
    --light)      LIGHT=1 ;;
    --only=*)     ONLY_GATES="${_wp05_arg#--only=}" ;;
    --files=*)    SCOPE_FILES="${_wp05_arg#--files=}" ;;
    --tests=*)    SCOPE_TESTS="${_wp05_arg#--tests=}" ;;
    --only)       _wp08_expect="only" ;;
    --files)      _wp08_expect="files" ;;
    --tests)      _wp08_expect="tests" ;;
  esac
done

# The `--files` list as a real argv array (bash 3.2 compatible). Kept EMPTY when the flag is absent,
# which is what every "unscoped behaves exactly as before" branch below tests against.
SCOPE_FILES_ARR=()
if [ -n "$SCOPE_FILES" ]; then
  _wp08_oldifs="$IFS"
  IFS=','
  for _wp08_f in $SCOPE_FILES; do
    if [ -n "$_wp08_f" ]; then SCOPE_FILES_ARR+=("$_wp08_f"); fi
  done
  IFS="$_wp08_oldifs"
fi
SCOPE_TESTS_ARR=()
if [ -n "$SCOPE_TESTS" ]; then
  _wp08_oldifs="$IFS"
  IFS=','
  for _wp08_f in $SCOPE_TESTS; do
    if [ -n "$_wp08_f" ]; then SCOPE_TESTS_ARR+=("$_wp08_f"); fi
  done
  IFS="$_wp08_oldifs"
fi

# The canonical sub-gate names — the SAME strings the gate report's `name` field carries, so the
# engine can feed a report's failing sub-gate straight back in as `--only=<name>`.
KNOWN_GATES="live-data-asserts structure-guard data-layer api-error-contract doc-lint residual-ambiguity biome tsc knip madge migration-drift seed-validate manifest surfaces vitest playwright"
# DR-146 `--light`: derived from KNOWN_GATES (one list, never a second hand-kept copy) — every cheap
# gate, vitest only for an explicit `--tests` list, never Playwright. `--only` would make the meaning
# of the run ambiguous, so the combination is refused below (fail-closed), never resolved silently.
# Diagnosis accumulates all static and unit failures, without changing Playwright's
# worker policy through PANDACORP_VERIFY_NO_BAIL. It can never certify a tree.
if [ "$DIAGNOSE_UNIT" -eq 1 ]; then
  [ -z "$ONLY_GATES$SCOPE_FILES$SCOPE_TESTS$SINCE" ] && [ "$LIGHT" -eq 0 ] && [ "$AFFECTED" -eq 0 ] || {
    echo 'verify: --diagnose-unit cannot be narrowed or combined with other scope flags' >&2; exit 2;
  }
  for _diagnose_gate in $KNOWN_GATES; do
    [ "$_diagnose_gate" = playwright ] || ONLY_GATES="$ONLY_GATES,$_diagnose_gate"
  done
  ONLY_GATES="${ONLY_GATES#,}"
fi
LIGHT_CONFLICT=0
if [ "$LIGHT" -eq 1 ]; then
  if [ -n "$ONLY_GATES" ]; then
    LIGHT_CONFLICT=1
  else
    for _dr146_g in $KNOWN_GATES; do
      case "$_dr146_g" in
        playwright|manifest) ;;
        vitest) [ "${#SCOPE_TESTS_ARR[@]}" -gt 0 ] && ONLY_GATES="$ONLY_GATES,vitest" ;;
        *) ONLY_GATES="$ONLY_GATES,$_dr146_g" ;;
      esac
    done
    ONLY_GATES="${ONLY_GATES#,}"
  fi
fi
gate_selected() {
  if [ -z "$ONLY_GATES" ]; then return 0; fi
  case ",$ONLY_GATES," in
    *",$1,"*) return 0 ;;
  esac
  return 1
}

# --- Gate-report scaffolding (WP-05) — ALWAYS-written `.pandacorp/run/gate-report.json` -------
# `.pandacorp/run/` is the existing gitignored runtime-scratch convention (see .pandacorp/run/
# lessons.md) — never committed, never conformance-checked, purely machine state for this run.
# REPORT_DIR/REPORT_FILE + the stale-report delete moved ABOVE the --canary branch (REV-C); only the
# timestamp/scope/fragments-dir setup for actually WRITING a fresh report lives here.
GATE_RUN_AT=$(python3 -c 'import datetime; print(datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"))' 2>/dev/null || date -u +%Y-%m-%dT%H:%M:%SZ)
GATE_SCOPE="full"
[ -n "$SINCE" ] && GATE_SCOPE="since"
# WP-08: `partial` outranks `since`. It is the WEAKEST claim this script can make about a run, and the
# engine's certification cage keys on exactly this value — so when both apply, report the weaker one.
[ -n "$ONLY_GATES$SCOPE_FILES$SCOPE_TESTS" ] && GATE_SCOPE="partial"
[ "$LIGHT" -eq 1 ] && GATE_SCOPE="partial"
[ "$AFFECTED" -eq 1 ] && GATE_SCOPE="partial"
# DR-158: the ONLY canonical path policy. fnmatchcase globs are repository-relative;
# '*' includes '/'. UI patterns win; everything outside DATA_ONLY is unknown => browser runs.
# A project may ADD UI globs in .pandacorp/verify-affected.json (never overwrite on upgrade).
# Git failures, invalid config and unusual paths all retain the browser gate.
# Nested projects normalize repo paths; a change outside the project is unknown, never ignored.
AFFECTED_SKIP=0
if [ "$AFFECTED" -eq 1 ]; then
  if python3 - "$AFFECTED_BASE" <<'PY'
import fnmatch
import json
import os
from pathlib import Path
import subprocess
import sys

UI = (
    'packages/extension/*', 'packages/shared/*', 'packages/api/src/routes/*',
    'packages/api/src/lib/*', 'packages/api/migrations/*', 'packages/api/wrangler.*',
    'e2e/*', 'playwright.config.*', 'docs/design/*',
    '*package.json', '*lock*', '*tsconfig*', 'pnpm-workspace.yaml',
    '*.tsx', '*.jsx', '*.css', '*.scss', '*.html', '*.svg',
)
DATA_ONLY = ('packages/api/src/queries/*.ts', 'packages/api/ops/*.ts', 'packages/api/seeds/*')

def git(*args, input=None):
    return subprocess.check_output(['git', *args], input=input, stderr=subprocess.DEVNULL)

def matches(path, patterns):
    return any(fnmatch.fnmatchcase(path, pattern) for pattern in patterns)

try:
    prefix = os.fsdecode(git('rev-parse', '--show-prefix')).strip()
    repo = os.fsdecode(git('rev-parse', '--show-toplevel')).strip()
    # Presence is enough: fsmonitor and clean filters can hide physical UI edits.
    # Exit 1 means absent; any other config error keeps the full suite.
    for pattern in (r'^core\.fsmonitor$', r'^filter\..*\.clean$'):
        result = subprocess.run(['git', 'config', '--get-regexp', pattern],
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        if result.returncode != 1:
            raise ValueError('configured monitor/filter or config query failure')
    # Ask Git to resolve attributes (including nested .gitattributes and info/attributes)
    # for every tracked/non-ignored untracked file, regardless of its apparent diff.
    files = git('ls-files', '--cached', '--others', '--exclude-standard', '-z')
    attrs = git('check-attr', '--all', '-z', '--stdin', input=files).split(b'\0')
    if attrs[-1] != b'' or (len(attrs) - 1) % 3:
        raise ValueError('invalid attribute response')
    if b'filter' in attrs[1::3]:
        raise ValueError('filter attribute makes working-tree changes uncertain')
    # Diff/status honor these index flags and can silently hide local UI edits.
    # -v lowercases assume-unchanged entries; S/s marks skip-worktree. Any such
    # entry invalidates path selection, even if its apparent path is data-only.
    for entry in git('-C', repo, 'ls-files', '-v', '-z').split(b'\0'):
        if entry and (entry[:1].islower() or entry[:1] == b'S'):
            raise ValueError('index flags can hide working-tree changes')
    ui = list(UI)
    config = Path('.pandacorp/verify-affected.json')
    if config.is_symlink():
        raise ValueError('symlinked config')
    if config.exists():
        extra = json.loads(config.read_text())
        if (not isinstance(extra, dict) or set(extra) != {'ui'}
                or not isinstance(extra['ui'], list)
                or any(not isinstance(p, str) or not p or p.startswith(('/', '-'))
                       or '..' in p.split('/') for p in extra['ui'])):
            raise ValueError('expected {"ui": ["repo-relative glob", ...]}')
        ui.extend(extra['ui'])
    base = git('rev-parse', '--verify', '--end-of-options', sys.argv[1] + '^{commit}').strip().decode('ascii')
    anchor = git('merge-base', base, 'HEAD').strip().decode('ascii')
    # A UI symlink can expose ANY data path (including newly added routes). Avoid
    # dependency/alias resolution entirely: any tracked symlink keeps the full suite.
    # Inspect BOTH trees plus the index so deleted, staged and dangling links count.
    # Gitlinks (submodules) can also hide arbitrary nested UI under a data-only path.
    entries = git('ls-tree', '-r', '-z', '--full-tree', anchor)
    entries += git('ls-tree', '-r', '-z', '--full-tree', 'HEAD')
    entries = b'\0'.join(entry for entry in entries.split(b'\0')
                         if b'\t' in entry and os.fsdecode(entry.split(b'\t', 1)[1]).startswith(prefix))
    entries += b'\0' + git('ls-files', '--stage', '-z')
    if any(entry.startswith((b'120000 ', b'160000 ')) for entry in entries.split(b'\0')):
        raise ValueError('tracked symlink/gitlink makes UI reachability uncertain')
    # --no-renames includes BOTH sides of renames. Union each Git layer separately:
    # a staged UI change restored only in the working tree must not cancel out of the diff.
    diff_options = ('--no-ext-diff', '--no-renames', '--ignore-submodules=none', '--name-only', '-z')
    paths = git('diff', *diff_options, anchor, 'HEAD', '--')
    paths += git('diff', *diff_options, '--cached', 'HEAD', '--')
    paths += git('diff', *diff_options, '--')
    paths += git('-C', repo, 'ls-files', '--others', '--exclude-standard', '-z')
    for raw in paths.split(b'\0'):
        if not raw:
            continue
        path = os.fsdecode(raw)
        if not path.startswith(prefix):
            raise ValueError('changed path outside nested project')
        path = path[len(prefix):]
        if (any(p.is_symlink() for p in (Path(path), *Path(path).parents))
                or matches(path, ui) or not matches(path, DATA_ONLY)
                or any(part in ('.', '..') for part in path.split('/'))):
            raise ValueError('UI or unknown path')
except (OSError, ValueError, subprocess.SubprocessError):
    sys.exit(1)  # No successful classification => run the original full browser layer.
sys.exit(0)
PY
  then
    AFFECTED_SKIP=1
    GATE_SCOPE="partial"  # Reuse the engine's unconditional no-VERIFIED/no-last_green cage.
    echo "↷ Playwright omitted by diff against $AFFECTED_BASE (scope: partial; not certification)"
  else
    echo "→ --affected: UI/unknown path or classification unavailable; retaining full browser gate"
  fi
fi

# BL-0147: stamp the commit this run verified so a LATER reader (the build engine's close-out/
# notify-end) can prove a report was produced for the EXACT commit it is about to re-verify, instead
# of trusting scope+green alone (which say nothing about WHICH commit). Best-effort — a fixture/non-
# git checkout (or a detached/rebasing tree mid-op) leaves it empty, never fails the gate over it.
GATE_SHA=$(git rev-parse HEAD 2>/dev/null || echo "")
# DR-146: the tree a FULL run is about to judge, captured BEFORE any gate and only when it is clean
# (green-stamp.sh owns what "clean" means). Empty = this run can never certify a tree.
STAMP_START_TREE=""

# DR-146: vitest order is always shuffled with an explicit seed so a red caused by test order can be
# replayed exactly. A malformed replay seed is an invocation error, never silently replaced.
VITEST_SEED="${PANDACORP_VITEST_SEED:-}"
VITEST_SEED_USED=""
if [ -z "$VITEST_SEED" ]; then
  VITEST_SEED=$(( ((RANDOM << 15) | RANDOM) + 1 ))
fi

GATE_FRAGMENTS_DIR=$(mktemp -d)
: > "$GATE_FRAGMENTS_DIR/fragments.jsonl"
HOST_SLOT_OWNED=""
# A full ad-hoc gate participates in the same host cap as the queue and the Node engine.
# Only an exact inherited token bypasses admission; a child never releases its caller's slot.
host_slot() {
  python3 - "$1" "$$" "$HOST_SLOT_OWNED" <<'SLOTPY'
import datetime
import json
import os
from pathlib import Path
import shutil
import sys
import time
import uuid

action, pid, owned = sys.argv[1:]
pid = int(pid)
def owner(slot):
    try:
        value = json.loads((slot / 'owner.json').read_text())
        return value if type(value.get('pid')) is int and value['pid'] > 0 else None
    except (OSError, ValueError, AttributeError):
        return None

def stale(slot):
    value = owner(slot)
    if value:
        try:
            os.kill(value['pid'], 0)
            return False
        except ProcessLookupError:
            return True
        except PermissionError:
            return False
    return time.time() - slot.stat().st_mtime > 60

def detach(slot, identity, allowed):
    tomb = slot.with_name(slot.name + '.tomb-' + str(uuid.uuid4()))
    try:
        current = slot.stat()
        if (current.st_dev, current.st_ino) != identity:
            return False
        slot.rename(tomb)
    except FileNotFoundError:
        return False
    current = tomb.stat()
    if (current.st_dev, current.st_ino) != identity or not allowed(tomb):
        # A re-taken/initializing directory is never ours to delete.
        if not slot.exists():
            tomb.rename(slot)
        return False
    shutil.rmtree(tomb)
    return True

# Same initialized-directory/unique-owner protocol as hostSlotMutex.mjs.
import contextlib
@contextlib.contextmanager
def admission_mutex(root, deadline=None):
    root = str(root)
    os.makedirs(root, exist_ok=True)
    token = uuid.uuid4().hex
    name = 'owner-%s-%s.json' % (os.getpid(), token)
    lock = os.path.join(root, '.admission.lock')
    staging = os.path.join(root, '.admission.new-%s-%s' % (os.getpid(), token))
    timeout = float(os.environ.get('PANDACORP_HOST_MUTEX_WAIT_S', '1'))
    if not 0 <= timeout <= 60: raise ValueError('invalid host mutex wait limit')
    if deadline is not None:
        timeout = min(timeout, max(0, deadline - time.monotonic()))
    started = time.monotonic()
    held = False
    def clear(directory):
        try: os.unlink(os.path.join(directory, name))
        except FileNotFoundError: pass
        try: os.rmdir(directory)
        except OSError as error:
            if error.errno not in (2, 17, 39, 66): raise
    try:
        os.mkdir(staging)
        with open(os.path.join(staging, name), 'x') as f:
            json.dump(dict(pid=os.getpid(), token=token), f)
        while True:
            try:
                os.rename(staging, lock)
                held = True
                break
            except OSError as error:
                if error.errno not in (17, 21, 39, 66): raise
            try: entries = os.listdir(lock)
            except FileNotFoundError: continue
            for entry in entries:
                parts = entry.split('-', 2)
                if len(parts) != 3 or parts[0] != 'owner' or not parts[1].isdigit() or not entry.endswith('.json'): continue
                try: os.kill(int(parts[1]), 0)
                except ProcessLookupError:
                    try: os.unlink(os.path.join(lock, entry))
                    except FileNotFoundError: pass
                except PermissionError: pass
            try: os.rmdir(lock)
            except OSError as error:
                if error.errno not in (2, 17, 39, 66): raise
            if time.monotonic() - started >= timeout: raise TimeoutError('host admission mutex busy')
            time.sleep(.01)
        yield
    finally:
        clear(lock if held else staging)

try:
    root = Path(os.environ.get('PANDACORP_HOST_DIR', str(Path.home() / '.pandacorp/host'))) / 'h-slots'
    if action == 'release':
        guard_root = Path(owned.rsplit('|', 1)[0]).parent if owned else root
        with admission_mutex(guard_root):
            if owned:
                name, token = owned.rsplit('|', 1)
                slot = Path(name)
                current = slot.stat()
                detach(slot, (current.st_dev, current.st_ino),
                       lambda target: (owner(target) or {}).get('token') == token)
            sys.exit(0)
    root.mkdir(parents=True, exist_ok=True)  # Any failure is RED, never optional admission.
    maximum = max(1, min(2, (os.cpu_count() or 1) // 4))
    timeout = float(os.environ.get('PANDACORP_HOST_SLOT_WAIT_S', '600'))
    if not 0 <= timeout < float('inf'):
        raise ValueError('invalid host slot wait limit')
    deadline = time.monotonic() + timeout
    while True:
        try:
            with admission_mutex(root, deadline):
                # Inherited validation competes for the same mutex as admission;
                # a busy mutex consumes the slot wait budget, not a gate verdict.
                inherited = os.environ.get('PANDACORP_HOST_SLOT_TOKEN', '')
                if '|' in inherited:
                    name, token = inherited.rsplit('|', 1)
                    if Path(name).parent.resolve() != root.resolve():
                        raise ValueError('inherited host slot root mismatch')
                    if token and Path(name).is_dir() and (owner(Path(name)) or {}).get('token') == token and not stale(Path(name)):
                        sys.exit(0)
                held = 0
                for index in range(maximum):
                    slot = root / ('slot-' + str(index))
                    for attempt in range(3):
                        try:
                            slot.mkdir()
                        except FileExistsError:
                            identity = slot.stat()
                            if not stale(slot):
                                held += 1
                                break
                            detach(slot, (identity.st_dev, identity.st_ino), stale)
                            continue
                        token = str(uuid.uuid4())
                        value = dict(pid=pid, kind='verify', project=str(Path.cwd()),
                                     at=datetime.datetime.now(datetime.timezone.utc).isoformat(), token=token)
                        # A publishing error leaves our newly created directory ownerless for the 60s grace.
                        temporary = slot / 'owner.json.tmp'
                        temporary.write_text(json.dumps(value) + '\n')
                        temporary.replace(slot / 'owner.json')
                        print(str(slot) + '|' + token)
                        sys.exit(0)
        except TimeoutError:
            held = maximum
        print(f'verify: waiting for host heavy-job slot; position {held + 1} ({held}/{maximum} held)', file=sys.stderr)
        if time.monotonic() >= deadline:
            raise TimeoutError('bounded host-slot wait expired')
        time.sleep(min(1, max(0, deadline - time.monotonic())))
except Exception as error:
    print('verify: environment not ready: host slot: ' + str(error), file=sys.stderr)
    sys.exit(16)
SLOTPY
}
cleanup_gate_report() {
  [ -z "$HOST_SLOT_OWNED" ] || host_slot release || true
  rm -rf "$GATE_FRAGMENTS_DIR"
}
trap cleanup_gate_report EXIT

# Portable millisecond clock. GNU `date +%s%N` gives nanoseconds; BSD `date` on older macOS does
# NOT expand `%N` (it prints a literal "N"), so detect that and fall back to python3, then perl,
# then whole-second precision as a last resort. (Verified: this machine's BSD `date` DOES expand
# %N — but the fleet includes older macOS where it doesn't, so the fallback chain stays.)
now_ms() {
  local raw
  raw=$(date +%s%N 2>/dev/null || true)
  case "$raw" in
    ''|*[!0-9]*) raw="" ;;
  esac
  if [ -n "$raw" ] && [ "${#raw}" -ge 19 ]; then
    echo $(( raw / 1000000 ))
    return
  fi
  if command -v python3 >/dev/null 2>&1; then
    python3 -c 'import time; print(int(time.time() * 1000))'
    return
  fi
  if command -v perl >/dev/null 2>&1; then
    perl -MTime::HiRes=time -e 'printf("%d\n", time() * 1000)'
    return
  fi
  echo $(( $(date +%s) * 1000 ))
}

# Parses one gate's captured output into `failures[]` with a minimal, tolerant parser matched to
# the tool's own output shape; NEVER emits an empty array on a red exit (falls back to the last 20
# captured lines as a single {"msg": ...} entry). Reads the log FILE (not argv) so failure text
# with quotes/backticks/`$`/newlines can never break shell quoting.
record_gate_result() {
  local name="$1" parser="$2" rc="$3" dur_ms="$4" log="$5"
  python3 - "$name" "$parser" "$rc" "$dur_ms" "$log" <<'PY' >> "$GATE_FRAGMENTS_DIR/fragments.jsonl"
import json
import re
import sys

name, parser, rc, dur_ms, log_path = sys.argv[1:6]
rc = int(rc)
dur_ms = int(dur_ms)

try:
    with open(log_path, "r", errors="replace") as fh:
        text = fh.read()
except OSError:
    text = ""

lines = text.splitlines()


def tail_fallback():
    tail = lines[-20:] if lines else []
    msg = "\n".join(tail).strip() or "(no output captured)"
    return [{"msg": msg}]


failures = []
if rc != 0:
    if parser == "tsc":
        # src/foo.ts(12,5): error TS2322: Type '"x"' is not assignable to type 'number'.
        pat = re.compile(r"^(?P<file>[^\s(][^():]*)\((?P<line>\d+),\d+\): error (?P<code>TS\d+): (?P<msg>.*)$")
        for ln in lines:
            m = pat.match(ln.strip())
            if m:
                failures.append({
                    "file": m.group("file"),
                    "line": int(m.group("line")),
                    "code": m.group("code"),
                    "msg": m.group("msg"),
                })
    elif parser == "biome":
        # src/foo.ts:12:3 lint/suspicious/noExplicitAny  ────  Unexpected any. Specify a different type.
        pat = re.compile(r"^(?P<file>[\w./-]+):(?P<line>\d+):(?P<col>\d+)\s+(?P<msg>.*)$")
        for ln in lines:
            m = pat.match(ln.strip())
            if m:
                failures.append({"file": m.group("file"), "line": int(m.group("line")), "msg": m.group("msg")})
    elif parser == "vitest":
        # " FAIL  src/foo/_tests/bar.test.ts > suite > test name" (also matches the "✗"/"×" markers)
        pat = re.compile(r"^\s*(?:FAIL|✗|×)\s+(?P<file>\S+\.test\.(?:ts|tsx|js|jsx))\b\s*(?P<msg>.*)$")
        for ln in lines:
            m = pat.match(ln)
            if m:
                failures.append({"file": m.group("file"), "msg": (m.group("msg") or "").strip() or "failed"})
    elif parser == "pathlist":
        # knip/madge/the internal (structure/data-layer/API/doc-lint/residual-ambiguity) gates: each
        # relevant line carries a source/doc path, possibly alongside other text (e.g. madge's
        # "1) src/a.ts > src/b.ts > src/a.ts" cycle chains) — extract the first path per line.
        path_re = re.compile(r"[\w./-]+\.(?:ts|tsx|js|jsx|mjs|cjs|json|md)")
        for ln in lines:
            s = ln.strip()
            if not s:
                continue
            m = path_re.search(s)
            if m:
                failures.append({"file": m.group(0), "msg": s})
    # `playwright` (and anything that matched nothing above) falls through to the generic fallback.
    if not failures:
        failures = tail_fallback()

entry = {
    "name": name,
    "exit": rc,
    "duration_ms": dur_ms,
    "failures": failures,
}
print(json.dumps(entry))
PY
}

# Runs one gate: `run_gate <name> <parser> <command...>`. Times it, streams its output live (the
# operator loses nothing) while also capturing it for parsing, and records one report fragment.
# Captures the COMMAND's own exit code via PIPESTATUS[0] (LESSON-0078: `$?` after a pipe reads
# `tee`'s exit, not the command's) — `set +e` around the pipeline so `set -e` can't abort before
# that capture happens.
run_gate() {
  local name="$1" parser="$2"; shift 2
  local log start_ms end_ms dur_ms rc
  log="$GATE_FRAGMENTS_DIR/log-$name.txt"
  start_ms=$(now_ms)
  set +e
  "$@" 2>&1 | tee "$log"
  rc="${PIPESTATUS[0]}"
  set -e
  end_ms=$(now_ms)
  dur_ms=$((end_ms - start_ms))
  record_gate_result "$name" "$parser" "$rc" "$dur_ms" "$log"
  return "$rc"
}

# Assembles the final report from every fragment recorded so far and writes it — called at EVERY
# exit point (success or any abort) so the file always reflects this run, never a stale one.
write_gate_report() {
  local green_exit="$1" green="false"
  [ "$green_exit" -eq 0 ] && green="true"
  # BL-0179: stamp the `--since` base sha (the anchor this scoped run certified FROM) as `since` —
  # provenance for a reader of the report. The engine's close-out reuse no longer accepts a since-scoped
  # report (canary E2 finding 7: last_green_sha is itself published from since-scoped runs, so a since
  # report never adds up to a full one). Empty (never written) on a `full`/`partial` run.
  python3 - "$GATE_RUN_AT" "$GATE_SCOPE" "$green" "$GATE_SHA" "$SINCE" "$GATE_FRAGMENTS_DIR/fragments.jsonl" "$REPORT_FILE" "$VITEST_SEED_USED" "$AFFECTED_SKIP" "$AFFECTED_BASE" <<'PY'
import json
import sys

at, scope, green_str, sha, since, frag_path, out_path, vitest_seed = sys.argv[1:9]
subgates = []
with open(frag_path, "r") as fh:
    for line in fh:
        line = line.strip()
        if line:
            subgates.append(json.loads(line))

report = {"at": at, "scope": scope, "green": green_str == "true", "sha": sha, "subgates": subgates}
if sys.argv[9] == "1":
    report["scope_reason"] = "affected-no-ui"
    report["browser"] = {"status": "omitted-by-diff", "base": sys.argv[10]}
if since:
    report["since"] = since
if vitest_seed:
    report["vitest_seed"] = int(vitest_seed)
# Recorded baseline is project-owned, reviewed and never auto-raised by a slow run.
# Only full runs are comparable; a partial command can have a different workload.
from pathlib import Path
import math
budget_path = Path('.pandacorp/gate-budget.json')
if scope == 'full' and budget_path.exists():
    warnings = []
    try:
        budget = json.loads(budget_path.read_text())
        margin = budget.get('margin', 0.25)
        minimum = budget.get('min_delta_ms', 1000)
        stages = budget.get('stages', {})
        def number(value):
            return type(value) in (int, float) and math.isfinite(value)
        if (not number(margin) or margin < 0 or not number(minimum) or minimum < 0
                or not isinstance(stages, dict)
                or any(not number(v) or v <= 0 for v in stages.values())):
            raise ValueError('expected positive stage milliseconds and non-negative margin/min_delta_ms')
        for gate in subgates:
            baseline = stages.get(gate['name'])
            actual = gate['duration_ms']
            if baseline and actual > baseline * (1 + margin) and actual - baseline >= minimum:
                warnings.append(f"{gate['name']}: {actual} ms > baseline {baseline} ms + {margin:.0%}")
    except (OSError, ValueError, TypeError, KeyError, AttributeError, OverflowError) as error:
        warnings.append('invalid gate-budget.json: ' + str(error))
    report['budget_warnings'] = warnings
    for warning in warnings:
        print('WARN DR-159 gate budget: ' + warning)
timings = []
for runner in ('vitest', 'playwright'):
    path = Path(frag_path).parent / (runner + '.json.tests.json')
    if path.exists(): timings.extend(json.loads(path.read_text()))
report['test_timings'] = timings
report['test_id_encoding'] = 'json-string-v1'
policy_warnings = []
for path in Path(frag_path).parent.glob('log-*-policy.txt'):
    policy_warnings.extend(line for line in path.read_text().splitlines() if line.startswith('WARN DR-159'))
if policy_warnings:
    report.setdefault('budget_warnings', []).extend(policy_warnings)
if __import__('os').environ.get('PANDACORP_DISABLE_TEST_EXCLUSIONS') == '1':
    report['certification'] = 'disabled-exclusions-nightly'
with open(out_path, "w") as fh:
    json.dump(report, fh, indent=2)
    fh.write("\n")
PY
  # DR-146 certified tree: only a FULL green that started on a clean tree may certify it (and
  # green-stamp.sh re-checks the tree is unchanged and still clean); ANY red drops the stamp so a
  # tree that just failed can never be skipped on the strength of an older green.
  # Record receipts preserve the ordinary gate verdict; the queue requires successful record.
  if [ -f .pandacorp/green-stamp.sh ]; then
    if [ "$green_exit" -ne 0 ]; then
      bash .pandacorp/green-stamp.sh invalidate || true
    elif [ "$GATE_SCOPE" = "full" ] && [ -n "$STAMP_START_TREE" ] && [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ]; then
      record_rc=0
      record_reason=$(bash .pandacorp/green-stamp.sh record "$STAMP_START_TREE" 2>&1) || record_rc=$?
      python3 - "$record_rc" "$record_reason" <<'RECORDPY'
import json, sys
with open('.pandacorp/run/stamp-record-result.json', 'w') as f:
    json.dump(dict(ok=sys.argv[1] == '0', reason=sys.argv[2]), f)
RECORDPY
      printf '%s\n' "$record_reason"
    elif [ "$GATE_SCOPE" = full ]; then
      printf '%s\n' '{"ok":false,"reason":"start fingerprint unavailable (dirty tree or invalid inputs)"}' > .pandacorp/run/stamp-record-result.json
    fi
  fi
}

# --- WP-08 `--only` validation — FAIL-CLOSED, before a single gate runs ------------------------
# A typo'd sub-gate name must never degrade into "run everything" (which a reader would then see as a
# full green) nor into "run nothing" (a vacuous green). It is a hard non-zero exit, and the report it
# leaves behind says green:false with the offending invocation recorded as its own sub-gate entry.
if [ -n "$ONLY_GATES" ]; then
  _wp08_bad=""
  _wp08_oldifs="$IFS"
  IFS=','
  for _wp08_g in $ONLY_GATES; do
    if [ -n "$_wp08_g" ]; then
      case " $KNOWN_GATES " in
        *" $_wp08_g "*) ;;
        *) _wp08_bad="$_wp08_bad $_wp08_g" ;;
      esac
    fi
  done
  IFS="$_wp08_oldifs"
  if [ -n "$_wp08_bad" ]; then
    _wp08_log="$GATE_FRAGMENTS_DIR/log-invocation.txt"
    {
      echo "✗ --only: unknown sub-gate name(s):$_wp08_bad"
      echo "   known sub-gates: $KNOWN_GATES"
    } | tee "$_wp08_log"
    record_gate_result invocation playwright 2 0 "$_wp08_log"
    write_gate_report 2
    exit 2
  fi
fi

# --- DR-146 `--light` / seed validation — FAIL-CLOSED, before a single gate runs ----------------
dr146_invocation_error() {
  local log="$GATE_FRAGMENTS_DIR/log-invocation.txt"
  echo "✗ $1" | tee "$log"
  record_gate_result invocation playwright 2 0 "$log"
  write_gate_report 2
  exit 2
}
case "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" in 0|1) ;; *) dr146_invocation_error "PANDACORP_DISABLE_TEST_EXCLUSIONS must be 0 or 1" ;; esac
if [ -f .pandacorp/test-exclusions.json ] && [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ]; then
  node .pandacorp/test-gate-policy.mjs validate . || dr146_invocation_error "invalid owner exclusions"
  # Run every test once; only exact authorized failures can be removed from the verdict.
  NO_BAIL=1
fi
case "$NO_BAIL" in 0|1) ;; *) dr146_invocation_error "PANDACORP_VERIFY_NO_BAIL must be 0 or 1" ;; esac
export PANDACORP_E2E_CERTIFICATION=1
export PANDACORP_VERIFY_NO_BAIL="$NO_BAIL"
if [ "$LIGHT_CONFLICT" -eq 1 ]; then
  dr146_invocation_error "--light and --only are exclusive (--light already names its sub-gates)"
fi
case "$VITEST_SEED" in
  ''|*[!0-9]*) dr146_invocation_error "PANDACORP_VITEST_SEED must be a positive integer, got '$VITEST_SEED'" ;;
esac

# --- D5 `--files` validation — FAIL-CLOSED, before a single gate runs --------------------------
# REV2-G: unlike --only, --files was forwarded VERBATIM into biome's/vitest's argv with no
# validation at all — a value shaped like a flag (`--files=--write`) turns a read-only biome CHECK
# into a project-wide `biome check --write` autofix. And a `..`-bearing path could escape the repo
# entirely. Reject BOTH before any gate runs, the same fail-closed shape as --only above.
# DR-146: `--tests` paths reach vitest's argv the same way, so they get the same two checks.
_dr146_paths=()
[ ${#SCOPE_FILES_ARR[@]} -gt 0 ] && _dr146_paths+=("${SCOPE_FILES_ARR[@]}")
[ ${#SCOPE_TESTS_ARR[@]} -gt 0 ] && _dr146_paths+=("${SCOPE_TESTS_ARR[@]}")
if [ ${#_dr146_paths[@]} -gt 0 ]; then
  _wp08_root=$(pwd -P)
  for _wp08_f in "${_dr146_paths[@]}"; do
    case "$_wp08_f" in
      -*)
        _wp08_log="$GATE_FRAGMENTS_DIR/log-invocation.txt"
        echo "✗ --files: path may not start with '-'" | tee "$_wp08_log"
        record_gate_result invocation playwright 2 0 "$_wp08_log"
        write_gate_report 2
        exit 2
        ;;
    esac
    case "$_wp08_f" in
      *..*)
        # A `..` segment is only a problem if it actually resolves OUTSIDE the repo root — a path
        # can legitimately contain `..` and still stay inside (e.g. `src/../src/lib/x.ts`).
        # Lexical resolution only (no filesystem I/O): the path need not exist yet.
        _wp08_resolved=$(python3 - "$_wp08_f" "$_wp08_root" <<'PY' 2>/dev/null
import os, sys
p, root = sys.argv[1:3]
ap = p if os.path.isabs(p) else os.path.join(root, p)
print(os.path.normpath(ap))
PY
) || _wp08_resolved=""
        case "$_wp08_resolved" in
          "$_wp08_root"|"$_wp08_root"/*) ;;
          *)
            _wp08_log="$GATE_FRAGMENTS_DIR/log-invocation.txt"
            echo "✗ --files: path escapes the repo: $_wp08_f" | tee "$_wp08_log"
            record_gate_result invocation playwright 2 0 "$_wp08_log"
            write_gate_report 2
            exit 2
            ;;
        esac
        ;;
    esac
  done
fi

# Runs one of the 9 CHEAP sub-gates. Without `--report-all`: aborts immediately on the first
# failure (byte-identical to the pre-WP-05 fail-fast behavior, just now also writing the report).
# With `--report-all`: keeps going so every cheap gate gets a chance to report its own failures;
# the caller aborts once, after all 9 have run, if any of them failed.
# WP-08: a gate `--only` did not name is skipped entirely — it contributes no fragment, so the report
# shows exactly what ran and nothing implies a gate passed when it never executed.
CHEAP_GATES_FAILED=0
LAST_CHEAP_RC=0
run_cheap_gate() {
  if ! gate_selected "$1"; then return 0; fi
  local rc=0
  run_gate "$@" || rc=$?
  if [ "$rc" -ne 0 ]; then
    CHEAP_GATES_FAILED=1
    LAST_CHEAP_RC="$rc"
    if [ "$REPORT_ALL" -ne 1 ]; then
      write_gate_report "$rc"
      exit "$rc"
    fi
  fi
}

# Admission and output normalization precede the start fingerprint and every gate.
if [ "$GATE_SCOPE" = "full" ] || [ "$DIAGNOSE_UNIT" -eq 1 ]; then
  _slot_rc=0
  HOST_SLOT_OWNED=$(host_slot acquire) || _slot_rc=$?
  if [ "$_slot_rc" -ne 0 ]; then write_gate_report "$_slot_rc"; exit "$_slot_rc"; fi
  [ -z "$HOST_SLOT_OWNED" ] || export PANDACORP_HOST_SLOT_TOKEN="$HOST_SLOT_OWNED"
  export PANDACORP_E2E_SNAPSHOTS=none
else
  export PANDACORP_E2E_SNAPSHOTS=missing
fi
if [ -f .pandacorp/green-stamp.sh ]; then
  _outputs_rc=0
  bash .pandacorp/green-stamp.sh clean-outputs || _outputs_rc=$?
  if [ "$_outputs_rc" -ne 0 ]; then write_gate_report "$_outputs_rc"; exit "$_outputs_rc"; fi
elif [ -e e2e/.run-outputs ] || [ -L e2e/.run-outputs ]; then
  dr146_invocation_error "e2e/.run-outputs requires green-stamp.sh for validated cleanup"
elif [ -d e2e/fixtures ]; then
  # Legacy overlays without the stamp helper still normalize empty fixture directories.
  find e2e/fixtures -depth -type d -empty -delete
fi
if [ "$GATE_SCOPE" = "full" ] && [ -f .pandacorp/green-stamp.sh ]; then
  STAMP_START_TREE=$(bash .pandacorp/green-stamp.sh start 2>/dev/null || true)
fi

# WXT type definitions (.wxt/, extended by packages/extension/tsconfig.json) are generated after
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

# --- Structure guard (file placement isn't lintable; DR-059) -------------------
# The workspace layout is part of the contract: packages/{api,extension,shared}/src must exist (a
# missing source root would make every source-scanning gate below pass vacuously). Fail if any
# unit/component test sits loose outside a _tests/ folder in any package source root.
PACKAGE_SRC_ROOTS="packages/api/src packages/extension/src packages/shared/src"
gate_structure_guard() {
  local stray missing="" root
  for root in $PACKAGE_SRC_ROOTS; do
    [ -d "$root" ] || missing="$missing  $root"$'\n'
  done
  if [ -n "$missing" ]; then
    echo "✗ workspace layout (ADR monorepo contract): missing package source root(s):"; printf '%s' "$missing"; return 1
  fi
  # shellcheck disable=SC2086
  stray=$(find $PACKAGE_SRC_ROOTS \( -name '*.test.ts' -o -name '*.test.tsx' -o -name '*.spec.ts' -o -name '*.spec.tsx' \) 2>/dev/null | grep -v '/_tests/' || true)
  if [ -n "$stray" ]; then
    echo "✗ tests must live in a _tests/ folder, not beside source:"; echo "$stray"; return 1
  fi
  return 0
}
run_cheap_gate structure-guard pathlist gate_structure_guard

# --- Behavior-test hygiene (DR-144): heuristic warning, semantic review blocks ---
gate_live_data_asserts() {
  # Keep failures local to this advisory scanner; other gates remain fail-closed.
  if ! python3 - <<'PY'
import fnmatch, os, re
from pathlib import Path
patterns = os.environ.get('PANDACORP_CURATED_DATA_GLOBS', 'docs/**/*.json,packages/*/seeds/**,**/seeds/*.json,**/*frozen*.json,**/*snapshot*.json').split(',')
excluded = {'node_modules', '.git', '.output', '.wxt', '.wrangler', 'dist', 'coverage', '.pandacorp', '.claude'}
def incomplete(error):
    print(f'WARNING live-data-asserts: analysis incomplete: {error}')

for root, dirs, files in os.walk('.', onerror=incomplete):
    dirs[:] = [d for d in dirs if d not in excluded]
    for name in files:
        if not re.search(r'\.(test|spec)\.[cm]?[jt]sx?$', name):
            continue
        path = Path(root) / name
        if 'src/test/' in path.as_posix():
            continue
        try:
            text = path.read_text(encoding='utf-8')
        except (OSError, UnicodeError) as error:
            incomplete(f'{path}: {error}')
            continue
        # Direct imports, require and readFile literals only; no claim of data-flow analysis.
        reads = re.findall(r'''(?:\bfrom\s*|\bimport\s*|\b(?:require|readFileSync|readFile)\s*\(\s*)['"]([^'"\n]+)['"]''', text)
        def curated(value):
            value = re.sub(r'^(?:\.\.?/)+', '', value)
            if value.startswith('src/test/'):
                return False
            return any(fnmatch.fnmatch(value, p.strip()) or fnmatch.fnmatch(value, p.strip().replace('**/', '')) for p in patterns if p.strip())
        if not any(curated(value) for value in reads):
            continue
        for assertion in re.finditer(r'\bexpect\s*\([\s\S]*?;', text):
            tail = text[assertion.end():].split('\n', 1)[0]
            lines = assertion.group().splitlines()
            if any(re.search(r'//\s*live-data-ok:\s*\S', line) for line in [*lines, tail]):
                continue
            # Ignore quoted strings/comments; numeric strings are not volume literals.
            code = re.sub(r'''(['"`])(?:\\.|(?!\1)[\s\S])*?\1|//[^\n]*|/\*[\s\S]*?\*/''', '', assertion.group())
            if any(int(n.replace('_', '')) >= 10 for n in re.findall(r'(?<![\w.])\d[\d_]*(?![\w.])', code)):
                line = text.count('\n', 0, assertion.start()) + 1
                print(f'{path}:{line}: WARNING live-data-asserts (DR-144): curated read + numeric assertion; use fixture/structural contracts or same-line // live-data-ok: <reason>')
PY
  then
    echo 'WARNING live-data-asserts: analysis incomplete: internal scanner failure; semantic review required'
  fi
  return 0
}
run_cheap_gate live-data-asserts pathlist gate_live_data_asserts


# --- Data-layer isolation (structure.md STRUCT-2) — DB access only in packages/api/src/queries/ -------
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

# --- Doc-structure lint (DR-077, greenfield fail-closed subset BL-0009) — frontmatter + stable-ID
# spine; vacuous if no docs ----
# Validates generated docs (FRD/PRD/work-orders) carry required frontmatter and that REQ->WO IDs
# resolve. ADVISORY on brownfield/adopted (created_via: adopt, or no provenance recorded) — reports
# drift and NEVER fails the gate, so it can't red-lock an adopted/partial-spine project. FAIL-CLOSED
# on greenfield (created_via: scaffold, set by /pandacorp:scaffold) for the structural subset only
# (missing frontmatter keys, a PRD without `type`) — a project born via scaffold is expected to carry
# a complete spine, so doc-lint.sh itself now exits non-zero and this call legitimately fails the
# gate. A project with no docs/ passes. The harness is new, so a missing script is a no-op (older
# overlays); /pandacorp:upgrade installs it. Drift is surfaced here, NOT tracked by a per-doc
# version stamp (DR-077).
gate_doc_lint() {
  if [ -f .pandacorp/doc-lint.sh ]; then
    bash .pandacorp/doc-lint.sh
    return $?
  fi
  return 0
}
run_cheap_gate doc-lint pathlist gate_doc_lint

# --- Residual-ambiguity gate (DR-100) — a [NEEDS CLARIFICATION] marker must never reach an ACTIVE doc ---
# Spec/blueprint authors mark an unresolved, build-changing question inline with `[NEEDS CLARIFICATION: …]`
# (distinct from a resolved `[ASSUMPTION: …]`). The readiness gate forbids it surviving into a live doc:
# if any file under docs/ carries the marker AND its frontmatter is `status: ACTIVE`, a question shipped
# into the build → RED. A DRAFT doc may still carry it (spec is still resolving it); no docs/ ⇒ vacuous pass.
gate_residual_ambiguity() {
  if [ -d docs ]; then
    local flagged=""
    while IFS= read -r f; do
      [ -n "$f" ] || continue
      if grep -Eq '^status:[[:space:]]*ACTIVE' <<<"$(head -n 25 "$f")"; then flagged="$flagged  $f"$'\n'; fi
    done < <(grep -rIl 'NEEDS CLARIFICATION' docs 2>/dev/null || true)
    if [ -n "$flagged" ]; then
      echo "✗ DR-100 readiness: unresolved [NEEDS CLARIFICATION] in ACTIVE docs (resolve → AC / business rule / [ASSUMPTION], or escalate):"
      printf '%s' "$flagged"; return 1
    fi
  fi
  return 0
}
run_cheap_gate residual-ambiguity pathlist gate_residual_ambiguity

# --- Lint + format (every warn is a hard gate; --error-on-warnings) ------------
# WP-08: `--files` narrows biome to exactly those paths (it is path-addressable and is the gate a
# mechanical repair agent re-runs most). Unscoped, the command line is byte-for-byte the old one.
if [ "${#SCOPE_FILES_ARR[@]}" -gt 0 ]; then
  run_cheap_gate biome biome pnpm biome check "${SCOPE_FILES_ARR[@]}" --error-on-warnings
else
  run_cheap_gate biome biome pnpm biome check . --error-on-warnings
fi

# --- Typing -------------------------------------------------------------------
# Build mode over the root project references (packages/shared is composite; api/extension are
# noEmit leaves). tsc --noEmit at the root would check nothing: the root tsconfig has no files.
run_cheap_gate tsc tsc pnpm tsc -b

# --- Dead code (fail-closed) --------------------------------------------------
run_cheap_gate knip pathlist pnpm knip

# --- Circular dependencies (fail-closed) --------------------------------------
# madge's API per package with the package's tsconfig path aliases and every workspace export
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
run_cheap_gate surfaces pathlist node --import tsx .pandacorp/check-surfaces.mjs

# `--report-all`: all cheap gates above have now run and reported independently — abort ONCE,
# here, with the aggregate verdict, instead of at the first one (vitest/Playwright never run on a
# cheap-gate red; there is nothing more the expensive layers would add to an already-red verdict).
if [ "$REPORT_ALL" -eq 1 ] && [ "$CHEAP_GATES_FAILED" -eq 1 ] && [ "$DIAGNOSE_UNIT" -ne 1 ] && [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ]; then
  write_gate_report "$LAST_CHEAP_RC"
  exit "$LAST_CHEAP_RC"
fi

# Outcomes are observations, never retries or exclusions. JSON reporters are enabled only
# for queue gates and diagnosis; ordinary scoped command lines retain their existing shape.
LEDGER=0
[ "$DIAGNOSE_UNIT" -ne 1 ] && [ -z "${PANDACORP_QUEUE_ATTEMPT:-}" ] && [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ] || LEDGER=1
VITEST_REPORTERS=(--reporter=dot)
PLAYWRIGHT_REPORTERS=()
if [ "$LEDGER" -eq 1 ] || { [ "$GATE_SCOPE" = full ] && [ -f .pandacorp/test-gate-policy.mjs ]; } || [ -f .pandacorp/test-exclusions.json ]; then
  VITEST_REPORTERS+=(--reporter=json "--outputFile=$GATE_FRAGMENTS_DIR/vitest.json")
  PLAYWRIGHT_REPORTERS=(--reporter=line,json)
  if [ -f .pandacorp/test-gate-policy.mjs ]; then
    VITEST_REPORTERS+=(--reporter=./.pandacorp/test-gate-policy.mjs)
    export PANDACORP_VITEST_ERRORS_FILE="$GATE_FRAGMENTS_DIR/vitest.json.errors.json"
  fi
  export PLAYWRIGHT_JSON_OUTPUT_FILE="$GATE_FRAGMENTS_DIR/playwright.json"
fi
# A diagnosis often precedes its repair commit. Never attribute different physical
# source content to HEAD's tree and manufacture a flaky suspect from a deterministic fix.
OUTCOMES_TREE=""
if [ "$LEDGER" -eq 1 ]; then
OUTCOMES_TREE=$(python3 - <<'TREEPY'
import hashlib, os, pathlib, stat, subprocess
root = pathlib.Path(subprocess.check_output(['git', 'rev-parse', '--show-toplevel'], text=True).strip())
def git(*args): return subprocess.check_output(['git', '-C', str(root), *args])
head = git('rev-parse', 'HEAD^{tree}').strip().decode()
hidden = any(line[:1] == b'S' or line[:1].islower() for line in git('ls-files', '-v').splitlines())
if not git('status', '--porcelain') and not hidden:
    print(head)
else:
    digest = hashlib.sha256()
    names = sorted(set(git('ls-files', '--cached', '--others', '--exclude-standard', '-z').split(b'\0')) - {b''})
    for name in names:
        path = root / os.fsdecode(name)
        digest.update(name + b'\0')
        try:
            mode = path.lstat().st_mode
            digest.update(str(stat.S_IFMT(mode) | (mode & 0o111)).encode() + b'\0')
            if path.is_symlink(): digest.update(os.fsencode(os.readlink(path)))
            elif path.is_file():
                with path.open('rb') as f:
                    for chunk in iter(lambda: f.read(1024 * 1024), b''): digest.update(chunk)
            elif path.is_dir(): digest.update(git('ls-tree', 'HEAD', '--', os.fsdecode(name)))
        except FileNotFoundError: digest.update(b'deleted')
        digest.update(b'\0')
    print(digest.hexdigest())
TREEPY
) || { echo 'verify: cannot fingerprint diagnosis tree' >&2; exit 2; }
fi
append_test_outcomes() {
  [ "$LEDGER" -eq 1 ] || return 0
  node --input-type=module - "$1" "$GATE_FRAGMENTS_DIR/$1.json" "$OUTCOMES_TREE" "$VITEST_SEED" <<'OUTCOMESJS' || { echo 'verify: WARNING test-outcomes ledger incomplete (reporter/append error)' >&2; [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" != 1 ] || NIGHTLY_RED=1; }
import {readFileSync,mkdirSync,openSync,writeSync,closeSync,realpathSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
const {reporterIdentities,TEST_ID_ENCODING}=await import(pathToFileURL(resolve('.pandacorp/test-gate-policy.mjs')));
const [runner,filename,tree,seed]=process.argv.slice(2);
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
const prefix=git('rev-parse','--show-prefix');
const symbolic=spawnSync('git',['symbolic-ref','--quiet','--short','refs/remotes/origin/HEAD'],{encoding:'utf8'}).stdout.trim();
const defaultBranch=symbolic.replace(/^origin\//,'') || 'main';
let checkout,main;
for(const line of git('worktree','list','--porcelain').split('\n')) {
  if(line.startsWith('worktree '))checkout=line.slice(9);
  else if(line==='branch refs/heads/'+defaultBranch)main=checkout;
}
if(!main)throw new Error('test outcomes require the main checkout');
const project=realpathSync(resolve(main,prefix)),report=JSON.parse(readFileSync(filename,'utf8')),rows=[];
const attempt=process.env.PANDACORP_QUEUE_ATTEMPT || randomUUID();
function add(test_id,status,worker,retry=0){
 if(!['passed','failed','skipped','pending','todo','disabled','timedOut','interrupted'].includes(status))throw new Error('unknown test status');
 status=({timedOut:'failed',interrupted:'failed',pending:'skipped',todo:'skipped',disabled:'skipped'})[status] ?? status;
 rows.push({v:1,ts:new Date().toISOString(),test_id,id_encoding:TEST_ID_ENCODING,status,tree,seed:Number(seed),worker:worker ?? null,project,attempt,runner,retry});
}
// Identity assignment is shared with JSON policy and the class reporter, including
// declaration ordinals. Multiple results remain observations of the SAME test id.
for(const {id,source:test} of reporterIdentities(runner,report,process.cwd())) {
 if(runner==='vitest')add(id,test.status,test.workerId);
 else for(const result of test.results)add(id,result.status,result.workerIndex,result.retry ?? 0);
}
const target=join(project,'.pandacorp/run/test-outcomes.jsonl');mkdirSync(join(project,'.pandacorp/run'),{recursive:true});
const fd=openSync(target,'a',0o600);
try{for(const row of rows){const data=Buffer.from(JSON.stringify(row)+'\n');if(writeSync(fd,data)!==data.length)throw new Error('short ledger append');}}finally{closeSync(fd);}
OUTCOMESJS
}

# Full reporter data is persisted with the report for reviewed baseline refreshes.
# Keep Bash 3.2 arrays/arguments; no GNU timeout/date or process-substitution serialization.
evaluate_test_policy() {
  local runner="$1" original="$2" rc=0 empty_policy=""
  if [ "$GATE_SCOPE" != full ] && [ ! -f .pandacorp/test-exclusions.json ]; then return "$original"; fi
  if [ ! -f .pandacorp/test-gate-policy.mjs ]; then
    if [ -f .pandacorp/test-exclusions.json ] || { [ -f .pandacorp/gate-budget.json ] && grep -q '"schemaVersion"' .pandacorp/gate-budget.json; }; then
      echo 'verify: policy helper missing; upgrade overlay' >&2; return 1
    fi
    echo 'WARN DR-159: missing gate-budget.json / policy helper (upgrade overlay)'
    return "$original"
  fi
  # Match exactly the two commands below that deliberately pass --passWithNoTests.
  # --only/--since/--affected alone never authorize an empty inventory.
  if [ "$runner" = vitest ] && [ "$original" -eq 0 ] && [ "$GATE_SCOPE" = partial ] &&
     { [ "${#SCOPE_TESTS_ARR[@]}" -gt 0 ] || [ "${#SCOPE_FILES_ARR[@]}" -gt 0 ]; }; then
    empty_policy="--allow-empty-partial"
  fi
  PANDACORP_GATE_FULL="$([ "$GATE_SCOPE" = full ] && echo 1 || echo 0)" node .pandacorp/test-gate-policy.mjs evaluate . "$runner" "$GATE_FRAGMENTS_DIR/$runner.json" "$original" "$empty_policy" 2>&1 | tee "$GATE_FRAGMENTS_DIR/log-$runner-policy.txt" || rc=$?
  if [ "$rc" -ne 0 ]; then
    record_gate_result "$runner-policy" plain "$rc" 0 "$GATE_FRAGMENTS_DIR/log-$runner-policy.txt"
  fi
  if [ "$rc" -eq 0 ] && [ "$original" -ne 0 ]; then
    python3 - "$GATE_FRAGMENTS_DIR/fragments.jsonl" "$runner" <<'EXCLUDEPY'
import json, pathlib, sys
p=pathlib.Path(sys.argv[1]); rows=list(map(json.loads,p.read_text().splitlines()))
for row in rows:
    if row['name']==sys.argv[2]:
        row['observed_exit']=row['exit']; row['exit']=0; row['owner_exclusions_applied']=True
p.write_text(''.join(json.dumps(row)+'\n' for row in rows))
EXCLUDEPY
  fi
  return "$rc"
}

# --- Wrangler state fingerprint (database-clean, DR-140 intent for D1) --------------------------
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
# shellcheck disable=SC2086
# `|| VITEST_RC=$?` (not a bare call + `$?` on the next line): under `set -e` a plain non-zero
# command exits the script IMMEDIATELY, before a following `VITEST_RC=$?` would ever run — that
# would skip write_gate_report entirely on a vitest failure. The `||` keeps this on the safe side
# of errexit (same reasoning as run_gate's own PIPESTATUS capture just above).
#
# WP-08 `--files`: switch to `vitest related <paths>` — the tests those source files actually affect.
# VERIFIED against mission-control's installed vitest 4.1.9: `vitest run --related <files>` is NOT a
# valid option there (CACError: Unknown option `--related`); the supported spelling is the `related`
# SUBCOMMAND, which narrowed 435 discovered test files to the 4 that import src/lib/slug.ts.
# `--passWithNoTests` is deliberate: a file with no related test must not red a SCOPED run (it is not
# a failure signal, and the scoped run's `partial` report can never certify anything on its own — the
# whole-project re-gate remains the only oracle that certifies).
#
# DR-146 `--tests`: exactly the named test files (`vitest run <files>`), never a module-graph guess
# (`related` transforms the whole graph and widens to every spec when a config/package.json is
# named). The shuffled order + explicit seed apply to every vitest mode.
if gate_selected vitest; then
VITEST_RC=0
VITEST_SEED_USED="$VITEST_SEED"
VITEST_ORDER=("--bail=$(( (1 - NO_BAIL) * (1 - DIAGNOSE_UNIT) ))" --sequence.shuffle "--sequence.seed=$VITEST_SEED")
echo "vitest order: shuffled with seed $VITEST_SEED — replay this exact order: PANDACORP_VITEST_SEED=$VITEST_SEED bash .pandacorp/verify.sh $* (vitest alone: PANDACORP_VITEST_SEED=$VITEST_SEED bash .pandacorp/verify.sh --only=vitest)"
if [ "${#SCOPE_TESTS_ARR[@]}" -gt 0 ]; then
  run_gate vitest vitest pnpm vitest run "${SCOPE_TESTS_ARR[@]}" "${VITEST_REPORTERS[@]}" --passWithNoTests "${VITEST_ORDER[@]}" || VITEST_RC=$?
elif [ "${#SCOPE_FILES_ARR[@]}" -gt 0 ]; then
  run_gate vitest vitest pnpm vitest related "${SCOPE_FILES_ARR[@]}" --run "${VITEST_REPORTERS[@]}" --passWithNoTests "${VITEST_ORDER[@]}" || VITEST_RC=$?
else
  run_gate vitest vitest pnpm vitest run "${VITEST_REPORTERS[@]}" ${SINCE:+--changed "$SINCE"} "${VITEST_ORDER[@]}" || VITEST_RC=$?
fi
append_test_outcomes vitest
if ! evaluate_test_policy vitest "$VITEST_RC"; then
  if [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" = 1 ]; then NIGHTLY_RED=1;
  else
    # Preserve runner/infrastructure exit identity; a new policy-only red uses exit 1.
    [ "$VITEST_RC" -ne 0 ] || VITEST_RC=1
    write_gate_report "$VITEST_RC"; exit "$VITEST_RC"
  fi
fi
fi

# --- Browser gates (DR-055/056/074/075) for the MV3 extension — FAIL-CLOSED: a missing harness is RED ---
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
# Same `set -e` hazard as vitest above: `|| PLAYWRIGHT_RC=$?`, not a bare call.
# WP-08: the browser layer is NOT file-scopable (`--files` does not touch it) — it is only ever
# skipped wholesale by an `--only` that does not name it.
if gate_selected playwright && [ "$AFFECTED_SKIP" -eq 0 ]; then
PLAYWRIGHT_RC=0
run_gate playwright playwright gate_playwright || PLAYWRIGHT_RC=$?
append_test_outcomes playwright
if ! evaluate_test_policy playwright "$PLAYWRIGHT_RC"; then
  if [ "$GATE_SCOPE" = full ] && grep -Eiq "(snapshot.*(doesn't exist|does not exist|missing)|missing.*snapshot|no snapshot)" "$GATE_FRAGMENTS_DIR/log-playwright.txt"; then
    echo "baseline not blessed — bless it at the feature gate (DR-080), commit it, re-queue"
  fi
  if [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" = 1 ]; then NIGHTLY_RED=1;
  else
    # Same precedence as Vitest: policy rejection must not erase the runner's exit.
    [ "$PLAYWRIGHT_RC" -ne 0 ] || PLAYWRIGHT_RC=1
    write_gate_report "$PLAYWRIGHT_RC"; exit "$PLAYWRIGHT_RC"
  fi
fi

fi

# --- database-clean (DR-140 intent for D1, ADR test strategy) — no persisted Wrangler state ------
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

if [ "$NIGHTLY_RED" -eq 1 ] || { [ "${PANDACORP_DISABLE_TEST_EXCLUSIONS:-0}" = 1 ] && [ "$CHEAP_GATES_FAILED" -eq 1 ]; }; then
  write_gate_report 1; exit 1
fi
if [ "$DIAGNOSE_UNIT" -eq 1 ] && [ "$CHEAP_GATES_FAILED" -eq 1 ]; then
  write_gate_report "$LAST_CHEAP_RC"
  exit "$LAST_CHEAP_RC"
fi
write_gate_report 0
exit 0
