---
id: LESSON-0763
type: pattern
domain: web-scraping
tags: [retry, backoff, rate-limiting, per-host, scraping]
context: a scraper/ingestion pipeline that hits several external sources, each prone to its own flavor of rate-limiting (a Retry-After header, an IP-wide pause, a quota reset at a fixed UTC boundary)
trigger: use this when a scraper/ingestion pipeline's retry/back-off logic is scattered per-surface (one surface shortens Retry-After, another adds a per-item pause, a third charges a budget to the wrong day) and keeps leaking distinct bugs at each surface
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (agent-inferred): per-surface retry/back-off logic kept leaking (a shortened Retry-After, per-book pauses meant for an IP-wide limit, a budget charged to the wrong UTC day); replacing it with one monotonic per-host barrier plus one cache retry boundary fixed it"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0761]
---

**Situation:** a pipeline that fetches from several external sources implemented retry/back-off logic
independently at each call site: one surface shortened an upstream `Retry-After` value, another added a
per-item pause meant to respect an IP-wide rate limit, a third charged a retry budget against the wrong
calendar day (the same cross-midnight shape as LESSON-0761's quota bug). Each was fixed individually, but
a new leak kept surfacing at a different surface each time.

**Lesson:** per-surface retry/back-off logic is not actually several independent problems — it is ONE
problem (how long must this caller wait before hitting this host again) implemented N times, and each
independent implementation is a chance to get the day boundary, the header interpretation, or the
unit-of-pause wrong in a slightly different way. The fix that converged was structural, not another patch:
one monotonic per-host barrier (a single source of truth for "earliest time this host may be hit again,"
shared by every caller targeting it) plus one cache retry boundary (a single decision point for "is this
cached response still usable, or does it need a fresh fetch"), rather than letting each call site compute
its own wait/pause/budget.

**Apply next time:** when a scraper/ingestion pipeline needs rate-limit-aware retries across multiple
external sources, build ONE shared per-host "not before" barrier and ONE shared retry/cache-boundary
decision used by every caller, instead of letting each integration implement its own back-off — a second
or third independent per-surface fix is the signal to consolidate, not to keep patching individually.
