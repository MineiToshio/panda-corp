---
id: LESSON-0750
type: gotcha
domain: testing
tags: [msw, undici, fetch, credentials, test-assertion]
context: asserting the `credentials` option a `fetch()` call was made with, in a test that intercepts the request via MSW running over undici
trigger: use this when a test needs to verify a fetch call was made with a specific `credentials` value (e.g. `"omit"`) and is inspecting the MSW-intercepted request object to do it
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): MSW over undici reports `request.credentials` as `\"same-origin\"` regardless of the actual fetch call's credentials option — assert `credentials: \"omit\"` on a fetch SPY instead"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a test needed to verify that a `fetch()` call was made with `credentials: "omit"` (e.g.
to confirm no cookies are sent cross-origin). Inspecting `request.credentials` on the request object MSW
hands to its interceptor handler always read back `"same-origin"`, regardless of what the actual call
site passed — because MSW's undici-based interception layer does not faithfully propagate the original
`fetch()` call's `credentials` option onto the intercepted `Request` object it exposes.

**Lesson:** MSW's intercepted-request object is not always a faithful mirror of the exact `RequestInit`
the application code passed to `fetch()` — some fields (here, `credentials`) can be normalized/defaulted
by the underlying undici interception layer rather than passed through, making an assertion against the
intercepted request silently wrong in a way that looks like it should work.

**Apply next time:** to assert what `credentials` (or other `RequestInit` fields known to be
normalized by MSW/undici) a call site actually passed to `fetch()`, spy on the global `fetch` function
directly and assert on the spy's recorded call arguments — don't rely on MSW's intercepted request object
for fields that might be silently normalized.
