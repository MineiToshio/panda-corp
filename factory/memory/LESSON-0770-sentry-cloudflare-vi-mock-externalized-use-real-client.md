---
id: LESSON-0770
type: gotcha
domain: serverless-infra
tags: [sentry, cloudflare-workers, vitest, mocking, externalized-deps]
context: unit/integration-testing code that calls into @sentry/cloudflare inside the Cloudflare Workers vitest pool (@cloudflare/vitest-plugin)
trigger: use this when a `vi.mock("@sentry/cloudflare")` (or any similarly externalized dependency) silently fails to intercept the module a Workers-pool test's src code actually imports
source: "panda-libre .pandacorp/run/lessons.md 2026-12-03 (agent-inferred)"
provenance: agent-inferred
created: 2026-12-04
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0747, LESSON-0760]
---

**Situation:** in the Cloudflare Workers vitest pool (`@cloudflare/vitest-plugin`), `vi.mock("@sentry/
cloudflare")` did not reach the module graph `src` actually imports — the dependency is externalized by
the Workers pool's bundling, so Vitest's module-mocking mechanism (which intercepts at the JS module-
resolution layer) never gets a chance to substitute it.

**Lesson:** externalized dependencies under the Workers pool are a blind spot for `vi.mock` — the pool's
own bundling/externalization step resolves the real module before Vitest's mock registry would apply,
so asserting "Sentry never fires" (or any other behavior) by mocking the package doesn't actually test
what `src` runs.

**Apply next time:** when a test needs to observe/assert on `@sentry/cloudflare` behavior inside the
Workers pool, don't reach for `vi.mock`; instantiate a real `CloudflareClient`, install it via
`setCurrentClient`, and give it a fake transport that records the envelope items it would have sent —
assert on the recorded envelopes instead of a mocked call. (Note the related isolate-caching trap,
LESSON-0747: even with a real client, test the pure options-resolution function when behavior is
configuration-dependent, not a cached client singleton left over from an earlier test.)
