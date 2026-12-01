---
id: LESSON-0748
type: gotcha
domain: testing
tags: [vitest, cloudflare-workers, bail, pool, false-signal, flake]
context: running Vitest with `--bail` (or any cancel-on-first-failure mode, including DR-158's certification `bail=1` default) in a project that uses the Cloudflare Workers pool (`@cloudflare/vitest-plugin`)
trigger: use this when a Vitest run against the Cloudflare Workers pool reports only "Message sent to Worker before initialisation" with no real failing test name, or aborts under heavy parallel machine load with no failing assertion at all
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, 3 related notes, 2026-12-01): (1) vitest's `--bail`, when any test fails, triggers `cancelCurrentRun`, which crashes the Cloudflare Workers pool with 'Message sent to Worker before initialisation' and HIDES the real failing test's name/assertion; (2) the same cryptic message also appeared intermittently under heavy parallel machine load (several worktrees running `verify.sh` at once) with NO real failing assertion at all — a resource-contention false signal, not a code defect; (3) the practical workaround confirmed in both cases: rerun with `--no-bail`, or run vitest directly inside the affected package, to see the real result"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0725, LESSON-0480, LESSON-0614, LESSON-0760]
---

**Situation:** two distinct ways to get the exact same uninformative Vitest error, in a project using
`@cloudflare/vitest-plugin`'s Workers pool: (1) `vitest --bail` cancelling the run on the first real test
failure crashes the Workers pool itself (Vitest's `cancelCurrentRun` kills in-flight Worker-pool
processes mid-request), replacing the actual failing assertion with "Message sent to Worker before
initialisation"; (2) under heavy MACHINE-wide parallel load (several worktrees' `verify.sh` running
concurrently), the same message can appear even with no failing test at all — a resource-contention
artifact (consistent with LESSON-0480's "shared machine contention masquerades as regression" and
LESSON-0614's "machine-wide test lease hides queue wait in gate timing").

**Lesson:** on a stack using the Cloudflare Workers vitest pool, "Message sent to Worker before
initialisation" is NOT itself diagnostic — it can mean either a real test failure got swallowed by
`--bail`'s cancellation crashing the pool, or pure machine contention with no real failure underneath.
Trusting this message at face value (as a code defect, or as "flaky, ignore it") is wrong in both
directions. This directly conflicts with the factory's own certification default of `vitest bail=1`
(DR-158) for speed, which is exactly the setting that triggers failure mode (1) on this stack.

**Apply next time:** on a Cloudflare-Workers-pool project, when Vitest reports only "Message sent to
Worker before initialisation" with no real test name, immediately rerun that package's suite directly
(e.g. `pnpm --filter <pkg> exec vitest run`) or with `--no-bail`, rather than treating the message itself
as the failure — this reveals the actual failing assertion (if any) or confirms it was a transient
contention artifact. Flag this as a canonical-harness concern for `stack-b-workers-extension`'s own
`verify.sh`, since DR-158's `bail=1` certification default is exactly what triggers the pool crash.
