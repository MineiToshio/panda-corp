---
id: LESSON-0731
type: gotcha
domain: review-launch
tags: [review-launch, instrumentation, analytics, grep, false-negative, git-log-follow, evidence-verification]
context: a review-launch/sync finding about to assert an analytics event or feature is "missing"/"not instrumented" because a single grep for its symbol/constant name returned zero hits
trigger: "use this when a review-launch/sync (or any audit) step is about to report an instrumentation gap, an unused export, or a missing call-site based on one empty grep for a named symbol/event"
source: "panda-corp pandacorp-review-launch sweep, 2026-11-30 (agent-inferred) — the 2026-11-23 review-launch sweep of personal-page-v2 reported `page_viewed`/`trackPageViewed` as 'cero call-sites en src/' (MISSING), but it was a false negative: `PageViewTracker` mounts the tracker and has been wired into `AppShell.tsx` since commit 7ac5863 (2026-07-01), confirmed live by `git log --follow --diff-filter=AD` on the component file (never deleted) plus a second grep for the component name itself"
provenance: agent-inferred
created: 2026-11-30
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0069, LESSON-0027, LESSON-0634]
---

**Situation:** a review-launch sweep grepped `src/` for the literal event constant/function name
(`trackPageViewed`) to decide whether `page_viewed` instrumentation existed, got zero hits, and reported
the event as missing. The call site was real but indirect: a component (`PageViewTracker`) wrapped the
call and was itself mounted in `AppShell.tsx` — a different identifier than the one grepped, invisible to
that one search pattern.

**Lesson:** a single grep for a symbol's own name is a narrow, literal probe (same shape as LESSON-0100's
"grep-based AC check is literal, not semantic") — it proves the named string isn't where you looked, never
that the capability is absent. An "absence" finding built on one grep pass is exactly the kind of secondary,
insufficiently-direct signal LESSON-0069/LESSON-0027 already warn against trusting over the live artifact —
here the agent did touch the live artifact, but stopped at the first angle instead of confirming the
negative from a second, independent one.

**Apply next time:** before asserting an instrumentation/implementation gap in a review-launch, sync, or any
audit finding, confirm the absence with at least two independent checks, not one: (1) a second grep angle —
search for a plausible wrapper/component name, not just the event constant/symbol itself (a tracker, hook,
or helper that calls the real symbol indirectly); (2) `git log --follow --diff-filter=AD -- <candidate
file(s)>` on any file that plausibly carries the call, to rule out the file ever having existed and been
deleted, vs never existing at all. Only report "missing" once both checks come back clean; a single empty
grep is evidence of that one pattern's absence, not of the feature's.
