---
id: LESSON-0749
type: gotcha
domain: testing
tags: [wxt, vitest, mocking, fakeBrowser, globalThis]
context: unit-testing code that uses `@wxt-dev/storage` inside a WXT extension project, mocking the browser API
trigger: use this when `vi.mock("wxt/browser")` does not make `@wxt-dev/storage` use the test's fake browser implementation
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, tagged WO-04-002): `@wxt-dev/storage` resolves `browser` from `globalThis.chrome` AT IMPORT TIME, so `vi.mock('wxt/browser')` doesn't cover it — install `fakeBrowser` via `vi.hoisted` plus a dynamic import instead"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** mocking WXT's browser API with `vi.mock('wxt/browser')` worked for most code, but
`@wxt-dev/storage` kept using the real (or undefined) browser object in tests instead of the mock —
because `@wxt-dev/storage` resolves its `browser` reference from `globalThis.chrome` at IMPORT time,
bypassing whatever module-level mock `vi.mock('wxt/browser')` installs.

**Lesson:** not every WXT-ecosystem package consumes the `wxt/browser` module the same way — some read
directly off `globalThis.chrome` at import time, which means the standard `vi.mock('wxt/browser')`
module-mocking approach silently misses them. A test suite can look correctly set up (mocks declared,
assertions written) and still exercise the real/undefined browser object for that one package.

**Apply next time:** when `@wxt-dev/storage` (or another WXT-ecosystem package suspected of reading
`globalThis.chrome` directly) needs to be mocked in tests, set up WXT's `fakeBrowser` on
`globalThis.chrome` via `vi.hoisted(...)` BEFORE the module graph loads, and import the code under test
dynamically afterward — don't rely on `vi.mock('wxt/browser')` alone to cover it.
