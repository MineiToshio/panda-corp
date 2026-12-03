---
id: LESSON-0766
type: pattern
domain: product-ux
tags: [retry, backoff, ux, background-jobs, owner-policy]
context: deciding how aggressively a failed operation should auto-retry, for both a user-facing surface (one with a visible retry button) and a background process with no UI
trigger: use this when designing or reviewing retry cadence for a failed operation — distinguish whether the failure surfaces in a UI the user can act on, or runs as a background process with nobody watching
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (owner-stated)"
provenance: owner-stated
created: 2026-12-03
status: active
promotion: none
confidence: high
times_applied: 0
applied_in: []
links: []
---

**Situation:** the owner stated a general retry-cadence policy covering both user-facing and background
failure handling, to be applied consistently rather than decided ad hoc per feature.

**Lesson:** the owner's default retry policy: a failure visible in a UI with an explicit retry button
("try again") may keep a LONG automatic retry interval (the user has an obvious, immediate manual
escape hatch, so there is no urgency to auto-retry fast). A process with NO UI — nobody watching, no
manual retry available — should auto-retry roughly every 15 minutes after a transient failure, so it
self-heals without the user ever noticing. The one explicit exception to the ~15-minute no-UI default:
anti-bot responses, HTTP 429, and quota-exhaustion failures — these are NOT transient in the same sense
(retrying fast just burns more of the same limited resource or extends a ban), so they need their own
longer/backoff-aware cadence, not the flat 15-minute default.

**Apply next time:** when designing retry behavior for any operation, first classify it: does the user
see a retry affordance (long interval is fine), or is it background with no UI (default ~15 min), and is
the failure transient-infrastructure or one of anti-bot/429/quota (needs its own backoff, never the flat
default)?
