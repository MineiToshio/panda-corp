---
id: LESSON-0765
type: gotcha
domain: product-ux
tags: [staleness, cache-invalidation, ux, sync]
context: an app applies a blanket freshness/staleness interval (e.g. "resync at most every N hours") uniformly to every result, including right after the user takes an action meant to produce an immediate, visible fix
trigger: use this when designing or reviewing a result/sync-staleness rule that could apply right after a bug fix or a user-initiated action the user expects to see reflected immediately
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (owner-stated): a 24h auto-sync rule applied to any result made a just-installed fix look broken; the owner expects a reload of Mis listas to sync and never wants the user told to wait"
provenance: owner-stated
created: 2026-12-03
status: active
promotion: none
confidence: high
times_applied: 0
applied_in: []
links: []
---

**Situation:** a 24-hour auto-sync interval was applied uniformly to every synced result, with no
exception for the moment right after a bug fix shipped. A user who reloaded the affected view right
after the fix landed still saw the OLD (broken) state, because the blanket staleness rule said "not due
for a resync yet" — making a genuinely fixed bug look unfixed, and the natural remediation (tell the user
to wait) was exactly what the owner didn't want.

**Lesson:** a uniform staleness/freshness interval is tuned for steady-state operation (don't hammer an
upstream source on every view); it is the wrong default for the moment right after a user-visible fix or
any user-initiated action meant to produce an immediate result. The owner's explicit expectation: an
explicit user action that implies "check now" (e.g. reloading the relevant view) should resync
immediately, and the product should never tell the user to passively wait out an interval — surface a
real-time, user-triggered refresh path instead of letting the blanket interval win.

**Apply next time:** when a feature has a scheduled/interval-based staleness or cache rule, explicitly
design the exception for "the user just took an action that should reflect the current state right now"
(a reload, a manual refresh, right after a fix ships) — a passive wait message is a sign the staleness
rule is overriding a case where immediacy was actually expected.
