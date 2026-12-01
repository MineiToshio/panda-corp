---
id: BL-0346
type: bug
area: templates
title: "stack-b-workers-extension's verify.sh vitest --bail (DR-158 certification default) crashes the Cloudflare Workers pool, masking the real failing test"
status: open
severity: p1
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01; see LESSON-0748): vitest's `--bail`/cancel-on-failure behavior triggers `cancelCurrentRun`, which crashes the Cloudflare Workers vitest pool with 'Message sent to Worker before initialisation' instead of reporting the actual failing assertion; also observed intermittently under heavy parallel machine load with no real failure at all"
closes:
links: [BL-0339, BL-0340, BL-0341, LESSON-0748]
---

## Problem
DR-158 mandates `Vitest bail=1` as the certification default for `verify.sh` across every stack, for
speed (fail-fast). On `stack-b-workers-extension` (forked verbatim from stack A's `verify.sh` per
BL-0339), this default is actively HARMFUL: when any test fails under the Cloudflare Workers pool
(`@cloudflare/vitest-plugin`), Vitest's `cancelCurrentRun` (triggered by `--bail`) crashes the pool itself
mid-request, so the gate reports only `Message sent to Worker before initialisation` — hiding the actual
failing test's name and assertion. A developer/reviewer seeing this message cannot tell whether a real
test failed or the run was simply cancelled; worse, the SAME message can also appear under heavy parallel
machine-load contention with no real failure underneath at all (a false-positive-shaped false-negative).
BL-0339/0340/0341 shipped the canonical harness and fixed several real defects, but none of them addressed
this bail/pool interaction — it was not yet discovered until the harness's first real project use.

## Root cause
`stack-b-workers-extension/verify.sh` inherited stack A's `vitest ... --bail=1` invocation verbatim
(correctly, per DR-059 propagation), but stack A has no Cloudflare Workers pool — so the interaction
between Vitest's cancel-on-first-failure mechanism and the Workers pool's process-management model was
never exercised until a real Workers-pool project ran the gate. `--bail`'s cancellation tears down
in-flight Worker-pool processes abruptly, which the pool surfaces as an initialisation-ordering error
rather than a clean cancellation.

## Fix plan
In `plugin/templates/stack-b-workers-extension/verify.sh`, change the Vitest invocation for any package
using the Cloudflare Workers pool (`packages/api`, or wherever `@cloudflare/vitest-plugin` is configured)
to run WITHOUT `--bail` (or with a pool-aware alternative that does not trigger `cancelCurrentRun`),
while keeping `--bail=1` for packages that don't use the Workers pool (if any split is needed). If a
clean, non-crashing fail-fast equivalent exists for the Workers pool (check `@cloudflare/vitest-plugin`'s
current version for one), prefer that over simply dropping bail. Update `canary.sh` to add a negative
fixture proving: a genuinely failing test inside the Workers-pool package still surfaces its real name/
assertion in the gate output (not the crash message) and still fails the gate — so this fix doesn't
accidentally make the gate fail-open.

## Tests (prove the fix — TDD, RED → GREEN)
Extend `plugin/scripts/test-stack-b-workers-extension-harness.sh`: a deliberately-failing test inside the
Workers-pool package, run through the full `verify.sh`, must report ITS OWN name/assertion in the gate
output (RED-before: today it reports only the crash message) and the gate must still exit non-zero
(GREEN: fail-fast behavior preserved, just not via the pool-crashing bail path).

## Done when
- The harness test above passes; `verify.sh --canary` still reports 0 rotted gates.
- `STACK.md` documents the Workers-pool-specific bail handling and WHY it differs from the rest of the
  stack's `--bail=1` default; plugin/overlay versions bumped.

## Out of scope
- Changing DR-158's `bail=1` default for every OTHER stack (this is a `stack-b-workers-extension`-
  specific accommodation for a Cloudflare-Workers-pool incompatibility, not a factory-wide policy change).
