---
id: LESSON-0131
type: gotcha
domain: build-orchestration
tags: [worktree, dr-096, env-local, codegen, content-collections, verify-sh, false-red, worktree-setup-hook]
context: a project onboarded onto the shared `worktree-bootstrap.sh` template (DR-096), which reserves a per-project extension point (`.pandacorp/worktree-setup.sh`) for exactly this kind of project-specific "day-zero" setup
trigger: use this when a fresh git worktree's verify.sh/build fails right after bootstrap with a missing-env-var error or a missing-generated-content error, before suspecting a real code regression — and when onboarding ANY project onto worktree isolation that reads its own `.env.local` or needs a codegen step before building
source: "personal-page-v2 .pandacorp/run/lessons.md 2026-07-10 (agent-inferred) — a fresh worktree needed .env.local copied AND `npx @content-collections/cli build` run before verify.sh could pass; the project had never created its `.pandacorp/worktree-setup.sh` hook (the shared worktree-bootstrap.sh template's own designated extension point, step 4 — 'a project with its own state adds the heavy bit here'), so nothing filled that gap, and a freshly bootstrapped worktree looked broken even though the checked-out code was correct and the shared template itself was working exactly as designed. CORROBORATED 2026-07-12 (personal-page-v2 `.pandacorp/run/lessons.md`, next harvest): the exact same gap recurred — 'worktree-bootstrap.sh does not reconstitute the gitignored `.content-collections/generated` codegen nor `.env.local`... hit by 4 independent agents this session' — confirming the project STILL has not created `.pandacorp/worktree-setup.sh` after being flagged once already; the shared template and its extension point are unchanged and correct (verified: `.pandacorp/worktree-bootstrap.sh` line 67-69 still calls the project hook if executable), so this remains a project-awareness gap, not a regression in the shared tooling. CORROBORATED a FIFTH time (2026-09-09, personal-page-v2 `.pandacorp/run/lessons.md`): the same two gaps reproduced in a fresh worktree — the `next build`-only codegen fix landed in this session for good, but `.env.local` (`NEXT_PUBLIC_SITE_URL`) was still missing and timed out the Playwright smoke webServer (180s); the `.pandacorp/worktree-setup.sh` hook still does not exist on this project after five occurrences."
provenance: agent-inferred
created: 2026-07-10
status: active  # cross-project corroboration (personal-page-v2 + funko-tracker) meets the eval-gate bar (DR-047)
promotion: proposed   # 2026-10-25 librarian review — target: factory/standards/build-orchestration.md's DR-096 worktree-bootstrap section, as a standing onboarding MUST: "a project whose own `.env.local`/secrets or a codegen/build step is a prerequisite for `verify.sh` creates `.pandacorp/worktree-setup.sh` (the shared template's already-reserved extension point) at onboarding (scaffold/architecture stack-install) time, BEFORE the first worktree-isolated build" — verifier: stack-install/scaffold detects the prerequisite (DB dependency + DB-dependent test setup, a codegen CLI/plugin, a required non-empty env var) and either generates the hook or fails the onboarding gate if it can't. Rationale: recurred independently 5 TIMES across 2 distinct projects (personal-page-v2 x3, funko-tracker x2) over 3 months, each time re-discovered as a false-red rather than fixed at the root; the actionable one-time code fix is already tracked as BL-0257 (open) — this promotion makes the underlying rule durable/enforced going forward, not just this one fix.
confidence: high
times_applied: 1
applied_in: [panda-corp]
links: [LESSON-0090, LESSON-0093, LESSON-0102, LESSON-0125, LESSON-0411]
---

**Situation:** a git worktree (DR-096 isolation) only ever carries tracked content — by construction it
never receives the project's OWN `.env.local` (gitignored) nor any generated-content directory that a
codegen step (here, `@content-collections/cli build`, which compiles MDX content into typed modules the
app imports) produces into a gitignored output folder. The shared `worktree-bootstrap.sh` template already
anticipates this class of gap and reserves a per-project hook for it (`.pandacorp/worktree-setup.sh`,
run automatically at step 4 if present and executable) — but the project had never created that hook file,
so nothing copied `.env.local` or ran the codegen build, and `verify.sh` in the fresh worktree failed on
missing env vars and missing generated content: a false red that looks exactly like a broken build, when
the checked-out code and the shared bootstrap mechanism were both fine.

**Lesson:** this is the SAME class LESSON-0090/0093/0102/0125 already track (a worktree carries only
tracked files, so anything gitignored — data, machinery, absolute-path configs — is invisible from inside
it) with an important twist: the shared factory template ALREADY solves this class generically via an
extension point, so the actual gap here is a project never having exercised that extension point — not a
missing capability in the shared tooling. The generalizable lesson is therefore about AWARENESS of the
mechanism, not a call to change the shared script: any project whose own `.env.local` or a codegen/build
step (content compiler, generated types, seed data) is a prerequisite for `verify.sh` needs a
`.pandacorp/worktree-setup.sh` that does that work, and silently having none is indistinguishable, from the
symptom side, from the shared bootstrap being broken.

