#!/usr/bin/env bash
# Pandacorp DR-045 preflight drift gate (BL-0042; canonicalizes the near-copy preflight
# blocks that PROMPT-7/audit-20 flagged as sweep-decay — divergent copies mean a future
# change to the preflight lands in some carriers but not others).
#
# WHAT THIS GUARDS
# The DR-045 preflight callout in the change-family skills carries two SAFETY-CRITICAL
# invariant spans that MUST stay byte-identical across every carrier. This script is the
# canonical HOME of those spans (the single source of truth) AND the RED-on-drift check.
#
#   A1 — marker check + adopt/spec routing (the fail-closed "is this a factory project?"
#        gate). Byte-identical in: new-version, release.
#        `sync` is the ONE documented variance: it prepends a *modo fábrica* branch
#        (route hand-edits under plugin/ or factory/ to /pandacorp:learn), so its
#        marker-routing text legitimately differs — A1 is NOT asserted for sync (BL-0042
#        "sync's variant adds a justified modo-fábrica branch").
#
#   A2 — upgrade-if-behind + the active-build guard (never regenerate the engine/gates
#        under a live build; DR-048/DR-066). Byte-identical in all carriers:
#        new-version, sync, release.
#
# Since plugin 11.0.0, bug and iterate are internal guidance for implement. Check their
# delegation and implement's ownership guard in place of the retired standalone preambles.
#
# Architecture is a pre-build phase skill and adopt has its own idempotence flow.
#
# EXIT: 0 = every asserted invariant present byte-identical in every carrier.
#       1 = drift (a carrier is missing an invariant span, verbatim) OR a carrier file is
#           missing/unreadable (FAIL-CLOSED — a missing carrier is never a silent pass).
#
# Usage: bash plugin/scripts/check-preflight-drift.sh [repo-root]

set -u

ROOT="${1:-$PWD}"
ROOT=$(git -C "$ROOT" rev-parse --show-toplevel 2>/dev/null || echo "$ROOT")
SKILLS="$ROOT/plugin/skills"
FRONTMATTER_PARSER="$(dirname "$0")/../runtime/build/card/yaml.mjs"

# ---- Canonical invariant spans ----
# Single-quoted heredoc delimiter → the body (backticks, $, apostrophes) is 100% literal.
# `read -r -d ''` (not command substitution) sidesteps the heredoc-in-$() parsing quirk.
# Each body is one line; strip the trailing newline the heredoc adds before matching.
IFS= read -r -d '' A1 <<'EOF'
so first confirm the Pandacorp marker: `.pandacorp/status.yaml` exists. If it's missing, STOP and tell the owner (in Spanish) that this folder isn't a factory project yet — `/pandacorp:adopt` brings an existing project in, `/pandacorp:spec` creates a new one.
EOF
A1="${A1%$'\n'}"

IFS= read -r -d '' A2 <<'EOF'
Then, if `overlay_version` in `.pandacorp/status.yaml` is behind the plugin's `OVERLAY_VERSION`, run `/pandacorp:upgrade` first (silent for compatible bumps, DR-048) — **but if a build is running (`bash "${CLAUDE_PLUGIN_ROOT}/scripts/check-build-liveness.sh" .pandacorp/status.yaml` returns `RUNNING`, including a fresh fenced lease; malformed leases fail closed) do NOT run `/pandacorp:upgrade` mid-build: it must never regenerate the engine/gates under a live build (its own active-build guard also refuses).**
EOF
A2="${A2%$'\n'}"

# Carriers per anchor.
A1_CARRIERS="new-version release"
A2_CARRIERS="new-version sync release"
IMPLEMENT_GUIDANCE="bug iterate"

drift=0

assert_anchor() {
  local skill="$1" name="$2" anchor="$3"
  local file="$SKILLS/$skill/SKILL.md"
  if [ ! -r "$file" ]; then
    echo "DRIFT: $skill/SKILL.md missing or unreadable (FAIL-CLOSED)" >&2
    drift=1
    return
  fi
  if [[ $(<"$file") != *"$anchor"* ]]; then
    echo "DRIFT: $skill/SKILL.md is missing its $name contract" >&2
    drift=1
  fi
}

for s in $A1_CARRIERS; do assert_anchor "$s" "A1(marker-routing)" "$A1"; done
for s in $A2_CARRIERS; do assert_anchor "$s" "A2(upgrade+active-build-guard)" "$A2"; done

# Internal guidance requires a unique plain key with the boolean value false.
# Reject YAML outside the parser's subset so another reader cannot override it.
for s in $IMPLEMENT_GUIDANCE; do
  if ! node --input-type=module - "$FRONTMATTER_PARSER" "$SKILLS/$s/SKILL.md" <<'EOF'
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const [parser, skill] = process.argv.slice(2);
const { parseYamlSubset, splitFrontmatter } = await import(pathToFileURL(parser));
const frontmatter = splitFrontmatter(readFileSync(skill, 'utf8'))?.fm;
// Some YAML readers also treat these characters as line breaks.
if (frontmatter === undefined || /\r(?!\n)|[\u0085\u2028\u2029]/u.test(frontmatter)) process.exit(1);
// YAML token separators are ASCII. JS trim() can otherwise turn a string into a boolean.
const canonicalVisibility = /^user-invocable:[ \t]+false[ \t]*(?:[ \t]+#.*)?$/m;
const { data, errors, unsupported } = parseYamlSubset(frontmatter);
if (errors.length || unsupported.length || data['user-invocable'] !== false || !canonicalVisibility.test(frontmatter)) process.exit(1);
EOF
  then
    echo "DRIFT: $s/SKILL.md requires valid frontmatter with a unique, unquoted user-invocable: false" >&2
    drift=1
  fi
done

assert_anchor bug "implement delegation" 'Deliver the scoped fix under the goal and invariants of
[/pandacorp:implement](../implement/SKILL.md).'
assert_anchor iterate "implement delegation" 'Keep the documentation for the selected change consistent with the delivered
behavior under [/pandacorp:implement](../implement/SKILL.md).'
assert_anchor implement "live-session ownership guard" 'Claim ownership atomically and record the owning session ID. If another
  live session owns the run, stop and ask the owner in Spanish. Release ownership
  at a safe point before handing off.'

if [ "$drift" -ne 0 ]; then
  echo "" >&2
  echo "Preflight drift detected. Restore the named contract or update this check and its owning skills together (BL-0042)." >&2
  exit 1
fi

echo "preflight-drift: OK — A1 byte-identical across [$A1_CARRIERS]; A2 across [$A2_CARRIERS]; [$IMPLEMENT_GUIDANCE] delegate to implement with the live-session guard"
exit 0
