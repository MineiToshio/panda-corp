---
id: LESSON-0751
type: pattern
domain: testing
tags: [fast-check, property-based-testing, review, flake, counterexample]
context: a reviewer (or author) evaluating a newly-written fast-check property-based test as part of a review/gate
trigger: use this when reviewing or writing a new fast-check property-based test, before trusting a single green run as proof the property holds
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): fast-check properties without pinned/seeded examples let a rare counterexample (e.g. a `\\u0000` title) land undetected on a given run, then flake the whole gate later when a different random run happens to hit it — reviewers should run new properties many times before trusting them"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0591, LESSON-0458]
---

**Situation:** a fast-check property-based test passed green on its introducing run, but a rare
generated input (e.g. a string containing a NUL character, `\u0000`) that exposes a real edge case was
not sampled that time — it only surfaced as a flake on a LATER run (a different random seed), long after
the property had already been accepted as passing. Because the property had no pinned/seeded
counterexample recorded, each run effectively re-rolled the dice on whether the bug would be caught.

**Lesson:** one green run of a property-based test is weak evidence that the property actually holds —
by design, fast-check only samples a bounded, randomized subset of the input space per run, so a rare
counterexample can go unsampled for arbitrarily many runs and then surface much later as an apparently
unrelated flake, consistent with LESSON-0591's "a review score does not prove a fix without a
deterministic red baseline."

**Apply next time:** when reviewing or accepting a NEWLY-WRITTEN fast-check property (not an
already-trusted, long-lived one), run it many times (a higher `numRuns`, or repeated invocations with
different seeds) before trusting a single green pass — and once a counterexample is found by chance, pin
it as an explicit example/seed in the test so it is never again left to random luck to catch regressions
on that exact input.
