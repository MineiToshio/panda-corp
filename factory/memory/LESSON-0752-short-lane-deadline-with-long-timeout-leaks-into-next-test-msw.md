---
id: LESSON-0752
type: gotcha
domain: testing
tags: [msw, test-isolation, timeout, order-dependence, flake]
context: a test that deliberately abandons an in-flight async "lane" via a short deadline, while the underlying call itself still carries a longer per-call timeout
trigger: use this when a test suite shows order-dependent flakiness and one test deliberately times out/abandons an in-flight request earlier than that request's own configured timeout
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, 2026-12-01): a test that abandons a lane via a short deadline but keeps a longer per-call timeout leaks that lane's follow-up requests into the NEXT test's MSW handlers, causing order-dependent flakiness"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0678]
---

**Situation:** a test intentionally abandoned an in-flight async operation ("lane") after a short
deadline to assert the abandonment behavior — but the underlying request itself still had a longer
per-call timeout and kept running in the background after the test had already moved on. By the time
that abandoned request's follow-up calls actually fired, the NEXT test's MSW handlers were active, so
the stray requests were intercepted (or not) by the wrong test's setup — producing flaky, order-dependent
failures that had nothing to do with the test actually running.

**Lesson:** "abandoning" an async operation at the test level (stopping your own `await`/assertion early)
does not cancel the underlying work if it has its own longer-lived timeout/retry logic — that work keeps
executing and can cross into whichever test happens to be running when it finally resolves or fires its
next request, exactly the kind of global-state leakage LESSON-0678 documents more generally via shuffled
test order.

**Apply next time:** when a test deliberately abandons/times out an in-flight lane earlier than the
underlying call's own configured timeout, either (a) make sure the abandonment actually cancels the
underlying request/timer (an `AbortController`, clearing the timeout) rather than just stopping the
test's own wait, or (b) explicitly await/drain the abandoned work's full lifecycle inside the SAME test
(even if the assertion already passed) before letting the test suite move on, so its side effects cannot
leak into the next test.
