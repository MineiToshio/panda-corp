---
id: LESSON-0480
type: pattern
domain: ci-infra
tags: [shared-machine, resource-contention, false-regression, root-cause-attribution, reflection]
context: a gate, test suite, or mutation run fails in a way that reads like a code regression, but the actual cause is a shared/contended machine resource (a daemon neither process owns, local disk, a local database's connection pool, or an ambiguous mutant re-probe identity) rather than the code under test
trigger: use this when any automated gate/test/mutation run fails or looks flaky on a machine that is ALSO running other heavy or concurrent jobs (parallel worktrees, another user's processes, several verify lanes at once) — attribute to contention explicitly before trusting the failure as a real defect
source: "reflection synthesis (librarian review, 2026-10-21) of LESSON-0040 (mission-control/personal-page-v2/panda-corp, shared webServer port collision), LESSON-0438 (funko-tracker, parallel DB-backed vitest suites contend one local Postgres), LESSON-0458 (funko-tracker, mutation-test timeout re-probe needs exact mutant identity), LESSON-0463 (funko-tracker, owner-stated — a shared machine's daemon is not exclusively this project's), LESSON-0464 (funko-tracker, e2e fixture dirty data on a shared Postgres cluster), LESSON-0479 (funko-tracker, ENOSPC from a concurrent mutation-test sandbox) — 4 distinct projects across the 6 folded lessons. Corroborated again 2026-10-23 (mission-control `.pandacorp/run/lessons.md`, agent-inferred, 2 notes): a FULL `verify.sh` run under machine load produced BOTH `e2e/persistent-navigation.spec.ts` (desktop+mobile) and `logical-data-model.spec.ts` timeouts, AND 6 `DataModelViewer/_tests/viewer.reviewer.test.tsx` unit-test `findByRole` timeouts (setup alone took 323s) — every one of these passed 4/4 (e2e) or 58/58 (unit) when re-run isolated, the exact 'looks like a regression, re-run isolated to confirm contention' shape this lesson already prescribes, now on a SIXTH resource type (CPU/wall-clock scheduling contention from a large parallel multi-suite `verify.sh` run itself, not a separate daemon/port/DB/disk another job owns). Corroborated again 2026-10-26 (funko-tracker .pandacorp/run/lessons.md, agent-inferred): scripts/seed/_tests/seed.test.ts's catalog.multi... case exceeded its hardcoded 5000ms timeout only inside the full verify.sh run under parallel Codex-worker CPU load, while passing 7/7 in isolation — the SAME CPU/wall-clock contention shape as the mission-control sixth instance, now specifically implicating a short HARDCODED test timeout (rather than a default framework timeout) as the symptom that surfaces first under load."
provenance: agent-inferred
created: 2026-10-21
status: active   # 2026-10-28 (librarian harvest): already cross-corroborated across 4 distinct projects per this lesson's own source note before this update; 7th instance now (funko-tracker seed.test.ts) adds within-project corroboration only, but the cross-project bar was already met -- activating per the eval-gate (schema-valid, no contradiction, explicit cross-corroboration)
promotion: proposed   # 2026-10-28 (librarian review, refined 2026-11-11) -- target: factory/standards/build-orchestration.md (new "shared-machine contention triage" subsection, or testing.md's close-out checklist) stating the standing rule this lesson's own "Apply next time" already spells out: before trusting any gate/test/mutation failure as a real regression on a machine that may be running other concurrent jobs, (1) name the specific contended resource, (2) re-run isolated/serialized before trusting the failure, (3) fix narrowly (never touch a shared daemon/another job's data), (4) default new shared-machine dependencies to project-isolated instances, AND (5, new 2026-11-11) for a failure that reproduces ONLY in a fresh/temporary worktree, also check whether a native build artifact (e.g. a native npm binding) is simply missing there before assuming it is the same contention shape. Corroborated across 4 distinct projects (mission-control, personal-page-v2, panda-corp, funko-tracker) over 9-10 independent occurrences and 8 distinct resource-contention mechanisms (port, Postgres pool, mutant-identity, daemon, e2e fixture DB, disk, CPU/wall-clock scheduling, API fan-out saturating a dev server, and now a worktree missing a native binding) with zero contradicting evidence -- this is the single richest, most cross-project-corroborated reflection synthesis in the store after LESSON-0125, and a hardcoded-timeout flake (its newest facet) is cheap to misdiagnose as a code regression without this standing triage step.
confidence: medium
times_applied: 2
applied_in: [mission-control, panda-corp]
links: [LESSON-0040, LESSON-0438, LESSON-0458, LESSON-0463, LESSON-0464, LESSON-0479]
---

**Situation:** six independently-harvested lessons, across four distinct projects (mission-control,
personal-page-v2, panda-corp, funko-tracker) and spanning five distinct resource types (a dev-server
port, a local Postgres connection pool, a Docker/system daemon, an e2e fixture database, and disk
space), all show the SAME shape: a gate/test/mutation run produces a failure that reads exactly like a
code regression, but the real cause is this machine's OWN finite or shared resource being contended by
more than one job at once (parallel worktrees, another user, several verify lanes, a concurrent heavy
job like mutation testing). Re-corroborated on mission-control (2026-10-23) with a SIXTH resource type:
no separate daemon/port/DB at all — a single large parallel `verify.sh` run (desktop+mobile e2e plus
hundreds of unit files) exhausted its own wall-clock/CPU budget under machine load, timing out tests
that pass 100% when re-run isolated. The mechanism generalizes past "another job's resource" to "this
very gate's own parallel fan-out, on a loaded machine, can starve itself."

**Lesson:** "looks like a regression" and "is a regression" are different claims whenever more than one
job can run on the same machine. The failure shapes recur because the underlying mechanism recurs: a
shared/contended resource (port, daemon, connection pool, fixture database, disk, even a re-probed
mutant's identity) has no inherent per-job isolation unless something explicitly built it — so any two
concurrent consumers can starve, corrupt, or exhaust it for each other and produce symptoms
indistinguishable from an app-code defect (intermittent failure, "flaky" test, timeout, disk-exhaustion
error, wrong starting state). Stacking more autonomous agents/worktrees/gates onto one machine makes
this MORE likely, not less — it is a structural cost of concurrency, not a code-quality signal.

**Apply next time:** before diagnosing a gate/test/mutation failure as a real code regression on a
machine that may be shared or running other concurrent jobs: (1) identify which specific shared
resource is implicated (port, daemon, connection pool, fixture DB, disk, mutant identity); (2) re-run
the SAME check isolated/serialized from other concurrent jobs, or verify the resource's current owner,
before trusting the failure; (3) fix narrowly — reclaim/reset only this job's own resource footprint,
never a shared daemon, another project's data, or another job's in-use cache/sandbox; (4) when
architecting a new dependency on a shared machine (a daemon, a local DB), default to a project-isolated
instance over "the" system-wide one. See the folded lessons for the resource-specific playbooks. A
hardcoded short per-test timeout (e.g. 5000ms) is especially exposed to this: it has no margin for
parallel-worker CPU scheduling delay, so it is often the FIRST assertion to flake under a loaded
full-suite run even when nothing else in the same file is slow — treat that as a candidate for
widening the timeout (with headroom for CI parallelism) or isolating the test, not as evidence the
code under test regressed.

**Eighth instance (2026-10-29, funko-tracker — a SEVENTH resource-contention mechanism, API fan-out
saturating the dev server itself):** desktop e2e specs flaked specifically on load-sensitive waits only
when run under host load from parallel concurrent sessions. The specific trigger was a feature (export
preview) that itself fires roughly 300 `/api/cutout` requests in a burst, saturating `next dev`'s own
capacity under the ALREADY-loaded host, and a cleanup step reading state mid-in-flight-refresh. The fix
was test-only (stub the cutout calls, wait explicitly for saves) rather than any app-code change —
reinforcing that a feature's own legitimate API fan-out can itself become the contended resource once a
shared host is already busy, not just an external daemon/DB/port another job owns.

**Ninth/tenth instance (2026-11-10, funko-tracker, agent-inferred — within-project, sharpens the
diagnosis and adds an EIGHTH mechanism):** a legitimately slow test family (12-17s per case: repeated
`sharp` re-decoding, spawned `tsx` child processes, `pg_dump`) was misdiagnosed as "randomly flaky"
because its margin against a hardcoded timeout was eaten specifically when MULTIPLE Stop-hook-triggered
full-gate runs fired concurrently on the same machine — the correct fix combined BOTH optimizing the
contended work (memoize by content hash, build the fixture once per file, run the trial in-process after
a seam) AND reducing how often expensive concurrent gates can stack in the first place (DR-146's light
Stop-hook design), not just widening the timeout. A separate, EIGHTH distinct mechanism surfaced the same
week: a temporary/fresh git worktree can be missing a native npm binding (`@swc/core`) that the main
checkout already has — a worktree is not guaranteed to inherit every native build artifact `pnpm install`
produced elsewhere, so a failure that only reproduces in a fresh worktree should also be checked against
"is a native binding actually present here," not assumed to be the same contention shape as everything
else in this lesson.

**Eleventh through fifteenth instances (2026-12-01/02, panda-libre, agent-inferred — within-project,
5 Playwright/Vitest flakes under a full-suite run, zero new mechanism):** a popup e2e test ("restores a
stored selection"), a timing-sensitive Vitest unit test (`repairReplayBoundaries` — "an alarm resumed
after UTC midnight"), an e2e fidelity spec ("edition-extras"), an e2e spec hitting an unrelated
`ERR_BLOCKED_BY_CLIENT` console error, and an e2e dialog-dismiss spec (backdrop/Escape) each failed
exactly once inside a full 250+-spec `verify.sh` run and then passed cleanly (2-6/6) when re-run alone or
serially — the textbook CPU/wall-clock-scheduling-contention shape this lesson already names as its
sixth mechanism, not five new ones. No code fix was needed for any of the five; each was correctly
flagged "flake suspect" and left unactioned rather than chased as a regression. Recorded here purely as
volume corroboration (CPU/wall-clock contention remains the single most common flake shape observed
across the store) — no new triage step follows from these five.