**Apply next time:** when onboarding a project that reads its own gitignored env file(s) or needs a
one-time codegen/build step before the app can run, create its `.pandacorp/worktree-setup.sh` (executable)
to copy the env file(s) and run that codegen step — do this BEFORE the first worktree-isolated build, not
after a false red. If a fresh worktree's `verify.sh` fails immediately with a missing-env or
missing-generated-artifact error, check first whether the project has a `.pandacorp/worktree-setup.sh` at
all before suspecting either the checked-out code or the shared `worktree-bootstrap.sh` template.
**Known-recurring case:** as of 2026-09-06, personal-page-v2 has hit this at least a THIRD/FOURTH time
(2026-07-10, 2026-07-12, 2026-09-06 — harvested 2026-09-07) without creating the hook — if you land on
this project again and see the same symptom, the fix is to create `.pandacorp/worktree-setup.sh` in THIS
project via its own `/pandacorp:change`, not another factory investigation.

**CROSS-PROJECT corroboration (funko-tracker, 2026-10-18, agent-inferred):** a Postgres-backed project
(DB-backed vitest via `src/test/db/setupTestDatabase.ts`) never created `.pandacorp/worktree-setup.sh`
either; lane worktrees got no `DATABASE_URL` (`.env.local` is gitignored, `.env.example` leaves it
empty), so `land-chain`'s vitest check reds every DB test file at setup (`dropWorkerDatabase` →
"DATABASE_URL is not set") and parks the chain. This confirms the same class — a project never exercising
the shared extension point — recurs with a DIFFERENT kind of day-zero state (a DB connection string, not
a codegen step) on a DIFFERENT project, not a personal-page-v2 quirk; it is now cross-project evidence,
not single-trajectory. See BL-0257 for the actionable fix (stack-install should auto-generate the hook
for stateful stacks; `land-chain`/lane-pool should fail loud — "lane has no DATABASE_URL" — instead of
silently parking) and LESSON-0427 for the adjacent "a green self-test in a lane is not proof the lane
env is complete" gotcha this same incident also surfaced.

**Correction/refinement from
the 2026-09-06 occurrence:** the earlier `npx @content-collections/cli build` fix suggestion is no longer
accurate for this project's current content-collections setup — `.content-collections` is generated only
by the Next content-collections plugin during `build`/`dev`; there is no standalone CLI, so the hook needs
a `next build` step instead. Also confirmed: `.env.local` is correctly BLOCKED from being auto-copied into
a worktree by a sandbox deny rule (so a route depending on it fails loud rather than silently using
stale/wrong secrets) — meaning any automated env-copy fix must account for owner-held secrets a sandboxed
bootstrap script cannot itself copy, not just "copy the file automatically". See BL-0029's corroborating
occurrence for the same detail.

**Fifth occurrence (2026-09-09):** the same two gaps reproduced yet again in a fresh worktree. This time
the `next build`-only codegen fix landed for good in-session; `.env.local` was still missing, and it is
STILL the case (five occurrences in) that no `.pandacorp/worktree-setup.sh` hook exists on this project —
each occurrence keeps fixing the symptom in front of it (or one half of it) rather than creating the hook
once. If you land on this project again with either symptom, creating the hook is the fix, not another
investigation.

**Resolution and upgrade-safety facet (2026-10-06):** personal-page-v2 finally created the hook. During the
8.81.0 to 8.98.0 `/pandacorp:upgrade` its two project-specific steps (copy gitignored `.env*` into a worktree,
generate the content-collections cache) were moved OUT of the canonical `worktree-bootstrap.sh` INTO
`.pandacorp/worktree-setup.sh` (docs/decision-log.md 2026-10-06). Why it matters beyond the false-red: the
canonical script is regenerated on every upgrade, so any project step edited inline there is silently dropped
at the next overlay bump; only the hook survives. Rule: project-specific bootstrap steps go in
`worktree-setup.sh` from day one, never inline in the managed script.

**Adjacent mechanism (2026-11-26):** the same project hit the sibling gap one layer up, inside the DR-158
full-gate build rather than a plain worktree `verify.sh` — see LESSON-0411's "Omission facet" for the
`e2e/server-env.json` side of the same underlying problem (a value this project's code needs that only
`.env.local` happened to supply, missing in one more isolated-build context) and its fix (ship the public
value in the tracked fixture rather than chasing every context that lacks the gitignored copy).
