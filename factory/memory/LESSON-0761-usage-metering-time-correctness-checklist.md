---
id: LESSON-0761
type: anti-pattern
domain: data-integrity
tags: [idempotency, rate-limiting, quota, clock, utc, replay, time-correctness]
context: designing or reviewing an append-only usage/quota-metering pipeline (replay-safe observation ingestion, per-day budget admission, a write path that gates on a prior meter read)
trigger: use this when reviewing or writing code that (a) decides whether an incoming observation "confirms" an existing one, (b) enforces a per-day/per-period quota from stored counters, or (c) reads a rate/quota meter then awaits an RPC before writing based on that read
source: "panda-libre WO-01-003 review 2, 2026-12-01 (agent-inferred, 3 related findings from the same review of a usage-metering/replay pipeline)"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0685, LESSON-0688]
---

**Situation:** the same review of an append-only usage-metering/replay pipeline found three independent
time-correctness bugs, all sharing one root shape — code that treats a *stale or self-referential* read
of state/time as if it were fresh: (1) a "confirm on a second reading" idempotency check used `<=`
instead of `<` against a prior timestamp, so an idempotent REPLAY of an already-committed batch could
confirm itself as if it were a genuinely new observation; (2) a per-day quota counted per *run* (not per
*day*) leaked across UTC midnight whenever a run's own alarms straggled past it, because nothing re-keyed
the counter to the calendar day the observation actually fell on; (3) a write path that reads a meter,
then `await`s an RPC, then writes based on that read used the clock value captured *before* the await —
across the await window the clock had moved on, so the write landed against a stale slot.

**Lesson:** these are the same anti-pattern at three different layers of one pipeline: "a value read once
is treated as still valid later," when in fact a replay, a day boundary, or an `await` can all silently
age it out from under the code. (1) An idempotency/confirmation check comparing timestamps must use a
strict `<` against the prior value — `<=` lets a value equal to itself (a replay) pass as "later than
itself." (2) A per-day quota must be keyed by the **day the observation's own timestamp falls on**, never
by which run processed it — a run's admission window and a calendar day are different axes and must not
be conflated. (3) Any write path that separates "read the clock/meter" from "write based on it" by an
`await` must re-sample the clock/meter **at the write**, not reuse the value captured before the await —
a frozen value smuggled across an async boundary is the same class of bug as `Date.now()` captured once
and compared later in a test (LESSON-0685), but here it corrupts production data, not just a test
assertion.

**Apply next time:** when reviewing a usage-metering, quota, or replay-safety code path, explicitly check
for these three shapes: a confirmation/idempotency comparison using `<=` where `<` is required; a
per-period counter keyed by run/batch instead of by the observation's own calendar period; and any
clock/meter value read before an `await` that is later used in a write without being re-sampled at the
write. Each is cheap to introduce and easy to miss because the pipeline "mostly works" — the failure only
surfaces at a replay, a midnight boundary, or under concurrency, exactly where it is hardest to debug
after the fact.
