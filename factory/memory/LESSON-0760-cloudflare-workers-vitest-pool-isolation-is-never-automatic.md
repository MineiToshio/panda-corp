---
id: LESSON-0760
type: pattern
domain: testing
tags: [cloudflare-workers, vitest-plugin, test-isolation, reflection, synthesis]
context: designing or debugging a test suite that runs against `@cloudflare/vitest-plugin`'s simulated Workers pool (D1/storage, isolate-cached SDK clients, or any mode that cancels the run on first failure)
trigger: use this when setting up a NEW `@cloudflare/vitest-plugin`-based test suite, or when a Workers-pool suite shows unexplained cross-test state leakage, order-dependent flakes, or a cryptic pool crash instead of a real failing assertion
source: "librarian reflection, 2026-12-01 review sweep — synthesized from 3 same-stack lessons captured in panda-libre's first harvest (stack-b-workers-extension, the factory's first Cloudflare-Workers project): LESSON-0745 (vitest-plugin gives no automatic per-test storage rollback), LESSON-0747 (the Sentry Cloudflare client is cached per isolate, making an 'off' test order-dependent), LESSON-0748 (vitest --bail's cancelCurrentRun crashes the Workers pool itself, masking the real failing assertion behind 'Message sent to Worker before initialisation')"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0745, LESSON-0747, LESSON-0748, LESSON-0678, BL-0346]
---

**Situation:** three independently-captured gotchas from the same project's first Cloudflare Workers
build each looked, on their own, like an isolated quirk of a specific library (`@cloudflare/
vitest-plugin`'s storage, `@sentry/cloudflare`'s client, Vitest's own `--bail` flag). Read together they
are the SAME root cause surfacing three different ways: the Workers vitest pool runs tests inside
long-lived, isolate-style processes that are much closer to a persistent server process than to Vitest's
usual "fresh module graph per test file" model — and nothing in that pool resets automatically between
tests, nor does it fail gracefully when a run is cancelled mid-flight.

**Lesson:** on a Cloudflare-Workers-pool stack, treat ALL of the following as explicitly unsafe to
assume, never implicitly guaranteed by the test runner: (1) storage/D1 state resets between tests — it
doesn't, call `reset()` and re-migrate in `beforeEach` (LESSON-0745); (2) an SDK client initialized once
is fresh for the next test — it isn't, the isolate caches it, so test the pure options-resolution
function instead of the cached client singleton for anything configuration-dependent (LESSON-0747); (3)
a failed test fails loudly and specifically — under `--bail` (including DR-158's own `bail=1`
certification default) the pool's own cancellation crashes the Worker process and replaces the real
assertion with an uninformative "Message sent to Worker before initialisation", which can also appear
with NO real failure at all under heavy machine contention. This is the Workers-pool-specific instance
of the more general pattern LESSON-0678 already names for ordinary jsdom/Vitest suites (shared global
mutable state survives between tests unless a test explicitly owns and resets it) — but the Workers pool
makes the failure modes sharper (a whole isolate/process, not just a JS global) and adds a new one
specific to this stack: cancellation itself destroys the evidence.

**Apply next time:** when starting a new `@cloudflare/vitest-plugin`-based suite (or any Workers-pool
stack), build in, from day one: an explicit `beforeEach` storage `reset()` + re-migration; a rule that
any isolate-cached SDK/singleton is tested via its pure configuration function, never its live cached
instance; and awareness that a cryptic Workers-pool crash message under `--bail` is NOT diagnostic on its
own — rerun with `--no-bail` or directly against the affected package before trusting either "it's a real
bug" or "it's just flaky." Track the certification-default conflict (DR-158's `bail=1` vs this stack's
pool-crash-on-cancel behavior) as a canonical-harness gap for `stack-b-workers-extension`'s own
`verify.sh` (BL-0346), not something each new Workers project should rediscover independently.
