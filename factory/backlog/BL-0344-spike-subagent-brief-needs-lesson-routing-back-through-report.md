---
id: BL-0344
type: change
area: plugin-skill
title: "spike/research subagent briefs told not to touch the main checkout have no path to capture lesson candidates; route them back through the report"
status: open
severity: p2
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01): spike/research subagents instructed 'don't touch main checkout' cannot write to `.pandacorp/run/lessons.md` (a main-only, gitignored file) — the brief should instruct the subagent to route any lesson candidates back in its FINAL REPORT instead, for the coordinator to append"
closes:
links: []
---

## Problem
A spike/research-style subagent dispatch (e.g. architecture's D3 feasibility-spike pattern, or any
`researcher`-tier worker run in an isolated worktree/sandboxed context) is correctly told not to touch the
MAIN checkout's tracked/gitignored files directly — but `.pandacorp/run/lessons.md`, the always-on raw
lesson-capture inbox (DR-047), lives ONLY in the main checkout and is gitignored, so a subagent honoring
that boundary has NO WAY to jot a durable lesson candidate it discovers mid-spike (a gotcha, a verdict, a
tooling trap). The capture event happens and then has nowhere to land — violating DR-047 rule 8's "capture
lessons AS YOU WORK, in the same turn," because the worker that actually hit the gotcha is structurally
unable to write it down.

## Root cause
The brief template(s) for isolated/sandboxed research-style dispatches (spike, research, and similar
`user-invocable: false`-adjacent fan-outs) enforce the write-boundary ("don't touch main checkout") without
providing an alternative capture channel for the one specific always-on file that legitimately needs a
write from exactly this kind of worker.

## Fix plan
Update the dispatch-brief template(s) used for spike/research subagents (wherever `plugin/skills/
architecture/references/*.md` or similar briefs instruct "don't touch the main checkout") to add an
explicit instruction: any durable lesson candidate noticed during the spike/research must be recorded in
the subagent's FINAL REPORT, in the same one-line `tag · text (provenance)` shape `.pandacorp/run/
lessons.md` already uses, under a clearly-labeled section (e.g. "## Lesson candidates"). The coordinator
(the agent that dispatched the subagent and DOES have main-checkout write access) then appends those lines
to `.pandacorp/run/lessons.md` itself after reading the report — closing the loop without granting the
subagent main-checkout write access.

## Tests (prove the fix — TDD, RED → GREEN)
Not independently automatable (this is a brief-text/process fix, not a script). Prove it via a documented
manual check: the next spike/research-style dispatch brief includes the "Lesson candidates" section
instruction, and the coordinator's own SOP step explicitly says to transcribe them into
`.pandacorp/run/lessons.md`.

## Done when
- The affected brief template(s) carry the "route lesson candidates through your final report" instruction.
- The dispatching skill's own steps say to transcribe reported lesson candidates into
  `.pandacorp/run/lessons.md` after the subagent returns.
- `plugin/docs/decision-log.md` records the fix; plugin version bumped (PATCH).

## Out of scope
- Granting any subagent direct write access to the main checkout's gitignored state (that would reopen
  the very isolation boundary this item respects).
