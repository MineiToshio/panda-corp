---
id: LESSON-0753
type: gotcha
domain: testing
tags: [preact, jsdom, requestAnimationFrame, act, test-teardown]
context: a Preact component's effect schedules a `requestAnimationFrame` callback, and the test that mounted it unmounts/tears down before that frame fires
trigger: use this when a Preact/jsdom test throws a teardown-time error related to `cancelAnimationFrame` or a scheduled effect running after the DOM is gone
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): Preact effects queued OUTSIDE `act()` call `cancelAnimationFrame` after jsdom teardown; set `options.requestAnimationFrame` to a `setTimeout`-based scheduler in the DOM test setup to avoid it"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: []
---

**Situation:** a Preact component scheduled work via `requestAnimationFrame` inside an effect. When
that effect ran OUTSIDE of `act()`'s synchronous flush boundary (e.g. a cleanup fired after the test had
already torn down its jsdom environment), the component's attempt to `cancelAnimationFrame` a frame that
jsdom no longer had a real animation-frame scheduler for threw/errored during teardown.

**Lesson:** jsdom does not implement a real `requestAnimationFrame`/`cancelAnimationFrame` pair the way a
browser does, and Preact's own animation-frame-based scheduling can outlive the synchronous window
`act()` wraps — so a frame scheduled just before or during teardown can still try to cancel itself after
the DOM test environment is gone.

**Apply next time:** in the shared DOM test setup, override `options.requestAnimationFrame` (Preact's
options hook) with a `setTimeout`-based scheduler instead of leaving it to jsdom's incomplete
implementation — this keeps frame scheduling/cancellation deterministic and synchronous-enough to avoid
the post-teardown `cancelAnimationFrame` error.
