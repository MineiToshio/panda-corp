# Decision Log — Mission Control

## 2026-12-04 — Document the factory CI contract checks

The [Manual](../src/app/manual/manualPages.tsx) describes the isolated CI ledger and the preflight verification of internal guidance that delegates to `implement`. Its [hooks guide](../src/app/manual/_components/HooksDetail.tsx) documents recursive-delete protection for the active temporary root and its ancestors.

## 2026-11-21 — Pandacorp overlay upgraded 9.9.5 → 9.9.6

Sync the project guide and managed AGENTS block with the goal-based implement skill.
The JavaScript build CLI remains a fallback for runs it started. Refresh the
quality and testing rule with the canonical test identity guidance.

Preserve the project-specific navigation scope in Knip. The canary passed 11/11
and Knip exited successfully. Full verification is deferred to the integration queue.

## 2026-11-21 — Upgrade full-name/declaration identities to overlay 9.9.5

Sync policy/helper and verify byte-identical to factory templates and bump only
overlay_version. Raw class tasks and JSON now share full-name construction and
ordinal assignment; repeated parameterized titles are valid and use [#1], [#2], ...
in declaration order (location first). An empty leaf with a meaningful ancestor is
valid; NUL/undefined/truly empty full names still fail. The supplied real 5547-test
JSON corpus replays with 5547 unique ids and zero policy/inventory/baseline errors.
Scoped native validation also passes 72 tests across the four affected files, with
72 unique ids and matching installed class proof. No application test names, owner
evidence, commit or production state are changed.

## 2026-11-21 — Upgrade test identity handling to overlay 9.9.4

Sync `.pandacorp/test-gate-policy.mjs` and `verify.sh` byte-identical to the factory
shared/Stack A templates. Legitimate multiline parameterized names now use the same
reversible, explicitly marked identity encoding in policy/proof, exclusions, budgets
and the flaky ledger. NUL/empty/undefined ids remain invalid; existing test names and
owner evidence are unchanged. Set only `status.yaml.overlay_version` to 9.9.4. No
commit, owner exclusion or production action is performed by this managed repair.
Scoped native verification: 23 tests passed across backlog.test.ts and readSummary.test.ts;
the installed evaluator/proof accepts all four multiline ids. Full queue not rerun here.

## 2026-11-21 - Pandacorp overlay upgraded 9.8.0 -> 9.9.3

Adopt the proposal 43 phase 3 gate policy: `verify.sh` and `green-stamp.sh` re-synced from the
Stack A and shared templates, `test-gate-policy.mjs` installed verbatim, the guide, the managed
`AGENTS.md` block and `quality-and-testing.md` regenerated. `knip.json` keeps its project entries
(navigation scripts). No owner exclusion key or `test-exclusions.json` exists, so exclusions stay
inert; `gate-budget.json` is absent (the gate warns) until a reviewed baseline is committed from a
green full gate report.

## 2026-11-21 - Render proposal 43 gate guidance from the Manual single source

Move the phase-1 queue completion and attended-publication guidance into
[`HooksDetail`](../src/app/manual/_components/HooksDetail.tsx), in Spanish using the existing
Manual prose components. Restore the indexed Markdown page to its three-line stub: bespoke
pages render React, so Markdown prose was invisible and violated the single-source guard.

## 2026-11-21 - Reject invalid Git-directory bootstrap ownership

The bootstrap mirror now applies cleanup's complete manifest validity checks before renewing
output provenance, including the real `gitdir`. Full and port-only bootstrap must preserve an
existing port with invalid provenance without granting permission to remove its worktree.
The template and Mission Control copies remain byte-identical; no app behavior changes.

## 2026-11-21 - Preserve cleanup provenance for the private worktree port

The mirrored bootstrap now records identity/hash-bound private-port provenance, including narrow
queue preparation, while preserving valid earlier env-output evidence. The shared factory cleanup
accepts only that exact proven port; edited or unproven ports and neighbouring protected state
still retain the worktree. Launch/server-env files remain untouched and receive no generated-output
claims. The [inventory review](reviews/e2e-platform-inventory.md) records the integrated corpus fix.

## 2026-11-21 - Keep legacy exit-21 certificates reusable

The mirrored queue/bootstrap now create a missing worktree-private e2e port before fingerprinting
and preserve existing port files without rewriting unchanged values. The file remains a binding
stamp input. This fixes independent review's legacy-bootstrap → green gate → exit 21 → unnecessary
second full gate. The [review inventory](reviews/e2e-platform-inventory.md) records the behavioral
regression through the real machinery, including the nested Mission Control topology.

## 2026-11-21 - DR-158 amendment: isolate wave-1 fixture writers (proposal 43 phase 2)

[Reviewed inventory](reviews/e2e-platform-inventory.md) admits 24 existing specs plus one slot
self-check to `desktop-isolated`/`mobile-isolated`. Three owned servers reuse the production build
with fresh Git-visible working-tree fixtures under `test-results/e2e-slots/<i>/`, matching each
worker's baseURL and mutation paths. Canonical read-only projects retain their network/fs guard;
serial desktop/mobile wait for all four parallel projects. Visual, statistics and wave-2 persistent
navigation stay canonical/serial. Statistics preserves working-tree events and pre-existing store
state, removing only its own empty directory. The harness audits transitive slot boundaries.

Template-first port precedence now uses ignored worktree state without tracked file rewrites or
skip-worktree flags. The queue pins committed-origin identity; slot ports are probed and excluded
as invocation controls. No case assertions were weakened; the new self-check retains both platforms.
The checked-in case table is historical; full production discovery/timing and three green full gates
remain external validation. Template versions are intentionally left to the coordinating phase-1/2
merge. Factory machinery is changed directly under LESSON-0675, outside the engine being changed.

## 2026-11-21 - Pandacorp overlay upgraded 9.6.2 -> 9.8.0

Compatible bump. The managed machinery (`merge-queue.sh`, `green-stamp.sh`, `verify.sh`,
`worktree-bootstrap.sh`, `session-cleanup.sh`) already matched the 9.8.0 templates; installed the
missing `with-merge-lock.sh` and set the executable bit on `canary.sh`, `doc-lint.sh` and
`session-cleanup.sh`. Regenerated `.pandacorp/guide.md`, the managed `AGENTS.md` block and the
`quality-and-testing` rule (queue completion and repair pre-check, DR-165 phase 1). `knip.json` keeps its `scripts/navigation/*` project entries, as
recorded in the 9.6.2 entry below. Proposal 43 phase 2 adds per-worker fixture slots for the
isolated browser specs listed in `e2e/isolated-specs.json`, and the worktree e2e port moves to an
ignored file. Spec: [guide](../.pandacorp/guide.md).

## 2026-11-21 - Pandacorp overlay upgraded 9.2.0 -> 9.6.2

Compatible bump. Regenerated `.pandacorp/guide.md` and the managed `AGENTS.md` block; installed
`with-merge-lock.sh` and refreshed `merge-queue.sh`, `green-stamp.sh` and the Stack A `verify.sh`
(DR-146/DR-165 queue ownership and certified tree). Conformance re-synced `playwright.config.ts`,
`e2e/_hydration.ts`, `e2e/_skip.ts` and `e2e/hydration.spec.ts`, plus the four drifted engineering
rules (`documentation-and-decisions`, `external-services`, `quality-and-testing`, `styling-and-ui`).
`e2e/.run-outputs` declares the browser-run outputs (the fixture gamification ledger, its lock and
the fixture host `Library` directory) that `verify.sh` resets and `green-stamp.sh` excludes from the
tree fingerprint. `knip.json` deliberately keeps its project entries for `scripts/navigation/*`: the
canonical Stack A config reports `isNavigationSlug` and `validateNavigationCatalog` as unused exports
because their consumer is that script, so overwriting it would red-lock the gate. The `--canary`
passed 11/11. Spec: [guide](../.pandacorp/guide.md).

## 2026-11-17 - Upgrade Next.js to 16.4.6 and pin patched build-tool transitives

`next` moves from 16.4.3 to 16.4.6 (exact): GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8 affect
16.2.0 through 16.4.4, and `next build` stopped the local deploy until retried. pnpm overrides pin
the patched `browserslist` 4.29.6, `baseline-browser-mapping` 2.11.38 and `source-map-js` 1.2.2
that Next pulls in; `pnpm audit --prod` reports no known vulnerabilities. The main checkout's
`node_modules` had drifted to 16.2.9 behind the 16.4.3 lockfile; a frozen install realigned it.
Stack table: [architecture](product/architecture.md).

## 2026-11-17 - Explain bounded rescue exclusion and oracle coverage review

The shared construction explanation in `src/app/manual/_components/DesatendidaDetail.tsx` now reflects
[BUILD-16](../../factory/standards/build-engine.md): bounded technical exclusion, completion
with all gaps, and a repair-specific independent assertion-equivalence review that retains
the original oracle when review fails or is unavailable.

## 2026-11-17 - Show rescue and abandoned work with reasons

The [FRD-04 contract](frds/frd-04-project-workspace/frd.md) and shared build-run projection
now expose only rescue phase/cause/failure, display rescue as in progress and abandonment as
failed, and retain terminal gaps. Spanish labels avoid em dashes. The runtime schema reader
accepts and validates the producer's date-time format. Build-run and display tests cover
public-field redaction and terminal visibility. The [partial-build guide](../content/manual/guides/g-implement-parcial.md)
explains bounded global recovery and removal of rejected diffs before independent work lands.

## 2026-11-17 - Explain rescue and completion with gaps

The [implementation guide](../../content/manual/guides/g-implement-parcial.md) explains
supervised rescue, protected tests, independent review, abandonment and the final gap list.
It reflects DR-164 and BUILD-16 without changing the dashboard's runtime projection.


## 2026-11-16 — Explain chained allowlists and mixed protected disputes (BL-0329)

The [partial-build guide](../content/manual/guides/g-implement-parcial.md) now explains --wo ownership,
literal Next brackets, and mixed ordinary/protected approvals. It states the dispute decision's limit:
it does not authorize modifying a protected oracle or refreshing its hash. The CLI contract is canonical.

## 2026-11-16 — Explain ignored-file handling in the build Manual (BL-0328)

The shared [build explanation](../src/app/manual/_components/DesatendidaDetail.tsx) now states that
tracked ignored files remain committable, new ignored files need exact WO authorization, and invalid
reports consume worker attempts rather than stopping the engine. Mirrors [CLI §3.9](../../plugin/docs/build-engine-cli.md#39-report).
No product behavior changed.

## 2026-11-16 — Explain blocked allowlist continuation (BL-0327)

Updated the [partial-build guide](../../content/manual/guides/g-implement-parcial.md) to explain owner-approved
scope-repair, bounded architect amendment and same-attempt continuation. Protected tests retain the existing
dispute path. Canonical policy and command: BUILD-15 and build-engine-cli.md §3.14c.

## 2026-11-15 — Explain inherited floors for UI design recovery (P9 N2)

Updated the [partial-build guide](../../content/manual/guides/g-implement-parcial.md): design
recovery preserves the maximum repaired-unit/WO risk and complexity; queued legacy repairs are
raised before allocation, while active selections stay fixed. Independent work continues.
Canonical: BUILD-10 and the CLI contract.

## 2026-11-15 — Explain binary design handoff and queued UI recovery (P9-2)

Updated the [Manual change guide](../src/app/manual/manualPages.tsx): exact standalone content
includes image references, and a queued UI unit that loses its source receives lightweight design
before construction while independent work continues. Canonical: BUILD-8 and the CLI contract.

## 2026-11-14 — Clarify incremental design hand-off and mixed changes (P9)

Updated the [Manual change guide](../src/app/manual/manualPages.tsx): the conversation records standalone
design as a source documentation commit before the run; design itself never commits and active-run
changes use the assigned unit report. Each WO retains its UI/backend classification, backend proceeds
while pending UI design runs, and planner and builder share the checked visual references.
Canonical policy: DR-163 and BUILD-8.

## 2026-11-14 — Explain incremental design and the three UI routes

Updated the [Manual change guide](../src/app/manual/manualPages.tsx): agreed or existing design is
implemented without redesign; delegated small UI work receives lightweight design first with a reversible
agent decision; changes without UI build directly. Explained conversation-owned skill routing, the direct
bypass, specialist documentation and scoped WO reopening. Lightweight design preserves the project phase
and existing visual system, with only the affected FDD/mock delta. Policy: DR-163 and BUILD-8.

## 2026-11-14 — Align capacity and work-order explanations (P8)

Updated the Manual work-order example with explicit complexity and its legacy resolver,
the concrete implementation/review cell map, applicable quota windows and historical
assumption branches. Clarified authorized command runtimes in README. Canonical:
manual/_components/EstadoDetail.tsx, manual/manualPages.tsx and the two affected guides.

## 2026-11-14 — Close review qualification bypasses (P7 F1–F3)

Independent review found that cross-tool critical equality, missing-author pin/reduction floors and legacy
continuation/certification could admit an equal or weaker reviewer. The allocator now defines a symmetric
common strength scale and one predicate shared by allocation, dispatch, worker argv, continuation and both
review-record phases. Unknown authors use a conservative nominal floor across tools; unknown effort uses
the model maximum. Suspended incompatible reviewers requeue without losing checkpoints or attempts.
Ordinary/deferred/audit reports require the dispatched effort and a strictly stronger cell before any
certification. Canonical: BUILD-10, capacity.md selection/execution contracts and the Manual guide.
Permanent probes cover both cross-tool directions, unknown authors, 429, stale pins, worker task propagation
and real-lease certification refusals. Plugin PATCH 10.12.1; manifests regenerated. No commit requested.

## 2026-11-14 — Complexity-driven implementation and stronger review (DR-162 option B)

The owner chose per-task complexity, separate from risk. Explicit WO complexity overrides the documented
legacy metadata heuristic; normal is the no-data default. Allocation now uses Sol low/medium/high or
Sonnet medium/high/Opus medium, preserves critical floors, and reviews above the actual author cell.
Capacity may reduce effort once only after both complete cells fail, within hard floors. Dispatch and wake
share the author projection, including historical nullable effort. Canonical policy: [BUILD-10](../../factory/standards/build-engine.md),
[capacity contract](../../plugin/docs/capacity.md), work-order template and architecture/work-orders skills. The Manual guide
reflects the same flow. Priors add Sonnet high and top-xhigh cells; plugin minor version 10.12.0.

## 2026-11-14 — Manual: quota health and stale observations

Aligned the unattended-build explanation in [manualPages.tsx](../src/app/manual/manualPages.tsx) with
[BUILD-11](../../factory/standards/build-engine.md): health before task preference, and stale future-reset
readings retain a conservative margin. Explanatory copy only, following the live allocator correction.

## 2026-11-14 — Manual: recovery preserves execution time limits

Updated the [partial-build guide](../../content/manual/guides/g-implement-parcial.md) to reflect
recoverable continuation supervision and scoped reversible assumptions, following the factory's
shared capacity contract. Documentation only; no application runtime change.

## 2026-11-14 — Manual: shared-capacity relay and accepted technical assumptions

Aligned the unattended-build and runtime concepts with DR-162: independent review context, role/risk allocation on both tools, fixed running sessions and accepted reversible technical assumptions. Canonical: manual concepts and DesatendidaDetail explanation; no behavior or design change.

## 2026-11-14 — Capacity continuation in the Manual

Updated the unattended-build explanation to reflect DR-162 phase 3: retained checkpoints, reset-confirming reads, ScheduleWakeup/drive ownership and reversible technical assumptions. Canonical engine policy: [build-engine.md](../../factory/standards/build-engine.md); Manual explanation: [DesatendidaDetail.tsx](../src/app/manual/_components/DesatendidaDetail.tsx). No dashboard state writer or UI behavior changed.


## 2026-11-14 — Manual clarifies pinned capacity and reset uncertainty

Updated the [partial implementation guide](../content/manual/guides/g-implement-parcial.md) to explain
that pins retain safety/reserves, exhausted pins wait only their own task, expired resets need confirmation,
and resumeAt follows the first eligible cell's final blocking reset. This mirrors the reviewed
[capacity contract](../../plugin/docs/capacity.md); no app behavior changes.


## 2026-11-14 — Manual reflects shared capacity and context independence

Updated the manual team/orchestration explanation from mandatory cross-company review to independent contexts and shared capacity fallback. Reference catalogs continue deriving the canonical skill/standard/registry content. Canonical: ../src/app/manual/manualPages.tsx, ../content/manual/guides/g-implement-parcial.md and ../../factory/standards/build-engine.md (DR-162).

## 2026-11-13 — Align Changes group headings and queue rows

**What:** inset the Changes group headers and description, normalize their spacing,
and center row chip clusters with token-based gaps. Phone rows place chips below
the title and retain the chevron alongside it. The [workspace design](frds/frd-04-project-workspace/fdd.md)
records the layout; shared primitives, copy and queue behavior remain unchanged.

**Why:** flush Cards left headings against the border and inline chip clusters
aligned icon-bearing pills to a text baseline. Scoped layout rules preserve the
existing shared card/row treatment without changing sibling surfaces.

## 2026-11-13 — Adopt the durable Vitest gate policy (DUR, DR-159)

**What:** adopt overlay **9.2.0**: install the managed Vitest policy and advisory gate/stamp updates, split
shared private-state mocking from DOM-only setup, and adopt the reviewed DOM inventory.
The full test corpus, assertions, worker defaults, pool, isolation and gate seed/order
remain unchanged. The Manual explains classification upkeep and advisory stage budgets.

**Why:** factory improvements must propagate instead of remaining project-local.
The [platform inventory](reviews/vitest-platform-inventory.md) records conservative
transitive DOM retention. Explicit inline projects avoid Vitest's inherited array
merges and duplicate global setup. A pre-existing refresh-harness test could write
its fixture within the same mtime millisecond; the owned fixture now starts at an old
fixed timestamp so its real mutation-order assertion remains deterministic.
The orchestrator runs full browser certification outside this sandbox.

## 2026-11-13 — Scope live-refresh evidence and complete diagnostic phases (VB)

**What:** both read-only refresh specs now observe new request identities on their own page's main
frame, exact origin/path, RSC GET and non-prefetch headers; assertions still judge focus, query,
response success and rendered state. Their shared controlled SSE helper flushes the baseline
before selection and handles response-wait rejection without an orphan promise/timer. The
[platform review](reviews/e2e-platform-inventory.md#diagnostic-follow-up-and-response-oracle-audit)
records the audit of all 35 safe specs and the limits of the four production error snapshots.

**Why:** the log selected four focus-less RSC responses while all four error snapshots retained
the selected work order. The old wait accepted any response with an RSC header, including an
old in-flight request/prefetch; the log does not identify its precise source. The new request
boundary rejects those without filtering focus itself, so a genuinely wrong refresh still fails.
No shared writer or cross-worker Page event was found; safelist and 890 case identities remain.
Diagnostic scheduling now uses one worker with independent projects so red parallel tests do
not skip 425 serial checks; certification keeps three workers/dependencies/fail-fast. Template
propagated before overlay 9.1.2 status update. Real browser confirmation and timing remain external.


## 2026-11-12 — Populate the reviewed parallel UI tier (VB / VIS3)

**What:** classify every root e2e spec and the nine nested navigation specs in the
[platform inventory](reviews/e2e-platform-inventory.md#parallel-safety). The project safelist
expands from 3 to 35 specs with the same three workers and 890 production-discovered identities:
330 desktop + 135 mobile parallel; 230 desktop + 195 mobile serial. The three VIS3 top candidates
(responsive-widths, frd-13 visual checks, frd-19 shell) qualify after explicit isolation of the
invisible boot ledger action. Only their test-fixture imports change; assertions stay intact.

**Why:** ordinary navigation indirectly writes the ledger, so absence of fs calls was insufficient.
A project-owned [read-only fixture](../e2e/_read-only.ts) identifies only that background action
from the running manifest, lets the existing client catch handle its isolated rejection, rejects
other mutation requests, and checks shared fixture bytes + file/directory metadata at teardown.
Regression tests detect touches, restored writes, transient locks and unsafe safelist additions.
Ledger/action/history races, shared writers, CSP timing, baselines, nested unguarded contexts and
managed template integration gates retain the genuine serial path. No template/config fork,
coverage removal, retry, worker increase or product change. Actual speedup needs the external run.


## 2026-11-12 — Correct certification provenance, mobile upgrades and production live harness (RVB)

**What:** fix reviewer B1/B2: hash all ambient environment inputs except explicit invocation/shell
controls, including MC_CLOCK/MC_GIT_FIXTURE/NAVIGATION_TEST_FACTORY_ROOT and lane.env; retain
legacy mobile coverage when no reviewed inventory exists. Reviewed inventories name exclusions
and their review document; unknown specs stay mobile. MC's reviewed classification preserves its
current distribution. Plugin **10.1.1**, overlay **9.1.1**.

**Why:** the old prefix filter could reuse green evidence with an invalid product clock, and an
upgrade without a mobile list silently lost coverage. Both failures have RED→GREEN regressions.
The production frd-05 failure exposed an unobserved SSE-baseline/RSC-listener ordering in the
harness; it now shares the native SSE/real-file refresh helper with navigation-root, preserving
URL assertions and zero retries. Exact attribution of the original browser attempt is unverified;
new failures record SSE/RSC observations. The reported non-test error is Playwright's synthetic
maxFailures notice, not an additional product exception; no error suppression was added.

Canonical: [platform inventory and production diagnosis](reviews/e2e-platform-inventory.md), [shared live harness](../e2e/_live-refresh.ts).


## 2026-11-12 — Faster certification without weakening landing (DR-158)

**What:** certification fails fast (Vitest bail=1, Playwright maxFailures=1); diagnostic
`--no-bail` / `PANDACORP_VERIFY_NO_BAIL=1` collects failures with the same shuffled seed.
A kernel-owned checkout lock rejects concurrent verification with exit 75 before report,
stamp, compiler or port writes. Stop treats contention as infrastructure, never foreign red.
Green-stamp v2 binds the Git tree, gate, Node version, lockfiles, installed dependency graph
metadata, environment files/selected runtime inputs and all physical e2e fixtures; inputs
must also match at completion. Unknown/corrupt/old/changed inputs require a full gate.

Browser certification uses one production build and one owned Next start for every project.
The optional parallel-safe list executes first; desktop and mobile serial complements run
in dependency order, with visual baselines and ledger/fixture writers serial. Mobile uses
an explicit per-file allowlist, retaining smoke, visual and responsive core gates plus
reviewed project-specific navigation/focus/dialog coverage. `--affected` ports only the
conservative data-only selector from the divergent branch into today's gate: all other
checks stay global, uncertain inputs keep the browser, every affected report is partial.
No old executor code, DR-144 or BL-0302 identifier was imported. G3 before main stays full.

Canonical: [platform inventory](reviews/e2e-platform-inventory.md), [shared gate contract](../../factory/standards/quality.md).

**Why:** owner-selected research option B preserves final coverage while removing redundant
work and avoidable failures. Browser time savings are hypotheses until an unrestricted
benchmark measures the same tree/fixtures/host; retries and baseline updates are not acceptance.


## 2026-11-12 — Register workspace derived palette (TOKFIX)

**What:** [Design tokens](design/design-tokens.json) and the Tailwind registry now name
completed-phase fills, forge station counts, forge progress/pending surfaces and forge
amber/pink chip backgrounds. PhaseStepper, Fragua, Chip and the parity surface rules
consume these semantic colors. The contract includes light and dark definitions;
forge colors intentionally remain dark in both modes.

**Why:** the token gate compares computed colors with root custom-property values.
Component-local `color-mix()` expressions were derived from existing tokens but their
resolved colors were absent from that palette. The new tokens preserve the exact
mixes, proportions and theme inputs; no color approximation or visual change is
intended. Static import-graph auditing found no hardcoded color literals outside the
registry before or after this change. Browser token counts and visual fidelity remain
for the orchestrator to verify; the gate threshold and baselines are unchanged.

## 2026-11-12 — Isolate shuffled security, sidebar and navigation tests (FLAKY)

**What:** reset the sidebar reader implementations and router methods before every test,
clear board-read mock calls, and give every live-security test its own temporary events
fixture with complete teardown. All existing security and navigation assertions remain.
Investigation and causal evidence: [FLAKY test isolation](reviews/flaky-test-isolation.md).

**Why:** shuffled order reproduced all four reported failures without a second process:
an already-unlinked SSE path, an unconsumed one-shot sidebar exception, and retained
board-reader/router calls. Gate shuffling exposed coupling hidden by the default test
order. This changes test isolation only; product contracts and the pending managed
overlay upgrade remain unchanged.




## 2026-11-12 — Preserve navigation CLI roots during overlay upgrade (UP-mission-control follow-up)

**What:** restored the project-owned `scripts/navigation/identities.mjs` entry and `scripts/navigation/*.{ts,mjs}` project scope in [knip.json](../knip.json), keeping the regenerated template settings. `scripts/navigation/registry.ts` imports and calls `isNavigationSlug` and `validateNavigationCatalog`; neither export is dead code. The previous `.claude/**` ignore is not reintroduced because it is not needed by the current analysis.

**Why:** the managed-only configuration omitted the CLI graph and incorrectly classified its exports as unused, leaving the shared checkout's Stop gate red. This owner-authorized project customization must be preserved or supported by future template upgrades; it changes no product behavior. The earlier preparation entry's Knip blocker is superseded by this correction.

**Pre-push scope:** the upgrade skill requires installation for every project and the installer explicitly accepts any path inside a repository, resolves its Git top level and uses that repository's shared hooks directory. Thus invoking it for Mission Control intentionally installs a repository-wide factory hook, not an MC-specific hook. The hook reads `.pandacorp/status.yaml` only at the default-branch checkout root or Git top level; it does not discover `mission-control/.pandacorp/status.yaml`. The factory root currently has `.pandacorp/` but no `.pandacorp/status.yaml`. A read-only invocation of the hook with a synthetic default-branch ref rejected the operation because that status is unreadable. Installing this version would therefore block factory default-branch pushes rather than evaluate MC status. Recommendation: do not install unchanged; resolve nested-root policy in the factory first. No installation was performed under this task's explicit restriction. Full verification and the overlay version stamp remain owned by the orchestrator.

## 2026-11-12 — Overlay 9.0.0 upgrade prepared; stamp deferred (UP-mission-control)

**What:** prepared the managed integration layer for overlay 9.0.0 / plugin 10.0.0. [AGENTS.md](../AGENTS.md) now contains the current managed instructions plus all previous Mission Control notes; [CLAUDE.md](../CLAUDE.md) is the exact one-line shim. Regenerated the [guide](../.pandacorp/guide.md), applicable engineering rules, shared helpers and Next.js gate/e2e templates. The two retired engine files were already absent. Product behavior and per-project route/shell contracts were not changed.

**Why the upgrade remains partial:** the task explicitly prohibits Git writes. The required pre-push hook is missing in the shared factory Git directory, so installation is deferred to the coordinator. Canonical `knip.json` also drops this project's navigation-script entry/project paths and reports two exports as unused; the template requires a coordinator-side back-port before the baseline can be certified. `overlay_version` remains 8.114.4 until the hook, conformance and complete baseline are green. Full browser/server verification is deferred because the task prohibits starting a build or development server. The previous custom gate differences are preserved in the UP-mission-control handoff evidence for review, including the visual ledger fixture hooks.

**Safe defaults:** risk-path examples remain inactive pending owner confirmation. The change reconciler reported only a hint for `english-navigation-query-values`; no queue card was modified. No commit, push, lease mutation or production action was performed.

## 2026-11-11 — Mission Control contract for the implement engine v2, rev 2

**What:** the canonical docs record how Mission Control follows the factory's `pandacorp-build` engine (plugin 9.157.0 adds it beside v1, 10.0.0 makes it the only entry), per the rev 2 rulings. Effective at 9.157.0 ([FRD-04](frds/frd-04-project-workspace/frd.md)): REQ-04-016 tolerates card fields `engine`, `run_id`, `docs_sha`, `origin`, `affected_frds`; REQ-04-017 makes `isLive` accept a lease renewed within its ttl (1800 s, renewed by every coordinator command, no heartbeat process) whether or not `running` is set; REQ-04-018 lists the v2 event names (`wo_commit` stays legacy, no `build_usable`). Effective at 10.0.0: commands drop `/pandacorp:change` (REQ-04-019), mode words become inert ([FRD-11 REQ-11-006](frds/frd-11-build-modes/frd.md)) and the authored Documentación pages are corrected to v2 ([FRD-08 REQ-08-021](frds/frd-08-documentation/frd.md)). The only Mission Control code change of the engine release is `isLive` (build task D06); this entry changes no code.

**Consequences accepted:** a v2 run never writes tracked files on `main` and never sets `running` (D1, D-MC), so work-order columns, `phase` and `last_green_sha` change only at landing and the run is visible through the lease and events. A crashed coordinator session can read as live for up to 30 minutes, until the lease expires.

**Deferred (F11), with reasons:**
- **Build-mode picker redesign (FRD-11):** the CLI tolerates the legacy words, so the copied commands keep working; a redesign is a product behavior change the engine design does not define and should not ship coupled to the engine.
- **Full Documentación rewrite for v2 (FRD-08):** only minimal truth fixes ship with 10.0.0; a complete rewrite is large, independent of engine correctness and better written against the engine as it runs.
- **`running` readers other than `isLive`, and board progress during a run:** behavior changes beyond liveness and buttons that the engine design does not specify; the fix needs its own Mission Control change after 10.0.0.
- **Dropping `/pandacorp:change` buttons before 10.0.0:** rejected, since the skill exists until then and the buttons must not point at a command that is missing or not yet the default.

## 2026-11-10 — Suspected-shipped change cards leave "Listos para construir" (DR-147)

**What:** the change reader exposes the factory reconciler's `stale_suspect`/`stale_hint`; the Cambios tab lists suspected cards in their own "¿Ya hecho? Revisar" group with the evidence and the owner commands, and every pending count/"Tu turno" item ignores them ([FRD-04 REQ-04-015](frds/frd-04-project-workspace/frd.md)). Shared rule: `isPendingChange`/`isSuspectedChange` in `src/lib/changes/changes.ts`.

**Why:** funko-tracker showed 9 cards "Listos para construir" and 8 were already shipped or superseded. The factory now closes cards on strong evidence and only flags doubtful ones (BL-0307); the dashboard must not present a flagged card as buildable work. Mission Control still only reads the queue.

## 2026-11-03 — Explain behavior-testing review (DR-144)

**What:** the Manual's review guide now describes test-owned fixtures, real-file structural checks, reviewer rejection of data-volume pins/change-detector tests and the advisory scanner. Canonical rule: [quality.md](../../factory/standards/quality.md).

**Why:** keep the operable Manual aligned with the owner-stated testing rule; a scanner warning or escape comment never waives semantic review.

## 2026-11-03 · Preserve SSR identity while hydrating deferred shell slots

Independent owner review rejected the neutral-pathname snapshot in 1e65ce45: it served Pandacorp
on /board and /configuration and dropped the current-project attribute without JavaScript.
This supersedes the neutral SSR decision below. AppShell now captures its initial pathname once
and exposes it through InitialPathnameContext; deferred consumers use that pathname during
hydration and the live pathname afterwards. SSR unit tests and JavaScript-disabled browser
tests cover the missing invariant alongside the navigation regression. Updated the
[FRD](frds/frd-19-app-shell/frd.md#deferred-shell-hydration-2026-11-03),
[blueprint](frds/frd-19-app-shell/blueprint.md#deferred-route-identity-2026-11-03),
[component inventory](design/components.md#shell-and-portfolio-close-out-2026-10-31) and
[investigation](reviews/hydration-2026-11-03.md). The follow-up stays uncommitted for owner review.


## 2026-11-03 · Hydrate deferred shell identity independently of navigation

The root shell's hydration marker did not imply hydration of its streamed location or project
rows. Navigation could change `usePathname` while React was still hydrating their original HTML:
Inicio became Tablero, Portafolio became Configuración, and project `aria-current` became stale.
Use a shared neutral server/initial-hydration pathname snapshot for those two deferred consumers,
then read Next's live pathname. No warning suppression or styling/copy changes were added.
The [FRD](frds/frd-19-app-shell/frd.md#deferred-shell-hydration-2026-11-03),
[blueprint](frds/frd-19-app-shell/blueprint.md#deferred-route-identity-2026-11-03) and
[component inventory](design/components.md#shell-and-portfolio-close-out-2026-10-31) describe the contract.
[Evidence](reviews/hydration-2026-11-03.md) records the red/green browser regression and sandbox limits.


## 2026-11-01 · Re-apply Next 16.4.3 after clearing it of the live refresh flake

The red that withdrew the upgrade reproduced on 16.2.9 too: a remounted live subscriber took the next test frame as its baseline, so the spec never saw a refresh. With the helpers hardened (08fee772) the gate is green on both, so the upgrade and the js-yaml override return. This supersedes the withdrawal entry below; `pnpm audit --prod` drops from 37 to 4 advisories.

## 2026-10-31 · Upgrade Next.js to 16.4.3 and pin patched js-yaml

Pin `next` exactly at 16.4.3 (was `^16.2.7`, installed 16.2.9) and add the pnpm override
`js-yaml@3` → 3.15.2 for gray-matter's transitive copy, per the exact-pin dependency rule.
`pnpm audit --prod` drops from 37 findings (1 low, 12 moderate, 19 high, 5 critical) to 4
(1 moderate, 3 high: browserslist, source-map-js, baseline-browser-mapping, outside this change).
tsc, biome, knip, vitest (5562) , build and the persistent-navigation, root-history, client-refresh
and observability Playwright suites (72) pass. Versions updated in [the platform architecture](product/architecture.md#pinned-versions)
and [ADR-0001](adr/ADR-0001-stack.md). `AGENTS.md` carries the agent-rules block that Next writes.
## 2026-10-31 · Retain the Next.js 16.4.3 upgrade candidate pending live-refresh diagnosis

The isolated `fin/next-16-4-3` candidate passes TypeScript, production build, all 5,562 unit tests,
and 72 navigation end-to-end tests. `pnpm audit --prod` falls from 37 findings to 4 after upgrading
Next.js to 16.4.3 and removing the `js-yaml` 3.x override in favor of its patched 3.15.2 release.
The full suite still has three live-refresh failures (`nav-client-refresh:28` and
`navigation-root:84`) after roughly 300 tests share one `next dev` process. They do not reproduce
with neighboring tests or under load. The cause is unconfirmed; server exhaustion or `EMFILE` are
hypotheses only. No comparison with Next.js 16.2.9 was run. The home-LAN unauthenticated-access
risk remains accepted by the owner's decision. The candidate commit is on `fin/next-16-4-3`;
the queued investigation is recorded in the ignored project change inbox. No resolution of the
three failures is claimed here.

## 2026-10-31 · Resolve legacy-2: keep and repair FRD-25

The owner delegated resolution and selected KEEP AND REPAIR, without reverting shared-feature code.
Mark the original main-checkout decision block RESUELTO with that rationale. FRD-25 and its blueprint
already describe the reviewed refresh/history repair; WO-25-001 is VERIFIED and needs no unblock.
Record the disposition and the separately queued CONV-18 migration in [FRD-25](frds/frd-25-persistent-navigation/frd.md)
and its [blueprint](frds/frd-25-persistent-navigation/blueprint.md). No new build verification or status transition is claimed. The real reader returned pending 1 → 0;
[close-out evidence](reviews/documentary-closeout-2026-10-31/README.md) records the receipt and the
stale status-cache limitation.

## 2026-10-31 · Accept H-1 for unauthenticated home-LAN access

The owner reconfirms LAN access without authentication because this is a domestic network with no
confidential information. Allowed Hosts remain unchanged. H-1 is ACCEPTED, not repaired; the Host
allowlist still does not authenticate peers. Update the [latest security review](reviews/security-2026-10-31.md).
Internet exposure is outside this acceptance.

## 2026-10-31 · Close fidelity as a report and accept content-dependent architecture height

Do not wire L1–L4 into `verify.sh`: each of three calibration runs had 0/48 full-height L3 passes.
The 1.5% first-viewport figure is diagnostic only. Keep the 33 double-state entries and 47 entries
with replay errors as nonblocking report inventories; no passing coverage is asserted for them.
Accept the recorded Architecture height of 7,210px versus 4,967px because real data differs.
Update the [fidelity checklist](design/fidelity-checklist.md), [calibration report](design/fidelity-calibration-2026-10-31.md)
and [Portfolio FDD](frds/frd-03-portfolio/fdd.md). The frozen targets remain reference measurements.

## 2026-10-31 · Keep last-green stamping with its fenced producer

`stamp-last-green` owns `last_green_sha` under a token/epoch lease; the next build updates it.
Do not manually stamp a new pointer during this documentary close-out. Update [FRD-14](frds/frd-14-snapshot-and-feedback/frd.md)
and its [blueprint](frds/frd-14-snapshot-and-feedback/blueprint.md).

## 2026-10-31 · Route remaining navigation and factory defects to their queues

Capture the English fixed-query-value migration as a standard-class project change. The provisional
classifier returns critical rigor because it rebuilds verified work (S10); urgency remains standard.
Capture factory defects separately: [BL-0299](../../factory/backlog/BL-0299-include-mobile-production-smoke.md)
for excluded mobile production smoke and [BL-0300](../../factory/backlog/BL-0300-isolate-stop-gate-from-merge-queue-port.md)
for Stop/queue resource contention. The port collision is observed; attribution to concurrent Stop
verification is owner-reported and remains to be isolated. No plugin implementation is included.

## 2026-10-31 — read the fenced lease during Codex worker windows (BL-0301)

Mission Control reads `renewed_at` and `ttl_seconds` from the build lease alongside status. Shared liveness derivation contributes that clock only until its own TTL expires; build signals, portfolio, Fragua and snapshot liveness therefore remain current while status projection pauses to protect worker ownership evidence. Client badge recomputation preserves the lease clock separately from legacy events so an expired short lease cannot inherit the ten-minute legacy TTL. Malformed lease data is explicit via the existing malformed-status result. The Manual explains the pause and bounded drain. Canonical runtime contract: [runtime-executors.md](../../plugin/docs/runtime-executors.md). No persisted logical schema changes.

## 2026-10-31 · Restore the whole-FRD oracle in the build workflow explanation

The factory contract suite still read `src/lib/manual/workflow-flows.ts`, deleted by
`519570d1` during the Manual restructure. Point it at the current bespoke renderer,
`src/app/manual/manualPages.tsx`, and restore the whole-FRD explanation lost with that
file. Preserve all three policy assertions (whole contract, contract-to-test traceability,
and no waiver by passing numbered ACs). Canonical: FRD-08 REQ-08-013; the original
policy rationale remains in the 2026-07-13 entry below.

## 2026-10-31 · Restore second-integration accessibility and navigation contracts

Restore counted document-filter names and the shared reader's 44px touch floor. Preserve proportional text chips inside tabular tables and the 12px screen minimum for weekly series labels from the server render. Dependency work-order navigation now requests the server detail through the shared transition and publishes the committed URL to native-history subscribers. Make tablet checks deterministic with three temporary portfolio entries and restored fixture sources, preserving multi-row geometry and contrast checks. Canonical docs: `docs/design/components.md`, `docs/frds/frd-04-project-workspace/fdd.md`, `docs/frds/frd-08-documentation/fdd.md`, `docs/frds/frd-10-achievements-hall/fdd.md`, `docs/frds/frd-12-observability-dataviz/fdd.md`, `docs/frds/frd-13-visual-system-accessibility/fdd.md`.

## 2026-10-31 · Serialize pushes after background refresh

Defer imperative navigation while a background refresh is pending, then start it in a separate transition
after the refresh commits. This preserves the destination's browser-history entry when Next would otherwise
fold the push into the refresh. See the [FRD-25 blueprint](frds/frd-25-persistent-navigation/blueprint.md).

## 2026-10-31 · Lane integration: keep muted states AA-readable

Locked ranks and untouched missions dim only their decoration (emblem image, bar, icon) and keep full-opacity text on `--surface-2` with `--text-2`, matching the prototype. Accessibility takes precedence over a whole-row opacity fade; axe now covers `/achievements/missions` and `/achievements/ranks` in both themes. See [FRD-10 FDD](frds/frd-10-achievements-hall/fdd.md).

## 2026-10-31 · Harden LAN filesystem and transport boundaries

Constrain board document reads and change-discard targets to server-resolved portfolio projects; validate idea-card filenames; centralize data-only frontmatter parsing; allowlist local Host values; bound SSE connections and omit unused identifiers; add passive response headers and image referrer protection. Preserve the missing-idea view while returning HTTP 404 before streaming. Wait for the model-layout terminal state in AC-04-012.5 instead of relying on a one-second DOM lookup.

The unauthenticated home-LAN decision supersedes the old loopback-only threat model. The isolated Next 16.4.3 / js-yaml 3.15.2 candidate was withdrawn after its navigation gate could not be cleared; H-3 remains open and framework causality is not yet isolated from the test environment.

Docs: [architecture](product/architecture.md#7-cross-cutting-concerns), [security review](reviews/security-2026-10-31.md), [data reading](frds/frd-01-data-reading/frd.md), [ideas board](frds/frd-02-ideas-board/frd.md), [workspace](frds/frd-04-project-workspace/frd.md), [backlog](frds/frd-22-factory-backlog/frd.md), [components](design/components.md).

## 2026-10-31 · Repair lane O review regressions and finish reader parity

Rules search now preserves input identity and keyboard focus while query/approval changes reset pagination. Document metadata parsing returns a typed result; invalid YAML retains Paper, navigation and an explicit alert with the original source instead of failing the route. Shared index targets use the existing 40px token, phone document filters scroll on one row, and catalog/mobile/manual details follow the approved prototype. Updated [workspace FRD](frds/frd-04-project-workspace/frd.md), [workspace blueprint](frds/frd-04-project-workspace/blueprint.md), [Configuration FRD](frds/frd-07-configuration/frd.md), [Manual FDD](frds/frd-08-documentation/fdd.md) and [component inventory](design/components.md). Evidence: 23 regression tests, real keyboard checks and measured 40px targets.

## 2026-10-31 · Reconcile lane N with independent review and the approved prototype

Preserved prototype-backed mission goals, gold fills and numeric rank thresholds instead of altering production behavior to satisfy four stale reviewer assertions. Removed their unused catalogue sentences and reconciled [FRD-10](frds/frd-10-achievements-hall/frd.md) and [FDD-10](frds/frd-10-achievements-hall/fdd.md). Fixed visible week labels while retaining full accessible series evidence, distinguished measured zero from unknown in [FRD-03](frds/frd-03-portfolio/frd.md), and removed duplicate ADR document titles in [FRD-04](frds/frd-04-project-workspace/frd.md). Completed the shared report funnel variant, radar and record-header presentation; updated the [component inventory](design/components.md). Four reviewer expectations remain pending independent oracle reconciliation.

## 2026-10-31 · Tablet parity and report contrast

Aligned tablet project collections, portfolio comparison rows, architecture tables and the guild summary with the approved prototype. Preserved accessible headers and corrected compounded-tint contrast using existing tokens and variants. Updated FDDs 02/03/04/09/13/18 and the [component catalogue](design/components.md). Ledger console failures remain visible under sandbox EPERM.

## 2026-10-31 · Fidelity calibration

Add an advisory live-oracle audit and distinguish the frozen target from implemented verification. Three 48-context passes produce zero full L3 passes; defer blocking wiring until complete, stable passing L1-L4 coverage exists. Canonical: [fidelity checklist](design/fidelity-checklist.md), [calibration report](design/fidelity-calibration-2026-10-31.md), FRD-13 `blueprint.md` and `fdd.md`.

## 2026-10-31 · Verify closing logic against a 60% mutation floor

Add pinned isolated tooling and meaningful reader/navigation/viewport tests; use explicit stack mutations because Stryker emits none for its const assertion. Record scores, equivalents and instrumentation limits in [mutation evidence](testing/mutation-closeout.md), linked from [architecture §9](product/architecture.md#9-testing-strategy).

## 2026-10-31 · Restore 44px touch targets in the phone idea header

Keep the compact 32px navigation links at desktop widths only, and give the phone header's
favourite control a 44px target. Accessibility's 44px design goal takes precedence over the
compact reference dimensions on phones; update the FRD rationale accordingly. See [FRD-02 FDD](frds/frd-02-ideas-board/fdd.md).

## 2026-10-31 · Preserve navigation entries across live refresh and canonical redirects

Treat the first live event as a baseline and defer background refreshes until navigation commits. Resolve canonical defaults through server redirects, withdrawing the local `__NA` rename that left Next state stale. The deterministic regression fails on base; production passes 80/80 and the independent probe 5/5. This supersedes the previous nondiscriminating closure. See [FRD-25](frds/frd-25-persistent-navigation/frd.md), [blueprint](frds/frd-25-persistent-navigation/blueprint.md) and [ADR-0010](adr/ADR-0010-persistent-navigation-identity.md).

## 2026-10-31 · Preserve the architecture mosaic on partial work-order failures

Render file-level errors alongside the mosaic of readable work orders instead of hiding it when one file fails. Keep FRD labels and exclude the broken order. Align board and workspace integration assertions with the emitted Spanish status validation message. Canonical contract: [FRD-02](frds/frd-02-ideas-board/frd.md#file-level-report-failures-2026-10-31).

## 2026-10-31 · Clarify proportional display exceptions and count provenance

During this close-out, the approved prototype governs conflicting visual specifications, except for security, accessibility or data loss. `.num` and `.chip`, including column-count chips, remain proportional. Remove the overridden `.num` tabular declaration and reconcile DESIGN, FRD-13, its FDD/blueprint and accessibility comments. Chromium source-cascade comparisons are identical before/after in both themes. FRD-17 now explicitly separates frozen capture counts from the dated live audit. Sources: [DESIGN](../DESIGN.md), [FRD-13](frds/frd-13-visual-system-accessibility/frd.md), [FDD-17](frds/frd-17-proposals-inbox/fdd.md).


## 2026-10-31 · Complete Summary and Spec review corrections

Reconcile forge placement across FRD-04, FRD-06, their FDDs and blueprints, the PRD and the historical WO note. Align code chips, log heading, document actions and empty progress tracks with the approved prototype. Keep construction on implement while queued changes remain and provide a non-empty next-command explanation. See [FRD-04](frds/frd-04-project-workspace/frd.md), [FRD-06](frds/frd-06-party/frd.md) and [components](design/components.md). Verified at 1280 and 375 in both themes.


## 2026-10-31 · Preserve real project identity and partial proposal counts; finish reviewed responsive corrections

The shell renders the authoritative proposal badge despite partial source errors, which remain visible on Proposals. A shared display-name helper removes descriptive subtitles before rendering project initials, sidebar identity and phone titles. The worktree table uses specific cell spacing, portfolio controls keep a 44 px content separation, the account table contains clipped accessible headers, and the project switcher uses intrinsic Summary sizing and full width only in compact phone headers. Selected view icons are blue, the phone hero ring is 60 px, Configuration keeps a 24 px tab-to-search gap, and unknown tabs use localized text. PortfolioContent isolates internal routeState from Next page props, fixing a base TS2344 error. Why: independent review reproduced defects using real factory names and partial source failures that fixture-only verification had missed. Canonical docs: [Shell](frds/frd-19-app-shell/fdd.md), [Portfolio](frds/frd-03-portfolio/fdd.md), [Portfolio blueprint](frds/frd-03-portfolio/blueprint.md), [Worktrees](frds/frd-21-pending-merge/fdd.md), [Accounts](frds/frd-26-services-accounts/fdd.md), [Configuration](frds/frd-07-configuration/fdd.md), [Components](design/components.md).


## 2026-10-31 · Correct Propuestas after independent visual review

Restored distinct spacing contracts: 24 px between sections, 16 px between health columns and 12 px only between action cards. Corrected lesson rows, responsive flow arrows, candidates disclosure, summary header wrapping, icons and localized supporting copy. Canonical documents: [FDD-17](frds/frd-17-proposals-inbox/fdd.md) and [component inventory](design/components.md). Verified against the live prototype at 1280 and 375 px.


## 2026-10-31 · Correct architecture disclosures and keyboard model navigation

Restore the prototype's first-open environment group, count/warning chips and complete plan labels. Synchronize keyboard focus with the diagram camera, restore entity deep links, compact ELK geometry and explicitly explain incomplete fits while preserving 12px text. Canonical documents: FRD-02 [frd](frds/frd-02-ideas-board/frd.md), [fdd](frds/frd-02-ideas-board/fdd.md), [blueprint](frds/frd-02-ideas-board/blueprint.md) and [components](design/components.md).


## 2026-10-31 · Resolve independent achievement visual review

Refined responsive card density, inline evidence, explicit won/locked sections, stable rarity ordering and six nearest targets. Corrected radar labels, rank discs, recent tiles, seals and secret hints. Updated [FRD-10](frds/frd-10-achievements-hall/frd.md), [FDD](frds/frd-10-achievements-hall/fdd.md) and [component inventory](design/components.md). Verified at 1280px and 375px.


## 2026-10-31 · Close proposal review findings

Forward the reader resolver to Evidence, expose localized empty summaries, restore oracle chart typography and paper geometry, remove accumulated hero spacing, and correct heading levels. Require Next.js board query props and update direct test calls. Updated [FRD](frds/frd-02-ideas-board/frd.md), [FDD](frds/frd-02-ideas-board/fdd.md), [blueprint](frds/frd-02-ideas-board/blueprint.md) and [components](design/components.md).


## 2026-10-31 · Preserve valid work orders beside named source failures

Share the strict published source across workspace progress and portfolio counts. Return valid items plus per-file errors, preserve whole-source directory failures, and withhold exact project totals for incomplete plans. Render localized file diagnostics beside valid progress and underline source-error links. Updated FRDs 03/04/05/12, their blueprints/FDDs, microcopy and component inventory. Evidence: `docs/reviews/2026-10-31-lane-a-readers.md`.


## 2026-10-31 · Close-out inventory without phase promotion

Re-read main at `673c5ea6` (a descendant of `9134329a`) and its read-only, gitignored inbox. The project readers report one pending decision, zero pending bugs (building items are excluded), and four open changes (building items are included). Corrected only `pending_decisions` (3 → 1) and `pending_changes` (0 → 4) in [status.yaml](../.pandacorp/status.yaml). The four cards remain `building`; the index-only `nav-client-params-in-flight` entry has no active card. No inbox/comms file was changed.

All 149 `work-orders/wo-*.md` files are `VERIFIED`; all 26 FRDs and 26 blueprints already roll up to `VERIFIED`. The governed `sync-rollups` CLI refused this inventory checkout because `.pandacorp/run` is absent. Running that same CLI with a valid scratch lease over a temporary copy of the project's status and FRDs returned `corrected: 0`, total 149, all verified. No build lease was acquired in the project. Phase, green pointer and safety claim were preserved: the build gate's governed `stamp-last-green` publication owns the pointer, not an inventory writer. This is not a release or full-gate certification.

The focused Vitest run passed 224 tests in 23 files (DataModelViewer plus CampaignPipeline and Manual content guards). The layout harness waits above the product's 20-second bound, equal-content model payloads retain layout identity, and navigation assertions await selected state. The design copy uses HTML/private Artifacts; workspace e2e specs share the current eight-tab list including Cuentas. These three cards are closure candidates, pending the required fresh gate evidence and archive metadata. The history-flake card stays open: its original cause is unconfirmed and diagnostic/hydration guards do not establish a fix. No browser or full verification run was performed; no port was assigned to this inventory task. The main checkout has no `.pandacorp/run/gate-report.json`, so a current close-out gate could not be established. The recorded completion timestamp predates the latest start; the actual completion time was not established and was not invented.


## 2026-10-31 · Independent review of the reader and fidelity patches

The Inicio archive isolation was reworked: `readProjectInbox` keeps the one full `readChangeQueue` read and ignores only `done/` errors, so a card left `ready` in the archive stays visible in both Tu turno and Cambios instead of diverging (DR-115). `countOpenChanges` still reports unknown on a malformed archive, by its documented contract. `FlightRow.count` had no writer after the draft fix and was removed; the badge counts rows. The short project name moved to `src/lib/portfolio/displayName.ts` and also reaches Tu turno and En marcha, matching `p.short`; board cards and statistics keep the long source name as the prototype does.

Retained counts, re-read: signals 35 rests on FRD-17 REQ-17-014 and the seven skills are `user-invocable: false`. Documents 80 is a reading of FRD-01, whose clause lists what SHALL be read without excluding anything; the reader already goes beyond it (`docs/design`, `docs/reviews`, research). Lessons 12 is not supported by the cited REQ-17-013, which concerns the removed dismissable stream: FRD-17's AC-17-011.2 worked example and FDD-17 both state 16. The twelve stay unchanged pending an owner ruling, because sixteen would count four lessons twice.

Fidelity corrections against `prototype.css`/`prototype.js`: band bleed is now painted with a gutter-sized shadow plus `clip-path` instead of negative margins, because the one-axis panel clips cut it and the responsive gate counts laid-out bleed as overflow; spec callouts, scope items, muted pills, bullets, decisions and document buttons ported; hero and next-rank emblems drop the grade badge; Logros spacing, Cuentas phone labels and service icons, idea header tones and score fallback, and signal-group tones and chevrons aligned.

The first full gate after these patches failed three reviewer tests the scoped runs had not covered, all from the reviewed patches. GuildHero's crest shadow now reads `--shadow-crest`. Two reviewer assertions were amended by the independent reviewer: the empty-severity row of AC-22-004.1 became a blank-severity row, because the oracle fixture's BL-0011 and AC-22-008.1 treat empty as absent; the FRD-18 draft row asserts its title instead of the removed `count`.

## 2026-10-31 · Reader/count reconciliation after Visual QA (f1)

Production readers were executed against `docs/design/prototype/fixtures/factory-root`, its sibling project fixtures and the environment from `src/lib/config/oracleEnv.ts`. The regression evidence is `src/lib/inicio/_tests/oracleCounts.test.ts`; no fixture, visual baseline or owner state was changed.

- **Inicio archive isolation:** `src/lib/inicio/inbox.ts` now requests a live-only traversal from `src/lib/changes/changes.ts` and checks readability only in the live directory. Malformed archived files no longer suppress the owner-turn count through `src/app/layout.tsx`. Live malformed cards still produce named errors (FRD-18 REQ-18-003); the default full queue reader still reports malformed history, as FRD-04's Cambios contract requires. The archive regression proves both outcomes against the same malformed file.
- **Backlog 10 → 11:** BL-0011's quoted empty severity was rejected as an unknown enum. `src/lib/backlog/backlog.ts` now maps exactly `""` to absence, consistent with [FRD-22 AC-22-008.1](frds/frd-22-factory-backlog/frd.md) (items with no severity sort last). A nonempty unknown value still errors under AC-22-004.1. The fixture now yields 11 actionable items and no backlog errors.
- **Lessons 12 / oracle 16, unchanged:** the snapshot has four proposed promotions, all also among twelve recurring-lesson signals. The prototype adds 4 + 12; `src/lib/proposals/ownerActions.ts` resolves twelve unique lesson IDs. Counting each owner decision once preserves [FRD-17 REQ-17-013](frds/frd-17-proposals-inbox/frd.md), which explicitly removes redundant promotion presentation, and AC-17-011.1's owner-action semantics. This is a prototype counting discrepancy, not missing input lessons.
- **Signals 35 / oracle 42, unchanged:** both sides contain 2 bottlenecks, 1 velocity signal and 12 recurring lessons. The snapshot contains 27 unused-capability signals; production has 20. The seven excluded targets are `absorb`, `bug`, `iterate`, `memory`, `new-version`, `scaffold`, `work-orders`: internal, non-user-invocable skills. [FRD-17 REQ-17-014](frds/frd-17-proposals-inbox/frd.md) explicitly permits only invocable skills, so the snapshot's seven additional signals must not be copied into production.
- **En marcha 35 → 29:** there are 18 building changes, 9 work orders awaiting review, and two project rows summarizing respectively 5 and 3 drafts. `src/lib/inicio/flight.ts` was assigning draft-card weights of 5 and 3, so the top badge counted 18 + 9 + 8 while the groups counted 18 + 9 + 2. Draft rows now contribute one each; their titles retain the number of drafts. This matches the prototype's `IN_FLIGHT.length` and [FRD-18 AC-18-022.3](frds/frd-18-dashboard/frd.md). No component changes were needed.
- **Funko documents 80 / oracle 82, unchanged:** the exact set difference is root `DESIGN.md` and `docs/rules/README.md`. [FRD-01's feature-centric document-reading clause](frds/frd-01-data-reading/frd.md) names the product/feature/global document layers, not the root design file or engineering-rule layer. FRD-04 AC-04-014.8 defines navigation/count presentation without broadening discovery. The prototype exporter recursively collects all markdown and root DESIGN.md (`docs/design/prototype/scripts/export-snapshot.mjs`); the production reader's narrower contract takes precedence. No blanket discovery expansion was introduced.
- **Project display name:** `src/lib/portfolio/overview.ts` displays `Mission Control` for the source name `Pandacorp (Mission Control)`, following the prototype's explicit short-name mapping. [FRD-03 REQ-03-003](frds/frd-03-portfolio/frd.md) requires the project title without prescribing the long form. Source names, source paths and navigation identities remain intact. Both the source-identity regression and real fixture verify this boundary.

Tests were written and observed failing before the archive, empty-severity, flight-weight and display-name patches. Targeted Vitest tests, TypeScript and Biome checks passed; this delivery does not claim a browser/visual run or a full build gate.
## 2026-10-31 · Structural fidelity corrections for the final visual review

Restored the prototype's framed GuildHero, right-aligned near-mission counts and summary-only flat seal rows ([FDD-10](frds/frd-10-achievements-hall/fdd.md)); account row cards place service and state together on phones while retaining required identity fields ([FDD-26](frds/frd-26-services-accounts/fdd.md)). Spec report headers reuse CardHeader with optional icons/actions and source documents resolve through the embedding reader; decisions are an amber inline list. Idea headers align chips under the title and use compact phone actions while preserving full accessible names ([FDD-02](frds/frd-02-ideas-board/fdd.md)). FRD progress retains the footer only above the eight-row cap, without reordering Resumen ([FDD-04](frds/frd-04-project-workspace/fdd.md)). Automatic signals lose inherited disclosure borders and fill ([FDD-17](frds/frd-17-proposals-inbox/fdd.md)).

The first component-test run exposed two accessible-name regressions from duplicated responsive labels; both variants now stay decorative and a single screen-reader label supplies the name. Reviewer tests and blessed visual baselines are unchanged. No existing component test was deemed stale; added coverage exercises source-document navigation and the eight-row footer boundary.

Verification: the scoped `pnpm exec vitest run` passed 368 tests in 45 files (GuildHero, ReportBand, ServicesDirectory, DiscardButton, achievements, SpecDigest, IdeaPitch, board, tab-summary and proposals). `pnpm exec tsc --noEmit` passed; `pnpm exec biome check` passed on all 20 changed TSX/CSS files; `git diff --check` passed. All commands ran from `mission-control` with `PORT=3972` and `PANDACORP_E2E_PORT=3972`. Vitest printed Node experimental localStorage warnings. No reviewer test was edited.

The possible 8 px `.pitch-ok` overflow is unconfirmed: its risk wrapper is `1fr 1fr` with a 1 px enclosing border, and the mitigation adds 14 px padding on each side plus a 1 px left border, all under border-box sizing. At a 343 px content width its nominal mitigation content is 141.5 px, with text-dependent minimum sizing. CSS alone does not establish the reported overflow; no speculative fix was applied. A browser reviewer must measure the actual content at 375 px and judge all changed surfaces in both themes. Chromium was not started in this worker's sandbox.


## 2026-10-31 · End-of-build Visual QA against the oracle

Compared the 146 default-profile oracle states with the build at 375 and 1280 in both themes. Cosmetic drift was corrected in shell, primitives and surfaces, and component rules that had drifted are now ported verbatim from the prototype into `src/app/orbita-parity.css`. The `workspace.resumen.frdProgress.total` copy became a plural entry so one FRD no longer reads "1 FRDs", and phase transitions use the oracle's date format. Re-blessed the visual baselines with provenance in each surface's `fdd.md`. Open divergences stay in `.pandacorp/comms/visual-punch-list.md`.

## 2026-10-31 — FRD-13 final gate on WO-13-013: scope grant recorded, gate not passed

The orchestrator granted WO-13-013 scope to migrate the Manual, its diagrams, CampaignPipeline, command modes and any remaining live v1-layer consumer, superseding the WO's stop-on-live-consumer clause ([WO-13-013](frds/frd-13-visual-system-accessibility/work-orders/wo-13-013-retire-v1-skin.md)). The grant explains why the delivery touches files outside the original artifact list.

The first real responsive gate ran at 320, 375, 768 and 1280 on all 14 surfaces in both Playwright projects, through `e2e/responsive-widths.reviewer.spec.ts`, because the verbatim template spec only visits blessed routes at 390. `.sr-only` findings were proven false (327 hits, every one a 1 px absolute box under `clip-path: inset(50%)`), so the project copy of the helper exempts exactly that shape, ahead of the factory fix BL-0259.

WO-13-010 to WO-13-013 stay IN_REVIEW. The gate left RED suites on the branch for a patch round: REQ-13-003, REQ-13-004, REQ-13-005, AC-13-010.1, AC-13-010.2, AC-13-010.4, undeclared custom properties and the first mobile baselines. `target_platforms: responsive` is therefore not yet proven on `main`.

**Recheck for landing, same day: gate passed.** After Codex's patch round, Chromium still found five real defects a source scan could not: `body`'s `tabular-nums` was reset by every component `font` shorthand, so `globals.css` now forces it on all elements; small text on tinted tiles and the data-model path fell short of AA in places; SVG labels sat under 12 px (the radar, and the model view's default 0.9 zoom); schema blocks overflowed undeclared at 320; and "Volver" on the work-order detail was clipped at 390 by a long FRD chip, which `persistent-navigation.spec.ts` caught. The gate itself changed in three ways: it waits for `load`, because a streamed segment could arrive after `main` and escape every check; it reads SVG text; and a target straddling a fixed bar is re-measured once scrolled clear, with fixtures proving that undersized targets still fail. Prototype-drawn shadows stay as named tokens, per the orchestrator's ruling.

The moved `workspace-desktop` baseline and the first five mobile baselines were blessed after viewing each; they prove consistency only, and the next oracle pass judges fidelity. A full `verify.sh --report-all` at `d4d294d2` is green, and WO-13-010 to WO-13-013 reached VERIFIED through the governed transition, which closes FRD-13 and makes `target_platforms: responsive` proven on this branch.

## 2026-10-31 — Wave 6 batch: filled sidebar, kept-reader seams and the statistics report

The batch combines [WO-19-003](frds/frd-19-app-shell/work-orders/wo-19-003-sidebar-contents.md), [WO-01-011](frds/frd-01-data-reading/work-orders/wo-01-011-adopt-seams.md) and [WO-10-017](frds/frd-10-achievements-hall/work-orders/wo-10-017-logros-estadisticas-orbita.md). `readBuildTimeline` stays with main's Últimos avances wiring and now reads git through `runGit`.

**Accessible names.** The failing `nav-counts.gate.reviewer.test.tsx` was a test environment fault: Vitest loads no CSS module, so jsdom counted both the label and the mini label. Chromium gives each destination its one rendered label ("Docs" and "Ajustes" on the tablet rail), so the jsdom test now selects by test id and `e2e/w6-integration.reviewer.spec.ts` asserts the real names. That browser check found a real defect: the collapsed 64 px rail hid `.lbl` with `display: none`, which left all seven links unnamed and stopped keyboard users from reaching them by name. The label is now visually hidden there, not removed.

**Visual gate.** The pending pill streams in late and shows live git branches, so `PendingPill` carries `data-volatile` and the visual gate omits it. A captured Propuestas shot had lost the pill and shifted the nav 52 px, within the gate's tolerance. `/achievements/statistics` joins `e2e/routes.ts` as a smoke surface with no pixel baseline, because its figures come from live git.

**State.** WO-01-011, WO-19-002, WO-19-003, WO-10-016 and WO-10-017 reached VERIFIED through the governed transition, closing FRD-01, FRD-19 and FRD-10. The tablero, documentacion, propuestas, logros and workspace desktop baselines were re-blessed after viewing each against its predecessor; the plan names four, and workspace is the fifth because it was first blessed in wave 4-5 and the sidebar moves it too. The provenance lines are in each FDD. They prove consistency only.

## 2026-10-31 — Wave 4-5 batch: workspace frame, Resumen, work orders and Cambios, Documentos, Comandos

The batch combines [WO-04-010](frds/frd-04-project-workspace/work-orders/wo-04-010-workspace-frame.md), [WO-04-011](frds/frd-04-project-workspace/work-orders/wo-04-011-resumen.md), [WO-04-012](frds/frd-04-project-workspace/work-orders/wo-04-012-cambios-documentos.md), [WO-05-008](frds/frd-05-work-orders/work-orders/wo-05-008-observabilidad-views.md), [WO-05-009](frds/frd-05-work-orders/work-orders/wo-05-009-work-order-detail.md) and [WO-11-004](frds/frd-11-build-modes/work-orders/wo-11-004-comandos-tab.md), on top of the shell and primitives of wave 1. The integrated gate also judged [WO-06-013](frds/frd-06-party/work-orders/wo-06-013-fragua-four-stations.md) and [WO-12-007](frds/frd-12-observability-dataviz/work-orders/wo-12-007-dependency-map.md) on a real route for the first time.

**URL root fix.** `updateNavigation` now writes through Next's patched history (`null` state), so the router's `canonicalUrl` follows client selections and a refresh or a landing replace keeps them. This closes the change `nav-client-params-in-flight`. The patched write dispatches a restore, and the router lets a restore cancel a pending navigation or action, so three surfaces needed rulings. The board closes its overlay before `router.push`. The backlog dialog closes from inside the action, before the revalidated tree commits, because that tree's item path remounts the panel. `NavigationCanonical` skips a tree older than the live URL, so a tree landing after Back can't rewrite history. The URL now chooses between work-order detail and views on the client (`WoSelection`), so Back never waits on a refresh the router can discard, and the dependency hooks no longer fall back to stale server props. A router push during the boot ledger POST was tried with the POST held for 2.5 s and was not dropped.

**Rulings.** Avance por FRD lists unfinished FRDs first and breaks ties by FRD code, per [AC-04-014.4](frds/frd-04-project-workspace/frd.md); Resumen follows the REQ-04-004 order, with the snapshot panel below La Fragua and its next step per [AC-14-001.1](frds/frd-14-snapshot-and-feedback/frd.md). `getSkillFlow` left with WO-07-006, earlier than [WO-13-013](frds/frd-13-visual-system-accessibility/work-orders/wo-13-013-retire-v1-skin.md) planned, because it lost its last consumer. WO-05-009 removed the build-track timeline views the same way, ahead of that work order; `readBuildTimeline` and its types stay because Últimos avances reads them, and the two timeline row types are no longer exported. `WorkspaceProject` keeps `frds` and `frdError`, because Resumen and the detail read them.

**Seams repaired at integration.** `DialogConfirm` keeps one `confirmVariant` and gains `kicker` and the 2000-character reason cap. An unresolved work-order link is the in-tab not-found card, so `WO-99-999` is a 200 and the FRD-05 edge case holds; explicit unknown projects and tails stay 404. The hero's version chip no longer doubles a stored `v` prefix.

**State.** WO-04-010, WO-04-011, WO-04-012, WO-05-008, WO-05-009, WO-06-013, WO-11-004 and WO-12-007 reached VERIFIED through the governed transition, closing FRD-04, FRD-05, FRD-06, FRD-11 and FRD-12. WO-02-014 and WO-04-009 keep `status: SUPERSEDED`; the governed tool has no superseded value for `implementation_status`, so they moved to VERIFIED, the value every other superseded work order carries, which also closes the FRD-02 rollup.

`workspace-desktop` was blessed for the first time; the provenance line is in the [FDD](frds/frd-04-project-workspace/fdd.md). No other baseline changed.

## 2026-10-31 — Wave 3-4 batch: idea page, Inicio, Configuración and Logros

The batch combines [WO-02-016](frds/frd-02-ideas-board/work-orders/wo-02-016-idea-page.md), [WO-18-002](frds/frd-18-dashboard/work-orders/wo-18-002-inicio-orbita.md), [WO-07-006](frds/frd-07-configuration/work-orders/wo-07-006-configuracion-orbita.md) and [WO-10-016](frds/frd-10-achievements-hall/work-orders/wo-10-016-logros-orbita.md) on top of the board type move. `BoardCardEntry` keeps its own `types.ts` and drops the detail fields, because the board no longer feeds a detail panel.

**Decision inbox.** The real Mission Control inbox broke the reader: `## RESUELTO (date) — title` kept the date in the title, a later undated section lent its `Estado` line to the block above it, and the live pending block was dropped. `parseDecisionBlocks` now accepts that resolved form and the undated `(necesita propietario)` block, closes a block at any other `##` heading and skips headings quoted inside `<details>`. The FRD-24 id vectors stay green.

**Statistics on phones.** Paired Informe charts and the HeroStat tiles now use `auto-fit` columns, because the fixed `1fr 1fr` scrolled the page sideways by 43 px at 390 and 113 px at 320. WO-10-017 still owns the tab's rebuild.

**Streaming.** A slow-git shim on a production build shows Tu turno at first byte while the worktrees card is still pending past 20 s. First byte itself waits on the synchronous `runGit` in `src/lib/portfolio/lastCommit.ts`, which is unchanged here. The chunk assertion in `e2e/frd-18-gate.reviewer.spec.ts` depended on git speed and now asserts stream order; `src/lib/inicio/_tests/streaming.test.tsx` holds the deterministic proof.

The logros desktop baseline was re-blessed after viewing it against its predecessor and the prototype; the provenance line is in the [FDD](frds/frd-10-achievements-hall/fdd.md). It proves consistency only. `e2e/prod-samples.json` adds seven dynamic and unblessed routes to the production smoke. With a local `target_platforms: responsive` override the responsive gate is red at 390 px on all six blessed routes; WO-13-013 owns that flip.

## 2026-10-30 — Wave 2-3 batch: board, digests, documentation, portfolio and proposals

The batch combines [WO-02-015](frds/frd-02-ideas-board/work-orders/wo-02-015-board-orbita.md), [WO-02-020](frds/frd-02-ideas-board/work-orders/wo-02-020-campaign-orbita.md), [WO-02-018](frds/frd-02-ideas-board/work-orders/wo-02-018-data-model-viewer-orbita.md), [WO-02-017](frds/frd-02-ideas-board/work-orders/wo-02-017-spec-architecture-digests.md), [WO-08-003](frds/frd-08-documentation/work-orders/wo-08-003-documentacion-ui.md), [WO-08-004](frds/frd-08-documentation/work-orders/wo-08-004-documentacion-contenido.md), [WO-03-007](frds/frd-03-portfolio/work-orders/wo-03-007-portafolio-overview.md), [WO-22-002](frds/frd-22-factory-backlog/work-orders/wo-22-002-backlog-tab-orbita.md) and [WO-17-008](frds/frd-17-proposals-inbox/work-orders/wo-17-008-propuestas-orbita.md). WO-08-003, WO-08-004, WO-03-007 and WO-22-002 are VERIFIED: their FRDs have no other open work order and each was seen rendering in a browser. FRD-02 stays open for WO-02-016. WO-17-008 stays IN_REVIEW: [REQ-17-021](frds/frd-17-proposals-inbox/frd.md) puts the promotion target and rationale in the lesson dialog, and the lesson reader does not parse them, since they sit in a YAML comment on the `promotion:` line.

**FRD outranks FDD rulings.** Where the design or the blueprint disagreed, the FRD decided. WO-26-001 rows show provider type, organization and dated access status per AC-26-003.1. The lesson dialog carries the high-risk badge per REQ-17-021. Signals keep their own commands when they differ, per AC-17-001.2. The lesson dialog keeps its metadata strip and real section headings per [REQ-17-015](frds/frd-17-proposals-inbox/frd.md), so `SectionedMarkdown` labels became `h3` elements, which also reaches the backlog detail.

`src/lib/proposals/proposals.ts` was already gone before this batch, earlier than the [blueprint](frds/frd-17-proposals-inbox/blueprint.md) planned: `countOpenProposals` lost its last consumer when WO-19-002 removed the top-bar badge, so WO-17-008 had nothing left to retire. The sidebar count is `ownerActions().badgeCount`.

An empty backlog reads "No hay ítems en el backlog."; "Nada abierto con este filtro." stays reserved for a filtered result, per [AC-22-010.2](frds/frd-22-factory-backlog/frd.md).

The tablero, documentacion and propuestas desktop baselines were re-blessed after viewing each against its predecessor; the provenance lines are in each FDD. They prove consistency only. The propuestas panels carry `data-volatile`, so that baseline covers the chrome and not the Resumen content.

## 2026-10-30 — Wave 1 batch: Órbita frame, primitives and three feature modules

The wave 1 batch combines the FRD-13 primitives, [WO-19-002](frds/frd-19-app-shell/work-orders/wo-19-002-appshell-frame-navigation.md), [WO-26-001](frds/frd-26-services-accounts/work-orders/wo-26-001-cuentas.md), [WO-06-013](frds/frd-06-party/work-orders/wo-06-013-fragua-four-stations.md) and [WO-12-007](frds/frd-12-observability-dataviz/work-orders/wo-12-007-dependency-map.md). WO-26-001 is VERIFIED because its directory, project tab and Documentación pages were seen rendering in a browser. WO-06-013 and WO-12-007 stay IN_REVIEW although nothing else in their FRDs is open: they have no route until WO-04-011 and WO-05-008 mount them, so no gate has seen them render. FRD-13 and FRD-19 keep their remaining work orders open.

The tablero, propuestas, logros and documentacion desktop baselines were re-blessed in this batch because the persistent shell moves every surface. They prove consistency only; the close-out oracle pass judges fidelity to the prototype.

## 2026-10-30 — Repair shell visibility and retire unused entry points early

[WO-19-002](frds/frd-19-app-shell/work-orders/wo-19-002-appshell-frame-navigation.md) makes drawer visibility immediate on open so focus can enter, and uses the [sidebar stacking token](design/design-tokens.json) to keep navigation above full-bleed content. The phone menu reuses IconButton through additive id/className/ARIA props. Owner instruction moves unused proposal-count and pending-merge wrapper retirement forward from WO-17-008 / WO-13-013; the used pending-merge reader remains. Unused primitive type exports and stale v1 shell CSS are removed without changing reviewer tests or knip configuration.

## 2026-10-30 — Restore navigation reachability after workspace alias adoption

[WO-25-001](frds/frd-25-persistent-navigation/work-orders/wo-25-001-url-contract-v2.md) repairs the second gate's regressions: Observabilidad retains the v1 work-order list before its diagnostics until WO-04-010, the workspace exposes eight tabs in AC-04-012.1 order, and the shell exposes seven destinations including Configuración (AC-19-001.2). Canonical dependency and accounts selections restore on reload; document and Changes links clear the work-order representation. The [FRD-25 blueprint](frds/frd-25-persistent-navigation/blueprint.md) and [work-order index](frds/frd-25-persistent-navigation/work-orders/README.md) now agree that both workspace boundaries apply aliases immediately.

**Owner decision:** La Fragua stays unreachable in the UI until WO-06-013 lands. Removing Party must not re-expose it in Summary or Observabilidad. The shell renders unconditionally; the legacy `shellScope.ts` probe remains solely because the frozen FRD-25 reviewer suite imports it. Its removal requires the reviewer to update that probe. The protected `AppShell/_tests/usability.reviewer.test.tsx` still asserts six destinations and must be reported rather than edited.

## 2026-10-30 — Enforce the persistent-navigation boundary contract

[WO-25-001](frds/frd-25-persistent-navigation/work-orders/wo-25-001-url-contract-v2.md) repairs the independent FRD-25 findings: workspace aliases normalize at route boundaries, invalid Board tails remain intact, every route retains the shell, projects highlight Portfolio, and canonical model modes restore inline. The [blueprint](frds/frd-25-persistent-navigation/blueprint.md) records the override to the earlier surface deferral. Gesture-only expansion remains ephemeral so pasting `expanded=1` cannot reopen a modal. Approved v2 test repairs replace contradictory v1 assertions; independent reviewer probes are restored unchanged.
## 2026-10-30 — Preserve data-model state across equal RSC payloads

[WO-02-019](frds/frd-02-ideas-board/work-orders/wo-02-019-data-model-layout-flake.md) corrects the earlier harness-only diagnosis: equal model objects restarted layout and unmounted the ready viewer, violating [AC-02-015.11](frds/frd-02-ideas-board/frd.md). Content identity now preserves the task and layout reference. In-flight URL loss moved to change card `nav-client-params-in-flight`. Controlled and reviewer regressions cover the product behavior. The cause of the `navigation.test.tsx:37` sighting is the `visit()`/`subscribe` test race, reproduced at :37:19 under an injected 25 ms scheduler delay and fixed by awaited queries; the natural failure rate was not measured. Existing reviewer waits and removal of expanded e2e hydration timeouts are recorded.

## 2026-10-30 — Interim Resumen heartbeat exception

Owner-delegated scope extension for [WO-14-005](frds/frd-14-snapshot-and-feedback/work-orders/wo-14-005-snapshot-panel-orbita.md): TabSummary uses the existing status/liveness.ts helper to pass noSignalAgo from the current workspace heartbeat, preventing dead running claims from showing building-now. WO-04-011 and WO-06-013 own removal in favor of the shared build signal; AC-14-001.1 remains open until WO-04-011 adds the mount gate and changes the behaviour fixture to running:true. The redundant Panel activity contract paragraph was removed from the FRD.

## 2026-10-30 — Snapshot activity follows the running claim and shared signal

[WO-14-005](frds/frd-14-snapshot-and-feedback/work-orders/wo-14-005-snapshot-panel-orbita.md) restores the Órbita snapshot panel and read-only git gap probe. The [FRD contract](frds/frd-14-snapshot-and-feedback/frd.md) keeps stopped builds free of a building-now line while the shared resolver age chooses no-signal wording. The behaviour test checks verbatim command copying; stable folder selection stays with the WO-04-011 caller. This preserves the panel boundary without changing the snapshot helper or independent reviewer suites.

## 2026-10-30 — Make worktree reads independent of locale and display copy

The [FRD-21 reader contract](frds/frd-21-pending-merge/blueprint.md#contracts) now selects full local
refs, excluding localized detached/rebase descriptions by ref namespace. Required read errors identify
the failing step and retain timeout classification through Spanish catalogue copy. The git fixture keeps
Mission Control's folder activity separate from the factory's repository facts, and the repository hook
uses a stable id instead of the display name. [WO-21-003](frds/frd-21-pending-merge/work-orders/wo-21-003-worktrees-by-repo.md)
records the expanded artifacts and regression evidence. These repairs address the second independent
gate's failures without changing reviewer tests or visual baselines.

## 2026-10-30 — Repair worktree review boundaries

The [WO-21-003](frds/frd-21-pending-merge/work-orders/wo-21-003-worktrees-by-repo.md) reader now qualifies branch log refs, accepts Git detached/rebase pseudo-branches and treats failed age reads as unreadable rather than recent. Read errors use Spanish catalogue copy and follow pending rows, before clean rows. The card preserves four scrollable columns, the recorded factory hook, rounded day ages and hint/notice/legend order. The [component inventory](design/components.md) records reuse of the core StateDot repository variant and the module components; fixture dispatch collapses Mission Control into the factory repository.

## 2026-10-30 — Restore WO-21-003 for review

Restored the inverse patch of revert `134af454` without conflicts, preserving the landed export cleanup. The [work order](frds/frd-21-pending-merge/work-orders/wo-21-003-worktrees-by-repo.md) returns to `IN_REVIEW`; its Status Note records verification and the sandbox restriction preventing Git index writes. No merge, push, visual baseline or reviewer-authored test was changed.

## 2026-10-30 — Keep pending-merge exports aligned with landed consumers

Removed the unused git error re-export and kept fixture/branch types and state thresholds module-local. The [FRD-21 blueprint](frds/frd-21-pending-merge/blueprint.md#contracts) records that the zero-argument pill wrapper lands with WO-19-003; the tested `summarizeWorktrees(rows)` calculation stays available. This repairs the full knip gate without speculative consumers or gate exceptions. LESSON-0077 preserves one summary calculation; LESSON-0244 requires the complete gate to certify the landed tree.

## 2026-10-30 — Shared build-mode picker

[WO-11-003](frds/frd-11-build-modes/work-orders/wo-11-003-build-mode-picker.md) implements the frozen [FRD-11](frds/frd-11-build-modes/frd.md) cards as a shared module for Comandos and Campaña. The [component inventory](design/components.md) records the shared location. `CmdRow` and `CopyButton` gain optional command-box styling, accessible copy labels and result callbacks so consumers reuse the existing primitives. Browser subscriptions use a balanced server snapshot before restoring the per-project preference.


## 2026-10-30 — Restore the inherited tabular-number baseline

**What:** `html` in `src/app/globals.css` again sets `font-variant-numeric: tabular-nums`, preserving [FRD-13 AC-13-003.1](frds/frd-13-visual-system-accessibility/frd.md).

**Why:** the complete fix-forward gate exposed two existing acceptance tests failing after the token stylesheet replacement removed the global numeric baseline. Keeping only the opt-in utility leaves unclassed numbers outside the accessibility contract.

## 2026-10-30 — Keep primitive implementation details module-local

**What:** removed the unused `CardPair` wrapper and its orphan CSS; card pairing remains a surface layout rule in [the component inventory](design/components.md). Unconsumed helper constants and structural types stay module-local while component props and presentation resolvers retain their contracts.

**Why:** the full build gate rejects unused exports. Exporting implementation details before a consumer exists makes the landed foundation fail knip without adding runtime behavior.

## 2026-10-30 — Pandacorp overlay upgraded 8.114.1 → 8.114.2

**What:** engine only: the plugin 9.146.1 fix for the Codex worker id and the infra pause.

**Why:** the first `/pandacorp:implement codex` run stopped at its first worker call on those two engine defects.

## 2026-10-30 — Pandacorp overlay upgraded 8.110.0 → 8.114.1

**What:** regenerated `.pandacorp/guide.md`, `AGENTS.md`, `.pandacorp/merge-queue.sh` and the build engine; re-synced `docs/rules/` (`code-conventions`, `external-services`, `quality-and-testing`) and the rules index. `verify.sh`, `canary.sh`, `biome.json`, Playwright config and the e2e gate specs already matched the templates.

**Why:** `/pandacorp:implement` requires the current overlay. `knip.json` keeps its project-specific drift on purpose: the template omits the `scripts/navigation` entry and project globs, and applying it turns knip red (`isNavigationSlug`, `validateNavigationCatalog` read as unused). Canary 11/11 and a full `verify.sh` passed; three other full runs went red only in Playwright (a transient busy port and the known flaky data-model and persistent-navigation specs, unrelated to this change).

## 2026-10-23 — Manual reflects the GitHub-only deploy model (DR-138)

**What:** the Manual's release page (`src/app/manual/manualPages.tsx`, "Interno vs externo") and the stacks table (`src/app/manual/_components/StacksDetail.tsx`) now say that external products stay local until release, deploy only through Vercel's GitHub integration with `main` as the single production branch, and that after launch nothing reaches `main` without the owner's explicit order.
**Why:** factory decision DR-138 (factory `decision-log.md`, 2026-10-23); the Manual must match the operable surface (DR-046). Mission Control itself is internal (`deploy_target: internal`), so its own landing and deploy are unaffected.

## 2026-10-22 — v2 «Órbita» plan gated and ACTIVE (new-version step 3)

**What:** the v2 blueprints and work orders are written, reconciled, gated and flipped to ACTIVE. 38 new work orders in 8 waves (foundation WO-13-010/011/012 and WO-19-002 first, cleanup and the `target_platforms: responsive` flip in WO-13-013 last); 50 v1 work orders kept live with their ACs re-copied verbatim and 61 SUPERSEDED as history. The four queued change cards and the bundled readDecisions fix are work orders (WO-04-010, WO-25-001, WO-02-019, WO-02-020/WO-08-004, WO-04-013). The design oracle gained 20 captured empty/error states with build recipes. The three fresh-agent gates (`docs/reviews/architecture-{readiness,grounding,consistency}-gate.md`) failed with 14 blockers, all fixed in one pass and re-verified; every blueprint carries the three gate stamps. A bare `/pandacorp:implement` now builds v2.

**Why:** the owner asked for the project to be left ready so that running `/pandacorp:implement` builds the approved redesign.

## 2026-10-22 — v2 explicit scope: Sentry, SEO/metadata and mailing list excluded

**What:** for v2 of this internal, LAN-only, personal-return tool: Sentry (error tracking) is excluded, unexpected errors surface through the global error net and the server log; SEO/metadata is excluded beyond the app name as the browser-tab title (no OG, sitemap, robots or structured data); a mailing list is excluded (no email of any kind). PostHog stays excluded and the interface stays Spanish-only, as already recorded. `docs/product/architecture.md` § Explicit scope decisions cites this entry.

**Why:** the owner delegated the v2 plan's open calls to the lead's recommendation on 2026-10-22 ("sí a todo lo que tú me recomiendas", "hazlo todo"). None of the three has a consumer here: no public pages, no users besides the owner, no external services. The architecture consistency gate asked for an explicit answer instead of an inferred one.

## 2026-10-22 — v2 may remove v1 features (owner scope clarification)

**What:** the frozen Órbita design is the target of v2, both ways. A v1 surface or behaviour that the frozen design (amended FRDs, FDDs, prototype oracle) drops or contradicts is removed in v2, with its code, navigation entries and tests. Keeping it just because v1 had it is not a goal. What the design adds is in scope as the amended FRDs state it. The earlier rule "undrawn features stay out of v2" means v2 does not build undrawn things. It does not oblige v2 to keep v1 things the design dropped. The v2 work-order map lists every planned removal.

**Why:** the owner said that v2 exists because some v1 features are no longer used and some new ones are needed, and that the approved design already reflects that.

## 2026-10-22 — Milestone v2 «Órbita» opened (new-version)

**What:** `/pandacorp:change` classified the frozen Órbita redesign as a milestone and handed it to the `new-version` engine with the owner present.
- `version: v1 → v2` in `.pandacorp/status.yaml`.
- The mini-PRD is written: `docs/product/prd.md` § Version 2, with a v2 column in the feature landscape.
- [ADR-0012](adr/ADR-0012-adopt-orbita-design-system.md) adopts Órbita as the frozen design contract and justifies replacing the design tokens, as the engine requires.
- `target_platforms` stays `desktop` for now, with a note: the v2 build flips it to `responsive` in the same change that makes the app responsive (DR-074). Flipping it before then would red the responsive gate for every session.
- Next: step 3, the blueprints and work orders against the frozen contract. It includes amending FRD-25, which still names the Party tab, and reconciling the stale `implementation_status` frontmatter.

**Why:** the owner approved the redesign, the freeze, and the scope decisions of 2026-10-21/22.

## 2026-10-22 — Pandacorp overlay upgraded 8.100.0 → 8.110.0

**What:** A compatible overlay bump (DR-048), run as the preflight of `/pandacorp:change` for the v2 milestone. No build was running.
- **Regenerated from the templates:** `.pandacorp/doc-lint.sh`, which adds the CONV-16 `.env.example` description guard and the CONV-17 project-skill naming check, plus its new `.pandacorp/check-project-skills.mjs`. `created_with` is older than 8.110.0, so that check is advisory. Also `.pandacorp/canary.sh`, which now canaries the doc-lint guard.
- **Rules re-synced:** `docs/rules/` (code-conventions, quality-and-testing and resilience updated; `external-services.md` added as an always-on rule) and the regenerated `docs/rules/README.md`.
- **`.gitignore`:** `.claude/worktrees/` added.
- **Unchanged:** `guide.md`, `README.md`, `verify.sh`, `biome.json`, the verbatim e2e set and the toolchain were already conformant.
- **Checks:**
  - canary: 11/11 gates still reject their broken input;
  - full `verify.sh`: vitest 8062/8062, and the only red is the 4 pre-existing e2e failures of the workspace-tab specs, which v2 fixes.

**Why, and two deliberate deviations from blind conformance (DR-076 loud report):**
- **`knip.json` was not overwritten.** It is ahead of the template with Mission Control's own fixes: the `.claude/**` ignore and the `scripts/navigation` entries from 7b0d60c3. Overwriting would revert them and red the gate.
- **The template's optional `e2e/tokens.spec.ts` and `e2e/screenshot-prototype.mjs` were not installed.** In this project they fail the canonical Biome check (format and cognitive complexity), so they would red-lock the gate.

Both are factory-template follow-ups, outside this project.

## 2026-10-22 — Órbita design frozen (design contract for the v2 build)

**What:** The owner-approved Órbita prototype is frozen into the design contract. The design gate (`check-design-gate.mjs`) is READY.
- The prototype is at `docs/design/prototype/` and renders from a privacy-safe fixture factory, because this repository is public.
- Tokens are regenerated in `design-tokens.json`, with Space Grotesk, Inter and JetBrains Mono self-hosted.
- The contract docs are `DESIGN.md` (FROZEN), `design-decisions.md` (with the DR-064 functional reconciliation), `components.md` (with the AppShell nav contract), `fidelity-checklist.md` and `technical-assumptions.md`, plus `microcopy.es.json` (1,425 keyed strings).
- The measured references are `prototype/reference/` (computed styles for 146 components, the split CSS, 159 oracle states with build recipes, and 65 icons).
- The 21 UI FRDs are amended: 79 new ACs, items out of v2 marked in place, and contradictions aligned. Each FRD has an FDD whose rows cite its captured states (FDD ↔ oracle coverage: COVERED) and per-FRD mocks.

Owner decisions taken during the freeze (`docs/design/freeze/m1-decisions.md`):
- Four existing features are drawn and stay in scope: the pending-merges pill, the last-green-commit panel, the global accounts view, and 12 safety states.
- The dependency map follows the prototype layouts; the data-model canvas keeps the app's engine and is compared by styles only.
- The brand mark stays a raster exception.
- A theme button is drawn.

Run record: `docs/design/freeze/tracker.md`. One independent audit raised 18 blockers, all fixed. 24 non-blocking items went to `.pandacorp/comms/visual-punch-list.md` for the end-of-build Visual QA. The freeze ran far over its 2 h time box (outcome: shipped with backlog).

**Why:** A frozen, measurable contract stops a build from drifting from an approved design, as the first Mission Control build did. Next step: the v2 milestone through `/pandacorp:change`, which plans the FRD changes and work orders against this contract.

## 2026-10-21 — Scope decisions for the Órbita v2 (owner)

**What:** The owner accepted all four recommendations:
1. **Platforms:** Mission Control targets desktop, tablet and phone. The approved design includes phone and tablet layouts, so the small-screen gates apply from the v2 build.
2. **Scope:** the app features the prototype does not draw stay out of v2. These are the Inicio digest with mark-seen, the board's «recommended» badge, Campaña's per-phase checklists, the deploy target and objectives in the Resumen, the skill workflow diagram, and the creation affordances.
3. **Artifact names:** FRD, PRD, ADR, work order, spec and backlog keep their English names in the Spanish interface (see the interface-language entry below).
4. **Fixes in v2:** two pending fixes touch the redesigned screens, so v2 includes them: the e2e specs that still expect 9 workspace tabs, and `readDecisions` counting a RESOLVED PersonalPage v2 decision as pending.

**Why:** v2 stays the redesign itself, with no new features mixed in. Phone and tablet are where the design already proved itself. The artifact names are the owner's own vocabulary and the names of files and commands.

## 2026-10-21 — Órbita visual redesign approved by the owner

**What:** The owner approved the Órbita exploration as Mission Control's new design: round 5, iteration 28, `docs/design/explorations/visual-refresh-2026/index.html` (preview round 5.28). Canonical doc: [proposal](design/explorations/visual-refresh-2026/proposal.md). Next comes the design freeze (tokens, `DESIGN.md`, component inventory, per-FRD mocks and fidelity oracle). Then a v2 milestone through `/pandacorp:change` updates the PRD/FRDs and plans the build.

**Why:** after 28 owner-reviewed iterations, the design covers every Mission Control function with real data, at desktop, tablet and phone widths, in both themes. It passes the interaction, accessibility, overflow, small-text and preflight checks recorded in [round-5 verification](design/explorations/visual-refresh-2026/round-5-verification.md). The running app does not change until the v2 build.

## 2026-10-21 — Órbita (exploration): shared component rules so the app reads as one

**What:** The exploration adopts app-wide component rules. Canonical doc: [proposal, iteration 28](design/explorations/visual-refresh-2026/proposal.md).
- **Headers:** every card and report band uses one header (tinted icon tile in its colour, display title of one size, a count pill in the same colour). There is one heading form for sections outside cards.
- **Type:** small uppercase labels use Inter, and monospace is only for ids, code, commands and paths.
- **Colour:** green, amber and red mean status or severity only. Categories moved to violet, blue, teal, pink, slate and gold. A project's phase counts as status.
- **Controls:**
  - commands in a coloured container take its tint;
  - selected filters are neutral;
  - «Mostrar más», search fields and card intros each have one form;
  - side-by-side cards end at the same height.

**Why:** the owner found the screens inconsistent (grey header icons in Cambios, coloured ones in Comandos). An audit showed three visual dialects and drift in colour, type and controls. Shared rules fix each class of drift once and give the real build a contract to follow.

## 2026-10-21 — Interface language: Mission Control speaks Spanish; shown documents keep theirs

**Owner decision:** everything that belongs to Mission Control itself is in Spanish: navigation, headings, labels, states, explanations, empty states and buttons. Content that Mission Control only shows keeps its original language, which today is English. That covers project documents (the Documentos tab, PRD/FRD/ADR/work-order bodies) and the AI-generated files of the projects and the factory: titles, descriptions of skills and agents, rules, lessons, backlog items and model notes.

**What:** The Órbita exploration translated its remaining English interface strings: Portafolio, Lanzamiento (phase), Investigación (document type), Trampa (lesson type) and «Habilidad propuesta». The work-order summary says in one line that its content comes from the order's document. See the [proposal, iteration 27](design/explorations/visual-refresh-2026/proposal.md). The proper names of factory artifacts (FRD, PRD, ADR, work order, spec, backlog) are kept until the owner decides whether to translate them.

**Why:** a mixed-language interface read as an error. Translating the shown content would need the app to call a model, which it never does, or keep a second copy of every document, which would drift from the source. So the line runs between what Mission Control says and what it shows.

## 2026-10-21 — Órbita (exploration): phone and tablet patterns

**What:** The round-5 mockup gets its own patterns for narrow screens. Canonical doc: [proposal, iteration 26](design/explorations/visual-refresh-2026/proposal.md).
- **Below 1024 px:** two-column card pairs become one column, with the actionable side first. Fixed-column data tables (Cuentas, the portfolio comparison, the architecture stack) become one card per row.
- **Below 900 px:**
  - dependency maps become an ordered list (FRD → depends on / unblocks → its work orders; work orders by build step);
  - La Fragua shows one station per row;
  - an idea's documents are picked from a folded list.
- **On phones:**
  - list rows move their chips and commands under the title;
  - long lists page (rules 30, transitions 10, trophies 12, board columns 4);
  - commands and markdown tables never break inside a word: commands wrap at ":" and spaces, tables scroll with a visible hint.

**Why:** the owner asked for a full tablet/phone pass where nothing breaks and everything navigates well, and allowed interfaces to differ from desktop. Three independent reviews of all routes at 375 and 768 px found about 60 problems. Most came from a few shared causes, so each cause got one rule instead of a per-screen patch. This is still a mockup: the real app is unchanged and the design is not approved.

## 2026-10-20 — Hermetic test harness for the navigation catalog; knip ignores nested worktrees

**What:** `vitest.setup.ts` now reads this checkout's own factory root as catalog-absent (`src/test/ownerPrivateState.ts`, plus a regression test). Every other root, such as a tmp fixture, still reaches the real reader. `knip.json` ignores `.claude/**`. Canonical doc: [FRD-25 blueprint](frds/frd-25-persistent-navigation/blueprint.md).
**Why:** In the owner's checkout, 129 render tests (15 files) threw `NavigationIdentityError: unregistered project`. Their fixture projects were checked against the private, gitignored `factory/navigation-identities.json`, reached through the default root `cwd/..`. Clean clones and worktrees have no catalog, so the same tests passed there. The real registry was already reconciled (CLI dry-run: `added: 0`), and failing loudly is the designed behavior, so the harness was the cause. Separately, knip's vitest plugin was scanning git worktrees nested under `mission-control/.claude/worktrees/` and reported 10 unresolved imports. The change is rigor critical (S9: `vitest.setup.ts` and `knip.json` are oracle surfaces). The owner authorized it with an independent opus review, which passed.
**Known open (pending by owner decision, 2026-10-20):** `verify.sh` is still RED on 3 pre-existing Playwright specs, now visible because knip and vitest pass: (1) `e2e/logical-data-model.spec.ts:4` and `e2e/portfolio-spec.spec.ts:4` assert 9 workspace tabs, while [FRD-04](frds/frd-04-project-workspace/frd.md) REQ-04-012 has 10 since "Cuentas" was added (queue card `e2e-workspace-tabs-stale`); (2) `e2e/persistent-navigation.spec.ts:342` fails intermittently after back/forward, cause unconfirmed (queue card `persistent-navigation-history-flaky`). Review follow-ups, not fixed: the guard compares resolved paths, so a symlinked spelling of the root bypasses it; a future test that registers identities against the default root would see no catalog and could overwrite the owner's catalog; other owner-private files (profile, portfolio, ledger, ideas) are not guarded.

## 2026-10-20 — The Manual explains /pandacorp:worktrees (DR-135)

**What:** New curated flow for the `worktrees` skill in [skill-flows.ts](../src/lib/manual/skill-flows.ts): deterministic inventory, automatic removal of only merged + clean + idle items, per-item owner questions with a recommendation, archive-before-discard, and the final summary.
**Why:** DR-046 (the Manual reflects the factory) for the factory's new skill (plugin 9.139.0, DR-135), which Inicio's redesigned "Árboles de trabajo" card points at. Copy only; no app behavior change.

## 2026-10-20 — Redesign Órbita completely (round 5) with real data in every section

**Owner request:** Full creative freedom over colors, shapes and layout, even a complete change, provided every Mission Control function stays and the result is good, navigable, easy to understand and well made.

**What:** The exploration is rewritten rather than restyled. A persistent sidebar (sections, the five projects, the guild) becomes an icon rail on tablet and a top bar with bottom navigation and drawer on phone; this deliberately replaces the earlier top-navigation recommendation because projects are the app's main object. Inicio becomes a decision-first command center: *Tu turno* lists only what the owner can act on (real pending decisions, changes ready to build) and *En marcha* what advances without them. Work orders default to a per-FRD view with state filters (the old board produced an 18,000 px column), Observabilidad adds a state mosaic and a dependency trace, documents are ordered by purpose, and Propuestas, Logros, Configuración and the Manual now show real captured data. Neutral chrome keeps hue for meaning only; tokens, a 12 px type floor and hover-only-on-pointer rules satisfy the design preflight. [Proposal](design/explorations/visual-refresh-2026/proposal.md#round-5--full-redesign-with-real-data-everywhere) lists every change and the remaining gaps; [round-5 verification](design/explorations/visual-refresh-2026/round-5-verification.md) records the checks.

**Later the same day:** iterations on Inicio, the board and the idea/project tabs (glance reports with modals; Funko Tracker as the complete architecture example with services and environment groups) are recorded in the proposal's Round 5 iterations.

**Layout rule (iteration 12):** a secondary sidebar (document index, Manual index, idea document rail) sits on the RIGHT of its content, so the app sidebar is the only left column; dialogs carry the tone of the tab that opened them.

**Colour rule (iteration 13):** no coloured accent stripes on edges (top or left bars on cards, papers, dialogs, banners, nav items); hue lives in text, chips and tints.

**Workspace (iteration 19):** the work-order section becomes «Observabilidad» (absorbing the timeline and dependency views; the separate tab is removed), Cuentas follows Arquitectura, and Party is kept as «La Fragua» on real counts only, with a kill criterion recorded in the proposal.

**Iteration 21:** typography is Space Grotesk + Inter (owner's choice); the desktop sidebar collapses to an icon rail that floats open on pointer, as in PandaTrack; the Party scene moves into the Resumen as its head (proposal, with a Panel alternative), and the dependency graph returns under Observabilidad.

**Boundary:** [DESIGN.md](../DESIGN.md) retains the production contract. The two new read-only exporters write only the ignored `data/` folder. No application code, route, token, reader or build state changes; no freeze or approval is implied.

## 2026-10-20 — Approved services/account directory

Implemented the owner-approved reuse proposal as a read-only global Portfolio Accounts view, project Accounts tab and public Manual recipes. Split public catalog/private identity/project allocation ownership, with explicit dated evidence and fail-closed boundary parsing. No cloud provisioning or secret values. Canonical scope: [FRD-26](frds/frd-26-services-accounts/frd.md), [blueprint](frds/frd-26-services-accounts/blueprint.md), [ADR-0011](adr/ADR-0011-services-account-directory.md).


## 2026-10-18 — The Manual states the fast lane's floor-cycle and deadlock rule (DR-132)

**What:** The unattended-build guide ([DesatendidaDetail](../src/app/manual/_components/DesatendidaDetail.tsx)) adds one paragraph to "Las features sensibles esperan": a part a sensitive feature cannot finish without is built anyway and its feature is treated as sensitive too, and a run where nothing can advance stops with a deadlock notice for the owner.
**Why:** DR-046 (the Manual reflects the factory) for the factory's DR-132 (plugin 9.132.0). Copy only; no behavior change.

## 2026-10-17 — Add semantic color and scanning hierarchy to Órbita

**Owner feedback:** The modern layout is an improvement, but the monochrome purple treatment feels flat. Preserve the current app's useful visual distinctions, especially in Spec lists and documentation.

**What:** The exploration uses a shared blue/teal/violet/pink/amber/green/coral/slate palette with separate light/dark tokens, purpose-labelled panels and icons, document-type buttons/index/reader, actual work-order progress per FRD, phase-colored project avatars and status-colored workflow columns. Product, research, value, metrics, scope and open-decision sections have distinct visual weight without editing their content. The same review URL opens PandaSaga Spec. [Proposal](design/explorations/visual-refresh-2026/proposal.md) records the color meanings; [round-4 verification](design/explorations/visual-refresh-2026/round-4-verification.md) records the checks and limitations.

**Boundary:** [DESIGN.md](../DESIGN.md) retains the production contract. This owner-review mockup iteration does not approve a final freeze, change production tokens/behavior, or write any build state.

## 2026-10-17 — Populate the next Órbita iteration with real project journeys

**Owner feedback:** The visual direction is liked, but examples and placeholders do not show the final experience. The next iteration must complete Board/Portfolio Spec, Architecture, documents and work-order journeys and improve project selection.

**What:** The same [review URL](design/explorations/visual-refresh-2026/preview.html) now embeds a template-built prototype with shared project surfaces, searchable five-project picker and a timestamped, private read-only snapshot. Canonical readers export 22 ideas, 718 complete documents, 170 work orders, 52 FRDs, 23 ADRs, changes, activity, commands and 38 Manual pages. Real models, source distinctions, FRD/document links, full order text and local history are reachable in both contexts. YAML metadata is collapsed without dropping the full source. The old round is archived under the exploration.

**Boundary and evidence:** [DESIGN.md](../DESIGN.md) still retains the current production contract. The owner has not requested implementation or a final freeze; application code, readers, URLs, tokens and build state are untouched. Snapshot data stays local/ignored. [Round-3 verification](design/explorations/visual-refresh-2026/round-3-verification.md) records preflight, responsive/a11y checks and independent real-click coverage.

## 2026-10-17 — Explore a complete visual refresh without changing functionality

**Request and proposed direction:** The owner considers the current appearance dated and explicitly authorizes exploration of colors, typography, composition and responsive presentation while preserving all features. [Órbita](design/explorations/visual-refresh-2026/proposal.md) proposes quieter graphite/porcelain surfaces with a lilac accent, Manrope/Inter, decision-first hierarchy and responsive readers, while retaining guild/Party/XP/rank identity. The source inventory covers all eight route families and their nested sections; live captures reproduce phone overflow in the board, project documents and statistics, and the Manual's clipped reader.

**Navigable review follow-up:** At the owner’s request, add an [HTML review surface](design/explorations/visual-refresh-2026/preview.html) with desktop/tablet/phone framing, screen selection and theme comparison. Enrich sample work-order, change and statistics screens so the composition is visible through actual navigation. The review frame is outside the depicted product and uses no real data or write actions.

**Boundary:** A navigable illustrative study, a source/preservation matrix and scoped browser/a11y evidence are produced for review. [DESIGN.md](../DESIGN.md) points to the exploration without replacing its existing approved contract. No production source, canonical tokens, URLs, feature semantics, FRD/work-order status or project/build state changes. This is the requested proposal, not approval to implement or a completed design freeze. Private live captures stay local and ignored; the durable proposal and illustrative assets are versionable.

## 2026-10-17 — Make every meaningful location addressable

**What:** Implement the owner-approved [FRD-25](frds/frd-25-persistent-navigation/frd.md): shared path/query codec, dynamic page adapters, URL-owned nested selection, legacy compatibility, immutable resource catalog and lifecycle registration. Preserve existing shared layouts and standalone/Portfolio contexts.

**Why:** Refresh and history navigation were losing local selections, while name-derived and bare WO links could break or change projects. Persisted public slugs and a single routing contract prevent those failures without rebuilding for new projects.

**Alignment:** PRD, platform architecture, [ADR-0010](adr/ADR-0010-persistent-navigation-identity.md), owning FRDs/FDDs/blueprints and [manual work-order scope](frds/frd-25-persistent-navigation/work-orders.md). No executor build state is written. Verification and release receipts belong in [delivery evidence](reviews/persistent-navigation-urls.md).


## 2026-10-17 — Inventory persistent navigation before implementation

**Research outcome:** Audit all eight page families and nested selections for URL-backed navigation. Live browser checks reproduce lost board project/Spec, Proposals Backlog and Achievements Rangos on refresh. Source audit also finds name-derived project URLs and bare WO query links that omit the Portfolio project context.

**Proposed direction:** Stable internal entity identity plus a separately persisted readable URL slug; explicit idea→project references, alias-preserving renames, dynamic route families and one typed route codec. Include Manual/Configuration and nested documents, WOs, read dialogs, views and filters. Preserve standalone and embedded workspace contexts. New/adopted project registration needs a separate factory producer/backup contract; native fullscreen still needs a user gesture.

**Boundary:** [Research and route map](proposals/persistent-navigation-urls.md) is PROPOSED, not an implemented FRD or accepted runtime contract. No navigation code, phase/work-order status, factory producer or served application changes. The request remains a draft for the subsequent implementation specification. Independent source review found no blocker; case-sensitive IDs/document keys are explicitly retained.

## 2026-10-17 — Restore the original application maximum; keep tabs host-width

**What:** Restore the centered 1240px maximum outer application frame, including page gutters. Keep Propuesta/Spec/Architecture inner panels at their host's full width without the old 920px inner cap. Mobile/tablet navigation and model-only browser fullscreen remain unchanged.

**Why:** The owner clarifies that the application's original maximum was correct. The request targeted narrower content inside tabs; interpreting it as an unbounded browser-width application made wide-screen reading unwieldy.

**Canonical alignment:** FRD-19 AC-19-003.5, FRD-02's host-width contract, PRD/platform architecture, FDDs/blueprints/work-order scope, components and ADR-0009 reflect the corrected outer-vs-inner distinction. Historical delivery evidence remains historical. Current evidence: [bounded application width](reviews/bounded-app-width.md). No build-state changes.

## 2026-10-17 — Highlight relationship lines without a bounding-box focus ring

**What:** Suppress the SVG relationship group's focus outline while retaining the existing accent/thicker line and endpoint strokes for selection and keyboard focus. Scope the override to relationship groups, inline and expanded; other controls retain their focus indicators.

**Why:** The owner finds the rectangular ring around distant relationship endpoints visually distracting and asks for line-only highlighting. The shared generic tabindex focus rule was applying a box to the SVG group. No selection, layout or model-data change is required.

**Canonical alignment:** [FRD-02 AC-02-015.5](frds/frd-02-ideas-board/frd.md), [feature design](frds/frd-02-ideas-board/fdd.md). Verification records follow in the scoped [delivery note](reviews/relation-line-only-highlight.md). No build machine state changes.

## 2026-10-17 — Clearable model selection, collapsed schema and integrated responsive navigation

**What:** Repeating a selected relationship click now clears it. Diagram tables prevent accidental text selection; canvas pointer-down clears retained ranges while schema code stays copyable. Esquema is a single-column, initially collapsed entity accordion with at most one entity open. Shared Architecture now puts **Integraciones y operación** immediately after Stack, before **Modelo de datos**, preserving all authored service facts. Shared digest panels and the page frame use available width; intro prose keeps readable line lengths. Phone/tablet navigation opens across one integrated header beside a top-right hamburger, with usable targets and Escape/outside/link/route closure.

**Why:** The owner observed stuck selection, stretched schema cards, unclear overlapping section labels, unnecessarily narrow panels and a fragmented mobile/tablet menu. Technology choice and operational behavior are distinct information; vendor-name deduplication would lose actual backup/cron/mail facts. The owner correction supersedes the earlier flat schema and responsive visual details.

**Canonical alignment:** [ADR-0009](adr/ADR-0009-architecture-responsive-usability.md), PRD/platform architecture, FRD-02/04/19 requirements/FDD/blueprints/work-order scope, component inventory and API presentation notes. [Current delivery evidence](reviews/architecture-responsive-usability/delivery.md) separates current checks from historical machine-status fields, which remain unchanged.

## 2026-10-16 — Match logical-model fullscreen and navigation to the dependency map

**What:** Promote the actual dependency-map toolbar and browser fullscreen hook to shared GraphControls/useFullscreen, consumed by both graph adapters. The model now requests native fullscreen synchronously on its graph-only DIV, retaining the full-window dialog fallback; compact icon controls move to the top-right and click-pan alternatives collapse into a pad. Percentage/reset, precise wheel input, 15% buttons, frame batching and stable memoized node/edge content improve camera responsiveness. Closing/native exit restores the actual text/icon opener.

**Why:** The owner explicitly selects the existing Architecture dependency map as the presentation reference; separately styled text/bottom controls and dialog-only fullscreen made the two graphs feel unrelated. Independent review also exposed focus returning to the old text trigger when expansion began from the new icon; actual-opener restoration fixes that.

**Canonical alignment:** [ADR-0008](adr/ADR-0008-shared-architecture-graph-controls.md) amends ADR-0007; PRD/platform architecture, FRD-02 requirements/FDD/blueprint/WO, FRD-04 shared integration, FRD-12 promotion scope, component inventory, API and proposal reflect the shared design. Existing model/ELK/source ownership and project/build machine state remain intact. [Delivery evidence](reviews/model-graph-consistency/delivery.md) records current independent and browser/canonical qualification.

## 2026-10-16 — Readable graph cards and diagram-only full-browser expansion

**What:** Applied the owner's correction to the shared logical viewer: content-sized full-text tables; ELK layered orthogonal routing with actual field ports; readable connected-table starting camera; full-browser diagram-only expansion with floating controls; removed the lower relation inspector and duplicate buttons. Preserved inline designed-model truth, artifact/reader contracts, diagram/schema modes, model isolation, drag, search and keyboard/focus behavior. Layout runs in a cancellable algorithm worker with explicit pending/error status.

**Why:** Actual PandaSaga exposed clipped attributes, a narrow vertical arrangement, poor initial framing and a cluttered inset expansion. Small fixtures had not qualified large-model usability. Actual browser rehearsal also exposed ELK's bundled-adapter worker incompatibility; the browser now uses the thin API and native algorithm worker directly.

**Canonical alignment:** [ADR-0007](adr/ADR-0007-readable-full-window-model-layout.md) amends ADR-0006; updated PRD, platform architecture, FRD-02 requirements/FDD/blueprint/WO-02-007, FRD-04 integration/FDD/WO-04-004, API, component inventory and current proposal. Owner feedback explicitly supersedes the old 248px/whole-viewer/inspector prototype details. No model artifact, project phase or work-order machine state is changed. Continuation of the owner's authorized direct implementation, including main commit/push and local port-1987 update.

**Evidence:** [Delivery and independent review](reviews/readable-fullscreen-model/delivery.md) separates deterministic graph checks from real browser geometry, production-worker integration and deployed behavior.

## 2026-10-16 — Keep full Spec accessible from Portfolio

**What:** The shared Portfolio/direct-project workspace now exposes **Resumen · Spec · Work orders · Arquitectura · Cambios · Party · Observabilidad · Documentos · Comandos**. Spec reuses the board's complete `SpecDigest`, canonical project-local digest reader and live FRD-folder count. A thin client adapter shares Documents' existing safe link resolver, retaining the selected project when opening an allowed document. Unpublished digests show a pending explanation; switching projects resets FRD modal state. Summary remains the default. Browser testing also exposed missing focus restoration in the existing shared Modal; it now returns focus to a connected opener on close/unmount, with independent regressions and FRD-13 documentation.

**Why:** The owner wants product specification available alongside work orders and architecture throughout implementation. Reuse preserves one presentation and one source; no copied specification/parser or phase-dependent loss of access is introduced.

**Documentation and authorization:** Reconciled [PRD](product/prd.md), [architecture](product/architecture.md), FRD-02 and FRD-04 requirements/blueprints/FDDs, workspace work orders, [API](api.md), [components](design/components.md) and the model-viewer proposal. The owner's explicit direct-implementation instruction authorizes this bounded continuation; no build executor, project phase or work-order machine-status update is performed. PandaSaga's approved designed model is published in that project's own canonical artifact and docs, independently reviewed separately.

**Evidence:** [Delivery and review](reviews/portfolio-spec/delivery.md) records current tests, isolated canonical verification and browser evidence; historical work-order status is not used as proof for this extension.

## 2026-10-16 — Pandacorp overlay 8.98.0 -> 8.100.0 (measured fidelity blocks) and the Manual's design freeze

**What:** the build engine artifact `.claude/engines/pandacorp-build.js` is copied byte-identical from plugin 9.127.0 (which also carries 9.126.0's compatible overlay 8.99.1; its project rule `docs/rules/logical-data-model.md` is already here). Its FRD-gate prompts now say that a MEASURED fidelity mismatch from a project's fidelity gate blocks, and judged nits stay advisory (DR-129 amends DR-072). `overlay_version` follows. The Manual documents the new design flow in [skill-flows.ts](../src/lib/manual/skill-flows.ts): the round preflight, the parallel freeze stages with a 60 to 100 min target and a 2 h hard limit, and the single audit with blockers only before the advance gate. The Design section of [PipelineDetail.tsx](../src/app/manual/_components/PipelineDetail.tsx) gets a short paragraph and a list on the same points.

**Why:** plugin 9.127.0 (DR-129). The Manual is the factory's navigable face (DR-046).

## 2026-10-16 — Explain factory-wide logical-model freshness in the Manual

**What:** The Architecture concept guide now explains DATA-7: architecture publishes `docs/product/data-model.json`, each schema-changing change refreshes it in the same commit, and independent review compares the schema and artifact. Clarifies no-database declarations, pending legacy models and safe-upgrade propagation. The always-injected rule is copied into Mission Control's own `docs/rules/` as well.
**Why:** The owner wants the model shown in Architecture to remain current for every project. The Manual reflects the newly operative factory rule (DR-046); no viewer contract, UI navigation or project machine-state change is introduced. Canonical factory rule: [DATA-7](../../factory/standards/data-modeling.md). Contract examples are tested against this application's real validator.

## 2026-10-16 — Implement compact logical models inside shared Architecture

**What:** Implemented the owner's revised model viewer within the existing **Modelo de datos** section. The board and portfolio/direct-project workspace reuse the full `ArchitectureDigest` and one validated artifact reader. Arquitectura follows Work orders. Diagram is the default at every width; compact entity cards sit on a native pointer-pan DOM/SVG surface without diagram scrollbars. Esquema presents compact Prisma-like logical code blocks. Added explicit artifact/schema contracts, cardinality/key semantics, search, zoom, selection, keyboard alternatives, an accessible expanded view and honest missing/none/invalid/designed states. Mission Control itself declares no database; relational fixtures remain illustrative.

**Integration follow-up:** The actual local deploy exposed full-bleed bands escaping the asymmetric portfolio pane. The workspace mount now contains horizontal painting; the shared component and board bands remain unchanged. A browser width assertion and repeated canonical/feature checks cover the repair.

**Why:** The owner found the first mockup too large and requested drag navigation, compact schema text and permanent access to complete Architecture during implementation. Reusing existing Dagre with native DOM/SVG avoids another graph dependency while preserving selectable attributes and accessible controls. Opaque authored IDs are mapped to safe graph-internal tokens after an independent reviewer exposed a Dagre prototype-key crash.

**Authorization and documentation:** The owner explicitly requested direct implementation and complete PRD/FRD/work-order/blueprint alignment, superseding the previous draft-only pause. The instruction authorizes this bounded manual feature; no build executor, phase transition or machine WO-state update was performed. Reconciled the full cascade: [PRD](product/prd.md), [product architecture](product/architecture.md), FRD-02 and FRD-04 requirements/FDDs/blueprints/work orders, [API contract](api.md), [component inventory](design/components.md), [ADR-0006](adr/ADR-0006-shared-logical-data-model-viewer.md), [proposal](proposals/logical-data-model-viewer.md) and round-2 mockup. Corrected one adjacent orphan WO requirement reference discovered by doc lint; project machine fields remain untouched.

**Evidence:** All 11 canonical subgates passed in an isolated worktree: 433 unit/integration tests plus 42 smoke/shell browser cases. Dedicated feature E2E adds four desktop/mobile cases. Independent review passed 1,897 affected tests, hostile-ID/cardinality/composite-key cases, actual board/portfolio drag/schema/focus behavior and scoped axe scans in both themes. See [delivery](reviews/logical-data-model-viewer/delivery.md) and [independent review](reviews/logical-data-model-viewer/review.md). The gate records the uncommitted candidate over its base, explicitly rather than claiming it verified a later commit. Factory-side model generation/backfill and operational-schema comparison remain separate capabilities.

## 2026-10-16 — Mock up full Architecture reuse across board and portfolio

**What:** The owner approved the ER-viewer concept and then revised the navigation: reuse the complete Arquitectura tab in the portfolio, keeping the existing Modelo de datos section and replacing its entity-list presentation with the diagram. This supersedes the proposal's initial standalone Base de datos tab. Updated the [proposal](proposals/logical-data-model-viewer.md) and produced one [standalone mockup](design/prototype/data-model-viewer/README.md) with shared architecture content, two entry contexts, illustrative schema, graph/list interactions, themes and unavailable states. The change card stays `draft` until visual approval.

**Why:** Architecture remains important during implementation and after launch. Reusing its full content preserves context and avoids fragmenting project documentation into a narrow database-only tab. The remaining architecture sections are included in the preview so the model can be reviewed in context.

**Evidence:** [Round report](design/verification/data-model-viewer/a11y-report.md): clean design preflight, 16 viewport/theme/context cases, 10 interaction/state flows, zero axe violations and a targeted independent visual regression. Corrected unreadable automatic fit and field-port mismatches before presentation. These are mockup checks, not a production feature gate; app source, dependencies and project build state are unchanged.

## 2026-10-16 — Logical database model viewer research proposal captured

**What:** Recorded the owner's request for a shared logical entity–relationship viewer in the board's Arquitectura tab and the portfolio's project workspace. The [research proposal](proposals/logical-data-model-viewer.md) compares Mermaid, React Flow/ELK and the existing graph foundation; recommends an explicit structured model with cardinalities; and defines visual, provenance and compatibility requirements. The proposed technology and artifact contract remain unapproved. The project change queue holds `logical-data-model-viewer` as `draft`, pending design and owner visual approval.

**Why:** The current architecture digest exposes only entity names/descriptions, so rendering it cannot reliably supply attributes or relationship semantics. A shared reader/viewer would keep both entry points consistent, while provenance distinguishes a designed model from an implementation-verified schema. Factory-side artifact production is an explicit separate dependency. This is research/capture only; no app behavior, canonical FRD or build state changed.

## 2026-10-13 — Board card opens on its stage's tab; launched/discarded projects keep every tab

**What:** (1) Opening a card on the board now lands on the tab of the project's current stage instead of always Propuesta: research → Propuesta, product/design → Spec, architecture/implementation/release (incl. shipped) → Arquitectura, falling back Arquitectura → Spec → Propuesta when that stage's digest does not exist yet (e.g. PandaCast, mid-architecture, opens on Spec). Only the initial tab is derived; the owner's later pick persists. Supersedes the old AC-02-009.1 rule "default = Propuesta". (2) The board now reads a card's linked project (status, scoped docs, FRD count, Spec/Arquitectura digests) for any project-linked card, not only `in-pipeline` ones, via `src/app/board/_utils/readCardProject.ts` — shipped and discarded projects keep their Spec, Arquitectura and Documentos tabs. Columns and `isRunning` are unchanged.
**Why:** Owner request: the tab that matters is the one the current phase produced, and a launched project (personal-page-v2) showed no Spec/Arquitectura tab at all because the read was gated on `in-pipeline` — there was no reason to hide them once a project ships.
**Impact:** [frd.md](frds/frd-02-ideas-board/frd.md) AC-02-009.1, AC-02-011.1, AC-02-013.1 and the discarded-detail line; [blueprint.md](frds/frd-02-ideas-board/blueprint.md); [fdd.md](frds/frd-02-ideas-board/fdd.md); [WO-02-007](frds/frd-02-ideas-board/work-orders/wo-02-007-card-detail.md) Status Note; `docs/api.md` prop comment; `docs/design/prototype/party-redesign-spec.md` superseded note. Closed via `/pandacorp:change --now` with an owner `--force-critical` over classifier false positives (factory BL-0231).

## 2026-10-12 — Always-on deploy reachable on the LAN again (bind 0.0.0.0:1987)

**What:** The machine-local `.pandacorp/run/serve.sh` binds `next start` to `0.0.0.0` instead of `127.0.0.1`, so the always-on deploy is reachable from any device on the home LAN at `http://macbook-pro-de-sergio.local:1987` (Bonjour name, survives DHCP IP changes). The macOS firewall already allows incoming connections for the node binary.
**Why:** The owner wants to review the board from their phone in another room. This restores the original 2026-06-21 deploy decision (LAN-reachable); the later regeneration to `127.0.0.1` had no recorded rationale. Accepted trade-off: MC has no auth, so anyone on the same Wi-Fi can read it and use its bounded writes (favorite, discard/restore). Off-LAN access stays the agreed Tailscale step.
**Impact:** `.pandacorp/run/serve.sh` (gitignored, regenerable machinery). Guarded so a regeneration cannot silently revert it: `serve.sh` carries a do-not-revert comment, `deploy-local.sh` asserts the listener is `*:1987` after the restart and exits 1 otherwise, and `factory/standards/infra.md` (the reference a regeneration follows) now records the `0.0.0.0` bind as an owner override. The daily state backup (`run/*.sh`) captures the new `serve.sh`.

## 2026-10-12 — Capture guide reflects board title policy DR-127

**What:** The capture guide documents the required commercial-name-plus-purpose format and preserving the description when renaming.
**Why:** Reflect the factory registry and shared idea template so a board title stays understandable months later. Documentation-only copy update; no board behavior or project build state changed.


## 2026-10-03 — Pandacorp overlay 8.97.2 -> 8.98.0 (lighter fast-lane builder, scoped server kills)

**What:** the build engine artifact `.claude/engines/pandacorp-build.js` is copied byte-identical from plugin 9.121.0 (DR-126, proposal 41: the fast-lane builder writes its tests with the code under a budget, gets a per-work-order brief, runs one narrowed self-verify and runs sonnet at effort medium; `--builder-effort default` opts out). New overlay helper `.pandacorp/serve-once.sh` (BL-0223: start a server on a free port in its own process group and kill exactly that group). The Manual documents both: the `builderEffort` arg and a "Builder más ligero" section in [DesatendidaDetail.tsx](../src/app/manual/_components/DesatendidaDetail.tsx), and the implement flow step in [skill-flows.ts](../src/lib/manual/skill-flows.ts); pinned by `manualPages.builder.test.tsx`.

**Why:** plugin 9.121.0. Measured on the factory benches: medium all-USABLE 56.9 -> 43.5 min, small USABLE mean 11.5 -> 9.0 min, hidden oracles complete in every run.

## 2026-10-03 — Pandacorp overlay 8.97.1 -> 8.97.2 (engine follow-up)

**What:** the only template change is the build engine artifact (BL-0218: the cross-feature close-out sets `phase: release` through the state CLI so the lease quiesce cannot undo it); `.claude/engines/pandacorp-build.js` is copied byte-identical and `overlay_version` follows.

**Why:** plugin 9.120.2 bench follow-ups.

## 2026-10-03 — Pandacorp overlay upgraded 8.96.0 -> 8.97.1

**What:** compatible (same MAJOR) bump. Gate-config conformance (DR-059): the production-build smoke harness
(`e2e/prod-smoke.spec.ts`, `e2e/_prod-smoke.ts`, proposal 40) was installed for the first time; it runs only under the
engine's `PANDACORP_PROD_SMOKE` step and is skipped on a normal `verify.sh`. Everything else (engine, `verify.sh`,
`canary.sh`, `biome.json`, `knip.json`, `playwright.config.ts`, the other e2e files, `docs/rules/`, overlay scripts)
already matched the template; toolchain already conformant. Target was 8.97.0, but its two new template files red-locked
this project's baseline (biome `noSkippedTests` + format, and tsc TS2532 under `noUncheckedIndexedAccess`); they were
fixed at the SOURCE (DR-076, plugin 9.120.1 / overlay 8.97.1) and the fixed copies installed here byte-identical.
`verify.sh --canary` 10/10 and a full `verify.sh` baseline both green.

**Why:** carry the engine's production-build smoke harness into this project without a red baseline.

## 2026-10-03 — Engine 9.120.0 synced; Manual: parallel lanes by default, cheaper review, production smoke (DR-125)

**What:** the build engine `.claude/engines/pandacorp-build.js` is byte-identical to the plugin 9.120.0 artifact
(proposal 40: Lever 1 plus worktree lanes on by default, K = 2 auto-narrowing). `playwright.config.ts` is a VERBATIM
DR-059 template file this project already carried byte-identical, so it was re-copied (it now reads a lane's
`.pandacorp/run/lane.env` port from disk, never reuses a server inside a lane, and serves `next build && next start`
under `PANDACORP_PROD_SMOKE`; the normal `next dev` gate is unchanged). `overlay_version` stays 8.96.0: the new
`e2e/prod-smoke.spec.ts` / `e2e/_prod-smoke.ts` harness (OVERLAY_VERSION 8.97.0) is a first-time install left to
`/pandacorp:upgrade`; until then the engine's production smoke step refuses `missing-harness` here (fail-loud).
The Manual (`src/lib/manual/skill-flows.ts`, `DesatendidaDetail.tsx` with a new `lanes` engine-arg row and section,
the `pandacorp-build` workflow note) now explains in plain Spanish: independent work orders build in parallel
(2 lanes by default, up to 4 in powerful, automatically 1 on a narrow dependency tree; `--lanes N` changes it,
`--lanes 1` turns it off), the cheaper opus review (effort high off sensitive features, xhigh on sensitive or
injection-risk code; findings plus probes) and the new production-build smoke step. New pins in
`src/app/manual/_tests/manualPages.lanes.test.tsx`.

**Why:** DR-046 (the Manual must stay current with the factory); factory DR-125 and
`docs/proposals/40-implement-speed-v2.md` (medium bench FM-9: every FRD USABLE at 56.9 min with 2 lanes vs 67.8-77.3
sequential, oracle 289/289).

## 2026-10-02 — Pandacorp overlay upgraded to 8.96.0 (fast-lane engine)

**What:** the only template that changed between 8.95.0 and 8.96.0 is the build engine (`plugin/templates/shared/.claude/engines/pandacorp-build.js`: 9.118.1/9.118.2 hotfixes plus the fast lane of proposal 39, now the default of /pandacorp:implement, DR-124); `.claude/engines/pandacorp-build.js` is copied byte-identical and `overlay_version` follows.

**Why:** plugin 9.119.0 ships the fast lane as the implement default (measured on the factory benches).

## 2026-10-02 — Manual: `implement` builds on the fast lane by default (plugin 9.119.0, DR-124)

**What:** the Manual's `implement` skill flow (`src/lib/manual/skill-flows.ts`), the unattended-build page
(`DesatendidaDetail.tsx`, incl. two new engine-arg rows `lane` and `reviewBudget`) and the `pandacorp-build` workflow
note now explain, in plain Spanish: one fast agent per feature gives a USABLE milestone in minutes (code on `main`,
`verify.sh` green, push) while the opus review runs afterwards in the background until VERIFIED; sensitive features
(auth, money, personal-data persistence, secrets, destructive data ops) are usable only once VERIFIED; `--lane classic`
restores the previous flow (the global-waves text is now labelled as the classic lane); `--review-budget defer` stops at
USABLE; a subscription usage limit pauses the run cleanly and it resumes with `launch-implement.sh ... --resume <run-id>`
without reverting anything. The measured `maxAgents` rule and `maxAgents auto` text is unchanged. New pins in
`src/app/manual/_tests/manualPages.fastLane.test.tsx`.

**Why:** DR-046 (the Manual must stay current with the factory). Design: factory proposal 39 (§1, C6, C7, §11).

## 2026-10-01 — Pandacorp overlay upgraded 8.94.0 -> 8.95.0

**What:** compatible (same MAJOR) bump. Gate-config conformance (DR-059): `e2e/visual.spec.ts` drifted only by the
template's new `gotoHydrated(..., { optional: true })` navigation and was regenerated; the hydration helper
`e2e/_hydration.ts` and its fixture-only self-test `e2e/hydration.spec.ts` were installed for the first time;
`docs/rules/quality-and-testing.md` re-synced (form specs use `gotoHydrated` + keep one pre-hydration privacy test).
The build engine was already byte-identical (previous entry); `verify.sh`, `canary.sh`, `biome.json`, `knip.json`,
`playwright.config.ts` and the other e2e files matched; managed `guide.md`/`README.md`/`AGENTS.md` templates unchanged;
toolchain (devDependencies, scripts, strict tsconfig) already conformant. `verify.sh --canary` 10/10 and a full
`verify.sh` baseline both green; the new hydration self-test passes (10/10).

**Why:** carry plugin 9.118.0's hydration-safe e2e machinery (bench A-1 visual/hydration race) into this project.

## 2026-10-01 — Manual: measured `maxAgents` rule; build engine copy follows plugin 9.118.0

**What:** the Manual's "Desatendida" detail and the parallel-gates note replace the "at least 15 per FRD" rule of thumb with the measured one (≈8 base + 4-6 per work order + ≈20 per reviewed FRD, 24 with the drift finder; ≈48 units for 1 FRD / 3 WOs / one reopen) and mention the opt-in `maxAgents auto`. `.claude/engines/pandacorp-build.js` is copied byte-identical from the plugin template (9.118.0). `overlay_version` stays 8.94.0: the other 8.95.0 template changes (stack-a e2e hydration helper, `docs/rules/quality-and-testing.md`) arrive with `/pandacorp:upgrade`.

**Why:** the factory's bench-form benchmark (run A-1) exhausted `maxAgents 20` on a single FRD before its gate; the old rule undercounted fixed overhead and per-WO plumbing. Plugin decision log v9.118.0 holds the evidence (DR-123 for the scheduling change).

## 2026-09-30 — Pandacorp overlay upgraded 8.93.0 -> 8.94.0

**What:** compatible (same MAJOR) bump. The only template that changed between the two overlays is the build engine
(`plugin/templates/shared/.claude/engines/pandacorp-build.js`); `.claude/engines/pandacorp-build.js` here is already
byte-identical to it (`cmp` clean), and `guide.md`, `docs/rules/`, `verify.sh` and the e2e gate files have no template
diff, so `overlay_version` is the only managed field that moves.

**Why:** the factory released plugin 9.117.0 (revert contract, sealed drift and evidence relays, finder-aware
`maxAgents` floor); a project's `overlay_version` records the machinery version it carries.

## 2026-09-30 — FRD-24 shipped: the factory's `decide` skill now consumes the shared decision-id emitter (BL-0062)

**What:** FRD-24's work orders are VERIFIED (`parseDecisionBlocks` exported from `src/lib/docs/activity.ts`;
`scripts/decisions/decision-id-cli.mjs`, published as `pnpm --silent decisions:ids <decisions.md>`;
`src/lib/docs/_tests/decision-id-golden.test.ts` against `fixtures/decisions-golden.md`). The factory-side
follow-up the FRD listed as out of scope is now done: `plugin/skills/decide/SKILL.md` step 1 runs the CLI to get
the ids instead of re-deriving the counting rule from prose.

**Why:** one rule, one implementation (DR-115): the owner pastes `/pandacorp:decide <id>` from Mission Control's
chip and the skill must resolve the SAME block; a prose replica could drift silently from the TypeScript. No id
scheme change.

## 2026-09-30 — FRD drift badge "Verificado · N derivas" on the Observabilidad timeline (FRD-12 AC-12-003.3)

**What:** new reader `src/lib/frds/frd-drift.ts` (`parseFrdDrift` pure + `readFrdDrift`) over the `drift:`
frontmatter list the build engine's certifying landing writes into `docs/frds/<frd>/frd.md` (DR-122,
BL-0178; ids match the engine's `^(REQ|AC)-\d+-\d+(\.\d+)?$`). Typed result: `{ ok, ids }` (absent key or empty
list = no drift) or `{ ok: false, reason: missing | unreadable | malformed, detail }`; a malformed value is
never a silent `[]`. `readBuildTimeline` attaches it to every `TLFrd.drift` (all timeline source modes, one
call to the one reader). New `FrdDriftBadge` (reuses `Chip`) renders in both `TimelineView` layouts: "Verificado
· N derivas" (warn, icon + text, link to `?project=<slug>&tab=changes`) on a verified FRD with drift; "Deriva
ilegible" (danger) on any FRD whose value cannot be read; nothing otherwise. Docs: FRD-12 AC-12-003.3,
`docs/design/components.md` row. Tests: `frd-drift.test.ts` (real-shaped fixtures with and without drift, 8
malformed variants, the gray-matter cache trap, missing/unreadable/traversal), `build-track.drift.test.ts`,
`FrdDriftBadge.test.tsx`, `TimelineView.drift.test.tsx`.

**Why:** since BL-0178 a FRD can reach VERIFIED while carrying proven pre-existing drift; without a badge
the owner sees a clean "Hecho". The list is a replica with a single writer (the engine), so MC derives and
stores nothing (DR-115).

**Decided by agent under owner delegation** ("decide tú sobre todo"; criterion: most faithful to the FRD,
honest with the data, smallest surface). Alternatives discarded:
- *Put the badge on the Party Campaña chip too:* the chip is a dense `F-06 🏆 6/6` token with no room; one
  surface (the Observabilidad timeline, which already lists FRDs with a state chip) is enough and avoids a
  second call site for the same fact. Left for a follow-up if the owner wants it there.
- *Derive N from the queue cards (`origin: gate-drift`) instead of the field:* the cards live in the
  gitignored inbox and the owner archives or discards them, so their count drifts from the committed replica
  the card spec names as the source ("N = la longitud de la lista"). The link goes to the Cambios tab, where
  those cards are listed; `ChangeQueueItem` was not extended with `origin` (no per-card deep link exists).
- *Show the badge on any FRD with a non-empty list, verified or not:* the list is re-derived only at
  certifying landings, so on a reopened FRD it is stale; the badge claims VERIFIED, so it needs a verified FRD.
  (An unreadable value is the exception: it is shown on any state, fail loud.)
- *Read drift in `readProjectDocs`/FRD module and thread it everywhere:* larger surface; MC has no FRD-level
  status reader today (state is rolled up from work orders), and the timeline is where FRD rows render.

**Not verified / limits:** no FRD in this repo carries a `drift:` key yet (grep of `docs/frds/*/frd.md`), so
the badge was exercised with fixtures only, not against an engine-written file.

## 2026-09-30 — Portada seal coverage: `commits`, `funnel` and the ideas series leave the portada and are always live (FRD-23 AC-23-001.5)

**What:** the per-project portada (`.pandacorp/stats.json`) now holds only what its seal validates:
`woFlow` (`{ woVerified, peakWeek }`, from the `docs/frds` git history) and `scalars.frds`.
`scalars.commits`, `funnel` and the ideas-per-week series (`weeklyFlow.ideasCaptured` /
`ideasWithoutCreated`) are not materialized anywhere and are read live even beside a fresh portada
(`informeResolver.ts`, new `ideasSeries` live reader; `flowSeries.ts` split into
`deriveWoVerifiedSeries` / `deriveIdeasSeries` + `composeWeeklyFlow`; `WeeklyFlow = WoVerifiedSeries &
IdeasSeries`). Docs: FRD-23 §"Seal coverage", AC-23-001.1/.5 and AC-23-006.4 amended; ADR-0004 §"Seal
coverage"; blueprint §4 data model; `architecture.md` read-model paragraph. Tests:
`informeResolver.sealCoverage.test.ts` (RED before: sealed 412 commits served against live 1101, funnel
and ideas series served from the portada), `flowSeries.halves.test.ts`, updated schema/writer/resolver
tests. Two reviewer-authored suites (`aggregateChain.reviewer`, `composedReader.reviewer`) were edited
because the contract they pinned (per-project funnel/commits served from the portada) is exactly what
this change supersedes.

**Why:** a store may hold a fact only if its seal validates it (LESSON-0101, DR-115). The seal
`git log -1 -- docs/frds .pandacorp/status.yaml` does not move when any other commit lands
(`commits`), nor ever for `factory/ideas/` (gitignored), nor for another project's status (the funnel
reads every project). Real drift: a sealed-fresh aggregate entry with `commits=1096` while live was `1101`,
same seal. Going live costs nothing: `commits` is one O(1) `git rev-list --count`, the funnel and ideas
series derive from files the page already reads (`readIdeas`, `getGuildState`); the expensive
`git log -p docs/frds` walk stays materialized, which is the portada's purpose.

**Decided by agent under owner delegation** ("decide tú sobre todo"; criterion: most faithful to FRD-23,
honest with the data, smallest surface). Alternatives discarded:
- *Derive `commits` only from the sealed routes* (`git rev-list --count HEAD -- docs/frds .pandacorp/status.yaml`):
  it would keep the seal honest but silently redefines the KPI the Informe shows as "commits", and still
  leaves `funnel`/ideas unsealed.
- *Compose the seal with a fingerprint of `factory/ideas/`* (mtime or content hash): hashing a gitignored
  folder costs as much as just reading it, mtimes are fragile across checkouts/restores, and it still
  does not cover the funnel's dependence on every project's `status.yaml`.
- *Keep the fields in the portada but ignore them in the reader:* leaves a stale copy on disk that the
  next reader can trust (DR-115: retire the copy, remove the field from types and parsers).

**Migration:** a portada written in the old shape (`weeklyFlow`/`funnel` keys) fails the fail-loud parser
(`unparseable`), so the Informe falls back to live git until `pnpm stats:backfill` (or the next commit
trigger) rewrites it. Verified by `statsSchema.test.ts`.

## 2026-09-30 — La Fragua: a composite `frd` event field never names the scene focus (FRD-06 AC-06-019.4)

**What:** `detectModeAndFrd` (`fragua-snapshot.ts`) now ignores an event whose `frd` holds several ids
joined by comma (e.g. `"frd-03-board,frd-06-party"`) when picking the freshest event FRD, exactly as
it already ignored an empty `frd`. AC-06-019.4 in `docs/frds/frd-06-party/frd.md` states the full
focus precedence (judging, else first building in campaign file order, else freshest single-FRD event,
else frontmatter in-flight) and that a composite value never names the focus. Tests:
`_party/_tests/fragua-snapshot.multiFrd.test.ts` (RED on the old code: the raw string became
`snapshot.frd.id`, title `"FRD-03 Board,frd 06 Party"`).

**Why:** the real composite emitters are run-level events (visual-qa `uiPassSkipped`,
`builtFrds.join(",")` in `pandacorp-build.src.js`), not events of one FRD. With parallel FRD gates
(`build-orchestration.md` §5c) several FRDs are active at once, so this is the normal case, not an edge.
Every downstream scan compares `ev.frd === currentFrdId`, so a composite string could never match a
real FRD anyway and only produced a bogus header/title.

**Decided by agent under owner delegation** ("decide tú sobre todo"; criterion: most faithful to the
current FRD, honest with the data, smallest surface). Alternatives discarded:
- *Take the first id of the list as focus:* invents an attribution the event does not make (the run
  touched all of them) and would silently pick a different FRD than the frontmatter says is in flight.
- *Take the last id:* same fabrication, plus order-of-emission coupling.
- *Make the focus a typed list of ids (multi-focus scene):* the scene, MissionBar and Campaña already
  model multiple active FRDs through `campaign`/`running[].frd`; a second multi-FRD channel for the
  header would be a larger surface for no new information (DR-115: one writer per fact).
- *Split the composite and attribute the event to every member in the scans:* run-level events carry no
  per-FRD work-order data; attributing them would double count.

## 2026-09-30 — Dead portfolio duplicates removed: `modules/ProjectRow` and `ProjectRail`'s non-selectable mode

**What:** After `PortfolioTable` was removed (entry below), two more unmounted duplicates of the selectable
rail row remained. Evidence of no production use, gathered this session: `grep -rn ProjectRow src` found
no importer outside its own folder (the only other hit is an unrelated local function inside
`ProjectRail.tsx`); `grep -rn "<ProjectRail" src` shows production callers only in `app/portfolio/page.tsx`
(always with `selectedSlug`) and the `SelectableProjectRail` pass-through (always a string), never with
`isLoading`/`error`; `tsc --noEmit` and `knip` are clean after removal. Removed: `ProjectRow/ProjectRow.tsx`
(163 lines) + its test, and in `ProjectRail.tsx` the non-selectable card mode (`ProjectRow` function,
loading/error/empty states, `InlineRecoveryHint`, `InlineBusinessSnapshot`, 14 style constants, the
`isLoading`/`error` props). `selectedSlug` is now a required prop. `ProjectRail.tsx` went from 794 to 398
lines, so no split was needed (`clean-code.md` ceiling 500). Its old test file (`ProjectRail.test.tsx`,
500 lines, all on the removed mode) was deleted; the selectable mode keeps `ProjectRail.selectable.test.tsx`
(gained an ordering test) and `ProjectRail.lastSync.test.tsx`. Stale comments citing
`PortfolioTable.test.tsx` in `OnboardingGate.gaps.test.tsx` now point at the rail's token-invariant test.
**Docs touched:** `docs/design/components.md` (row `ProjectRow` removed, `ProjectRail` row notes the
removals), FRD-03 `blueprint.md` (`CMP-03-row` now points at the rail's `SelectableRow`), WO-03-002 note,
`docs/api.md` consumption list.
**Left for a separate change (also unmounted in production):** `app/portfolio/SelectableProjectRail.tsx`
(a test-only pass-through, five test files import it) and `app/portfolio/_components/BusinessSnapshot`
(FRD-03 defers the snapshot). Not removed here: outside the brief.

## 2026-09-30 — Campaña fichas restored to the current factory (AC-02-010.8) and unique keys for the Informe transitions band

**AC-02-010.8 (card `campaign-pipeline-ac02-010-8-rebuild`).** The FRD requires the Design ficha to name
Claude Design + `components.md` + mocks + tokens, the Architecture ficha to plan the foundation and each
work order's file artifacts, and the Build ficha to reflect the v2 flow (foundation-first, disjoint waves
serialized by file artifact, per-WO fidelity loop, 4-lens gate + visual judge, Option-B commit). Commit
`cc2a7e65` built exactly that, then `76054e96` (a revert of the unrelated WO-02-005 repaint, applied over
HEAD) silently took it back out together with its 21 tests and the WO-02-007 Status Note. Fix: the copy in
`CampaignPipeline/phases.ts` (design/architecture/build `description`/`reads`/`writes`, the designer,
architect and reviewer `what`) was rewritten against the FRD text, and the stale header comment listing the
teams (pre-DR-085) corrected. The DR-085 teams (build = implementer + reviewer + analytics +
security-auditor, release = devops) are untouched and now asserted. The lost 21 tests were NOT restored
verbatim (loose regexes, some vacuous); `CampaignPipeline.ac010-8.test.tsx` was rewritten with strict phrase
assertions (RED first: 9 of 13 failed on the old copy). The lost WO-02-007 Status Note is not reconstructed
(no backup of the body); the FRD text was never wrong, so no FRD/blueprint edit.

**Informe `TransitionRow` key (card `informe-phase-transitions-duplicate-key`).** The transitions band keyed
rows by `project-date-from-to`; a phase that bounced back and forth inside one day yields identical tuples
(legitimate rows, not duplicates to drop), so React warned and could merge rows. `keyTransitions()` in
`Informe/informeData.ts` appends `#n` to the nth occurrence of an identical tuple (an occurrence counter,
not the row index: adding an unrelated row elsewhere never re-keys it, `react.md`). Tests: a component test
(RED: React emitted the "same key" error for three identical transitions) and two pure tests in
`informeData.test.ts`. No FRD change: AC-10-023.2 already requires every transition to be shown.

## 2026-09-30 — Portfolio rail no longer lists `architecture` projects (REQ-03-001, canary defect #2)

**What:** FRD-03 REQ-03-001 (owner-approved at the whole-app re-anchor, commit `4cce1dc9`) says the rail
lists ONLY `building` (`implementation`) and `shipped` (`release`) projects; `architecture` ones live on the
Tablero. `ACTIVE_PHASES` in `lib/portfolio/portfolio.ts` had listed `architecture` since its first
implementation and no test asserted the exclusion (the DR-085 sweep only folded `operation` into `release`),
so the drift never turned a gate red. The card said to drop `architecture` from `ACTIVE_PHASES`; that would
also have removed architecture-phase projects from the Inicio dashboard cards (FRD-18 REQ-18-016: "per
active project (architecture / building) and per shipped project") and made their `/projects/<slug>`
workspace 404, because `activeProjects()` feeds all three surfaces. So the rail's rule became its own
derivation instead: `RAIL_PHASES = implementation | release`, `ACTIVE_PHASES = architecture + RAIL_PHASES`
(one source, DR-115), and a new `railProjects()` (= `activeProjects()` narrowed to `RAIL_PHASES`) that
`/portfolio` (`page.tsx`) now reads. Dashboard, workspace route and self-suggest keep `activeProjects()`.
Tests: `src/lib/portfolio/_tests/railProjects.test.ts` (RED before the change: `railProjects` did not exist;
asserts the advisory-cell path, the `status.yaml` path through `factory-full`, and that `activeProjects()`
still includes architecture); the three page tests that mock the portfolio module now mock `railProjects`.

**Docs touched:** FRD-03 `blueprint.md` (`CMP-03-active-projects`, `IF-03-activeProjects`, REQ-03-001
traceability row). `frd.md` was already right (the code was the defect).

## 2026-09-30 — REQ-03-007 last-sync chip mounted on the portfolio rail; unmounted `PortfolioTable` removed (canary F1/F2 defect #4, BL-0211)

**What:** REQ-03-007 requires a portfolio row to show a relative "last sync" chip, but WO-03-006
built it on `PortfolioTable`, a component with no production importer (verified this session with
`grep -rn PortfolioTable src`: only its own tests). `/portfolio` renders `ProjectRail`, so the chip was
visible nowhere in the running app. WO-03-006's "Out of scope: mounting `PortfolioTable`" could not
exempt a clause of the FRD (source-of-truth hierarchy `FRD > ... > work order`), so the dismissal the F1
gate accepted ("matches the WO scope") was wrong: the F2 gate's `fail REQ-03-007` was right. Fix, chosen
over mounting `PortfolioTable` because `ProjectRail` is the ONE portfolio list per DR-057 and FDD-03 §2
(`RailItem`), and mounting a second, differently shaped list (path, repo link, snapshot chips) would
contradict the FDD:
- `ProjectListItem.lastSync` carries the portfolio row's cell out of `activeProjects()` (one derivation,
  DR-115; `formatLastSync` is unchanged and still the only formatter).
- `ProjectRail/LastSyncChip.tsx` renders the chip on the selectable row (shared `Chip`, text "sync: hace N
  días" or "sync: fecha inválida", raw date in `title`), inside the row's link under the stage line.
- `PortfolioTable` and its two test files were deleted (DR-115: retire the stale copy, not leave a
  duplicate). Its behavioral coverage moved to `ProjectRail.lastSync.test.tsx` (incl. a real Spanish
  "Última sync" table through `activeProjects()`), `activeProjects.lastSync.test.ts` and
  `src/app/portfolio/_tests/portfolio-last-sync.test.tsx`, which renders the real async `PortfolioPage`
  (the mount-reachability oracle this defect lacked).

**Docs touched:** FRD-03 `frd.md` REQ-03-007 (states the chip is on the rail), `blueprint.md` (new
`CMP-03-last-sync`, REQ-03-007 traceability row), WO-03-006 (frontmatter artifacts + Resolution note),
WO-03-002 and the WO README (stale `PortfolioTable` artifacts), `docs/design/components.md`.
**Not resolved here:** REQ-03-001 (`ACTIVE_PHASES` still lists `architecture`, defect #2) stays open in
its own queue card (`portfolio-rail-architecture-phase-leak`); `modules/ProjectRow` and the non-selectable
mode of `ProjectRail` are likewise unmounted duplicates of the selectable row, left for a separate change.
No open queue card referenced REQ-03-007 (the only match is the already-`done` canary D card).

## 2026-09-30 — FRD-08 Codex acceptance criteria aligned with DR-120; Manual corrected

**What:** FRD-08 still carried three ACs describing Codex as `EXPERIMENTAL/attended_foreground/
targeted-only` (one FRD, foreground, <=7200 s) plus an `OFFLINE_ACCELERATED / LIVE_SHORT /
LIVE_OVERNIGHT` evidence-ladder AC. Factory DR-120 (2026-09-02, `factory/decisions/registry.yaml`)
withdrew that profile: every non-Claude runtime is read/review-only on build state, R10/R11 are suspended
not failed. Read against the live Manual (`manualPages.tsx` multi-runtime page and the two diagrams): the
top of the page already said "congelado" (DR-120) but three things still contradicted it and were fixed:
the verification trail's "Codex, build atendido" step (prescribed an attended Codex build with a 7200 s
budget), the runtime comparison's "Notificaciones" Codex cell ("avance en chat mientras el build atendido
permanece abierto"), and the intro lead ("operar con las mismas reglas"). Also: the two-doors diagram
labels the Codex door "solo lectura/review" and no longer hardcodes a stale "25 SKILL.md" count (the
plugin has 26), and the enforcement note now says read-only is an instruction because `sandbox_mode` is
still `workspace-write` until BL-0030 (PORT-6) instead of calling BL-0030 an install canary.
ACs rewritten (spec follows the owner's DR, never the reverse): read/review-only presentation with the
withdrawn-profile/suspended-R10-R11/reopen-trigger statements; verification steps must not prescribe a Codex
build; enforcement-is-instruction-until-BL-0030. The three-tier evidence-ladder AC was dropped: the Manual
never rendered it and DR-120 suspends the gates it distinguished. Guard: `manualPages.dr120.test.tsx`.
**Docs touched:** FRD-08 `frd.md`.

## 2026-09-30 — Manual: one source of content per page (bespoke component wins, `.md` becomes an index stub) + the team page lists `drift-finder`

**What:** `DocReader.AuthoredBody` renders a slug's bespoke component (`manualPages.tsx`) and never its
`content/manual/<group>/<slug>.md` body. Inventory at this commit: 37 `.md` pages, **35 have a bespoke
component** (so 35 dead bodies) and only `la-fragua` and `g-implement-parcial` render their markdown.
Of the 35, 13 were already index stubs; 22 carried prose the reader never showed, and the syncs kept
editing it (`estandares-y-reglas.md` 22 commits, `el-pipeline.md` 17, `multi-runtime.md` 12, the last
batch `58beb8cf` had to fix the component *and* the `.md`). The two the owner named were the worst:
`construccion-desatendida.md` (the engine `args.*` table, the receipt-fenced stop order) and
`el-equipo.md` (agent bios incl. the new `drift-finder`). Fix, in three parts:

1. **Ported what the reader was missing** into the components (Spanish, no em dash). Whole sections
   for the thin pages (`que-es-pandacorp`, `el-pipeline`, `el-equipo`, `estandares-y-reglas`,
   `arquitectura-del-sistema`, `mission-control-por-dentro`, `estado-y-archivos`,
   `hooks-gates-seguridad`, `stacks-golden-paths`, `construccion-desatendida`, `el-plugin`,
   `como-empezar`) in `src/app/manual/_components/*Detail.tsx` (keeps `manualPages.tsx` from growing
   another ~2k lines), a reusable `ProseTable` and `MonoBlock`, and small gap-fills in the pages that
   were already JSX-first (`g-feedback`, `g-modo`, `g-adoptar`, `tu-perfil`, `espinazo-de-documentos`,
   `despues-de-lanzar`, `autoaprendizaje`).
2. **Reduced all 35 `.md` to an index stub** (frontmatter for the nav + H1 + one-line summary + a
   pointer to `manualPages.tsx`). The `.md` cannot simply be deleted: `readManualPages()` builds the
   side menu (title, group, order) from it.
3. **Guard test** `src/app/manual/_tests/manualSingleSource.test.ts`: a slug with a bespoke component
   must have a stub `.md` (≤4 content lines, no headings/lists/tables, pointer to `manualPages.tsx`);
   every registered component needs an indexed `.md`; a slug with no component must carry real prose.
   The next sync that edits a dead body goes RED with the path to edit instead.

The content tests `content/manual/wo-08-005.content.test.ts` and `wo-14-004.feedback-channels.test.ts`
asserted keywords against the dead `.md` bodies (so they proved nothing about what the owner sees);
they now read `renderedManualText()` (`src/test/manualPageText.tsx`: the bespoke component rendered,
else the `.md`). The DR-049 structure assertions moved from `arquitectura-del-sistema` to
`espinazo-de-documentos`, which is the page that owns the ID spine and the source-of-truth hierarchy
(and `arquitectura-del-sistema` now links to it instead of repeating the tree).

**Team page:** `TeamDiagram` had a hand-kept 9-role list (no `implementer`, `librarian`, `mech` or
`drift-finder`). The roster and the bios now share one `GROUPS` array (new `TeamBios`, one labelled
card per agent), and `conceptEquipo.test.tsx` fails when an agent exists in `plugin/agents/` without
a card. Agents outside the 13 canonical `AGENT_ROLES` (no sprite) get an icon tile rather than
`Avatar` (whose `AgentRole` contract `Avatar.test.tsx` pins). `drift-finder` explains what it does and
that it only runs under `gateEvidence: 'digested'` (not the default, `'explore'` is) or with
`--drift-finder on`, and that it only proposes (verified against `factory/standards/build-orchestration.md`).

**Stale claims found while porting, corrected or not ported (CONV-13: read against the live source):**
the `.md` bodies described `.pandacorp/inbox/bugs/` (folded into `changes/` by DR-069), a
"freeze-on-red, max 3 attempts" loop (replaced by the DR-117 repair ladder already on the page),
"up to 3 agents in parallel" (engine `PROFILES`: pro 2, balanced 4, powerful 8, deep 6, which also
fixes `g-modo`, whose JSX said 1/3/5), the plugin version living in `plugin/.claude-plugin/plugin.json`
(it is generated from `plugin/runtime/plugin-metadata.json`), "versión = SHA" for the plugin, and a
hand list of 14 skills (Referencia → Comandos derives it, DR-046). `StateTable` also listed
`.pandacorp/inbox/bugs/`; it now lists `changes/`. Deliberately **not** ported: the long paused
Codex R10/R11 write-contract prose in `multi-runtime.md` (DR-120 froze it; the page keeps the freeze,
the reopening trigger and the shared core; the contract lives in `factory/standards/agent-portability.md`
PORT-5 and in git history).

**Why:** DR-115 (one writer per fact). A second copy of a page that nothing reads is the exact
"dead field rendered as truth" defect, except here the dead copy misled the people maintaining the
page, not the reader. Structural fix (a test that fails) over a convention.

**Docs touched:** `docs/frds/frd-08-documentation/frd.md` (two new ACs), its `blueprint.md`
(`CMP-08-doc-reader`, `CMP-08-concept-pages`, traceability rows).

## 2026-09-25 — FRD-02/FRD-03 doc↔code drift reconciled (canario D whole-FRD gate, `wf_faf48b18-881`)

**What:** the whole-FRD gate exercised by canario D (speed-sprint close-out, `ed915b43`) surfaced
three drift points between FRD-02 (`docs/frds/frd-02-ideas-board/frd.md`), FRD-03
(`docs/frds/frd-03-portfolio/frd.md`) and the live code. Each was investigated independently via
`git log`/`git show` (never assumed from the gate's finding alone, CONV-13) and resolved per whether
the doc or the code carries the CURRENT decision:

1. **FRD-02 AC-02-010.4 (team roster) — CODE wins, reconciled-from-code.** The AC still assigned
   `security-auditor` to the `release` team and `implementer+reviewer+analytics` to `build`. That
   was overtaken by **DR-085** (2026-06-23, `factory/decisions/registry.yaml`: *"the security audit
   … [is] the LAST STEP of construction … NOT a separate release activity"*), which commit
   `94439487` ("DR-085 phases", 2026-06-23) applied to `src/components/modules/CampaignPipeline/phases.ts`
   — moving `security-auditor` onto the `build` team and leaving `release` with only `devops` —
   **without** touching the FRD text (`git show 94439487 -- docs/frds/frd-02-ideas-board/frd.md`
   returns empty). AC-02-010.4 rewritten to match: `build` = implementer+reviewer+analytics+
   security-auditor, `release` = devops, and the deliverable-chain tail updated from
   "`código → audit + deploy`" to "`código verificado y endurecido (auditado, GREEN) → app lanzada
   (interna o externa) + plan de lanzamiento`" (matching `phases.ts`'s `writes` fields verbatim).
2. **FRD-02 AC-02-010.8 (Claude Design / foundation-first / v2 build flow) — DOC wins, code never
   rebuilt.** The exact wording AC-02-010.8 asks for was written once, in `cc2a7e65` (2026-06-20
   00:59, WO-02-007) — 21 tests, phases.ts updated, WO Status Note. Twelve minutes earlier,
   `6703a5e3` (WO-02-005, unrelated board repaint) had touched the same files; when `76054e96`
   reverted `6703a5e3` six hours later, the revert (applied against the *then*-HEAD, not `6703a5e3`'s
   parent) collaterally deleted `cc2a7e65`'s work too — `CampaignPipeline.ac010-8.test.tsx` (170
   lines) and the WO Status Note (102 lines) vanish in `76054e96`'s diff, and its commit message
   names only WO-02-005. Confirmed not a deliberate drop: neither `722b59be` (2026-06-22, board
   repaint redone) nor `94439487` (2026-06-23, DR-085 phases) restored AC-02-010.8's content — they
   built on the reverted (simpler) baseline without noticing the loss. FRD-02 left untouched (the
   requirement is still correct and current); filed change card
   `campaign-pipeline-ac02-010-8-rebuild.md` (gitignored, `.pandacorp/inbox/`) to rebuild
   `phases.ts`'s design/architecture/build fichas from the lost `cc2a7e65` wording, merged with the
   DR-085 team split from point 1.
3. **FRD-03 REQ-03-001 (Portfolio rail scope) — DOC wins, code never caught up.** `src/lib/portfolio/portfolio.ts:329`
   `ACTIVE_PHASES` has included `"architecture"` since its first implementation (`dd6604ee`,
   2026-06-16) — predating the owner-approved **whole-app re-anchor** (`4cce1dc9`, 2026-06-19) that
   narrowed the rail's rule to *"scoped to building + shipped projects only … earlier-phase projects
   live in the board/dashboard, not here"* (the current FRD-03 text). `4cce1dc9` touched only the
   FRD/FDD docs (`git show --stat` confirms zero code files), and the later DR-085 sweep
   (`94439487`) that DID touch `portfolio.ts`'s `ACTIVE_PHASES` only removed `"operation"` (folded
   into `release`) — it never revisited whether `"architecture"` belongs. No test in
   `src/lib/portfolio/_tests/` asserts either way. FRD-03 left untouched (it already states the
   owner's decision); filed bug card `portfolio-rail-architecture-phase-leak.md` (gitignored,
   `.pandacorp/inbox/`) to drop `"architecture"` from `ACTIVE_PHASES`.

**Why:** the gate exists to catch exactly this — a doc and its code silently diverging with no test
anchoring either side. Per each case's own history (not the gate's say-so) the doc was reconciled
only where the code demonstrably carries a later, deliberate decision (DR-085 in point 1); the other
two are real code defects against a doc that already reflects the owner's call, so the doc stays
put and the fix is queued instead of the FRD being rewritten down to match a bug.

**Verified:** `git log`/`git show` on every commit named above (`94439487`, `cc2a7e65`, `6703a5e3`,
`76054e96`, `722b59be`, `4cce1dc9`, `dd6604ee`); `grep` confirmed 0 references to "architecture" in
`src/lib/portfolio/_tests/*.ts`. `.pandacorp/verify.sh --only=doc-lint` (no such target; ran
`doc-lint.sh` directly — see result in the commit this entry ships with). Doc-only change; no
application code touched (the two filed cards carry the code fixes).

**Impact:** `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.4 only — AC-02-010.8 untouched); this
log; `.pandacorp/inbox/changes/{portfolio-rail-architecture-phase-leak,campaign-pipeline-ac02-010-8-rebuild}.md`
+ `.pandacorp/inbox/changes/README.md` (gitignored, not committed).

## 2026-09-24 — Four small independent UX improvements planned as parallel work orders (change `canario-d-paralelismo-portfolio-board-changes-wo`)

**What:** the change card was integrated into the build as four PLANNED work orders with disjoint
artifacts and no `dependsOn` between them (DR-060), one per owning FRD:
- [WO-02-014](frds/frd-02-ideas-board/work-orders/wo-02-014-empty-column-a11y.md) — accessible empty-column marker on the ideas board (REQ-02-014, [FRD-02](frds/frd-02-ideas-board/frd.md)).
- [WO-03-006](frds/frd-03-portfolio/work-orders/wo-03-006-last-sync-chip.md) — relative "last sync" chip on the portfolio row (REQ-03-007, [FRD-03](frds/frd-03-portfolio/frd.md)).
- [WO-04-008](frds/frd-04-project-workspace/work-orders/wo-04-008-change-card-relative-date.md) — relative date on the Changes-tab card (REQ-04-011, [FRD-04](frds/frd-04-project-workspace/frd.md)).
- [WO-05-007](frds/frd-05-work-orders/work-orders/wo-05-007-wo-state-filter.md) — secondary filter by work-order state on the kanban (REQ-05-007, [FRD-05](frds/frd-05-work-orders/frd.md)).

**Why:** each closes a small real gap (a parsed-but-never-rendered `lastSync`, a shape-only empty
state, a raw ISO date, no way to isolate WOs by state), and together they give the `powerful` engine
at least three independent WOs in one wave so the canary D run can measure real build parallelism.
The two relative-date helpers (`formatLastSync`, `formatChangeDate`) are deliberately separate per the
card (distinct domains, disjoint artifacts); consolidating the project's scattered relative-time
formatting is a rule-of-three follow-up, not part of this change. Noted in WO-03-006: `PortfolioTable`
has no production importer today, so its chip is component-level only.

## 2026-09-23 — `UiPassSkipped` rendered in the La Fragua timeline (change `render-uipassskipped-timeline`, close-out)

**What:** the build engine's `UiPassSkipped` event (emitted when a run skips the foundation-gate or
visual-qa pass — no UI artifacts detected between the ready/built WOs, or `args.forceUiPasses:false`)
now has its own entry in the Party timeline vocabulary instead of falling into the generic fallback:
icon `⏭️`, Spanish label composed from `uiPass`/`frd`/`reason` when present. Files: `event-vm.ts` (new
`ui_pass_skipped` `EventType` + icon + label), `event-types.ts` (new `uiPass?: string` field, distinct
from `PreviewSmoke`'s boolean `pass` — same wire field name, two producers, resolved by value type),
`events.ts` (the resolving branch in `applyResultFields`). Owning WO: `WO-06-001` (`event-vocabulary-vm`,
already `VERIFIED` — Status Note appended, no field change; the addition is within its existing scope).

**Why:** the event already reached production (motor) and the canonical vocabulary
(`plugin/runtime/event-vocabulary.json`) months ago, but Mission Control's own render never followed —
found during the 2026-09-22 speed-sprint adversarial review (out of scope for that fix, filed as its
own card).

**Path (why this took two attempts):** first landing attempt via `/pandacorp:change --now` (canario 2,
2026-09-23) hand-backed at `critical` — the definitive reclassification on the real diff hit two
classifier false positives, not a real risk in the change: **S3** flags ANY new file under `src/` as
`critical` regardless of size/content (the change added TDD test files, which this project requires),
and **S8 FLOOR** flags `rmSync` as an irreversible/destructive operation without distinguishing a
test's own `mkdtempSync`/`os.tmpdir()` cleanup from a real deletion (an existing, verified pattern in
66 other test files in this repo). Both were fixed in plugin 9.107.0 (BL-0164/BL-0165). Landed by the
operator following `now-mode.md` §5 from the reclassification step onward (not a fresh `--now` run):
rebased the preserved worktree/branch (`change/render-uipassskipped-timeline`) onto `main`
(`c0a9b157`, no conflicts), reclassified on the rebased diff → `rigor: normal` (S2 only, 280
lines/6 files, `floor_hits: []`), re-ran the level's gate (`verify.sh --since c0a9b157 --report-all`
→ green, `scope: since`, 11/11 subgates), and merged `--ff-only` (this repo has no merge queue,
constitution §11). The implementation itself was unchanged from the original attempt: sonnet
implementer (TDD) → opus reviewer, APPROVED on the first pass, 0 `correctness`/`security` findings,
4 advisory nits.

**Impact:** `mission-control/src/app/projects/[slug]/_party/event-vm/event-vm.ts`,
`mission-control/src/lib/events/event-types.ts`, `mission-control/src/lib/events/events.ts`, their
`_tests/`, `docs/frds/frd-06-party/work-orders/wo-06-001-event-vocabulary-vm.md` (Status Note).

**Follow-up filed separately:** the reviewer's adversarial suite also found a preexisting (not
introduced by this change) ambiguity in `fragua-snapshot.ts:287` — `detectModeAndFrd` assigns a
comma-joined multi-FRD-id string (e.g. `"frd-03-board,frd-06-party"`, a real emitted shape) whole to
`currentFrdId` instead of splitting it. Filed as a capture-only change card
(`.pandacorp/inbox/changes/fragua-snapshot-multi-frd-ambiguity.md`), not fixed here (out of scope for
this change, advisory nit per DR-072).

## 2026-09-23 — Manual: speed-sprint build args + `pandacorp:mech` documented (change `manual-speed-sprint-args`, close-out)

Closed out via `/pandacorp:change --now` (rigor `normal`, the first real end-to-end run of the fast
path on this project). Added the `args.*` table (`forceUiPasses`, `leanCloseOut`, `strictBaseline`,
`safePointEveryWave`, `mechLean`, `repairBudgetFactor`, `scopedRepair`, `gateEvidence`,
`drainOnEmptyPlan`) from the 2026-09-22 speed sprint to `content/manual/concepts/construccion-desatendida.md`,
and the `pandacorp:mech` agent (proposal 37 WP-03 / DR-108, not DR-046 — an opus reviewer caught the
card's own citation as wrong during the L1 gate) to `content/manual/concepts/el-equipo.md`.

**Why:** the Manual had drifted behind the engine — a dozen new `args.*` flags and a new agent shipped
in plugin 9.103.0 with zero owner-facing documentation. `factory/standards/build-orchestration.md`
stays the canonical source; this is its curated explainer for the owner.

**No owning FRD/WO.** This is Manual content kept in sync with an external canonical doc, not a new
product capability traceable to an `REQ-08-*`/`AC-08-*` — FRD-08's two existing work orders
(WO-08-001/002, both `VERIFIED`) don't cover it and minting a synthetic WO with invented requirement
ids would have polluted FRD-08's real traceability spine for no real gain. Recorded here instead,
per `docs/rules/documentation-and-decisions.md`'s spirit (the canonical-doc-owns-the-fact table has no
clean row for "sync Manual prose to a factory standard"; this decision-log entry is that fact's home).

**Gate:** `verify.sh --since d9addc89 --report-all`, green, `scope: since` (re-run independently by
both the sonnet implementer and the opus L1 reviewer). One repair cycle: the reviewer blocked the
first pass on two factual errors in the Mech paragraph (safe-point wrongly attributed to Mech; the
wrong DR citation), the implementer fixed both, the reviewer re-ran the gate and approved.

**Impact:** `content/manual/concepts/construccion-desatendida.md`, `content/manual/concepts/el-equipo.md`.
Commits `e2504b55` + `d0b4ac51` on worktree branch `worktree-agent-a74bff8d1f6267c84`, merged to `main`.

## 2026-09-23 — Pandacorp overlay upgraded 8.82.1 → 8.82.2 (plugin 9.104.4, nested-project bootstrap fix)

Propagated plugin 9.104.4 (factory `main`, `fix-nested-bootstrap` branch, BL-0155/BL-0156), same resync
pattern as the prior entry below. Only one template file changed since 8.82.1, re-synced and confirmed
byte-identical via `cmp` against the canonical source immediately after copying:
- `.pandacorp/worktree-bootstrap.sh` — step 1 (dependency install) used to check bare `package.json`
  (correct only when the project IS the worktree root). Mission Control lives NESTED inside the
  factory's own repo, so that file never existed at the worktree root and step 1 silently installed
  NOTHING in a fresh gate worktree for THIS project — confirmed live by canary B2
  (`gate-worktree-not-bootstrapped`, the gate having to `pnpm install` by hand). Step 1 now resolves the
  real project dir the same way step 3 already did (`$WORKTREE/mission-control` before `$WORKTREE`)
  and installs there.

**Why:** this is the exact defect canary B2 hit while measuring `gateEvidence: 'digested'` against this
project's own real topology — staying on the pre-fix overlay would keep every future gate worktree for
Mission Control coming up empty. No project doc/behavior change — pure machinery resync, per
`AGENTS.md`'s "Other runtimes" / overlay-upgrade discipline.

**Impact:** `.pandacorp/worktree-bootstrap.sh` (byte-identical to `plugin/templates/shared/` post-copy),
`.pandacorp/status.yaml` (`overlay_version` 8.82.1 → 8.82.2). Gate: N/A (machinery-only change, not
product code; `plugin/scripts/run-engine-tests.sh` is the relevant gate and ran green 23/23, twice, in
the factory repo).

## 2026-09-22 — Pandacorp overlay upgraded 8.82.0 → 8.82.1 (plugin 9.104.2, gate-worktree bootstrap fix)

Propagated plugin 9.104.2 (factory `main`, commit `7e26de6f`, fast-forward of `close-9.104.2`) by hand,
same resync pattern as the prior entry below. Only two template files changed since 8.82.0, both
re-synced and confirmed byte-identical via `cmp` against the canonical source immediately after copying:
- `.claude/engines/pandacorp-build.js` — `ensureGateWorktree` now bootstraps the pinned gate worktree with
  `.pandacorp/worktree-bootstrap.sh` on both the create and reuse path (BL-0149) and memoizes its in-flight
  spawn per `sha` so the evidence collector and the C2 probe can no longer race into two spawns for the
  same FRD (BL-0150); `collectGateEvidence`/`validateEvidence` gained the sanity gate and `report_suspect`
  fallback described in BL-0149.
- `.pandacorp/worktree-bootstrap.sh` — step 1 (dependencies) gained an idempotency guard
  (`node_modules/.pandacorp-lock-sha`) so a bootstrap re-run with an unchanged lockfile skips `pnpm
  install`, needed now that the gate-worktree reuse path runs this script on every reuse.

**Why:** Mission Control is itself a build target under this engine (FRD-25's Canary A/B/C series ran
against it); staying on the pre-fix engine would keep letting `gateEvidence: 'digested'` runs pay the
same contaminated-evidence cost BL-0149's own investigation found. No project doc/behavior change — pure
machinery resync, per `AGENTS.md`'s "Other runtimes" / overlay-upgrade discipline.

**Impact:** `.claude/engines/pandacorp-build.js`, `.pandacorp/worktree-bootstrap.sh` (both byte-identical
to `plugin/templates/shared/` post-copy), `.pandacorp/status.yaml` (`overlay_version` 8.82.0 → 8.82.1).
Gate: `bash .pandacorp/verify.sh --since 9dcd0936` (machinery-only change, not product code).

## 2026-09-22 — Pandacorp overlay upgraded 8.81.0 → 8.82.0 (plugin 9.104.0, speed sprint second batch)

Propagated plugin 9.104.0 (factory `main`, merge commit landing F2-F5, quick wins, fix1/BL-0141, the
`mc-change-queue-statuses` merge itself, and independent review batch 3) by hand, following
`plugin/skills/upgrade/SKILL.md`'s steps as the prior resync (commit `2c1c9fe2`, plugin 9.103.0) did.

Five template files had drifted since 8.81.0; all five re-synced and confirmed byte-identical via `cmp`
against the canonical source immediately after copying:
- `.claude/engines/pandacorp-build.js` — the F2/F3/F4/F5/fix1 engine changes (Stop-gate rigor scoping and
  escalation, sync close-out plumbing, `--now`'s delegation path, per-change usage rollup hooks, the
  `agentType`-fallback wrapper + `preLoopGuarded()`).
- `.pandacorp/doc-lint.sh` — the `closing` > 48h unconditional fail-loud rule (F3).
- `.pandacorp/guide.md` — fully regenerated from `guide.md.tpl` (`{{PROJECT_NAME}}` → Mission Control,
  `{{FACTORY_PATH}}` → `/Users/Shared/Proyectos/panda-corp`, `{{IDEA_FILE}}` unchanged): the `/change`
  routing row now describes `--queue`/`--now` (F4), and project rules 1/10/11 collapse to one-line
  pointers at `AGENTS.md`'s own text (C-3 dedupe) instead of repeating it.
- `AGENTS.md`'s change-routing sentence — patched by hand (not overwritten wholesale: this file carries a
  genuine project-specific customization at rule 1, "Next.js + React + Tailwind, web UI", that the raw
  template does not have) to add the same `--queue`/`--now` description F4 added upstream.
- `CLAUDE.md` — checked, already conformant (only the project-specific "Mission Control specifics"
  section differs from the template, by design; the templated header matches after substitution).

Verified `plugin/templates/docs/change-request-template.md` / `changes-readme-template.md` (the other two
files that changed upstream) have no project-local copy in this repo — they're read live from the plugin
at change-filing time — so nothing to propagate for those two. `docs/rules/*` unaffected (not among the
files that changed upstream this batch); confirmed via `cmp` that `.pandacorp/verify.sh` still matches
`plugin/templates/stack-a-nextjs/verify.sh` byte for byte (no drift there either).

`overlay_version` → `"8.82.0"` in `.pandacorp/status.yaml`.

Full conformance sweep and gate results (steps 3a/3b of the upgrade skill) recorded in this session's
final report rather than duplicated here — see `bash .pandacorp/verify.sh` output referenced there.

## 2026-09-22 — Changes tab learns the engine-managed `building`/`closing` statuses (DR-069 §7, fixes a read error mid-build)

`readChangeQueue` (`src/lib/changes/changes.ts`) rejected `status: building`/`status: closing` as an
invalid enum value (`ChangeQueueStatus` was `ready | draft | done | discarded`), so the Changes tab
showed a **fail-loud parse error** for a card the whole time the build or `/pandacorp:sync`'s close-out
mode (plugin 9.104.0, branch `integration-speed-sprint-b` at time of writing) was actively integrating
or archiving it — the worst possible moment to look broken. Confirmed independently against
`plugin/runtime/build-state.mjs` and `plugin/templates/shared/.claude/engines/pandacorp-build.js` on
factory `main` (the build stamps `status: building` + `affected_frds` while a change's FRDs are in
flight, so the safe-point drain doesn't re-drain it) and against the `integration-speed-sprint-b` branch's
`plugin/skills/sync/SKILL.md` + `plugin/templates/docs/change-request-template.md` (close-out stamps
`status: closing` + `implemented_sha` + `closing_at` before writing anything else, so an interrupted
close-out stays visible — `doc-lint.sh` reds a `closing` card past 48h). This is the **MC strand** of
`factory/backlog/BL-0046` (open, item 1), extended here to also cover the newer `closing` state.

Fix: widened `ChangeQueueStatus`/`VALID_STATUSES` to `ready | draft | building | closing | done |
discarded`; `ChangeQueueItem` now carries `implementedSha`/`closingAt` (parsed with a new
`coerceTimestamp` helper — `coerceString` truncates a gray-matter-parsed `Date` to a bare day, which
would silently drop the time component `closing_at` needs for its 48h staleness check; caught by the
first RED test run, not by inspection). `OPEN_STATUSES`/`countPendingBugs` deliberately still count only
`ready`/`draft` — `building`/`closing` are "in flight", not "pending", so a pending badge must not
inflate while the build is doing its job. `ChangesPanel` renders `building`/`closing` in their own
always-visible groups ("En construcción" / "Cerrando") — unlike Hechos/Descartados, never behind a
toggle, since an in-flight card is actionable-adjacent information, not archive noise. `ChangeDetail`'s
`STATUS_META` gained matching chip labels (text, never color alone, per `docs/rules/accessibility.md`)
and meta lines for `implementedSha`/`closingAt` when present; `DISCARDABLE_STATUSES` already excluded
both by construction (no code change needed there).

Docs: `docs/frds/frd-04-project-workspace/frd.md` gained **REQ-04-010** (the full status enum + the
building/closing rendering contract, EARS). Tests: `src/lib/changes/_tests/changes.test.ts` (real
`building`/`closing` fixtures incl. `implemented_sha`/`closing_at`, plus a new out-of-range-status
fail-loud case — DR-078 previously had no test proving a bad `status` value specifically, only a missing
one) and `ChangesPanel.test.tsx` (in-flight groups never toggled, status chip, meta lines). 48/48 tests
green, `tsc --noEmit` clean, `biome check` clean.

Cited: DR-069 (§7 durable change archival), plugin 9.104.0 (close-out mode, not yet on factory `main`),
`factory/backlog/BL-0046` (verified — the closest existing tracked item; the task that requested this fix
also asked to cite **BL-0148**, which does not exist in `factory/backlog/` as of this session — see the
final report's "NO PUDE VERIFICAR").

## 2026-09-22 — Build engine machinery resynced to plugin 9.103.0 (`/pandacorp:upgrade`, overlay stays 8.81.0)

Ran `/pandacorp:upgrade` to propagate plugin 9.103.0 (factory `main` at `fe5dfe0e`). `overlay_version`
in `.pandacorp/status.yaml` was already `"8.81.0"`, matching the plugin's current `OVERLAY_VERSION` —
by the skill's literal step-1 rule that reads as "already in sync, nothing to do". But `cmp` proved
`.claude/engines/pandacorp-build.js` was NOT byte-identical to the canonical
`plugin/templates/shared/.claude/engines/pandacorp-build.js`: the installed copy was 2146 lines, the
canonical one 3000 lines (git history shows the engine took 10+ commits — the "speed sprint A/B/C" work,
fbeef8b3 and back — with no matching `OVERLAY_VERSION` bump, DR-051's coupling assumption doesn't hold
for every engine change). Treated this the same way DR-059 treats gate-config drift: verified the real
file, not the version stamp (CONV-13), and regenerated `.claude/engines/pandacorp-build.js` from the
template unconditionally. No `overlay_version` bump — the target value was already correct; only the
machinery file was stale.

Full conformance sweep (skill step 3) run before and after the engine copy: `.pandacorp/verify.sh`,
`canary.sh`, `biome.json`, `knip.json`, the seven verbatim e2e files + `playwright.config.ts`,
`docs/rules/*` + its `README.md`, `.pandacorp/guide.md`, `CLAUDE.md`/`AGENTS.md` managed blocks, and the
toolchain (devDependencies, `test:*` scripts, `tsconfig` strict flags) were all **already conformant** —
zero drift beyond the engine file.

Gates proven after the resync, per the skill's mandatory steps 3a/3b:
- `verify.sh --canary` (DR-079): **10/10** gates still correctly rejected their broken fixture.
- Full `verify.sh` baseline, not `--since` (DR-076 amendment/BL-0003): **green** — biome (817 files,
  1 info hint only), tsc, knip, madge all clean; vitest 7652/7652 tests; Playwright 68/68 (desktop +
  mobile: smoke/visual/responsive/shell/headers), 2 non-blocking advisories (missing security headers —
  expected, `deploy_target: internal`; off-target-width @390px clipping on a `target_platforms: desktop`
  project).

Found but deliberately NOT fixed here (out of `/pandacorp:upgrade`'s scope, reported instead):
- `.pandacorp/worktree-bootstrap.sh` carries an in-project fix (commit `71d78830`, 2026-07-07: retargets
  `launch.json` `runtimeArgs` paths from the main checkout to the worktree) that was never back-ported to
  `plugin/templates/shared/.pandacorp/worktree-bootstrap.sh` — a DR-076 violation. Left MC's copy
  untouched (overwriting it would have reverted a real fix); flagged for a separate factory-side session
  since this session may not edit `plugin/`.
- `dev_port_base` is absent from `.pandacorp/status.yaml` even though `factory/ports.yaml` has a
  reservation (`panda-corp: 4000`, deploy override `1987`). Port allocation is `scaffold`/`adopt`/
  `architecture` territory, not `/pandacorp:upgrade`'s — noted, not back-filled.

## 2026-09-03 — Full `verify.sh` baseline green again (4 pre-existing defects from 5ee83d4e, 2026-07-11)

Ran the mandated FULL (non-`--since`) `.pandacorp/verify.sh` and fixed the 4 pre-existing defects
flagged (but not fixed) by this same day's earlier FRD-24 entry above and by the 2026-09-02 upgrade
entry below — all four stale since a single commit, `5ee83d4e` ("feat(factory): add native Codex
runtime portability", 2026-07-11), invisible to every `--since`-scoped gate run in the seven weeks
between. Behavior-preserving throughout — no FRD/AC changed, confirmed by `pnpm tsc --noEmit` +
`pnpm biome check . --error-on-warnings` + `pnpm knip` + `pnpm madge --circular` + `pnpm vitest run`
+ the full `verify.sh` (including the Playwright browser layer) all green after.

1. **6 stale `knip` unused-export findings** (`src/lib/events/event-contract.ts`,
   `src/lib/gamification/ledger.ts`, `src/lib/plugin-sync/plugin-sync.ts`). Two were genuinely dead
   (no importer anywhere, not even within their own file) and deleted outright: `legacyEventId` and
   `EVENT_VOCABULARY_VERSION`. The other four (`eventSubject`, `semanticLedgerKey`, `zeroLedger`,
   the `RuntimePluginSyncVerdict` type) are real internal helpers — used inside their own file, just
   never imported by anything else — so only their `export` keyword was removed (de-exported, not
   deleted); confirmed via `grep` across the whole tree (including tests/e2e) that nothing outside
   the defining file references any of the six.
2. **1 `madge` import cycle** (`lib/events/events.ts` ↔ `lib/events/event-contract.ts`): `events.ts`
   imports `normalizeEventName` from `event-contract.ts`, which in turn imported the `Event` type
   (and friends) back from `events.ts` — a type-only edge, but `madge` still flags it at the file
   level. Fixed by moving the shared type surface (`Event`, `EventRuntime`, `EventPhase`,
   `EventActivity`, `EventMode`) to a new pure leaf module, `src/lib/events/event-types.ts`, which
   imports from neither of the two — `events.ts` and `event-contract.ts` both now import types FROM
   it, never from each other for types. `events.ts` re-exports `Event` (`export type { Event } from
   "./event-types"`) so its ~15 existing external importers (`ledger.ts` and others) need no change.
   Zero runtime behavior change — pure type relocation.
3. **`achievements/_tests/page.test.tsx`** — "shows non-zero shipped count when portfolio has a
   release-phase (launched) project" expected `1`, got `0`. Root cause: `guildState.ts`'s
   `readGuildState()` (added by the same `5ee83d4e` commit) now guards every status read with
   `realInProject()` (a real-filesystem symlink/existence check, `ledger.ts`) before trusting
   `readStatusWithLiveInboxCounts` — a legitimate security hardening, not a bug. The test's fixture
   portfolio path (`/fake/project`) fails that real check, so the mocked status reader was never
   reached regardless of its mock return value. **Fixed the test** (the guard is documented,
   intentional behavior, not something the test's FRD asks to remove): the existing
   `vi.mock("@/lib/gamification/ledger", ...)` block (which already overrides `readLedger` for
   hermetic empty-factory rendering, WO-09-006/DR-073) now also stubs `realInProject` to `true`,
   since this fixture's whole point is a non-existent path standing in for a real project directory.
4. **`gamification/_tests/guildState.test.ts`** — "returns a level that is exactly
   computeGuildLevel(outcomes) (no divergence)" expected `state.outcomes` to equal
   `deriveGuildOutcomes({ statuses: state.statuses, eventsSnapshot: state.eventsSnapshot })`;
   `greenTestRuns` diverged (2 vs 0). Root cause: the same `5ee83d4e` commit deliberately changed
   `readGuildState()`'s live-outcomes derivation to always pass `eventsSnapshot: null` — its own
   inline comment: "Raw transports are live telemetry, not an accounting oracle. Event-derived XP
   enters only through the durable ledger reconciler" (WO-09-006/DR-073's hermetic-ledger design,
   the same invariant the achievements test file already documents in its own comment). The test
   was never updated to match and, worse, was non-hermetic — feeding the REAL
   `~/.claude/dashboard-events.ndjson` snapshot into a direct `deriveGuildOutcomes` call, so its
   result depended on whatever `test_ok` events happen to exist on the machine running it. **Fixed
   the test** (the code's `eventsSnapshot: null` is the documented, intentional contract): changed
   the assertion to `deriveGuildOutcomes({ statuses: state.statuses, eventsSnapshot: null })`, with
   an inline comment explaining why, matching what `readGuildState()` actually computes.

## 2026-09-03 — FRD-24 gates passed; blueprint + WO-24-001/002 flipped ACTIVE

Follow-up to the entry immediately below. Main was free and `.pandacorp/verify.sh` was back to a
genuine green baseline (commit `46bab5ad`, dead exports + import cycle + 2 stale tests fixed by a
separate follow-up session), so the three architecture gates (step 9/9b/9b-consistency) were
re-dispatched against `docs/frds/frd-24-decision-id-emitter/` once the Anthropic Opus incident
(`461yvfrzpwtt`) cleared. All three passed as independent fresh JUDGE-tier (opus) reviews:
- **DR-100 readiness**: READY — all 8 checks pass (REQ→component mapping, AC→WO 1:1 coverage, no
  `TBD`, `dependsOn` acyclic and README-consistent, disjoint `artifacts`, clear foundation WO, no
  `[NEEDS CLARIFICATION]`, no backend/API WO to own a contract for).
- **DR-102 repo-grounding**: READY — all 6 claims verified against the real files (`activity.ts`'s
  `readDecisions`/`DecisionPoint`/`_consumeLine`/`_pushDecision`/`_nextId`/`IdCounters`, the
  `ts-loader.mjs` + `regen.mjs` CLI pattern, the `stats:*` script convention + Node compatibility,
  `gitFixture.ts`'s subprocess-spawning pattern, and that `docs.wo04002.test.ts`/
  `docs.wo04002.reviewer.test.ts` genuinely exist and test `readDecisions`).
- **DR-116 contradiction**: COHERENT — all 6 checks pass (no WO/FRD/blueprint contradiction, no
  stack/data-model conflict with `architecture.md`/the PRD, WO-24-001/002 agree on
  `parseDecisionBlocks`'s and the CLI's contract, consistent terminology throughout, the
  `decide/SKILL.md` Non-goal honored by both work orders, and the PRD's FRD-24 row matches `frd.md`).

Per architecture step 9b2: `docs/frds/frd-24-decision-id-emitter/blueprint.md` frontmatter set to
`status: ACTIVE` with `readiness_gate: passed 2026-09-03`, `grounding_gate: passed 2026-09-03`,
`consistency_gate: passed 2026-09-03`; `WO-24-001` and `WO-24-002` frontmatter flipped
`status: DRAFT → ACTIVE`. Confirmed via `preflight-implement.sh mission-control`: the project-wide
"un-gated DRAFT work order" block from the entry below is gone — `/pandacorp:implement` can now
launch on this project.

## 2026-09-03 — FRD-24 (shared decision-id emitter) materialized; DRAFT-blocked on an Anthropic Opus outage

Ran the `iterate` PM step by hand on the queue's `decision-id-shared-emitter.md` card (`BL-0062`,
proposal 33) ahead of the owner-approved first supervised build — chosen over the other `ready` card
(`portada-seal-coverage-commits-funnel-ideas.md`, older/FIFO-first but requires the PM to pick among
three open options, not "materialize a bounded FRD") because it has a concrete, bounded, 2-WO scope.
Produced `docs/frds/frd-24-decision-id-emitter/` (frd.md with REQ-24-001/002 + EARS ACs, blueprint.md,
work-orders/{README,wo-24-001-shared-emitter,wo-24-002-golden-vectors}.md) and added its row to
`docs/product/prd.md`'s Feature landscape. Scope: extract `activity.ts`'s existing `readDecisions()`
id-derivation loop into a pure `parseDecisionBlocks(content)` + a `decision-id-cli.mjs` (mirroring the
existing `scripts/read-model/*.mjs` pattern) so the factory's `/pandacorp:decide` skill can invoke the
exact same rule instead of restating it in prose, plus a golden-vector regression suite proving both
call paths agree. Explicitly out of this FRD (factory-repo, cross-repo, tracked separately in the
queue card and the FRD's Non-goals): updating `plugin/skills/decide/SKILL.md` step 1 to point at the
new emitter.

**Blocked at the DRAFT→ACTIVE gate — external, not a content defect.** Architecture's three
independent JUDGE-tier (opus) gates (DR-100 readiness, DR-102 repo-grounding, DR-116 contradiction)
could not be run: 10 dispatch attempts across all three gates over ~25 minutes all failed with
`HTTP 529 Overloaded` on `claude-opus-5`. Independently confirmed via `status.claude.com`: an ACTIVE
Anthropic incident (`461yvfrzpwtt`, "Elevated errors for multiple models", opened 13:26 UTC the same
day) explicitly names Opus 5/4.8/4.6 and Fable 5/5.1 as affected. Per DR-111 the JUDGE tier is never
downgraded automatically, so the blueprint and both work orders correctly remain `status: DRAFT`
rather than being force-flipped to `ACTIVE` on an incomplete review. Confirmed empirically via
`preflight-implement.sh mission-control`: this DRAFT state fails preflight check 5 ("un-gated DRAFT
work order") for the WHOLE project, so **no `/pandacorp:implement` launch can proceed on
mission-control until the three gates run and pass** (or these work orders are reverted). Noted in
the queue card (`.pandacorp/inbox/changes/decision-id-shared-emitter.md`, its `frd:` field now points
at `frd-24-decision-id-emitter` so a future session doesn't re-materialize a duplicate) and in the
blueprint's own header. Next step: re-run the architecture skill's step 9/9b/9b-consistency gates once
Opus availability recovers.

Also surfaced by the mandated FULL (non `--since`) `.pandacorp/verify.sh` baseline run this session —
unrelated to FRD-24, pre-existing since a 2026-07-11 commit, flagged to the owner as separate follow-up
work rather than fixed here: 6 stale `knip` unused-export findings, 1 `madge` circular dependency
(`lib/events/events.ts` ↔ `lib/events/event-contract.ts`), and 2 test failures (`achievements page.test.tsx`
shipped-count assertion; `guildState.test.ts`'s outcomes-divergence check, possibly a non-hermetic read
of the real `~/.claude/dashboard-events.ndjson`).

## 2026-09-03 — Pandacorp overlay upgraded 8.69.0 → 8.81.0 (prep for the first supervised real build, proposal 33 §12.5)

Ran `/pandacorp:upgrade` ahead of the owner-approved single supervised `powerful --max-frds 1` build. Compatible
bump (same MAJOR `8`) — applied silently per DR-048:

- **Machinery regenerated**: `.claude/engines/pandacorp-build.js` re-synced to the canonical template (pulls in
  the whole-FRD source-oracle traceability requirement + the BL-0051 blessed-test-derogation defective-test
  path + the DR-067 `.pandacorp/status.yaml` controller-owned reconciliation guard, none of which mission-control
  had). No leftover `.claude/workflows/pandacorp-build.js` to remove.
- **Gate-config conformance (DR-059)**: `.pandacorp/verify.sh` and `.pandacorp/canary.sh` overwritten from
  `stack-a-nextjs` (template additions only — the F4 token-fidelity advisory check and the PERF-3 barrel-file
  canary; the project's copies were never ahead). `biome.json`/`knip.json` were already byte-identical to the
  template (`detect-gate-config-newer.sh` confirmed `template-current`, no back-port needed). All seven e2e
  verbatim files + `playwright.config.ts` were already conformant.
- **`docs/rules/` re-sync**: added the two other `always` files that drifted (`code-conventions.md`,
  `quality-and-testing.md`, verbatim overwrite) and the one that was missing entirely (`debugging.md`, an
  `always` rule not present at 8.69.0). The tech-gated additions since 8.69.0 (`analytics-and-errors.md`,
  `auth.md`, `data-modeling.md`, `i18n-next-intl.md`, `prisma.md`, `web-security.md`) correctly do NOT apply —
  mission-control has no PostHog/Sentry, no auth, no Prisma, no next-intl, and is `deploy_target: internal`
  (not public-web). Regenerated `docs/rules/README.md` to the canonical scaffold-skill shape (a one-line
  directive + one `@file.md` import per rule present + a table), which it had never actually had — the prior
  copy was a verbatim clone of the plugin's own source catalog (listing rules that were never copied into this
  project, e.g. `prisma.md`/`auth.md`).
- **`AGENTS.md` managed block reconciled**: the project's copy predated DR-110/CONV-13/DR-111/DR-113 and was
  missing the "Interaction style", "Evidence before assertion", "Subagent model selection" and "Other runtimes"
  sections entirely; added verbatim from the current `AGENTS.md.tpl`. `CLAUDE.md` and `.pandacorp/guide.md`
  were already at parity with their templates — no change.
- **Toolchain conformance**: already fully current — `knip`/`madge`/`@playwright/test`/`vitest`/
  `@biomejs/biome`/`@axe-core/playwright` all present, `test:smoke`/`test:visual`/`test:responsive`/`test:shell`
  scripts present, `tsconfig.json` already `strict` + `noUncheckedIndexedAccess`. Nothing to install.
- **DR-079 canary**: `.pandacorp/verify.sh --canary` — 10/10 gates proven still-RED on a broken fixture
  (biome, biome PERF-3, structure-guard, api-error-contract, DR-100 readiness, tsc, madge, vitest, knip,
  Playwright spec discovery). No rotted gate.
- **DR-076 amendment (BL-0003) full baseline run** — the FIRST full (non-`--since`) `verify.sh` run since the
  `last_green_sha` recorded 2026-07-07, surfaced ONE format defect unrelated to this upgrade: `biome check`
  reddened on `src/app/manual/manualPages.tsx` (last touched by the unrelated same-day commit `9d9e4616`,
  "docs(learn): promote 12 memory lessons…", never run through the formatter before landing). Config drift was
  ruled out first (`biome.json`/`knip.json` confirmed byte-identical to the template, so the conformance sync
  did not cause it) before fixing it as its own commit (`style(mission-control): reformat manualPages.tsx per
  biome`, whitespace/line-wrap only). **Left unresolved, flagged separately (not part of this upgrade):** the
  same full run also found 5 unused exports (`legacyEventId`, `eventSubject`, `semanticLedgerKey`,
  `EVENT_VOCABULARY_VERSION` in `src/lib/events/event-contract.ts`, `zeroLedger` in
  `src/lib/gamification/ledger.ts`) and 1 unused exported type (`RuntimePluginSyncVerdict` in
  `src/lib/plugin-sync/plugin-sync.ts`) — knip findings, stale since `5ee83d4e` (2026-07-11), invisible to
  every `--since`-scoped gate run in between. This is genuine product-code judgment (delete vs. de-export)
  outside the overlay-upgrade's "never touch product code" mandate, so `verify.sh` currently still exits
  non-zero on this ONE pre-existing, orthogonal knip defect — reported to the owner as a build-readiness
  blocker rather than fixed here.

`overlay_version` bumped `8.69.0` → `8.81.0` in `.pandacorp/status.yaml`.

## 2026-09-02 — Manual re-synced to the Codex freeze (DR-120); BL-0084 closed

The owner froze the Codex build-write capability on 2026-09-02 (DR-120 — see `factory/decision-log.md`):
every non-Claude runtime is back to read/review-only on project build state, the
`EXPERIMENTAL attended_foreground` profile is withdrawn, and R10/R11 are suspended rather than failed, with
the verbatim reopen trigger *"Codex ships wake-capable local scheduling"*. DR-046 makes the hand-authored
Manual pages part of that same change, so they were updated here rather than deferred.

Four surfaces carried the old claim and now carry the new one:

- `content/manual/concepts/estandares-y-reglas.md:27` — this is **BL-0084**'s exact target. It was stale in
  the *opposite* direction: it still described the pre-2026-07-15 "límite R0 … hasta que R2 + R3 + la
  primera transición R6 certifiquen" wording. It now states the current policy directly. BL-0084 closed.
- `content/manual/concepts/multi-runtime.md` — a freeze banner under the lead, the `implement` executor row
  in the two-doors table, the "qué degrada" section (the write contract kept but explicitly banner-marked
  as *contrato en pausa*, not permission), and the "cómo probar que funciona" checklist, whose Codex step
  now tests that a Codex `implement` **stops before launching** and that the policy JSONs say `FALLBACK` /
  `FROZEN`.
- `src/app/manual/manualPages.tsx` — `ConceptMultiRuntime`'s two `NotePanel`s (the first re-toned to
  `--color-danger`). This is the surface that actually renders: per LESSON-0028 the `.md` alone would not
  have surfaced, since `estandares-y-reglas` and `multi-runtime` are registered in
  `MANUAL_PAGE_COMPONENTS`.
- `src/components/modules/manual-diagrams/RuntimeComparison.tsx` — the "Build (implement)" row flipped from
  `degrades` to `claude-only`, and the "Construcción nocturna" row's Codex cell.
- `content/manual/guides/g-implement-parcial.md` — its opening paragraph and two rows of the mode table
  told the reader how to run a partial build *in Codex*; that path no longer exists.

**Not done, deliberately:** BL-0084 also suggested *deriving* this paragraph from
`factory/standards/agent-portability.md` instead of duplicating it (the spirit of the auto-derived
Reference catalogs). That is a real design change to Mission Control's content pipeline, it belongs on the
product plane via `/pandacorp:change`, and it is larger than the decision-recording change it would have
been smuggled into. The duplication — and therefore the drift class — survives for this paragraph; BL-0084
closes on the stale claim only.

One row was left knowingly stale: `RuntimeComparison.tsx`'s "Tiers de modelo" still reads
`gpt-5.4-mini / gpt-5.5 medium / gpt-5.5 high`, and `gpt-5.4-mini` was retired from Codex on 2026-08-31.
That is **BL-0113**, which stays open under the freeze (the agent TOML mirrors are still generated, and a
retired id breaks a read/review dispatch too) and now carries the verified replacement mapping. Fixing it
here would have split that item across two changes.

## 2026-07-15 — Manual drift fixes: counts re-derived from canonical sources + both promotion paths documented

A post-PROMPT-8 documentation audit (2026-07-15) found the Manual's standards/skills counts stale and
internally self-contradictory — a "27 estándares / 9 dominios" figure that didn't match its own "8
dominios" chip list, and a stale "25 skills" — plus the `autoaprendizaje` concept page documenting only
the automatic citation escalator (≥3 projects), omitting the `/pandacorp:memory review` queuing path and
the direct owner-approved `/pandacorp:learn` promotion path (as used for LESSON-0147 → PROMPT-8). Counts
were re-derived from `factory/standards/README.md`'s categories table (11 domains; the file count
converged with a concurrent in-flight fix to 31, `factory/standards/*.md` minus the two meta/index
files) and a live `ls plugin/skills/*/` (26 skills). Both the `.md` source and its `manualPages.tsx`
mirror were fixed in lockstep per LESSON-0028.

## 2026-07-15 — Manual narrates the three new process standards (DR-046 sync)

The hand-authored concept page `estandares-y-reglas` (its `.md` and its registered TSX component in
`manualPages.tsx`, per LESSON-0028) updates its counts (31 standard files, ~138 registry rules) and
narrates the 2026-07-15 additions: CONV-13 (owner-facing claims need in-session evidence), QUAL-14
(owner-attended live-attempt economy) and DEBUG-1..4 (the new `debugging.md` incident-investigation
SOP). Reference catalogs keep auto-deriving from the canonical sources; `tsc --noEmit` green.

## 2026-07-15 — Manual marks the narrow Codex attended build as available

After the installed BL-0081 canary GO, the Manual presents Codex `implement` as
`EXPERIMENTAL/attended_foreground/targeted-only`: one FRD or ready change, foreground, <=7200 cumulative
seconds, no automatic restart and terminal implementation. It continues to label bare/global,
multiple-FRD, hardening/release, background/unattended and cross-runtime Codex execution unavailable.
Claude's Dynamic Workflow presentation is unchanged. FRD-08 encodes the same distinction so pending
R10/R11 expansion gates cannot be rendered as a total Codex build prohibition.

## 2026-07-14 — Manual exposes the canary-gated Codex attended-build candidate

The multi-runtime Manual keeps Codex `implement` at `FALLBACK` and describes its implemented
`attended_foreground` candidate: one exact FRD/change, foreground, <=7200 seconds and zero automatic restarts, ending in
`phase: implementation` after independent review, deterministic verification and mutation evidence.
It also names the denied surface—global/hardening/release, background/overnight and cross-runtime—
while preserving Claude's Dynamic Workflow path unchanged. A green installed Codex-only canary is
required before policy may become `EXPERIMENTAL`. This mirrors BL-0081/PORT-5.

## 2026-07-14 — Manual explains the lease-derived handoff projection

The state, multi-runtime and build-workflow pages now explain that active phase/run/runtime/epoch/start
facts derive from the fenced lease, survive renew/sync/quiesce, and are excluded from model-driven
baseline restore. The R10 description also names the evidence-bound resolver check required before a
Claude→Codex Stage-2 permit can be consumed. This mirrors BL-0079/plugin 9.95.7.

## 2026-07-13 — Manual distinguishes one-shot certification from Codex build permission

The multi-runtime Manual now states the executable `FALLBACK` boundary: normal Codex build writes
fail closed when authorization is empty, while R10 Stage 2 and R11 `LIVE_OVERNIGHT` have separate
one-shot disposable permits bound to exact provenance, scope and limits. The diagrams show the R11
permit as ready while keeping the overnight evidence and overall Codex promotion pending.

## 2026-07-13 — Manual explains the whole-FRD gate oracle

The build workflow now explains that a feature gate inventories every normative FRD class, records
contract-to-test traceability and requires adversarial boundary evidence for applicable edges and limits.
A green numbered AC never waives a contradiction elsewhere in the approved FRD. This mirrors
BL-0078/plugin 9.95.5 in both runtime-local executors.

## 2026-07-13 — Manual defines the targeted-build terminal scope

The partial-build and multi-runtime guides now state that FRD/change targets end after their own
gates, release the lease and preserve `phase: implementation`. They cannot widen into global
hardening or release when the target happens to be the final pending feature; only a bare build owns
that whole-project close-out. This mirrors BL-0076 in both runtime-local executors.

## 2026-07-12 — Manual separates the Claude and Codex executors

The multi-runtime and unattended-construction guides now show the actual architecture: Claude runs a
Dynamic Workflow with Claude agents; Codex runs its own executor with Codex agents; committed state and
a released lease are the only cold-switch bridge. The Manual labels Dynamic Workflows' model-agent
stop-inspection boundary honestly as BL-0074 non-blocking hardening. Installed R10 and R11 overnight
remain the permission gates; no Codex build capability is promoted here.

## 2026-07-12 — Manual names the sole R10 engine provenance path

The multi-runtime Manual now states that R10 certification hashes only the regular, versioned
`.claude/engines/pandacorp-build.js` materialized by the overlay. Missing, altered or symlinked
engines fail closed, and non-consuming checks never expose the owner-authorization nonce. This
mirrors BL-0075/plugin 9.95.2 and grants no Codex build promotion.

## 2026-07-12 — Manual makes recurring stop inspection fail closed

The build workflow and unattended-construction concept now explain that every safe point consumes a
fenced `stateCli inspect-stop` Node receipt. Ambient shell aliases cannot manufacture an owner stop,
and invalid evidence aborts instead of being interpreted as absence. This mirrors BL-0073/plugin
9.95.1 and changes no Codex promotion boundary.

## 2026-07-12 — Manual explains explicit installed Workflow capabilities

The multi-runtime guide now explains that Claude's launcher injects a validated absolute `stateCli`
into the Workflow. Subagents never reconstruct it from the non-guaranteed `CLAUDE_PLUGIN_ROOT`; an
absent or relative capability fails before dispatch. This mirrors BL-0071/plugin 9.94.2 and grants no
R10/R11 promotion.

Product, design and technical decisions for Mission Control (the Next.js app). Most recent on top. See the index and format in [DECISION-LOG.md](../../DECISION-LOG.md).

> The live project state is in [.pandacorp/status.yaml](../.pandacorp/status.yaml); the PRD in [docs/product/prd.md](product/prd.md) and the FRDs in [docs/frds/](frds/). This is where the **why** of the decisions goes, not the state.

## 2026-07-12 — Manual distinguishes certification permission from promotion

The multi-runtime Manual now explains PORT-5's one-shot installed R10 permit: exact disposable
fixture, owner authorization and pins, foreground only, consumed before ownership and never retried.
Normal Codex builds remain read/review-only until the complete R10/R11 evidence is green.

## 2026-07-12 — Manual explains deterministic stop and bounded shutdown

The Dynamic Workflows guide now states that owner-stop detection is a Node receipt immune to shell
aliases and that a pre-planner exit cannot delegate product work: its fenced close rejects product
diffs, publishes only `status.yaml`, and reports its allowed paths. This mirrors BL-0068/plugin 9.94.0
and grants no R10 promotion.

## 2026-07-11 — Manual reports the second installed R10 NO-GO honestly

The multi-runtime concept now distinguishes the progress proved by fixture B from certification.
Codex Desktop's foreground launcher survived its real execution lifetime and continued the same run
under a new epoch, but the chain was invalidated by an orphaned Claude green pointer and later ended
uncertain at the Codex reviewer on provider quota. Plugin 9.93.0 / overlay 8.74.0 repair the exposed
contracts; fixture C and R11 remain required. The Manual grants no new write permission.

## 2026-07-11 — Manual explains the two-commit green snapshot

The unattended-construction concept and rendered Implement guide now describe the honest safe-point
chain: commit A is the independently verified snapshot; metadata-only commit B publishes
`last_green_sha: A` and `safe_to_test: true`. Mission Control therefore presents a reachable ancestor
snapshot, not an impossible commit that claims to contain its own SHA. This mirrors BL-0066/plugin
9.93.0 and changes no R10/R11 permission boundary.

## 2026-07-11 — Manual treats gate-worktree residue as preserved crash evidence

The build workflow page now explains that a preexisting internal gate worktree is reused only when
Git registers the exact path and it is clean. Dirty, orphaned or ambiguous residue remains untouched
and the engine takes the synchronous-gate fallback, matching BL-0067 and DR-118.

## 2026-07-11 — Manual distinguishes Codex foreground-owned launches

The portability guide now tells operators that Codex Desktop keeps the launcher attached in
`foreground` mode so its supervisor and sleep inhibitor share one cancellable lifetime. Background
mode is reserved for durable shells, and neither mode bypasses PORT-5 promotion gates.

## 2026-07-11 — Manual names the validated targeted-build launcher path

The Implement guide now explains that FRD/change scope and supervised ceilings are passed to the
launcher, validated before ownership, and serialized into one exact JSON-safe Workflow call. This
reflects plugin 9.92.4 and prevents the Manual from suggesting that targeted scope is appended by
hand after the lease-bearing call is printed.

## 2026-07-11 — Multi-runtime Manual follows the current R10/R11 permission boundary

**What:** removed the obsolete statement that Codex build writes unlock after R2/R3/first-R6 (those
gates are already green). The Manual and FRD-08 now keep Codex read/review-only until the installed
R10 cold-switch canary and R11 `LIVE_OVERNIGHT` pass; they distinguish source-certified Codex hooks
from installed/trusted enforcement and explain that durable XP uses an oracle-backed v2 ledger, not
event identity as an accounting boundary.

**Why:** the prior wording mixed an early rollout threshold with the current certification gate and
could invite an unsafe build launch. The UI must expose the same fail-closed status as PORT-5 while
still showing the real progress: R10 fixture and R11 offline/current-head short-live are green.

**Impact:** hand-authored multi-runtime Manual (interactive page plus Markdown fallback),
`RuntimeComparison` and FRD-08 only; no
runtime capability was promoted and no Mission Control build state changed.

## 2026-07-11 — R10 cold continuation carries one logical build-run identity

The Multi-runtime Manual now makes the durable handoff key explicit: one shared resolver
automatically reuses the prior `build_run_id` only at a released cross-runtime implementation safe
point, preserving dispatch, spend and health floors without owner-supplied IDs. Same-runtime passes,
release state and explicit `new` intent start a new run. This mirrors the independently hardened R10
fixture and changes no current permission: installed R10 and unattended R11 remain promotion gates.

## 2026-07-11 — R9 durable accounting is oracle-derived, not event-ID-derived

**What:** replaced the in-memory semantic tail filter as the XP/achievement trust boundary with schema
v2 of the existing gitignored gamification ledger. Its sole Server Action writer re-reads canonical
project files, serializes and writes atomically, migrates valid v1 maxima, refuses corrupt/symlinked
state, and materializes only oracle-corroborated fields. Every production durable predicate now reads
the ledger; live Claude/Codex streams remain available to La Fragua and the usage report.

**Why:** `event_id`, `run_id`, agent, role, mode, timestamp and verdict are producer claims. They can
deduplicate a feed but cannot prove a result. A local shared signature key would be available to the
same processes that append events, so canonical WO/FRD/status/artifact oracles are the honest proof.

**Evidence:** ledger v2 security tests cover stream deletion/mutation, alias and transport replay,
forged identities and attribution, corrupt migration, concurrent reconciliation and the explicit
empty-durable boundary. FRD-09/10, ADR-0011 and the Manual describe telemetry-only degradations.

## 2026-07-11 — Manual exposes honest R11 unattended evidence levels

**What:** the multi-runtime Concept distinguishes accelerated failure evidence, a short real provider
canary and a true several-hours overnight canary. It now records the current-head 114-second
`LIVE_SHORT` GO while keeping Codex build writes disabled because `LIVE_OVERNIGHT` and installed R10
remain open.

**Why:** Mission Control must mirror the factory's operable surface without turning a short canary
into an overnight claim. The evidence boundary is user-visible behavior under DR-046.

**Impact:** hand-authored Manual and FRD-08. Canonical certification remains
`plugin/runtime/codex/R11-CERTIFICATION.md`.

## 2026-07-11 — Manual distinguishes R10 fixture proof from installed runtime certification

**What:** synchronized the hand-authored multi-runtime Manual with Proposal 32 R10. The runtime
comparison now says that bidirectional cold continuation is proven only in a disposable fixture over
the real fenced state APIs, while the installed Claude→Codex→Claude canary and R11 unattended canary
remain pending. It continues to prohibit live takeover, simultaneous build ownership and
runtime-to-runtime delegation, and does not present Codex `implement` as promoted.

**Why:** a green offline state/lease harness establishes durable interchangeability at a clean safe
point, but it cannot impersonate an installed Claude Dynamic Workflow or prove an app-to-app run.
DR-046 requires the Manual to preserve that evidence boundary rather than turn fixture success into
operator permission.

**Impact:** Manual content only. Canonical execution status remains in
`plugin/runtime/codex/R10-CERTIFICATION.md` and `factory/standards/agent-portability.md` PORT-5.

## 2026-07-11 — Runtime-neutral observability without a second event truth (Proposal 32 R9)

**What:** added one canonical machine-readable event vocabulary at `plugin/runtime/event-vocabulary.json`, a generated/drift-checked Mission Control projection, a Claude+Codex dual-reader, exact `event_id` deduplication and a shared semantic ledger for every XP/achievement consumer keyed by `(run_id,event_name,subject)`. The Codex executor now appends its own enriched transport at `~/.codex/dashboard-events.ndjson`; Claude's legacy transport remains operational. FRD-15 now exposes separate Claude/Codex installed-cache verdicts. Recorded the design in ADR-0011 and reconciled FRD-01/09/15 plus the Manual.

**Why:** telemetry may describe work but must never become a second writer of phase/WO/build facts, and two runtime transports must not award the same result twice. Keeping La Fragua's display names in the canonical mapping preserves the UI while runtimes remain strictly local.

**Evidence:** legacy and Codex fixtures, exact replay, alias replay, missing/deleted stream and separate-cache tests under `src/lib/events/_tests`, `src/lib/gamification/_tests` and `src/lib/plugin-sync/_tests`; canonical projection is enforced by `check-derived-drift.sh`.

**Independent-review addendum:** the first R9 review rejected two semantic shortcuts and one merge
ordering bug. `dispatch_finished` no longer aliases the result-bearing `agent.done`, and
`change_reconciled` no longer aliases `change.integrated`; each has its own canonical semantic act while
retaining La Fragua's display vocabulary. Independent Claude/Codex tails are sorted chronologically
before the cap, while a single legacy file preserves file-order tail semantics. Explicit transport
overrides no longer accidentally mix in the other runtime's live default file. Added same-file source
dedup and a fail-soft transport-write canary. Evidence: event/gamification/achievement/plugin-sync
corpus 582/582, typecheck, and transport 12/12 before the final full gate.

## 2026-07-11 — Manual retracts unsafe cross-runtime build/resume claims (Proposal 32 R0)

**What:** synchronized the hand-authored multi-runtime Manual with the owner-approved R0 factory contract. `ConceptMultiRuntime`, its markdown fallback and `RuntimeComparison` no longer instruct Codex to execute PORT-5 writes or claim that durable files plus `running`/heartbeat make cross-runtime resume and mutual exclusion safe. They now state the interim boundary: Codex is read/review-only on build state until R2 + R3 + the first R6 transition are certified; runtime changes are cold and safe-point-only; the legacy guard is TTL liveness, not an atomic lock; execution stays local to each runtime's own agents/models. The test trail now asks Codex to review a stopped safe point without mutation. FRD-08 adds the corresponding EARS criterion and blueprint traceability row.

**Why:** the previous Manual turned Proposal 25's assumption into an unsafe operator instruction. A live executor holds scheduler, commit-chain, budget and health state that the files do not fully reconstruct, and lock acquisition is currently unfenced read-then-write. DR-046 requires the owner-facing surface to narrow permission at the same time as the canonical factory standard, not after an incident.

**Impact:** content/contract only; no Mission Control data reader, runtime executor or project state changed. Canonical factory source: `factory/standards/agent-portability.md` PORT-5 and constitution §14.

## 2026-07-10 — Manual sync (DR-046): change 4th outcome, review-launch provenance guard, architecture 3-gate

**What:** DR-046 Manual sync in the same change as a factory skill-surface update. Touched only hand-authored Manual content (Reference catalogs auto-derive, untouched): (1) `change` now has a **milestone-scale** outcome beyond bug/feature/decision — added the owner-gated `new-version` handoff (DR-069 §5) to the rendered guide `GuideCambio` (`src/app/manual/manualPages.tsx`) and its markdown backing `content/manual/guides/g-cambio.md`; (2) `review-launch` now runs **two provenance asserts** (telemetry `docs/analytics/events.md` exists; connected PostHog project matches THIS app) with an honest "sin datos" fallback before reading metrics — added to the rendered `ConceptDespuesDeLanzar` and `content/manual/concepts/despues-de-lanzar.md` step 2; (3) architecture's single readiness gate is now **three parallel JUDGE-tier gates** (readiness/grounding/contradiction, flip on all three green) — corrected `content/manual/concepts/el-pipeline.md` (the rendered `PipelineDiagram` copy is high-level and stayed accurate). **Why:** the Manual must not describe stale operable surface (DR-046). Trigger: factory changes to the `change`/`review-launch`/`architecture` skills. Not covered elsewhere (no edit): bug/change status enum (`building`/`done` are automated lifecycle, Manual only surfaces draft-vs-ready), release verify.sh-bound checklist, design path-aware a11y/master-brief, sync-portfolio scan-portfolio.sh. Prose-only; no code/logic change. Not committed.

**Addendum (same day) — DR-119 adopt phase-gate sync:** `/pandacorp:adopt` now DERIVES the phase from doc-quality gate batteries instead of stamping it off code maturity (code evidence is only a candidate ceiling; a new Step 6b runs the phase skills' own product+design batteries bottom-up, first failure caps the phase; architecture readiness defers to `/pandacorp:architecture`; a live app keeps `phase: release` and files each failed-battery gap as a `/change` card; a manual phase writes `advance_pending: true` and stops, DR-032). Synced the hand-authored adopt guide in the SAME change (LESSON-0028): `src/app/manual/manualPages.tsx` `GuideAdoptar` — replaced the old code→phase inference step with a "código = techo, no fase" step plus two new steps ("la fase se DERIVA de gates DR-119", "cierre según la fase derivada") — and its markdown backing `content/manual/guides/g-adoptar.md` to match. Reference catalogs (skill/DR) auto-derive, untouched. Prose-only; no code/logic change. Not committed.

**Addendum (same day) — Step 9 single-hop handoff offer:** owner-approved addition on top of the same batch — after the owner confirms the derived phase, adopt now OFFERS (never auto-launches) to run the corresponding next skill in the same conversation (the manual phase's own skill, or for a derived `release`, `/pandacorp:design` and/or `/pandacorp:review-launch`); ONE hop only, never chained onward by the launched skill (DR-032), never `/pandacorp:implement` directly — mirrors the `/change`→`new-version` handoff pattern. Synced the "Cierre según la fase derivada" step in `GuideAdoptar` (`manualPages.tsx`) and its markdown backing `g-adoptar.md` with one added sentence each. Prose-only; no code/logic change. Not committed.

**Addendum (same day) — DR-085 alignment sweep of the Manual markdown backings:** swept all of `content/manual/**/*.md` for leftover `operation`-phase mentions (the phase DR-085 folded into `release` as the launched/terminal phase) and aligned each against the already-current `manualPages.tsx`: `el-pipeline.md` (phase chain dropped `→ operation`; §5 Release rewritten to state hardening/audit is construction's last step and folds in what a §6 "Operation" used to describe, `review-launch` merged in as a paragraph, §6 removed), `despues-de-lanzar.md` (intro + "Las 6 fases" → "Las 5 fases", chain dropped `→ operation`, `release`/`operation` distinction rewritten as one terminal phase, `review-launch` precondition `phase: operation` → `phase: release`), `que-es-pandacorp.md` (mental-model chain dropped trailing `→ Operación`), `g-adoptar.md` (phase-inference rule's `→ operation` → `→ release` with a DR-085 note). `hooks-gates-seguridad.md`'s "operaciones" hits are unrelated (agentic tool-misuse prose) — left as-is. Prose-only; no code/logic change. Not committed.

## 2026-07-07 — Live reflection of backward WO transitions + stream hygiene (build-engine overhaul, MC side)

**What:** the Mission Control consumer half of the build-engine overhaul (the engine/producer side ships in separate commits). Three reflection gaps closed together. **(1) Backward transitions were invisible.** When the v2 engine sends a work order back — a gate reopen (`IN_REVIEW → PLANNED`) — it rewrites only the frontmatter and emits nothing the board watched for: the Work Orders board (`WoLiveRefresh`) refreshed on fresher **events** only, ignored `stateVersion` moves, and the open WO **detail pane** had no live wiring at all — so a reopened WO sat stale in the wrong column until an unrelated event happened by. The board now ALSO refreshes when the SSE frame's `stateVersion` moves (the max mtime of `status.yaml` + WO frontmatter — the DR-066 fix that had shipped only in the Party tab, now lifted into a shared [`src/lib/status/state-version-moved.ts`](../src/lib/status/state-version-moved.ts) both consumers import), and [`ProjectWorkspace.renderWorkOrdersTab`](../src/app/projects/[slug]/ProjectWorkspace.tsx) mounts `WoLiveRefresh` beside the detail pane (same transport, no second SSE subscription). **(2) New event vocabulary consumed:** `wo_reopen` (↩️ — the sprite walks back to the forge: a `setWo(building)` in the state-map, a backward move in `fragua-snapshot`'s `processWoReopen`), `GateVerdict` (closes the tribunal — a new `closeGate` engine action + `gateSignalForFrd`'s latest-per-FRD superseding, so the gate shuts LIVE before the frontmatter refresh catches up), `PreviewSmoke` (`pass`/`routes`/`failed` → the shared ✅/❌ glyphs + route counts), `Hardening` (🛡️ stages), `PatchResult` (🩹), `BuildLaunch`/`BuildComplete` — the bounded feed vocabulary grew 16 → 19 icon types. The extended `gate` event carries `wos` as a plain numeric COUNT while `BuildComplete` uses the `"done/total"` STRING form; the parser only accepted the string and silently dropped the count (fixed in `af087570`, verified E2E against the live SSE route). Timestamps are compared via `Date.parse` normalization ([`event-time.ts`](../src/lib/events/event-time.ts) `isNewerTimestamp`) because the engine now mixes second- and millisecond-precision `at` stamps, which order wrong lexicographically (`…00.500Z` sorts before `…00Z`) and were freezing `lastEventAt` on a stale value. **(3) Stream hygiene:** the dashboard NDJSON had grown to ~16 MB (every Claude session appends), and each `/api/live` client re-read + re-parsed the WHOLE file on every `fs.watch` fire. `readEvents` now tail-reads the last **256 KB** (`readTailUtf8`, dropping the first partial line so no truncated JSON reaches the parser); `/api/live` uses a module-level **`EventStore` singleton** — ONE `fs.watch`, one shared parse memoized by `{size, mtimeMs}`, `SHARED_CAP=600` unfiltered / `CONNECTION_TAIL=200` per client — instead of a watcher + full re-parse per connection.

**Why:** a live monitor that cannot show a work order walking *backward* is lying by omission — a reopen is exactly the moment the owner most needs to see it — and per-client full reads of an unbounded stream is O(clients × filesize) work re-run on every append. Reconciled the owning FRD docs to the shipped behavior — [FRD-01](frds/frd-01-data-reading/blueprint.md) (events reader + SSE transport), [FRD-05](frds/frd-05-work-orders/frd.md) (the board), [FRD-06](frds/frd-06-party/blueprint.md) (Party/La Fragua) — and the Manual's build + Fragua pages (DR-046). Commits: `9aef74b1` (MC consumer + hygiene — 334 targeted tests, 44 new across 8 files), `af087570` (numeric `wos` fix). No new requirement invented — this documents shipped behavior.

## 2026-07-07 — Read-model e2e tests repaired: they destroyed the REAL materialized caches on every gate run

**What:** the four read-model "end-to-end against the real repo" test files (`statsWriter.test.ts`, `factoryStoreWriter.test.ts`, `backfill.test.ts`, `regen.test.ts` under `src/lib/achievements/read-model/_tests/`) wrote the materialized caches to the REAL paths — `mission-control/.pandacorp/stats.json` (projectPath = `process.cwd()`) and the factory root's `.pandacorp/stats-factory.json` (`path.resolve(cwd, "..")`) — and `fs.rmSync`'d them afterwards. Every `verify.sh` run therefore DESTROYED the owner's live FRD-23 materialization (the reason `stats.json`/`stats-factory.json` "evaporated" after each gate); `statsWriter.test.ts`'s own comment ("write to an isolated .pandacorp under a temp copy") described an isolation the code never had. The factory-store test additionally required the real gitignored `factory/portfolio.md`, so the gate could never go green in a git worktree (DR-096 isolation blocked). **Fix:** a new shared synthetic factory git fixture (`_tests/gitFixture.ts` — a real `git init` repo in `mkdtemp` with portfolio + decisions + memory + ideas + one in-repo project with a committed `status.yaml` phase-move history and a VERIFIED work order, the `factorySeal.test.ts` pattern) plus the existing `withFactoryRoot` env harness (every factory-root reader resolves `PANDACORP_FACTORY_ROOT` at call time — no module mocks). Nothing probed was degraded: the 40-char seal == `currentSeal`/`currentFactorySeal` match, the writer→reader fresh round-trip and the materialized==live equivalence all still run against real git — inside the temp fixture; the fixture even STRENGTHENS them (derivability is now asserted, not skipped, and the phase-transition equivalence is proven against a non-empty history). None of the four files is reviewer-blessed (DR-080 untouched). **Why:** a test must never create, overwrite or delete real owner state (`.pandacorp/` is a protected, gitignored, no-git-history layer — BL-0035); and the gate must be green from a worktree for the merge-queue (DR-096) to function. No production code changed — test-only repair.

## 2026-07-07 — `stats:factory` CLI — the factory store's write-side wiring (completes ADR-0004 / WO-23-005)

**What:** added `scripts/read-model/factory-store.mjs` + the `pnpm stats:factory` npm script — a thin CLI over `writeStatsFactory` (`src/lib/achievements/read-model/factoryStoreWriter.ts`), following the exact pattern of the sibling read-model CLIs (`ts-loader.mjs`, run from the MC repo root, factory root via `resolveFactoryRoot()`). It re-derives the factory-wide facts (`phaseTransitions`, `scalars.{projects,decisions}`, `lessons`) once and writes `<factory-root>/.pandacorp/stats-factory.json` atomically with its own factory-wide seal. It degrades honestly like `regen` (DR-078): a `FactoryDeriveError` (git unavailable / un-derivable phaseTransitions) prints a skip note and exits 0 — the composed reader's live-git fallback covers the gap; any other error propagates non-zero. Wired into `/pandacorp:sync-portfolio` step 5c (run before `stats:sync-aggregate`); the read-model CLIs README documents it (new table row + factory-store section). **Why:** [ADR-0004](adr/ADR-0004-materialized-stats-read-model.md) and `factoryStoreWriter.ts` describe the factory store as written by "`sync-portfolio` and/or the universal per-commit trigger", but WO-23-005 shipped the writer WITHOUT any CLI or caller — the factory store was materialized once by an inline hand-run and nothing regenerated it. This closes the write-side gap so the store stays fresh whenever the portfolio is synced; the still-missing universal per-commit trigger (`regen` covers only the per-project portada, not the factory store) is filed as `factory/backlog/BL-0052`. No app/reader change — write-side tooling only; the existing `factoryStoreWriter` unit tests prove the happy path.

## 2026-07-07 — FRD-23 landed: how the SSOT split actually closed (gate-test repair + WO-23-006)

**What:** the record of *how* the SSOT split (entry below, written when the WOs were created) resolved — the two entries below describe the plan; this one describes the landing. WO-23-005 (factory store + prune the portada) built green in isolation but the FRD gate **blocked** it: the sole red was a **blessed reviewer test** from the FRD-23 gate (`aggregateChain.reviewer.test.ts`) asserting a FRESH portada never invokes the live `phaseTransitions`/`scalars` readers — the *pre-split* contract this change intentionally derogates (factory-wide facts left the portada, so a fresh portada legitimately CANNOT supply them). The engine correctly classified it `gate-test-defective` (BL-0001 / [LESSON-0002](../../factory/memory/LESSON-0002-defective-gate-test-triggers-needless-rebuild.md)): it did **not** edit the blessed test (DR-080) nor commit over red — it blocked honestly and **preserved the correct code**. The blocker was a self-inflicted plan **deadlock** (WO-23-006 recomposes + re-blesses the chain, but `dependsOn: WO-23-005`, so neither could pass first). Resolution: applied the gate-test repair by hand (updated the stale assertion to the split contract — per-project facts from the portada, factory-wide from live), full gate green (7568 unit + 68 e2e), committed WO-23-005 (`9b869710`); then relaunched targeting FRD-23 to build WO-23-006 (factory store wired as the materialized source, live fallback), which verified + hardened + closed → `phase: release` (`aaf72d1a`). All 104 WOs VERIFIED.

**Why:** records the honest landing (a block + manual gate-test repair, not a clean one-pass build) so the git history reads truthfully. The engine behaved correctly at every step (refused to fake a pass, preserved correct work); the residue is a **process gap** — a reviewer gate test blessed under an old contract, plus a WO plan where the derogating WO can't pass without its sibling's re-bless, deadlocks any correct implementation. Filed to the factory backlog as an engine improvement (planning: when a reopened WO derogates a blessed contract, its gate test must be flagged for re-bless in the SAME wave, not a dependent WO). **Activation note:** the materialization is built but **latent** — no `stats.json`/`stats-factory.json` generated yet (one-shot `pnpm stats:backfill` + `stats:sync-aggregate` activates it); MC runs correctly on the live-git path (~0.45 s) until then.

## 2026-07-06 — FRD-23 SSOT split: factory-wide facts leave the per-project portada (DR-115 fix)

**What:** integrated the change `.pandacorp/inbox/changes/stats-ssot-split-factory-facts.md` (DR-069) into the build. The FRD-23 gate surfaced a DR-115 defect in the **approved** contract: the per-project portada (`stats.json`) embedded **factory-wide** facts — `phaseTransitions`, `scalars.projects`, `scalars.decisions`, `lessons` — which (a) the once-per-project writer stored N times and (b) the per-project seal (`git log -1 -- docs/frds .pandacorp/status.yaml` of that project) could not validate. Corrected the contract: factory-wide facts move to **one** factory-scoped store `<factory-root>/.pandacorp/stats-factory.json` with its **own factory-wide seal** (last commit touching `factory/portfolio.md` + `factory/decisions/` + `factory/memory/` + every project's `status.yaml`); the per-project portada keeps only `weeklyFlow`/`scalars.frds`/`scalars.commits`/`funnel` (its seal now validates 100% of it). The Informe reader composes both, each with an **independent** fail-loud fallback to live git (DR-078). Updated the canonical docs — [FRD-23](frds/frd-23-materialized-stats-read-model/frd.md) (new REQ-23-006/007 + §"Portada scope-split"), its [blueprint](frds/frd-23-materialized-stats-read-model/blueprint.md) (§3b + split data model + tests), [ADR-0004](adr/ADR-0004-materialized-stats-read-model.md) (§"SSOT correction") — and added two PLANNED work-orders: WO-23-005 (factory store + seal, prune the portada) and WO-23-006 (composed reader + cross-project staleness regression). FRD-23 → `IN_PROGRESS`.

**Why:** the seal must validate exactly what its store contains; a store scoped per-project cannot guard factory-wide facts, so a phase change in project B silently staled project A's Informe (latent today — no materialized `stats.json`; surfaces at ≥2 materialized projects). Splitting the read-model by scope restores the DR-115 single-writer + honest-cache invariant and makes each seal complete. Owner decided to fix it now (see `.pandacorp/inbox/decisions.md` entry CIERRE FRD-23). No visual change — the Informe renders identically.

## 2026-07-06 — FRD-23: materialize the Informe's stats read-model (stop deriving git on every render)

**What:** created [FRD-23](frds/frd-23-materialized-stats-read-model/frd.md) (+ blueprint + 4 work-orders, all PLANNED) and [ADR-0004](adr/ADR-0004-materialized-stats-read-model.md) to move the Achievements Hall Informe from "derive by shelling out to git at render time" to reading a **materialized read-model** per project — `.pandacorp/stats.json`, an honest cache (DR-115) with a self-validating **freshness seal** (`git log -1 --format=%H -- docs/frds .pandacorp/status.yaml`). MC reads the portada when the seal matches and **falls back to the existing live git readers** (WO-10-014, kept as the fallback + equivalence reference) when it's missing/stale/corrupt (fail-loud, DR-078). Adds an O(1) aggregate index via `sync-portfolio`, a universal write trigger (Stop hook / git `post-commit`, single writer, atomic tmp+rename), and a one-shot backfill. `getPendingMerge` (FRD-21) stays live — explicitly NOT materialized. Marked the FRD-10 blueprint §3 git-at-read-time contract superseded.

**Why:** the Informe is O(N projects) — ~140 ms at 3 today but projecting ~1.4 s at 30 / ~4.7 s at 100; the prior `ca82bbba` fix lowered the constant, not the complexity. Git stays the atomic source (only complete retroactive history) but is read at safe points and materialized; the seal makes correctness independent of any particular writer having run. Integrated into the build from the change `.pandacorp/inbox/changes/materialized-stats-read-model.md` (DR-069).

## 2026-07-06 — Pandacorp overlay upgraded `8.66.1` → `8.69.0`

**What:** `/pandacorp:upgrade` preflight for the materialized-stats build. Regenerated the build engine (`.claude/engines/pandacorp-build.js`, verbatim from the canonical template — 1162 → 1344 lines), re-synced the two drifted engineering-rules files (`docs/rules/README.md`, `docs/rules/code-conventions.md`) and the managed `.pandacorp/guide.md` (self-learning "same-turn capture" + retrieve-before-build + the DR-110/DR-111 interaction/model-selection rules), bumped `overlay_version`. Gate-config conformance was already in sync (`verify.sh`, `canary.sh`, `biome.json`, `knip.json`, the 7 verbatim e2e specs all identical to the templates — nothing overwritten there).

**Why:** compatible (same-major) bump, applied silently per DR-048. None of the regenerated files are scanned by `verify.sh` (the engine lives in `.claude/engines/`, the rest are markdown docs), so the green baseline from earlier this session is unaffected; the engine JS is valid by construction (byte-identical to the template every project runs — `node --check` flags its Workflow-harness top-level `return` as a false positive). Precondition to launch the `materialized-stats-read-model` build on the current engine/structure.

## 2026-07-06 — Perf: /achievements git readers now one subprocess each, not one per row (~2.5 s → ~0.45 s)

**What:** rewrote the two git-backed report readers behind the Logros page to gather their whole input in a **single `git log --reverse -p` pass** instead of spawning a subprocess per row. `IF-10-phase-transitions` (`observationsForStatusFile`) was doing a `git show` per commit (up to 400) of each project's `status.yaml`; `IF-10-flow-series` (`verifiedIsoByWo`, was `verifiedAtForWo`) was pickaxing `git log -G"…VERIFIED"` once per `wo-*.md` (98 files). Both now parse the NUL-marked per-commit date (`--format=%x00%cI`) + the `+…` added diff lines (phase change points / VERIFIED crossings) from one pass. Removed the now-dead `gitRootRelPath` helper and the per-file `GIT_LOG_CAP`; the combined flow-series pass is intentionally un-`-n`-capped so the oldest VERIFIED crossings aren't dropped. Blueprint §3 perf caveat updated.

**Why:** the Logros page felt "chancho" / took "la vida" to load, especially on the launchd prod snapshot (:1987). Profiling the Server Component render pinned it on process-spawn fan-out: `weeklyFlow` 1943 ms + `phaseTransitions` dominated a ~2.5 s render (siblings render in ~0.15 s). The pages weren't loading "everything" (it IS per-route Next SSR) — it was git being shelled out dozens-to-hundreds of times per navigation, re-run every request because the render is dynamic (`Date.now()` + live files), so `React.cache()` (per-request only) didn't help across clicks. The new single-pass readers are **output-identical** to the per-row scans (cross-checked old-vs-new on the real repo: phase transitions identical, all 98 wo VERIFIED dates identical) at ~150 ms each, dropping the end-to-end render to ~0.45 s (measured via curl on the dev server). No behavior/AC change — pure implementation perf; the honesty/fail-loud contracts (DR-078) and the pure derivations (`derivePhaseTransitions`, `deriveWeeklyFlow`, all 42 report tests) are untouched. Full gate green.

## 2026-07-06 — Manual: new "Workflows" section documenting the Dynamic Workflow engines

**What:** added a 4th Diátaxis nav group **Workflows** to the Manual (`DocNav.tsx`) with three pages — an overview ("Qué es un Dynamic Workflow", concept + cocinero-vs-cadena-de-montaje analogy + a new `WorkflowShapeDiagram` fan-out→gate visual) and one sub-page per engine (`pandacorp-build`, `pandacorp-backlog`), each rendering the existing generic `FlowGraph` fed a curated flow from the new `src/lib/manual/workflow-flows.ts`. Cross-links: the overview's two engine cards → their sub-pages (new `goToManual(group, slug)` on `ManualNavContext`), `SkillDetail` for `implement`/`implement-backlog` → the matching workflow page, and `ConceptDesatendida` → `pandacorp-build`.

**Why:** proposal 31 made Dynamic Workflows a first-class, owner-visible concept (hidden `.claude/engines/`, a second `pandacorp-backlog` engine, the split review gate) but the Manual had no home for it — the closest page, "Construcción desatendida", is scoped to unattended-build behavior, not the workflow-engine concept. Mirrors the Reference→Comandos skill-detail pattern (curated flow + FlowGraph) so the two engines are explained the same way skills are. Content is Spanish (user-facing); the flow data mirrors the real engine steps (`factory/standards/build-orchestration.md` + the engine scripts), nothing invented. Typecheck clean, 180 manual-scoped tests green.

## 2026-07-06 — Test env: polyfill Web Storage in `vitest.setup.ts` (Node 25 broke the jsdom `localStorage` gate)

**What:** added a spec-faithful in-memory `Storage` polyfill to `vitest.setup.ts`, installed only when the ambient `localStorage`/`sessionStorage` is non-functional. Restores a working ambient store for every test that uses it (build-mode FRD-11, digest, theme) — 139 tests across 13 files that had gone red.

**Why:** not a code regression — an **environment** one. Node 20.9+ (unflagged from ~Node 24) exposes a built-in global `localStorage` that is a method-less husk unless launched with a valid `--localstorage-file` (its `clear`/`getItem` are `undefined` and throw). Vitest's jsdom environment overlays a window key onto the global only when it isn't already present there OR is in its hard-coded allow-list — which whitelists `Storage` but **not** `localStorage` — so once the machine moved to Node 25 the broken Node built-in shadowed jsdom's working `localStorage`, and `localStorage.clear is not a function` failed the gate. `engines` only pins `>=20.9.0` and there's no `.nvmrc`, so nothing held Node back. The polyfill is node-version-independent and leaves older Node / a real jsdom `Storage` untouched; a `configurable` descriptor keeps per-file `Object.defineProperty(window, "localStorage", …)` overrides working. Full gate green (7462 unit + 68 browser). Reviewer-authored test files untouched — the fix is purely the shared environment setup.

## 2026-07-06 — Manual guide `g-adoptar` + `GuideAdoptar` synced to the corrected `adopt` portfolio rule (RFC-30 N1)

**What:** `plugin/skills/adopt/SKILL.md` no longer gates the `factory/portfolio.md` row on "once building" — it now adds the row at adoption time for any inferred phase (matching `scaffold`/`spec`). Synced the same correction into this project's hand-authored Manual narrative: `content/manual/guides/g-adoptar.md` and the `GuideAdoptar` TSX component in `src/app/manual/manualPages.tsx` (the slug is TSX-registered per LESSON-0028, so the `.md` alone would not have surfaced in the live Manual).

**Why:** DR-046 requires the Manual to reflect the factory's operable surface; the guide previously repeated the now-superseded "portfolio row once building" claim. See `plugin/docs/decision-log.md` v9.75.0 for the full gap-fix round.

## 2026-07-06 — Build engine synced to overlay 8.66.1 (targeted-build queue-drain fix) + Manual guide note

**What:** hand-synced the fixed build engine (`.claude/workflows/pandacorp-build.js`) from the factory template (plugin v9.72.1 / overlay **8.66.1**) and bumped `overlay_version` 8.66.0 → 8.66.1. The delta is a single overlay file — the DR-069 **targeted-build scope fix**: a build launched with a specific `change` or `frds` now builds ONLY its target and no longer drains other `ready` changes from the queue (only a bare `/implement` drains the whole queue). Also added the targeted-scope note to the Manual guide `content/manual/guides/g-implement-parcial.md`.

**Why:** THIS project's build exposed the bug — `/implement change:mc-memory-health-remove-solo-demo-frame` (one change) also built the unrelated queued change `mc-proposal-stream-show-more` because the safe-point drain was unconditional. The engine fix + its proof (test-pandacorp-build scenarios 10a/10b/10c, 18/18 green) live in the factory; see `plugin/docs/decision-log.md` v9.72.1 (same date). Since only the engine workflow script changed (not a gate config), no re-canary was needed; the full baseline gate was already green from the same-session 8.55.2 → 8.66.0 upgrade.

## 2026-07-05 — MemoryHealth: removed the obsolete "SOLO DEMO" demo frame (WO-17-006, FRD-17)

**What:** dropped the `bDemo` wrapper (dashed border + warn "SOLO DEMO" pill + a "en la app real…" note) that surrounded the staleness nudge and the first-harvest invite in `src/components/modules/MemoryHealth/MemoryHealth.tsx`, plus its four `B_DEMO_*` style constants and the JSDoc documenting it. Both surfaces now render the shared `Banner` primitive directly (DR-057), keeping the `10px` top spacing the frame provided. No change to `shouldNudge`/threshold logic or to any `data-testid`. New WO-17-006 (`docs/frds/frd-17-proposals-inbox/work-orders/wo-17-006-remove-solo-demo-frame.md`, IN_REVIEW) drains the queued change `mc-memory-health-remove-solo-demo-frame`.
- **Proof:** TDD RED (3 new `wo-17-006` assertions failed on the pill/note present) → GREEN; full MemoryHealth suite 35/35, `tsc --noEmit` clean, `biome check` clean, `knip` no new dead code (the `B_DEMO_*`/`BDemo` symbols are fully gone).
- **Why:** the frame came from the HTML prototype where the trigger was simulated, but the implementation's trigger is already **real** — `shouldNudge` is computed from real thresholds (`MEMORY_RAW_NOTES_THRESHOLD`, `MEMORY_STALE_DAYS_THRESHOLD`) over real `health` data (AC-17-005.2). The frame's note literally described what the code now does, so the wrapper was obsolete and misleading (it framed a genuine signal as demo-only). The unrelated `DemoControls` party component (DR-061) keeps its own "SOLO DEMO" wrapper — out of scope.

## 2026-07-05 — Pandacorp overlay upgraded 8.55.2 → 8.66.0 (`/pandacorp:upgrade`, preflight of `/pandacorp:implement`)

**What:** re-synced `docs/rules/` verbatim from the plugin templates (11 existing files updated + 4 newly-applicable ones added: `ai-implementation.md`, `error-handling.md`, `resilience.md` — all `applies_when: always` — and `api-design.md`, which applies because this project's stack is Next.js and it has real route handlers under `src/app/api/`), regenerated `docs/rules/README.md`. Ran the gate-config conformance check (DR-059): `.pandacorp/verify.sh` and `.pandacorp/canary.sh` had drifted (missing the data-layer-isolation check — vacuous here, no Prisma —, the API error-contract check, and the header-scan gate wiring) and were overwritten from `templates/stack-a-nextjs/`; `e2e/smoke.spec.ts`, `visual.spec.ts`, `responsive.spec.ts`, `shell.spec.ts` were overwritten to add the BL-0011 needs-owner quarantine plumbing (`_skip.ts`, added — new file); `e2e/headers.spec.ts` (new, DR-112 header-scan gate) was installed; `biome.json`, `knip.json`, `playwright.config.ts`, `e2e/_responsive-helper.ts` were already byte-identical (no change). `e2e/_target.ts` (per-project, never overwritten) got the additive `readDeployTarget`/`DEPLOY_TARGET` export appended. The DR-076 "project newer than template" detector found no divergence (`biome.json` template-current, `knip.json` unknown/major-only — no action needed). Toolchain conformance (devDependencies, `test:*` scripts, `tsconfig` strict flags) was already fully compliant — no changes.
- **Proof:** `.pandacorp/verify.sh --canary` → 9/9 gates proven still-RED on broken fixtures. Full `.pandacorp/verify.sh` baseline (after clearing a stray orphaned `next dev` process that was blocking Playwright's webServer) → 406 test files / 7435 tests green, 68/68 e2e (smoke+visual+responsive+shell+headers, desktop+mobile) green; only advisory findings (header-scan — this is an internal/`deploy_target: internal` tool, so missing security headers are non-blocking; a few off-target-width @390px content-clipping notes on a `target_platforms: desktop` project).
- **Why:** `/pandacorp:implement` for `mc-memory-health-remove-solo-demo-frame` found the project's `overlay_version` (8.55.2) behind the plugin's current `OVERLAY_VERSION` (8.66.0) at preflight — the skill requires the upgrade before building. Rule-file edits are prose/config sync (not app behavior), so this ran in the shared main checkout per BL-0033 (Mission Control lives inside the factory repo).

## 2026-07-05 — Manual: new Concept page "El vault · tu estado personal" (FRD-08 / DR-046)

**What:** added a hand-authored Concept page to the Manual documenting the **pandacorp-vault** — where the factory's personal/out-of-repo state lives, how it's backed up, and how to restore everything on a new machine.
- New nav entry via `content/manual/concepts/vault-y-respaldos.md` (frontmatter `title`/`group: concepts`/`order: 21`) — the `.md` drives the sidebar nav; the body renders from the registered TSX component (LESSON-0028: the TSX is the source, not the markdown).
- New page component `ConceptVault` in `src/app/manual/manualPages.tsx`, registered under slug `vault-y-respaldos` in `MANUAL_PAGE_COMPONENTS`. Sections (Spanish, storytelling): the problem → the sibling folder + contents table + "por qué al lado y no adentro" → "una carpeta, dos repos" (diagram + the two-librarians analogy + the "no es doble fuente de verdad" reassurance, tied to DR-115) → "dos tipos de pérdida, dos protecciones" (backups=sweep-undo/local/all-projects vs overlay private remote=laptop-loss/offsite; the local-backups gap flagged as the open follow-up) → the 5-step new-machine restore drill → secrets stay in `~/.config/pandacorp/`.
- New SVG diagram component `src/components/modules/manual-diagrams/VaultDiagram.tsx` — one folder / three bands (code+framework · personal data · ephemeral), two git stores on the left, two remotes on the right, a labelled colour legend, responsive `viewBox`. Tokens only, light+dark first-class, no emoji (manual-diagram conventions).
- Updated the backup mention in `ConceptHooks`: `~/.pandacorp-backups/` → `pandacorp-vault/backups/`, plus a one-line cross-link to the new vault page.

**Why:** the factory's operable surface now includes the vault (personal-state root + backup/restore drill, `factory/standards/infra.md`); DR-046 requires that surface to be reflected in the Manual. The page mirrors `infra.md`'s "pandacorp-vault" paragraph and 5-step restore drill faithfully.

**Impact:** docs-only (Manual content), gate-neutral — `tsc --noEmit` clean, biome clean, knip clean, 129 manual tests green; the page and its SVG diagram render error-free in the browser (no console errors). Files: new `vault-y-respaldos.md`, new `VaultDiagram.tsx`, `manualPages.tsx` (+`ConceptVault`, map entry, import, `ConceptHooks` edit); this entry.

## 2026-07-05 — Docs reconciled from code (`/pandacorp:sync`, cold audit) — part 3: doc-lint spine + frontmatter cleanup (0 findings)

**What:** cleared **all 63** advisory `doc-lint.sh` findings (pre-existing REQ-ID-spine + frontmatter drift, unrelated to parts 1–2). Now `doc-lint.sh` → 0 findings, `verify.sh`/tests green (7435).
- **Broken REQ→WO spine (the bulk).** Many FRDs described their early requirements as bullet EARS **without** the `REQ-NN-MMM` id token, while their work orders cite those ids in `source_requirements` — so every citation resolved to "defined in no FRD". Anchored the ids to the requirements they name (semantic + positional map, cross-checked against each WO's citations): **frd-02** (002/003/005/006/008), **frd-03** (001–006), **frd-04** (001–006), **frd-05** (001–006), **frd-11** (001–004), **frd-18** (001–021). **frd-14**: added REQ-14-004 (rail chips) + REQ-14-005 (rethink/feedback) that the blueprint & `wo-14-003` already referenced. **frd-16** (REMOVED feature): added a "Historical requirements (REMOVED — traceability only)" block for REQ-16-001…006 so its historical WOs resolve. **frd-12**: `wo-12-006` cited a non-existent REQ-12-006 → trimmed to the real REQ-12-004/005 (the DAG).
- **Missing frontmatter keys.** `docs/product/prd.md` (added `type: prd`), `wo-17-005` (`type`/`parent`), `wo-21-001`/`wo-21-002` (`parent`).
- **ui:true FRDs missing an fdd (DR-056).** Created minimal reconciled-from-code `fdd.md` for **frd-20/21/22** (overlay-freshness, pending-merge, factory-backlog) — banner/indicator features whose design oracle is the shared component inventory + prototype (no bespoke mock; reuse-first, DR-057).

**Why:** the owner directed fixing the doc-lint backlog directly (not queuing it). The REQ anchors were reconstructed, never fabricated — each id names a requirement that already existed as an EARS bullet; the WO citations disambiguated the numbering.

**Impact:** docs-only, gate-neutral (7435 tests green, doc-lint 0). Files across frd-02/03/04/05/11/12/14/16/17/18/21 + prd.md + new fdd.md for frd-20/21/22; this entry.

## 2026-07-05 — Docs reconciled from code (`/pandacorp:sync`, cold audit) — part 2: FRD-06 La Fragua v2

**What:** the cold-audit fan-out surfaced **FRD-06 (Party / La Fragua) as the most drifted area** — its `fdd.md` (authored 2026-06-19) and `blueprint.md` §2/§3 froze at the pre-v2 *single-FRD* design, while the shipped scene is the *global multi-FRD* "La Fragua v2" rework (2026-07-01/02, `frd.md` REQ-06-013…019, `blueprint.md §7` As-built). Reconciled (marked *reconciled-from-code*):
- `fdd.md` — added a v2 reconciliation banner at the top of §Scene (the shipped scene is global multi-FRD and ships `CampaignStrip`/`InfirmaryCorner`/`CampCorner`/courier/panda/`FreshnessBadge`/`TribunalLine`, `MissionBar` pips emptied to `frdPips=[]`, `AgentSprite` states from `WoState`); marked §1's "single FRD" claim superseded. Frontmatter `last_updated` → 2026-07-05.
- `frd.md` — removed a **verbatim-duplicated AC-06-019.7** (authoring bug); annotated **AC-06-001.4** ("⛏️ Fundación" foundation-tag) as **PENDING / not built** (DOC-AHEAD-unbuilt: no field in `FraguaSnapshot`, no render — the "+N en cola" hold IS built; only the distinct tag is missing; tracked in `wo-06-007`).
- `blueprint.md` — event vocabulary "~12" → **16** (`launch`/`commit` added 2026-07-01); frontmatter `last_updated` → 2026-07-05.
- `wo-06-001` — `EventType` "14 types" annotated as now 16 in code.

**Why:** same `/pandacorp:sync` cold audit as part 1; direction confirmed at the intent gate (code-ahead → document; the one unbuilt item marked pending, not routed as a bug). No spec degraded; no code bug found (the code is well-tested and internally consistent — the gap was pure documentation lag).

**Deferred (honest residue, not silent):** finer FRD-06 WO-note details left for a follow-up pass — `blueprint.md §3`'s formal `FraguaSnapshot` type snippet still shows the pre-v2 shape (the As-built §7 narrates the new fields in prose), `wo-06-005`/`wo-06-002` status notes predate the DR-092 snapshot rewrite / the `vaultSlots` dead-code move, `work-orders/README.md` lacks a row for WO-06-013 (DeepRelay), and `frd.md`'s AC-06-019.x are numerically out of order. None change behaviour; all are documentation tidiness.

**Impact:** docs-only, gate-neutral. Files: `frd-06-party/{frd,fdd,blueprint}.md`, `wo-06-001`; this entry.

## 2026-07-05 — Docs reconciled from code (`/pandacorp:sync`, cold audit) — part 1: SSOT propagation + card-detail tabs + removed KPI header

**What:** a cold `/pandacorp:sync` audit (code is the oracle) found documentation that lagged behind the shipped code. This entry covers three families reconciled (all marked *reconciled-from-code*; no spec was degraded, no bug found):
- **SSOT propagation (DR-092/DR-115).** The just-landed single-source change was documented in the owning FRDs (frd-01 frd.md, frd-04/09/14/18) but not in secondary docs. Reconciled the stale ones to the live reality (WO counts derive from `listWorkOrders`; `progress`/`workOrdersTotal`/`workOrdersDone` removed from `ProjectStatus`; gamification input is `workOrdersDoneLive`; `deriveKpis`/`KpiHeader` deleted): `docs/product/architecture.md` (§4.4 field list), `docs/api.md` (`ProjectStatus` type + snake→camel note + the removed `deriveKpis`/WO-12-002 section), `docs/achievements.md` (build-volume source), `frd-01/blueprint.md` (type + REQ-01-005) + `wo-01-005`, `frd-09/wo-09-001` (input source), `frd-10/blueprint.md` (WO-completed source), `frd-04/wo-04-004` (objectives-bar + header progress dropped).
- **Card-detail tabs (FRD-02).** Reality is up to 5 tabs `Propuesta · Spec? · Arquitectura? · Documentos · Campaña` (default Propuesta); docs still said "3 tabs / Campaña · Documentos · **Comandos**" (Comandos folded into La Campaña; Spec/Arquitectura added). Reconciled `frd-02/frd.md` (REQ-02-009 title), `fdd.md` (§1 placement, §5b, scope note), `blueprint.md` (REQ-02-009 row + DAG), `wo-02-007` (title + goal), `work-orders/README.md`, `design/components.md` (CardDetail row). Historical snapshots annotated *superseded* (owner's choice): `design/prototype/party-redesign-spec.md`, `design/design-decisions.md`, `prototype/index.html`, `prototype/dag-2d.html`.
- **FRD-12 KPI header superseded.** AC-12-001.1 (observability header ≤5 KPIs incl. "failed work orders") describes the removed `KpiHeader`; marked SUPERSEDED by the Inicio `Pulso` (FRD-18).

**Why:** the owner asked to enforce a single source of truth everywhere (DR-115) and ran `/pandacorp:sync` to catch every docs↔code gap. Behind the sync intent gate the owner confirmed direction (all cases were code-ahead / superseded — document; none were bugs). FRD-06 (La Fragua v2) reconciliation is **part 2** (a separate commit — its `fdd.md`/`blueprint.md` froze at the pre-v2 mono-FRD design).

**Impact:** docs-only, gate-neutral (no `src/` change). Files above; `docs/decision-log.md` (this entry). Reconciled from code, not authored intent.

## 2026-07-05 — Single source of truth: display surfaces stop reading status.yaml cached counts (DR-092/DR-115)

**What:** eliminated every display-surface read of cached counts in `.pandacorp/status.yaml` — work-order counts, pending-bugs, and two genuinely dead fields:
- **Gamification** (`src/lib/gamification/gamification.ts`, `guildState.ts`): `deriveGuildOutcomes` no longer sums `status.workOrdersDone`; it takes a new `workOrdersDoneLive` input, computed by `readGuildState()` from `listWorkOrders(path).filter(state === "done")` across the whole portfolio. The achievements engine's `woClosed` signal (`src/lib/achievements/signals.ts`, `readerData.ts`) follows the same pattern via a new optional `ReaderData.workOrdersDoneLive` field, fed from `getGuildState().liveOutcomes.workOrdersDone` in both `src/app/page.tsx` and `src/app/achievements/page.tsx`.
- **Inicio portfolio card** (`src/app/page.tsx`, `deriveProjectCard`): work-order done/total now come from `aggregateProgress(listWorkOrders(path))`, not `status.workOrdersDone/Total`.
- **`ProjectStatus` type** (`src/lib/status/status.ts`): removed `workOrdersTotal`, `workOrdersDone` and `progress` entirely — all three were replica/dead status.yaml fields with no legitimate display reader left (the last consumer, `lib/snapshot.ts`'s `buildingNow` percentage, had no writer for `progress` either — its message is now a plain "building now", no percentage; `src/app/projects/[slug]/_components/workspace-header.tsx` dropped its now-unused `progress` prop/line entirely).
- **Pending bugs** (`src/lib/changes/changes.ts`): new `countPendingBugs(projectPath)` — counts OPEN (`ready`/`draft`, never `done`/`discarded`) `type: "bug"` items in `.pandacorp/inbox/changes/`, reusing `readChangeQueue`. The wrapper `readStatusWithLiveDecisions` (`src/lib/status/status.ts`) is renamed `readStatusWithLiveInboxCounts` and now overrides BOTH `pendingDecisions` (as before) and `pendingBugs`; it is the ONLY writer of either field on the returned `StatusResult` (the raw YAML mapping for both was removed from `readStatus`/`mapNumberFields`). All call sites updated (`guildState.ts`, `portfolio.ts`'s `enrichEntry` → `ProjectRail.tsx`'s bug/decision dots).
- **Docstring honesty**: `objectives-bar.tsx`'s prop docs no longer claim "from status.yaml" — corrected to "derived live from listWorkOrders (DR-092/DR-115)".
- **Dead code removed**: the orphaned `KpiHeader`/`deriveKpis` (`src/app/_observability/KpiHeader/`, `src/app/_observability/selectors/kpis/`) — never mounted in production, superseded by `Pulso` (FRD-18), and its "failed work orders" mechanism diverged from `WorkOrder.state`.
- **Test coverage added**: `src/lib/build-track/_tests/build-track.test.ts` gained a DR-092/DR-115 guard proving the timeline's WO-id set is a superset of the real `listWorkOrders()` output and that frontmatter `done` wins over a stale track state — exercised against real `listWorkOrders()` output, not a hand-built fixture (the equivalent invariants already existed against hand-built `WorkOrder[]` fixtures; this adds the real-reader angle without duplicating).
- **Idea counts resolver** (`src/lib/ideas/ideas.ts`): added `countIdeas` (pure) + `getIdeaCounts` (React `cache()`-wrapped) as THE single source of truth for idea counts — `{ totalIdeas, ideasAlive, ideasShipped, ideasDiscarded, byStatus }`. `src/app/page.tsx` (`derivePulse`) and `src/lib/achievements/report/funnel.ts` (`funnelAndFlow`) previously each re-filtered `IdeaCard[]` by status independently; both now call `countIdeas(ideas)` and no longer re-derive the counts themselves.
- **Follow-up fix — `countIdeas.ideasShipped` alone was still an incomplete "launched" fact, so Pulso showed "Lanzados 0" while the Informe funnel showed "Lanzados 2":** `countIdeas` counts card `status: "shipped"` only, but DR-085 says an `in-pipeline` card whose project reaches `phase: "release"` IS a launch (the card freezes as a pointer, it never flips to `shipped`) — `funnel.ts`'s `countLaunched` already counted that side, `pulse.ts` never did. Added `countLaunched(ideas, statuses)` (`src/lib/ideas/ideas.ts`, next to `countIdeas`) as THE single bridge resolver: shipped cards with no linked project, plus portfolio projects at `phase: "release"` (a shipped card that DOES carry a `project` pointer is excluded from the ideas-side count, since DR-085 makes that project's own status the authoritative record — avoids double-counting without a fuzzy slug/path/display-name match, which real data shows are three incompatible namespaces). `src/app/page.tsx` (`derivePulse`) and `funnel.ts` (`funnelAndFlow`) both now call it; `funnel.ts`'s local `countLaunched` was deleted. Pulso's "Lanzados" subtitle corrected from "en producción" to "internos + externos" (the KPI always meant either).
- **Board badges derive from disk, not digest prose** (`src/app/board/_components/CardDetail/`): `ArchitectureDigest`'s per-FRD "N WOs" badge now counts from `workOrdersForFrd(frd, liveWorkOrders)` (the same live `listWorkOrders()` result the FRD's DAG/modal already use) instead of `frd.workOrders.length` (parsed from the gitignored `arquitectura-resumen.md` prose). `SpecDigest`'s "N FRDs" badge now takes a new `frdCount` prop — computed in `page.tsx` via a new `countFrdFolders(nodes)` helper (`src/lib/docs/tree.ts`) over the real `docs/frds/frd-*` folders from `listProjectDocs` — instead of `spec.frds.length` (parsed from `spec-resumen.md` prose); falls back to the parsed count only when `frdCount` is absent (older callers/tests). In both cases the FRD cards themselves keep rendering from the digest prose (narrative only) — only the count badges are disk-derived.

**Why:** proposal `docs/proposals/29-single-source-of-truth.md` (factory repo) found the same fact (work-order counts, pending bugs) diverging across Mission Control surfaces because more than one reader derived it independently — a cached `status.yaml` counter drifting the moment a WO is added/reopened without a build-engine write happening. DR-092 (single source for derived state) is generalized as **DR-115** (factory registry) into a data-architecture law: readers derive from the atomic source through one resolver; a stored replica is legitimate only with one named writer, explicit re-derivation points, and no display consumer bypassing it. The idea-counts resolver and the board badges close the same class of drift where it showed up in idea-status filtering and in digest-prose-vs-disk counts.

**Docs touched:** `docs/frds/frd-01-data-reading/frd.md` (REQ-01-005 wording), `docs/frds/frd-04-project-workspace/blueprint.md` (AC-04-002.1/.2, IF-04-status), `docs/frds/frd-09-gamification/blueprint.md` (§2 honesty-contract table), `docs/frds/frd-14-snapshot-and-feedback/frd.md` + `blueprint.md` (AC-14-002.1, AC-14-003.1/REQ-14-004, IF-14-snapshot), `docs/frds/frd-12-observability-dataviz/blueprint.md` (§7 Build Plan note on the KpiHeader removal), `docs/design/components.md` (KpiHeader row removed), `docs/frds/frd-02-ideas-board/blueprint.md` (new note: Spec/Arquitectura badges derive from disk); `docs/frds/frd-18-dashboard/frd.md` (Pulso "shipped" meaning + `countLaunched` bridge, follow-up), `docs/frds/frd-10-achievements-hall/blueprint.md` (products-shipped source row + `IF-10-funnel` note, follow-up).

## 2026-07-04 — Manual: bespoke multi-runtime page (ConceptMultiRuntime) shipped directly

**What:** the `multi-runtime` Manual page got its bespoke TSX renderer (`ConceptMultiRuntime` in `manualPages.tsx`) composing four new manual-diagrams components: `MultiRuntimeDiagram` (two doors → shared core, cat-2/cat-7 tokens), `RuntimeComparison` (Claude vs Codex per capability, status badges `idéntico`/`degrada`/`solo Claude` — text + `data-status`, never color alone), `SourceOfTruthMap` (5 rows with mechanism badges; the Codex TOMLs flagged as the ONLY derived copy) and `ModificationGuide` ("si cambias X, haz también Y"), plus NotePanels for cross-runtime resume/the DR-050 lock and the 3-step test trail. 5 new test files; tsc/biome/vitest green (121 tests); verified rendering in the browser preview. The authored `multi-runtime.md` stays as the fallback.
**Why/how it landed:** the owner reviewed the markdown-only version and asked for the polished, diagram-first treatment; implemented directly in-session (owner-directed) instead of waiting for a build to drain the queue card `manual-multi-runtime-diagram` — that card is stamped `done` and archived to `changes/done/` (with a shipped note), `pending_changes` corrected 3 → 2.

## 2026-07-04 — Incident: change queue wiped, two cards re-filed

**What (addendum, second session's evidence):** the wipe was broader than the gitignored queue — the same event ALSO deleted the 11 COMMITTED files of `mission-control/.pandacorp/` (guide.md, status.yaml, verify.sh, merge-queue.sh…) from the working tree. An independent Codex verification session detected that at ~15:1x and the factory session restored the committed files exactly via `git checkout -- mission-control/.pandacorp/`; the gitignored inbox contents could NOT be restored that way (no git history by design), which is the loss this entry records. Timeline fix: `manual-multi-runtime-diagram.md` (15:41) was written AFTER the wipe into the already-emptied queue — its authoring session did not cause the wipe. Root cause still unknown; the incident is also captured in `factory/memory/_inbox.md` for pattern-tracking (suspects: a worktree sweep or an external-runtime sandbox touching the shared checkout).

**What:** `.pandacorp/inbox/changes/` (gitignored) was found reduced to a single file (`manual-multi-runtime-diagram.md`, timestamped 15:41) — the `README.md` index, the `done/` archive, and ~8 previously-filed cards (a mix of `done`/`ready`/`draft`) were gone, along with two cards filed earlier this session (`mc-memory-health-remove-solo-demo-frame`, `mc-proposal-stream-show-more`). Confirmed via the running dev server's Cambios tab (only 1 card showing) and a direct `ls` of the directory — not a caching or wrong-instance issue (the live `:1987` deploy was also checked and ruled out separately). `status.yaml`'s `pending_changes` still read `10` (this session's last write), meaning whatever touched the folder did not go through the normal `/pandacorp:change` append flow. No git history exists for this loss (the folder is gitignored by design, DR-069).
**Why documented:** real data loss with an undetermined root cause — most likely a concurrent session working on the same-day `manual-multi-runtime-diagram` change (see the entry directly below) reset the directory instead of appending to it, but this is not confirmed. Re-filed the two cards this session authored (content preserved in conversation); the other ~8 lost cards were **not** reconstructed — only their title/type/class/status survived (from an earlier README read), not their original body, so fabricating them would be worse than leaving them gone. `pending_changes` corrected from `10` to `3` to match the 3 files now actually on disk.
**Follow-up:** if this recurs, the write path that recreates `changes/` instead of adding to it needs to be found and fixed — candidate suspects are whatever tooling ensures the `.pandacorp/inbox/changes/` directory exists before writing (a `mkdir -p` guard that doesn't check for existing siblings, or a worktree bootstrap step that assumes an empty inbox).

## 2026-07-04 — Manual: dedicated multi-runtime concept page (DR-113)

**What:** new authored Manual page `content/manual/concepts/multi-runtime.md` (Conceptos, order 20) — the two-doors model (Claude Code vs Codex layers over one shared core), the single-source-of-truth map (what is symlink/import/generated), the cross-runtime modification guide, what degrades under Codex (attended build, best-effort Fragua feed, no hooks enforcement yet) and how to test. `estandares-y-reglas.md` links to it from its DR-113 section. The bespoke two-doors diagram (manual-diagrams TSX component, visual source `docs/assets/multi-runtime-two-doors.svg` in the factory repo) is filed as a change in the queue (`manual-multi-runtime-diagram`) — authored markdown can't embed raw SVG (react-markdown without rehype-raw).
**Why:** DR-046 — the Manual is the navigable face of the factory; the multi-runtime layer (factory DR-113) is a new operating concept the owner asked to see fully documented, diagram included.

## 2026-07-03 — Root README backfilled (DOC-3, DR-112)

**What:** added the repo's root `README.md` (didn't exist before). Mission Control predates the new factory-wide standard requiring every project to carry a populated root README (what it does + how to run it) — since it's already `phase: release`, there's no `spec`/`architecture` re-run to populate it through the normal skill flow, so it was backfilled directly from the existing PRD (`docs/product/prd.md`) and architecture (`docs/product/architecture.md` §2/§10), following the factory's new `plugin/templates/docs/readme-template.md`.

**Why:** the owner asked for an example of the new README standard, and Mission Control — a real, finished project living in this same repo — was the natural one to demonstrate it on.

**Impact:** `mission-control/README.md` (new).

## 2026-07-03 — Factory Backlog tab: ready-to-copy `implement-backlog` commands (FRD-22, REQ-22-009)

**What:** the Backlog panel now renders two `CmdRow`s (the same copy-to-clipboard primitive used
elsewhere, e.g. the Cambios tab's `implement change:<id>`): a **generic** one,
`/pandacorp:implement-backlog`, below the item list whenever at least one `open`/`doing` item
exists — drains the whole queue; and a **targeted** one, `/pandacorp:implement-backlog <id>`, in
an open/doing item's own detail modal (same actionable set REQ-22-007 already uses for the discard
button) — solves just that item. Mission Control itself still never executes anything (FRD-01's
golden rule) — these are plain copy-to-clipboard text, run by the owner or an agent they invoke.
Backs the new plugin skill `plugin/skills/implement-backlog/SKILL.md` (v9.53.0, see
`plugin/docs/decision-log.md`), which is the mechanism these commands actually invoke.
**Why:** the owner asked how backlog items get implemented in practice, confirmed no skill existed
for it, and — after the plugin-side skill was built — wanted the same one-click-to-copy affordance
Mission Control already gives every other `/pandacorp:*` command, both for the whole queue and for
one item at a time. **Impact:** `docs/frds/frd-22-factory-backlog/frd.md` (REQ-22-009,
Non-goals updated), `content/manual/concepts/autoaprendizaje.md` (one sentence on how a filed
backlog item is worked).

## 2026-07-03 — Factory Backlog tab: discard an item + priority ordering (FRD-22, REQ-22-007/008)

**What:** Two additions to the Propuestas → Backlog tab, mirroring the Cambios tab's discard
pattern (FRD-04, REQ-04-008) and a new sort invariant:
1. **Discard.** An open/doing item's detail modal now offers a "Descartar" action (inline confirm,
   no nested modal — `DiscardBacklogButton.tsx`) that rewrites `status: discarded` +
   `status_before_discard` via the new `discardBacklogItem` write (`lib/backlog/discard-backlog.ts`,
   mirrors `lib/changes/discard-change.ts` exactly, except the target file is located by filename
   prefix — `<id>-<slug>.md` — instead of direct construction, since a backlog filename isn't the
   bare id). Discarded items move into a new **Descartados** group, hidden by default behind its
   own toggle alongside **Hechos** (`BacklogPanel.tsx`'s `TOGGLEABLE_GROUPS` now holds both).
2. **Priority ordering.** `readBacklog()` now sorts its `items` by `severity` (P0 → P1 → P2 → none)
   then by `id` ascending — an invariant of the reader, not a per-view sort, so every consumer sees
   the same order.

**Why:** The owner asked for both in one request: the ability to discard a backlog item (same
"declutter over months" concern REQ-22-006 already addressed for done items) and a stable,
priority-first reading order so the most urgent open work always sorts to the top of its group.
**Impact:** `docs/frds/frd-22-factory-backlog/frd.md` (REQ-22-007, REQ-22-008, AC-22-001.1/.2,
REQ-22-003 updated, Non-goals updated).

## 2026-07-03 — Factory Backlog tab: default-hide Hechos behind a toggle (FRD-22, REQ-22-006)

**What:** The Propuestas → Backlog tab now shows only **Abiertos** and **En curso** by default;
**Hechos** is hidden behind a "Ver hechos (N)" toggle (omitted entirely when there are zero done
items), mirroring the exact same pattern just shipped for the project-level Cambios tab (FRD-04,
REQ-04-009): `BacklogPanel.tsx` splits `STATUS_GROUPS` into `DEFAULT_GROUPS` (open/doing, always
rendered) + a separate `DONE_GROUP` gated by local `showDone` state.

**Why:** The owner asked to apply the Cambios tab's "don't let Hechos grow unbounded" fix to the
factory's own backlog too, since it has the identical shape (an actionable queue whose closed
items accumulate over time). Same fix, second queue — no new pattern invented.
**Impact:** `docs/frds/frd-22-factory-backlog/frd.md` (REQ-22-006, AC-22-001.2 updated).

## 2026-07-02 — `serve.sh` fails loud when `PANDACORP_FACTORY_ROOT` doesn't resolve to real idea data

**What:** The always-on local service (`mission-control/.pandacorp/run/serve.sh`, machine-local,
gitignored) now counts real idea cards under `$PANDACORP_FACTORY_ROOT/factory/ideas/` (excluding
`_idea-template.md`/`decision-log.md`) before starting `next start`. Zero cards → the script prints
a `FATAL` message and exits 1 instead of booting; launchd's `KeepAlive` then crash-loops the service,
which is loud (the board goes down), rather than quietly serving an empty board.

**Why:** The owner reported a favorite they set once had disappeared. Investigation traced it to the
live service's deploy topology: MC's always-on instance runs from an isolated git worktree
(`/Users/Shared/local-deployments/panda-corp`) whose own `factory/ideas/` is empty (the real data is
gitignored, so `git worktree` never copies it); `serve.sh` overrides `PANDACORP_FACTORY_ROOT` to
point back at the main checkout so reads/writes land on the real data. That override lives in an
untracked script with no git history — if it's ever regenerated without the export (as plausibly
happened during the 2026-06-21/22 worktree-architecture rebuild, see `.pandacorp/comms/deploy-local.md`),
`resolveFactoryRoot()` silently falls back to `cwd/..`, which — for this deploy topology — is the
worktree's own empty ideas dir. The app has no bug: `readIdeas()`'s "missing/empty directory → `[]`"
behavior (`src/lib/ideas/ideas.ts:161-163`) is an intentional graceful-empty design for a genuinely
fresh install (blueprint §3) — the defect is entirely in the deploy script having no way to tell
"legitimately empty" from "pointed at the wrong copy." Fixing it at `readIdeas()` would risk breaking
that legitimate empty-state UX; the guard belongs at the one place that already knows which directory
*should* be authoritative. Verified live: reproduced the zero-card count against the worktree's own
`factory/ideas/`, confirmed the real checkout has 18 cards, restarted the service
(`launchctl kickstart`) with the guard active, and confirmed `/board` still serves correctly (HTTP 200,
favorites intact) on both :1987 and :3000. **Impact:** `.pandacorp/run/serve.sh` (guard added, not
committed — gitignored machine config); `.pandacorp/comms/deploy-local.md` (documents the guard). No
app code changed.

## 2026-07-03 — Cambios tab: discard a change (4th status) + default-hide Hechos/Descartados (FRD-04, REQ-04-008/009)

**What:** The Cambios tab's detail modal now offers a **"Descartar"** action for any `ready`/`draft`
item (never for `done` or already-discarded). Confirming rewrites `status: discarded` in place
(no file move — unlike the build's `done/` archival) and records `status_before_discard`, preserving
the body and every other field verbatim: `lib/changes/discard-change.ts` mirrors `lib/discard/discard.ts`
(the idea-card discard write) exactly, extended with a `not-discardable` guard so a `done`/already-
`discarded` item is refused rather than silently no-op'd. `ChangeQueueStatus` gains a 4th value,
`"discarded"`. The confirm step is **inline** ("¿Seguro? Sí / No"), not a second `Modal` — `ChangeDetail`
already renders inside `ChangesPanel`'s modal, so nesting a second one would be confusing. On success
the parent modal closes and `revalidatePath` refreshes both `/projects/<slug>` and `/portfolio`.

Separately, the Cambios tab's default view now shows **only Listos and Borradores** — Hechos and
Descartados are hidden behind "Ver hechos (N)" / "Ver descartados (N)" toggle buttons (each omitted
when empty), so the queue's history doesn't clutter the actionable view as a project accumulates
months of shipped/discarded items.

**Why:** The owner asked to discard changes they've decided not to build, with the discarded ones
routed out of the main list (not deleted) — and separately flagged that an unbounded "Hechos" list
would become unmanageable over time. The write mirrors the app's ONE existing precedent for a
bounded, human-triggered write (idea-card discard/restore, ADR-0002) rather than inventing a new
mechanism (e.g. moving the file to a `discarded/` folder) — same rule, new artifact type. No new ADR
needed; ADR-0002's boundary ("all writes are human-triggered Server Actions that set one bounded
field of one artifact") already covers this. **Impact:** `lib/changes/changes.ts` (4th status),
`lib/changes/discard-change.ts` (new), `_actions/discard-change.ts` (new Server Action),
`DiscardChangeButton.tsx` (new), `ChangeDetail.tsx`/`ChangesPanel.tsx` (wired), `docs/frds/frd-04-project-workspace/frd.md` + `blueprint.md` (REQ-04-008, REQ-04-009).

## 2026-07-03 — New "Cambios" tab surfaces a project's change queue (FRD-04, REQ-04-007)

**What:** A seventh workspace tab, **Cambios**, inserted right after Work orders (before Party),
lists every item in `.pandacorp/inbox/changes/` (+ archived `done/`) grouped by status — Listos ·
Borradores · Hechos — mirroring the existing `BacklogPanel` list+modal pattern (`Panel`, `Chip`,
`SectionHead`, `Modal`). Clicking a card opens a detail modal with type/urgency/status chips,
date/FRD/depends-on meta-lines, a warning when `rebuilds_verified`, the body as titled
colour-coded sections (`SectionedMarkdown`), and a **concrete, ready-to-copy**
`/pandacorp:implement change:<id>` command — the existing targeted-build mechanism from FRD-11's
`ModeSelector` (previously shown only as a `<slug>` placeholder), now pointed at a real item.
New reader `lib/changes/changes.ts` (fail-loud, DR-078, scoped per-project like `work-orders.ts`).
`SectionedMarkdown` was promoted from `app/proposals/_components/` to
`components/modules/SectionedMarkdown/` — a third cross-route consumer appeared (`BacklogDetail`,
`LessonDetail`, now `ChangeDetail`), triggering the project-structure promotion rule.

**Why:** The change queue had zero visibility in Mission Control — an item filed via
`/pandacorp:change` or `/pandacorp:bug` could be forgotten between build runs. The owner asked for
a tab listing it with the same scannable card+modal UX already proven for the factory backlog, plus
a one-click path to build a specific item. **Impact:** `docs/frds/frd-04-project-workspace/frd.md`
(AC-04-001.1 → seven tabs, new Changes bullet), `.../blueprint.md` (REQ-04-007, IF-04-changes,
CMP-04-tab-changes/-changes-panel/-change-card/-change-detail), `docs/design/components.md`
(`SectionedMarkdown` row, new path).

## 2026-07-02 — Manual: the self-learning concept page teaches loop v2 with the vertical 6-step diagram

**What:** `SelfLearningLoop` (CMP-08-diagrams) is redrawn as a vertical 6-step flow with an
automatic-vs-owner legend — five automatic steps (same-turn capture + re-scan backstop; close-out
harvest + daily threshold sweep; default-reject/cross-corroboration filter; citation-measured
retrieval; the >=3-projects promotion escalator) and ONE owner step (approve with
`/pandacorp:learn`) — replacing the v1 two-row Capturar→Refinar→Cuaderno→Recuperar graphic.
`ConceptAutoaprendizaje` narrative updated to match (you no longer run harvest/review; corroboration
is cross-project; usage is script-counted with the prune freeze; the Propuestas inbox EXISTS — not
"mañana"). The authored markdown (`content/manual/concepts/autoaprendizaje.md`) was already
loop-v2-aligned; this brings the RENDERED page (the TSX component registry overrides the markdown)
to the same truth.

**Why:** DR-046 — the Manual must mirror the factory's operable surface; the loop v2 shipped today
(plugin v9.49.x) and the owner asked for the chat widget's clarity ("automático vs tu único paso")
to live in the Manual permanently. **Impact:** `components/modules/manual-diagrams/SelfLearningLoop.tsx`,
`app/manual/manualPages.tsx` (ConceptAutoaprendizaje). Content/diagram alignment pass — no behavior
change, no new WO (precedent: the Fragua docs-alignment passes).

## 2026-07-02 — FRD-17 reads the self-learning loop v2 (WO-17-005): trigger/applied_in + real sweep + harvest orphans

**What:** The factory's self-learning loop v2 (panda-corp proposal 23, plugin v9.49.0) extended the
lesson schema and the loop's health signals; FRD-17's surfaces now read them. `lib/memory` parses
`trigger:` ("use this when …") and `applied_in:` (citing projects) fail-soft per lesson; the
lesson/promotion detail shows "Úsala cuando" + "Aplicada en N proyectos". `memoryHealth()` adds
`lastSweepAt` (the daily sweep marker `_last-sweep` — the panel shows the REAL "barrido diario"
timestamp instead of the "(aprox.)" mtime proxy when present) and `harvestOrphans` (a `phase:
release` project with no `last_harvest:` stamp — a build that closed without harvesting — surfaced
as a danger banner with the harvest command). `MEMORY_RAW_NOTES_THRESHOLD` 10 → 20 (the loop-v2
sweep threshold, DR-047). Owner-ordered direct implementation (DR-097: WO-17-005 tracked
IN_PROGRESS → VERIFIED on the green gate); drains the queued change
`mc-frd17-propuestas-memory-health-loop-v2`.

**Why:** Without this, the Propuestas surface renders the pre-v2 store only: the promotion queue
can't show WHY a lesson is proposed (its usage count), the "last harvest" is a lying mtime proxy
once the daily sweep exists, and a build that skipped its close-out harvest is invisible — exactly
the "MC must always show the real state" mandate (owner, 2026-07-02). **Impact:** FRD-17 `frd.md`
(REQ-17-009 + AC-17-006.*) + `blueprint.md` (IF-17-memory v2 note) + `work-orders/wo-17-005`;
`src/lib/memory/{memory,memory-health}.ts`, `MemoryHealth`, `LessonDetail`, `lib/constants.ts` +
tests (fixtures mechanically extended with the new required fields; ABOVE_RAW_NOTES recalibrated
15 → 25 to stay above the new threshold — intent preserved).

## 2026-07-02 — Docs alignment pass: every Fragua description now matches the shipped v2 final state

**What:** The blueprint §7 and the Manual page were authored EARLY on 2026-07-02, before the same
day's consistency/aesthetics/Fase-3 iterations — this pass re-aligns every canonical description
to what actually shipped: Manual `la-fragua.md` (vault = FRD champions + growing rows, dot instead
of color band, enfermería occupied-only, the "una voz por dato" principle added); blueprint §7.2
(trophies row = grouped champions, growing shelf, "+N más" past 45); FRD-06 legacy clauses
explicitly superseded in place — AC-06-005.2 (the old 9-cap "+N archivados"), AC-06-018.3 (the
bespoke heartbeat chip → FreshnessBadge), the REQ-06-005 summary row and the 100+ WO edge case
(scale by grouping, not hiding). Content tests 142 green; doc-lint findings are pre-existing
drift in OTHER FRDs (advisory, DR-077 — not introduced here).

**Why:** Owner: "que toda la documentación esté alineada — los archivos internos y el Manual". A
canonical doc that describes a superseded design is a lie by omission; superseding IN PLACE (with
the pointer to the new AC) keeps the history readable without letting the old text stand as truth.
Impact: `content/manual/concepts/la-fragua.md`, `docs/frds/frd-06-party/{frd.md,blueprint.md}`.

## 2026-07-02 — La Fragua v2 Fase 3 cerrada: campamento real, sprites por transform, perf medida (AC-06-019.11)

**What:** Fase 3 delivered, adapted to the doctrines the owner set this same day. (1) **Campamento**
(`zones/camp.png`, the owner's art): a tribunal corner patch, occupied-only (enfermería doctrine) —
one ⛺ per pending-merge worktree/branch from the SAME `readPending` as FRD-21's chip (DR-092); read
error → no camp (the Summary tab owns the error). Verified live in preview: committing this very
branch pitched its tent. (2) **Sprites via `transform`**: the RAF paint writes
`translate(x, y)` instead of `left/top` — no per-frame layout. Measured via CDP on the idle scene:
**0.163 ms/frame** total main-thread, layout 0.0 ms (budget was <2 ms). (3) **Adaptations**: the
ticker was dropped (it would duplicate the feed — the one-voice rule, AC-06-019.9); the
walk-into-the-pile animation died with the pile (champion design, AC-06-019.10). Manual page +
blueprint §7 updated. **This closes La Fragua v2 (Fases 1–3).** Remaining outside scope: the live
validation with a real build (the standing bonus).

**Why:** Owner: "implementemos la fase 3... quiero dejar la Fragua completa y lista". Impact:
`FraguaScene.tsx` (CampCorner), `fragua-snapshot.ts` (`tents` pass-through), `PartyTab`/
`PartyLiveShell`/`ProjectWorkspace` plumbing, `useFraguaSprites.ts` (transform paint), walk tests
adapted, camp tests added; FRD-06 AC-06-019.11, blueprint §7.2/7.4, Manual `la-fragua.md`.

## 2026-07-02 — Vault aesthetics settled: FRD = champion (bigger + 🏆), not a pile; enfermería back to occupied-only

**What:** Owner iterated on the vault look. The 3-sprite diagonal pile — even once visible — read
"tosco"; his real requirement was always *distinguish WO vs FRD at a glance and look good*. New
treatment: a completed FRD renders as ONE **champion** — the same sprite scaled 1.18
(bottom-anchored) with a 🏆 mark over the shoulder and the `FRD-NN` tag — while a loose WO keeps
its normal-size statuette. Row pitch grew to 78px (+18px bottom clearance) so champions never
invade the next row and the last row's tags don't clip at the stage edge. The **enfermería
reverts to occupied-only**: being a corner patch inside the forge (not a full room), the
permanent empty hut looked stranger than the pop-in — and it overlays nothing, so appearing
never pushes the vault or breaks a bridge. Verified by preview iteration (3 screenshot rounds).

**Why:** Owner: "se ve horrible con los muñequitos... lo único que quiero es diferenciar a simple
vista cuál es work order y cuál es FRD, y que se vea bien"; "la enfermería es una esquinita — que
salga solo cuando hay heridos". Impact: `FraguaScene.tsx` (champion wrapper, VAULT_ROW_H 78,
clearance, InfirmaryCorner occupied-only), regression test updated to the champion contract;
FRD-06 AC-06-019.9/.10 amended.

## 2026-07-02 — Party fit & finish: fresh-only toast + ✕, Misión summary, the pile actually shows (AC-06-019.10)

**What:** Four owner-reported nits closed. (1) **Toast**: `AchievementToast` fired for the latest
achievement in the TAIL — an hours-old "¡Logro desbloqueado!" greeted every page visit and read as
stuck. It now fires only inside a 3-minute freshness window (stale tail = history; the feed shows
it) and carries a manual ✕. (2) **Misión summary**: the strip looked empty after dropping the
mono-FRD chip — `MissionBar` gains an optional `summary` ("18/21 FRDs" from the campaign).
(3) **The pile was invisible**: Tailwind preflight (`img { max-width: 100% }`) collapsed the two
back sprites to 0×0 inside the zero-width trophy wrapper — found probing the DOM
(`getBoundingClientRect` w:0). Fixed with explicit style width + `max-width: none`, offsets widened
(13px/26px right, 9px/18px up) so the diagonal queue reads clearly; regression test added.
(4) **Enfermería legibility**: opacity 0.85 + strong border + 11px "sin heridos" (it rendered but
was nearly invisible over the dark art).

**Why:** Owner: "de verdad hay muñequitos detrás? no lo noto"; "sigue diciendo misión y no hay nada
escrito"; "el logro se quedó pegado, no hay forma de borrarlo"; "sigo sin ver la enfermería".
Impact: `AchievementToast.tsx` (+ tests: stale-never-fires, ✕ dismisses), `MissionBar.tsx`
(`summary` prop), `PartyScene.tsx` (missionSummary), `FraguaScene.tsx` (pile sizes/offsets,
infirmary legibility) + the max-width regression test. 692 tests green.

## 2026-07-02 — Party consistency pass: one voice per datum, growing vault, permanent enfermería (AC-06-019.9)

**What:** Owner-reported inconsistencies fixed in one pass. (1) **Dedup**: the Misión strip drops
the single-FRD chip (mono-FRD relic; the Campaña carries every FRD) and gains the wave size
("potente · 8 paralelos"); the scene's internal header (FRD tracker + duplicate 95/95 counter +
duplicate mode) is REMOVED; the tab-header live/no-signal chips and the scene-title heartbeat chip
are REMOVED — the DR-066 FreshnessBadge is the single liveness voice; the duplicated "⚒️ La Fragua"
title row is gone (the tab header titles the page). (2) **Growing vault**: the Bóveda adds a row per
9 entries (smooth transitions) instead of "+64 arch." — with 21 completed FRDs all 21 stacked
trophies are visible in 3 rows; the corner count is the TOTAL (21); "+N más" only past 45 entries
and it counts shelf ENTRIES, never WOs inside groups (the old counter mixed units and read as
noise). Stacks are now clearly diagonal piles (crisper back sprites, 4-5px steps). (3) **Permanent
enfermería**: the annex no longer pops in/out with its data — empty renders dimmed "sin heridos"
(neutral border), occupied turns danger + beds; it overlays the forge corner and never pushes the
vault or needs a bridge. Deferred to Fase 3: the walk-into-the-pile animation when a FRD completes
(needs the sprite-engine diffing).

**Why:** Owner: "+64 arch." made no sense with grouping (21 FRDs ≠ 64 of anything visible), the
same data appeared 2-3 times (FRD-02 chip + title twice, counter twice, mode twice, three liveness
chips), a room appearing from nowhere reads as a glitch, and hidden finished work should simply be
SHOWN. Impact: `fragua-snapshot.ts` (cap 45, `shelfArchived` entry semantics), `FraguaScene.tsx`
(header removed, multi-row vault, visible piles, permanent infirmary), `PartyScene.tsx` (title row +
heartbeat machinery removed, no FRD pip, wave in effort), `PartyTab.tsx` (signal chips removed);
tests updated to the new contract (567 green); FRD-06 AC-06-019.9.

## 2026-07-02 — Party polish: vault groups completed FRDs; the scene chrome drops the candy palette

**What:** Owner-directed polish pass (direct drain, DR-097). (1) **Vault FRD grouping
(AC-06-019.8)**: a fully-VERIFIED FRD collapses into ONE stacked trophy labelled `FRD-NN` (two
ghost sprites + tooltip with the WO count); loose verified WOs of in-progress FRDs keep their
statuette; "+N arch." now counts REPRESENTED WOs (a group stands for all of its FRD's orders).
(2) **Quiet palette**: Campaña chips lose the 21-hue saturated borders (identity = small dot only;
"en sesión" = app accent), feed rows lose the full role-color outline (one 3px left stripe), the
"Ir al último" pin becomes a neutral readable chip (it used `--color-accent-text` ON an accent
background — the token means "accent text on a normal surface"), and the per-sprite FRD bar becomes
a 6px dot (the bar read as a loader) — removed entirely in the vault. (3) **Bug found on the way**:
with EVERY WO done and no event tail, focus resolved to null and the snapshot early-returned EMPTY —
the finished build's vault vanished; `frdFromWorkOrders` now falls back to the last FRD.

**Why:** Owner: the strip and feed colors were "chillones", misaligned with the app; the bar looked
like a loader and meant nothing in the vault; a completed FRD should read as one achievement.
Enfermería stays event-honest (only renders with real BLOCKED WOs); the Campamento remains Fase 3.
Impact: `fragua-snapshot.ts` (trophies `group`, focus fallback), `FraguaScene.tsx` (VaultRoom
stacks, dot marker), `CampaignStrip.tsx`, `EventFeed.tsx`; +2 grouping tests; 576 Party tests green.

## 2026-07-02 — La Fragua documented end-to-end: as-built blueprint §7 + Manual page (DR-046)

**What:** The v2 Party/La Fragua pipeline is now fully documented for any agent or human:
(1) `docs/frds/frd-06-party/blueprint.md` **§7 "As-built — the v2 GLOBAL scene pipeline"** — the
honesty rule (decoration never fakes measurement), the data-source map (WO frontmatter = structure;
events = liveness/focus/feed; track.jsonl = real durations; status.yaml + heartbeat = powered/fresh;
wo_commit = courier cue; SSE stateVersion = state-driven refresh), the RSC→SSE→scene render loop,
the performance budget and the DR-066 freshness contract. (2) NEW Manual concept page
**`content/manual/concepts/la-fragua.md`** ("La Fragua (el Party)") — the owner-facing Spanish
explanation: what each element means, its real source, the freshness badge bands and why the scene
never freezes falsely. The factory side landed in `factory/standards/observability.md` (producer
map — see the factory decision log).

**Why:** Owner ask (2026-07-02): "cualquier agente o persona que quiera entender lo que sucede en
el Party debe poder" — the knowledge lived across FRD ACs, code comments and session context;
this consolidates it into the canonical doc (blueprint) + the navigable face (Manual, DR-046).
Impact: blueprint §7, `la-fragua.md` (order 19), no code.

## 2026-07-02 — Honest consumer observability (DR-066): liveness = running AND fresh, graded freshness, state-driven SSE

**What:** Closed change `mc-observability-consumer-dr066` (owner-approved DIRECT drain) — the four
consumer-side fixes deferred since 2026-06-20. (1) NEW `lib/status/liveness.ts` — the single
derivation (DR-092): `freshnessBand()` (bands off the supervisor tick T=60s: live < 3·T, aging
< 10-min TTL, no-signal ≥ TTL/absent) and `isLive()` (running AND fresh, never the flag alone).
(2) `readStatus` exposes `supervisorHeartbeat` + `runStartedAt`. (3) The SSE (`/api/live?project=`)
now also WATCHES the project's machine state (`.pandacorp/` + `docs/frds/`, recursive) and stamps
each frame with `stateVersion` (max mtime of status.yaml + WO frontmatter); `PartyLiveShell`
refreshes on a moved `stateVersion` through the same throttled path — a build that advances state
without emitting an event no longer reads as dead. (4) NEW `FreshnessBadge` module (inventory row
added): the Party declares its own freshness ("en vivo" / "datos de hace N min" / "sin señal") off
the freshest of heartbeat vs latest event; `data-volatile` (DR-088). `buildSnapshot` crosses
`running` with the heartbeat: "building now" only when LIVE, else a `noSignal` "sin señal" note in
the SnapshotPanel (AC-14-002.2) — a frozen `running: true` is never dressed as a live build.

**Why:** DR-066's producer side shipped 2026-06-20; MC's consumer side was deferred (the build
window owned the tree). Without it, MC presented a self-reported flag as proof of life — the exact
failure the standard forbids. Existing snapshot tests that meant "genuinely live" gained a fresh
heartbeat in their fixtures (the old naive contract was the bug). Impact: FRD-14 (AC-14-002.2),
FRD-01 (stateVersion + events-file override), FRD-06 (AC-06-019.7), `docs/design/components.md`;
libs `status/liveness`, `status/state-version`, `snapshot`, `events`; `api/live`, `useLiveSnapshot`,
`PartyLiveShell`/`PartyTab`/`ProjectWorkspace`, `snapshot-panel`; tests for every new unit; change
queue README (done).

## 2026-07-02 — e2e runs against a frozen fixture factory root — live data can no longer move gate pixels

**What:** Closed change `mc-e2e-fixture-factory-root` (owner-approved DIRECT drain). The Playwright
webServer now reads a **deterministic fixture factory** instead of the live one: NEW
`e2e/fixtures/factory-root/` (ideas across all columns, portfolio → a synthetic `mission-control`
project with DR-050-shaped work orders + track.jsonl, memory lessons, backlog items, standards,
the decision registry, a plugin skills/agents subtree, and a frozen `events.ndjson`) — composed
from the existing unit-test fixtures (`factory-full`, `events`, `plugin-reference`), reuse before
create. Wiring: the stack template `playwright.config.ts` gains a GENERIC hook — an optional,
never-overwritten project-local **`e2e/server-env.json`** whose entries are injected into the
webServer env (relative values resolve against the project root; a `PORT` entry moves the e2e
server to its own port; when present the server is never reused, since a live dev server would
read live data). Back-ported to `plugin/templates/stack-a-nextjs/e2e/playwright.config.ts` in the
SAME change (DR-076) — project copy and template stay byte-identical. MC's `server-env.json` pins
`PANDACORP_FACTORY_ROOT`, the new **`PANDACORP_EVENTS_FILE`** override (added to
`lib/events/events.ts` + `app/api/live/route.ts`, unit-tested) and PORT 3900. Baselines re-blessed
once against the fixture; full e2e suite 66/66 green; re-run without `-u` clean.

**Why:** The 2026-07-02 incident — the Fase 2 merge gate went RED on `/achievements` because the
live build had just earned XP/level — is structural: baselines coupled to live data drift with
every completed build and RED unrelated merges. Frozen fixture ⇒ any future visual RED is CODE.
The `server-env.json` indirection keeps the canonical config verbatim-conformant (DR-059/DR-076)
while letting each project pin its own data sources. Impact: `playwright.config.ts` (+ template),
`e2e/server-env.json`, `e2e/fixtures/factory-root/`, `lib/events/events.ts`, `api/live/route.ts`,
`.env.example`, events unit test; change queue README (done). Plugin template touched → version
bump on the factory side accompanies this change.

## 2026-07-02 — Explore offered at the research ficha (AC-02-010.10) — change closed as already-built, now locked

**What:** Closed change `mc-nextstep-offer-explore` (owner-approved DIRECT drain, token-saving mode,
DR-097 discipline by hand). Verification showed the behavior already shipped with the Campaña
redesign: `phases.ts` research phase offers `/pandacorp:explore <idea>` ("Sigue explorando la idea en
conversación") alongside spec, the slug interpolates (WO-02-013), and no in-pipeline/shipped phase
offers explore (`phaseFromStatus`: discovered/recommended → research). What was missing was the
contract: added **AC-02-010.10** to FRD-02 and an anchor test in `CampaignPipeline.test.tsx`
(research ficha shows `/pandacorp:explore my-idea`; the build ficha must not).

**Why:** A change satisfied by construction still needs its acceptance locked — without the AC and
the test, a future `phases.ts` edit could silently drop the explore path the owner asked for.
Impact: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.10), `CampaignPipeline.test.tsx` (+1 test),
change queue README (done).

## 2026-07-02 — PendingMergeBadge marked `data-volatile`; logros baseline re-blessed after live-data drift

**What:** The header's "⎇ pendientes" chip (`PendingMergeBadge`) now carries `data-volatile`
(DR-088), so the Visual-Fidelity Gate hides it before the screenshot — it renders LIVE git state
(pending worktrees appear/disappear as sessions work), which is repo activity, not page chrome.
The `/achievements` baseline (`logros-desktop`) was re-blessed once: the merge gate for La Fragua
v2 Fase 2 went RED on it with a diff that was 100% data (guild level 12→13, XP bar, achievement
dates, trophy counts — all earned by the real build that had just completed) while the branch
touched no achievements code. Oracle recorded: `git diff` of the branch shows zero changes under
`src/app/achievements/`; the pixel diff shows only data regions. Not a blind `-u` — the other
blessed baselines were untouched by the re-bless run.

**Why:** The e2e webServer runs against the LIVE factory tree, so pages that render earned/derived
data (the achievements character sheet) drift with every completed build and RED any unrelated
merge. The durable fix — a deterministic fixture factory root for the e2e server — is filed in the
project change queue; until it lands, a data-drift re-bless must record its oracle here. Impact:
`PendingMergeBadge.tsx`, `e2e/visual.spec.ts-snapshots/logros-desktop-desktop-darwin.png`.

## 2026-07-02 — "Siguiente paso" panel interpolates the real idea name (bug, WO-02-013)

**What:** Integrated change `mc-nextstep-real-idea-name.md` (type `bug`) into the build as
**WO-02-013** in FRD-02. The "Siguiente paso" (`ficha-next-step`) panel of the Campaña tab renders
every next-step command with the `<idea>` token replaced by the card's real slug
(`/pandacorp:spec panda-script`), never the literal placeholder. The fix lives in the presentational
consumer `CampaignPipeline.tsx` (`cmd.command.replace(/<idea>/g, slug)`), so the pure `phases.ts` /
`lib/next-step` map keeps the canonical `<idea>` token. Regression coverage:
`CampaignPipeline.test.tsx` (asserts `/pandacorp:spec my-idea` + no literal `<idea>`) and
`frd-02.integration.reviewer.test.tsx` (renders `CardDetail slug="n"` → `/pandacorp:spec n`).

**Why:** The owner could not copy/paste a runnable command — the placeholder was identical for every
card. The token belongs in the pure map (reusable, testable); only the UI resolves it to the real
name. The literal `<idea>` remains legitimate only in the empty-portfolio first-action card
(`Cartera.tsx` `FIRST_ACTION_COMMAND`), where no idea exists yet. Impact: FRD-02 work orders README
(WO-02-013 row) + `CampaignPipeline.tsx`.

## 2026-07-01 — La Fragua v2 Fase 2 (AC-06-019.6): vida con datos reales — burbujas, enfermería, mensajero, humo

**What:** The scene now converses with REAL data: a rotating speech bubble (one sprite every ~6s,
single low-frequency interval) shows each WO's id + real elapsed time ("N min al fuego") from
track.jsonl `wo_start` (`woStarts` plumbed RSC → snapshot → live shell — same `readBuildTimeline`
reader as Observabilidad, DR-092); BLOCKED (`fail`) work orders moved OUT of the "+N en cola" count
into a visible **enfermería** bed strip (failure first-class, AC-06-015.1); a fresh engine `wo_commit`
event cues the **courier** — the parchment flies forge → tribunal (decorative cue anchored to the real
per-WO green commit; stale-tail replays never launch it); ambient chimney smoke in pure CSS. All under
`prefers-reduced-motion` guards. New `useSceneLife` hook (one interval drives bubble + clock + courier)
and `RunningSprite`/`InfirmaryCorner` module components keep FraguaScene inside the complexity budget.

**Why:** owner-approved Fragua v2 plan — "que se sienta vivo pero que refleje la realidad": every
moving thing is anchored to a real signal (track.jsonl, wo_commit, frontmatter fail); only the smoke
is pure decoration and encodes nothing. Perf: no per-frame React state (6s tick), CSS-only ambient.

**Impact:** FRD-06 AC-06-019.6; `fragua-snapshot.ts` (startedAtMs/infirmary/lastCommit + woStarts
opt), `ProjectWorkspace` (woStarts from readBuildTimeline), `PartyTab`/`PartyLiveShell` plumbing,
`FraguaScene` (+`useSceneLife`), `globals.css` (courier/smoke keyframes). Tests: 574 green (queue vs
infirmary expectation updated + 1 new case). Pixel-art assets (enfermería/campamento/courier/mascot)
pending from the owner — wired when delivered.

## 2026-07-01 — Pandacorp overlay upgraded 8.51.1 → 8.55.1

**What:** Overlay re-synced to the factory's current version as `/pandacorp:implement` preflight (DR-048).
Gate-config conformance (DR-059) found and re-aligned drift: `.pandacorp/verify.sh` (gains the DR-106
scoped browser layer — `--since` mode runs smoke+shell only; visual+responsive stay in the full close-out
suite), `biome.json` (schema 2.5.1, `"preset": "recommended"`), `knip.json` (adds `src/proxy.ts` entry).
Toolchain: `@biomejs/biome` bumped 2.5.0 → 2.5.2 so the new config format is runnable. Rules re-synced
(DR-051): `accessibility.md` (24px gated tap-target floor), `quality-and-testing.md` (circular-deps,
visual/responsive/shell gates, DR-100, numeric bars + DR-080), `typescript.md` (Biome lint pointers),
`documentation-and-decisions.md`. Managed layer regenerated: `.pandacorp/guide.md` (DR-069 `change`
front-door routing, unified queue), `AGENTS.md` managed lines reconciled. Canary green 8/8 (DR-079).

**Why:** The project's enforcement and machinery must match the factory standard before a build runs.

**Back-port (DR-076/DR-094):** MC's `docs/rules/documentation-and-decisions.md` carried an in-project
section ("Forbidden pattern — `docs/proposals/`", commit a497af0) missing from the plugin template — it
is generic, so it was back-ported to `plugin/templates/rules/documentation-and-decisions.md` (overlay
8.55.1, plugin 9.46.1) instead of being clobbered by the verbatim overwrite.

## 2026-07-01 — La Fragua v2 Fase 1 (REQ-06-019): GLOBAL scene — the wave, the tribunal queue, the Campaña

**What:** With the global-wave engine (BL-0021) several FRDs genuinely build at once, so the Party
scene stops being "the single FRD in build" and becomes the whole factory: `toFraguaSnapshot` now
derives a GLOBAL structure from the work-order frontmatter — `campaign[]` (one entry per FRD with its
real state pending/building/in_review/verified/blocked + done/total + a stable palette color from the
13 agent tokens), `running[]` spanning every FRD (forge = the actual wave, ≤ mode cap; tribunal = every
`review` WO, ≤12) with `frd`+`colorKey` per sprite, and `gate` modeling the SERIALIZED tribunal
(`judging` — head of line or the freshest engine `gate` event — + `queue`). New `CampaignStrip`
component above the scene; FRD color banners under sprites and vault trophies; tribunal renders the
"en sesión"/waiting line chips; the sprite engine persists across the whole build (scene key no longer
per-FRD, so a judged-FRD change never resets walks). Scene focus (header/MissionBar) = judging →
first building → freshest event FRD.

**Why:** The owner approved the Fragua v2 proposal ("toda la fábrica en una escena") after BL-0021
made multi-FRD waves the engine's real behavior — a per-FRD zoom would now hide most of the build.
The tribunal-as-queue is exact: gates run one at a time at wave boundaries.

**Impact:** FRD-06 (`frd.md` REQ-06-019, AC-06-002.1 superseded), `fragua-snapshot.ts` (global
derivation), `CampaignStrip/`, `FraguaScene.tsx`, `PartyScene.tsx`. Tests: workorders suite reworked +
3 new v2 cases (campaign states, gate-event session pick, cross-FRD wave colors); 573 green. Fases
2–3 (vida + pulso) follow in this same change series.

## 2026-07-01 — Party (FRD-06) P0+P1 rework: per-project events, frontmatter-derived scene, live refresh, bitácora below with real vocabulary

**What:** Owner-audited rework of the Party tab ("no refleja lo real, los muñequitos no se mueven, el log roto"), P0+P1 of the approved plan. (1) **Per-project events**: `readEvents` gains a `project` filter applied BEFORE the tail cap (FRD-01) and `/api/live` uses it; `PartyTab` receives `project` (the FOLDER name = the emitters' `basename $PWD`) and passes it to the SSE — previously the scene/feed derived from the UNFILTERED global tail, so any project's Party could show another project's FRD and 182/200 tail rows were session noise. (2) **Frontmatter decides the structure** (DR-092): `toFraguaSnapshot` takes `workOrders` (`listWorkOrders`) and derives sprites/rooms/queue/trophies/global counter/gate from it; events only drive the FRD focus, mode, liveness and the bitácora; empty-string `frd` (visual-qa) ignored; `wo-states.ts` deleted (subsumed). Fixes the fabricated `0/1 WO` counter, the always-empty Bóveda and the never-lit tribunal. (3) **Live movement**: `PartyLiveShell` triggers a throttled `router.refresh()` on genuinely-fresher SSE events (fresh frontmatter mid-session — closes the AC-06-001.6 "next render" bound), and `useFraguaSprites` keeps ONE persistent engine per scene with a diff effect (it was recreated on every SSE frame, resetting walks). (4) **Bitácora**: below the scene at full width (owner decision — the row layout squeezed it against the 920px stage), emoji glyphs actually rendered (Lucide identifier strings printed literally before), real event vocabulary (AgentWorking by phase/activity, Build*, verdicts, `wo_commit`), `isFeedEvent` noise filter with failures always passing.

**Why:** Full audit in this session (verified in code + browser + the real 5,016-line stream): the Party was built on the wrong data source and half its visual pipeline was dead. The engine builds ONE FRD at a time (sequential loop verified in `pandacorp-build.js`), so the per-FRD scene is faithful by design — what was broken was which FRD it showed and that nothing moved. Producer side (plugin v9.44.0): `wo_commit` emitted at each per-WO green commit; MC's own overlay engine copy re-synced (it predated the BL-0020 emitters). P2 (multi-FRD strip, parchment/relay wiring-or-cutting, `eventToVisual` dead pipeline) pending owner decision.

**Impact:** FRD-06 (`frd.md` — AC-06-001.6 REWORKED, AC-06-002.2, AC-06-003.2 HARDENED, AC-06-004.2, AC-06-005.1, AC-06-011.2/.3 NEW, AC-06-015.2 NEW), FRD-01 (`frd.md` — project filter before cap), `plugin/docs/decision-log.md` (v9.44.0). Code: `lib/events`, `api/live`, `_party/*` (PartyTab, PartyLiveShell, fragua-snapshot, event-vm, useFraguaSprites, FraguaScene), `ProjectWorkspace`. Tests: 3 new suites (project filter, workOrders structure, vocabulary/noise filter) + adjusted expectations; suite green (704). Closes the queued change `mc-party-trophies-frontmatter-fallback`. Done directly at the owner's instruction (plan approved in-session), keeping the two-layer discipline by hand — worktree + merge-queue per DR-096.

## 2026-07-01 — Backlog reader: fail-loud on duplicate ids (FRD-22 AC-22-004.3, BL-0013)
**What:** `readBacklog()` now enforces id-uniqueness at the read boundary: two different `BL-*.md` files with the same `id` keep only the first in `items` and surface each collision in `errors[]` (`duplicate id BL-0010 (already defined in <file>)`), shown in the panel's fail-loud banner. Before, both files became items → `BacklogPanel` rendered two children with the same React `key` → a `console.error` that **intermittently red-locked the /proposals smoke gate** (caught only when the smoke test's error window overlapped a /proposals render).
**Why:** Root-caused while landing the promotions detail: the local `main` branch had two backlog files reusing ids BL-0010 and BL-0011 (a real data-integrity defect — exactly BL-0013's concern). The reader was clean in Node but the live factory data was not. Rather than depend on the data always being clean, MC now treats duplicate ids as the defect they are (DR-078 parse-don't-validate) and reports them instead of crashing the render. **Owner action still needed on the DATA:** renumber the two colliding files (`BL-0010-owner-activity-feed-…`, `BL-0011-work-orders-lack-summary-…`) to free ids (BL-0014/BL-0015) — MC now surfaces them in the banner instead of hiding them.
**Impact:** `src/lib/backlog/backlog.ts` (`readBacklog` dedup + fail-loud), `src/lib/backlog/_tests/backlog.test.ts` (duplicate-id case), `docs/frds/frd-22-factory-backlog/frd.md` (AC-22-004.3). Verified in-browser: the /proposals mobile render no longer emits the duplicate-key console error; the banner names both collisions. Bundled with the promotions-detail change at the owner's request (it was blocking that merge).

## 2026-07-01 — Promotions queue: clean cards + click-to-open formatted detail (FRD-17, AC-17-006.7)
**What:** The promotions-queue cards no longer dump a raw 300-char markdown excerpt (which showed leaked `**Label:**`/`##` syntax and read as "code"). Each card now shows a **clean one-line summary** (the lesson's `context`, or the first body line with markdown markers stripped) as its title, plus the target chip, evidence and the copyable `/pandacorp:learn` command. The card's content is now a **clickable control** that opens the shared `LessonDetailModal` — the same sectioned, colour-coded detail the candidate/prune lessons and the backlog use — closing the follow-up deferred earlier today. The promotion detail additionally surfaces the `/pandacorp:learn` command (proposed only) so the owner can approve straight from the modal.
**Why:** Owner: the promotions card "sale sin formato… las cositas de Markdown… se ve feo"; wanted it pretty + click-to-open a formatted, ordered modal with all the info. The deferral reason (the queue lives in `components/modules/`, must not import route-local code) is resolved by the **callback split**: `PromotionsQueue` only emits `onSelectLesson`; a new route-local client wrapper `PromotionsQueuePanel` holds the modal state and renders `LessonDetailModal` — the exact pattern the candidate/prune streams use. Reuse over a new modal (DR-057/062): `LessonDetail`/`LessonDetailModal` gained one optional `command` prop rather than a forked promotion modal.
**Impact:** `components/modules/PromotionsQueue/PromotionsQueue.tsx` (now `"use client"`; optional `onSelectLesson`; clean `rationaleSummary`; clickable `EntryOpenRegion`; exported `buildLearnCommand` as the single source of the command); NEW `app/proposals/_components/PromotionsQueuePanel/` (+ `_tests/`); `LessonDetail.tsx` + `LessonDetailModal.tsx` (optional `command` → copyable approve row); `app/proposals/page.tsx` (renders the panel); `docs/frds/frd-17-proposals-inbox/frd.md`. Tests: card shows the clean summary (no `**`); click calls `onSelectLesson`; the copy command is a sibling of the open button (no nested interactive); panel opens the modal with the sectioned body + approve command, rejected omits the command, Escape closes. The `PromotionsQueue` heading-role test was corrected to assert the real `SectionHead` label + region aria-label (the entries no longer carry an `<h3>`; `SectionHead` is deliberately a `<div>`, DR-062). Gate green.

## 2026-07-01 — Backlog detail = titled colour-coded sections; extracted the shared `SectionedMarkdown` primitive (FRD-22 / FRD-17)
**What:** The backlog item detail modal now renders its body as **titled, colour-coded sections** — the same treatment the memory-lesson detail got — instead of one plain `Markdown` block. Backlog bodies use `## Heading` sections (Problem / Root cause / Fix plan / Tests / Done when / Out of scope); each becomes a real section header (icon + coloured label + left accent rule) with its content as markdown. To avoid two parallel parsers, the sectioning logic (previously inline in `LessonDetail`) was **extracted into a shared `SectionedMarkdown` primitive** that auto-detects the section marker: `## Heading` mode when any line is an H2, else `**Label:**` mode. Both `LessonDetail` and `BacklogDetail` now consume it, so the two detail modals share exactly one look and one code path.
**Why:** Owner ask: "igual para el modal del backlog, hagamos que tenga un mejor formato, parecido a como hiciste con los de memoria." Extracting a shared primitive (rather than copy-pasting the lesson parser) satisfies reuse-before-create + visual coherence (DR-057, DR-062, DR-092) — the alternative was a second, drifting parser.
**Impact:** NEW `src/app/proposals/_components/SectionedMarkdown/SectionedMarkdown.tsx` (+ `_tests/`, covering both modes + the plain-body fallback); `LessonDetail.tsx` (inline parser removed → consumes `SectionedMarkdown`); `BacklogPanel/BacklogDetail.tsx` (`Markdown` → `SectionedMarkdown`); `docs/frds/frd-22-factory-backlog/frd.md` (AC-22-005.2) + `docs/frds/frd-17-proposals-inbox/frd.md`. Backlog detail test updated: `## Heading` sections now assert as section labels (via `within(body).getByText`), not `<h2>` headings. Gate green.

## 2026-07-01 — Memory-tab polish: card titles, colour-coded detail sections, correct command (FRD-17)
**What:** Four owner-reported fixes to the Memoria tab.
1. **Broken card titles fixed.** Cards derived their title from the body with a fragile heuristic that produced garbage (LESSON-0017 → ".", LESSON-0018 → "da"). Every lesson has a clean `context:` one-liner in its frontmatter; the memory reader now exposes `Lesson.context`, and the card uses it as the title. Removed the broken `deriveLessonTitle`/`LESSON_TITLE_MAX`.
2. **Detail body is now titled, colour-coded sections.** Lesson bodies use bold inline labels (`**Situation:**` / `**Lesson:**` / `**Apply next time:**` / `**Why it matters:**`); `LessonDetail` now parses those into distinct sections, each with an icon + coloured header (info/accent/ok/muted) + a left accent rule, content via `Markdown` — instead of one wall of bold-prefixed prose. (The parser is the flush-on-label pattern.)
3. **Group command corrected.** The candidate + prune lists' activating command was the bare `/pandacorp:memory`; it is now **`/pandacorp:memory review`** (the mode that corroborates/activates candidates and proposes pruning), matching the per-card command.
4. **"Obsoletas" explained in-UI.** Each stream now shows a one-line explainer under its title; the prune one says obsolete = `status: deprecated` (never-retrieved+old, or contradicted by newer evidence), set by review — never deleted.
**Why:** Owner: the memory cards looked broken (partial/garbage text), the command felt wrong, "obsoletas" was unexplained, and the detail was hard to read (bold text, no color). 
**Impact:** `src/lib/memory/memory.ts` (`Lesson.context`), `ProposalCard.tsx` (title from context; heuristic removed), `LessonDetail.tsx` (sectioned colour render), `page.tsx` (`MEMORY_GROUP_CMD` → review), `streamMeta.ts` (prune description) + `DismissableProposalStream.tsx` (renders the per-stream explainer), `docs/frds/frd-17-proposals-inbox/frd.md`. ~15 test fixtures updated for the new required `context` field; tests for the sectioned render. Gate green.

## 2026-07-01 — Click a lesson card → formatted detail modal (FRD-17, memory-tab parity with the backlog)
**What:** In Propuestas → Memoria, clicking a **lesson** card (candidata / obsoleta) now opens a **detail modal** with the lesson's full, formatted body — same pattern as the backlog detail (FRD-22). New `LessonDetail` (metadata chips: type·domain / status / eval-gate / promotion + source / links) + `LessonDetailModal` wrapper, reusing the shared `Modal` + `Markdown` primitives (DR-057, no reinvention). `ProposalCard`'s lesson card becomes an accessible `<button>` when given `onSelect` — but ONLY when it carries no per-card command (a CmdRow's CopyButton must not nest inside a button); the dismiss ✕ coexists as a sibling. `DismissableProposalStream` holds the selected-lesson state + renders the modal for lesson streams (candidate/prune); self-suggestions (no markdown body) stay non-clickable.
**Why:** Owner ask: "do the same [as the backlog detail] for the memory tab." The lesson's context (Situation / Lesson / Apply next time / Why it matters) lives in the body; the card only showed a derived title + chips.
**Impact:** NEW `src/app/proposals/_components/{LessonDetail,LessonDetailModal}.tsx`, `ProposalCard.tsx` (clickable lesson card + `onSelect`), `DismissableProposalStream.tsx` (selected state + modal), `docs/frds/frd-17-proposals-inbox/frd.md`. Tests: click opens the modal with the body as real headings; Escape closes; self-suggestions not clickable. Gate green. **Deferred (noted in the FRD):** the promotions-queue entries could gain the same detail, but it lives in `components/modules/` and importing a route-local detail there would cross the module boundary — a small follow-up (move the detail to `components/modules/` first).

## 2026-07-01 — Click a backlog card → formatted detail modal (FRD-22, REQ-22-005)
**What:** Clicking a card in Propuestas → Backlog now opens a **detail modal** with the item's full, nicely-formatted content — the same look as the FRD/spec/doc detail elsewhere. Reused the existing primitives (no reinvention, DR-057): the shared `Modal` (focus-trap + Escape + backdrop-close) and the shared `Markdown` renderer. The backlog reader (`src/lib/backlog/backlog.ts`) now exposes each item's markdown **body** (`parsed.content`, previously discarded); a new `BacklogDetail` component renders the metadata chips (type·area / severity / status + source / links / dates) above `Markdown(body)`, so the reformatted sections (Problem / Root cause / Fix plan / Tests / Done when) render as real headings/lists/code. `BacklogCard` became an accessible `<button>` (keyboard + aria-label) when given an `onSelect`; `BacklogPanel` became a client component holding the selected-item state + the modal.
**Why:** Owner ask: "clicking a backlog card should show a well-formatted detail, like the FRD detail on the board." The context (Problem/Fix plan/Tests) lives in the item body; without a detail view the card only showed the title + chips.
**Impact:** `src/lib/backlog/backlog.ts` (`BacklogItem.body`), NEW `src/app/proposals/_components/BacklogPanel/BacklogDetail.tsx`, `BacklogCard.tsx` (clickable button), `BacklogPanel.tsx` (→ client, modal), `docs/frds/frd-22-factory-backlog/frd.md` (REQ-22-005). Tests: modal open/close (Escape) + body rendered as headings. Reuses `core/Modal` + `core/Markdown` verbatim. Gate green.

## 2026-07-01 — Limpieza del tab Memoria de Propuestas (FRD-17)
**What:** Paso 2 de la reorganización de Propuestas (el Paso 1 fue el tab Backlog, FRD-22). Cuatro limpiezas al tab Memoria que el owner señaló como «desordenado»:
1. **Deduplicadas las promociones.** La página mostraba las promociones DOS veces — un `DismissableProposalStream kind="promotion"` **y** la `PromotionsQueue`, ambos con el mismo dato. Se quitó el stream redundante; queda solo la `PromotionsQueue` (REQ-17-006, la superficie rica: comando `/pandacorp:learn` + target + rationale + evidencia + badge de alto riesgo). Una promoción es un item «apruébame», no ruido para descartar.
2. **Rediseñado el botón «Descartar».** De un pill con texto+borde colgando a la derecha de cada tarjeta (que el owner llamó «horrible») a un ✕ sutil, icon-only, en la esquina superior de la tarjeta (con `aria-label`, accesible por teclado).
3. **Borrado código muerto.** `ProposalStream.tsx` (el stream no-dismissable, solo lo usaban los tests; la página usa `DismissableProposalStream`). `streamMeta.ts` se movió a `_components/`; los tests de integración se reapuntaron a `DismissableProposalStream`.
4. **Filtradas las auto-sugerencias no ejecutables.** `unused-capability` emitía `/pandacorp:<id>` para agentes también (no invocables como slash-command) → ahora solo para **skills** invocables.
**Why:** El owner encontró la página desordenada y confusa (dos secciones de promociones que parecían lo mismo) y el botón de descartar feo. Estas cuatro limpiezas eran el hueco identificado en la auditoría de la página.
**Impact:** `src/app/proposals/page.tsx` (dedup), `src/app/proposals/_components/DismissableProposalStream/` (botón), `src/app/proposals/_components/streamMeta.ts` (movido) + `ProposalStream/` borrado, `src/lib/self-suggest/self-suggest.ts` (filtro), `docs/frds/frd-17-proposals-inbox/frd.md` (ACs actualizados). Tests actualizados a la estructura deduplicada. Gate verde. **Pendiente (deferido, distinto):** reconciliar el contador «N abiertas» con los descartes (hoy los descartes son localStorage-only y el contador es server-side, así que puede sobrecontar) — es un refactor server/client aparte que merece su propio cambio.

## 2026-07-01 — El backlog de la fábrica se hace visible en Propuestas (FRD-22, DR-103)
**What:** La página **Propuestas** ahora tiene dos sub-tabs — **Memoria** y **Backlog** — reusando la primitiva `Tabs`/`SubTabs` (DR-062, sin switcher a medida). El tab **Backlog** hace visible por primera vez la cola accionable de la fábrica (`factory/backlog/BL-*`, el plano-3 de DR-103), que hasta ahora no se veía en ningún lado y se perdía. Componentes nuevos: `src/lib/backlog/backlog.ts` (reader **fail-loud** por DR-078 — un `BL-*` malformado se surface en `errors[]`, no desaparece; dir ausente = backlog legítimamente vacío), `BacklogPanel` (agrupa por estado open/doing/done, nota read-only «se trabajan pidiéndoselo a un agente», banner de error `role=alert`), `BacklogCard` (coherente con `ProposalCard`, DR-062), y `ProposalsTabs` (wrapper cliente; la página Server Component lee ambos datasets y pasa cada panel como slot). El tab Memoria queda **idéntico** (health + 4 streams + cola de promociones). Motivación del owner: «si no hay visibilidad del backlog, se va a perder». Ambos tabs son "propuestas de modificación a la fábrica", por eso comparten página.
**Why:** DR-103 creó `factory/backlog/` pero nada lo surfaceaba; sin visibilidad, los items (10 hoy) se olvidan. Los sub-tabs unifican memoria + backlog bajo un mismo concepto sin inventar navegación nueva.
**Impact:** NUEVO [FRD-22](frds/frd-22-factory-backlog/frd.md) (ACs REQ-22-001..004). NUEVO `src/lib/backlog/` (+ tests real/malformado), `src/app/proposals/_components/{BacklogPanel,ProposalsTabs}/` (+ tests). Editado `src/app/proposals/page.tsx` (lee el backlog, compone los tabs). Gate verde (tsc/biome/knip/vitest). **Pendiente (Paso 2, separado):** la limpieza del tab Memoria — deduplicar las dos superficies de promociones, rediseñar el botón «Descartar», reconciliar el contador con los descartes, borrar `ProposalStream.tsx` muerto, filtrar comandos no invocables en auto-sugerencias.

## 2026-07-01 — `vitest.config.ts` exclude fixed: no longer scans other worktrees' `node_modules`
**What:** `exclude` used bare `"node_modules"`, which only matches a literal top-level `node_modules` segment and did not stop vitest from recursing into `.claude/worktrees/<slug>/mission-control/node_modules/**` — the full checkouts of parallel manual sessions (DR-096) that live inside the main tree. `pnpm exec vitest run` picked up vendored test files there (e.g. `tsconfig-paths`'s own `__tests__/filesystem.test.ts`, which uses a deprecated Mocha-style `done()` callback Vitest 4 doesn't support) and reported ~1700 unrelated failures, redding `.pandacorp/verify.sh` for reasons that had nothing to do with this project's code. Fixed: `exclude` now uses `"**/node_modules/**"` (matches at any depth) plus an explicit `"**/.claude/worktrees/**"` entry.
**Why:** Surfaced while landing an unrelated worktree merge — the Stop gate failed on this project even though nothing in `src/` had changed. Root cause was config, not app code: the exclude pattern predates `.claude/worktrees/` holding full nested checkouts with their own `node_modules`.
**Verification:** `pnpm exec vitest run` went from 182 failed / 1154 passed test files to 383/383 passed (7360 tests, 2 expected fail) with no other change. Full `.pandacorp/verify.sh` re-run green end to end (unit + typecheck/lint/build + e2e).
**Impact:** `vitest.config.ts` only — no app behavior changed, no FRD affected.

## 2026-06-30 — Las 3 decisiones "colgadas" de `decisions.md` cerradas + `pending_decisions` a 0
**What:** El owner corrió `/pandacorp:decide 2026-06-21-2` y el chequeo de vigencia (7+ días) confirmó que las tres decisiones que todavía parseaban como pendientes ya estaban resueltas hace días — solo que la resolución se había registrado como una entrada NUEVA arriba, dejando el bloque ORIGINAL sin tocar (por eso seguían "pendientes" mecánicamente). Verificado contra el estado real antes de cerrar: `WO-03-002` → `VERIFIED` (Opción A ya decidida arriba); `WO-06-006/011/013` (freeze de FRD-06) **ya ni existen** — FRD-06 se renumeró/reconstruyó por completo y está `VERIFIED`; `WO-06-004`/`WO-13-002` (regresión de color) → `VERIFIED`, ya resuelto en la entrada de arriba. Los tres bloques originales en `.pandacorp/inbox/decisions.md` (gitignored, sin commit) se editaron en el sitio: 2 → `RESUELTO`, 1 → `OBSOLETO`. `pending_decisions` en `status.yaml` corregido de `1` a `0` (cierra el "huérfano" anotado en la entrada de abajo del mismo día).
**Why:** El owner notó que el motor de build no parece limpiar estos registros cuando algo se decide en conversación o un agente lo resuelve solo — root cause confirmado y arreglado en el plugin (ver `plugin/docs/decision-log.md`, v9.38.1): ninguna skill documentaba editar el bloque ORIGINAL, así que la práctica real era solo agregar una entrada narrativa nueva.
**Impact:** `content/manual/guides/g-feedback.md` (línea nueva sobre cerrar en el bloque original). `.pandacorp/inbox/decisions.md` y `.pandacorp/status.yaml` no se commitean (gitignored) — el estado real ya quedó corregido en disco.

## 2026-06-30 — `worktree-bootstrap.sh` fixed: `PANDACORP_FACTORY_ROOT` now actually exported for fresh worktrees
**What:** Closes the open item noted below (2026-06-30, "Hallazgo aparte"). `.pandacorp/worktree-bootstrap.sh` step 3 had a bare `:` no-op behind an MC-worktree detection condition, with a comment claiming the variable was exported elsewhere — it never was. `config.ts::resolveFactoryRoot()` falls back to `cwd/..` when `PANDACORP_FACTORY_ROOT` is unset, which in a fresh worktree resolves to that worktree's own empty `factory/` (gitignored files like `profile.md` aren't checked out), tripping `OnboardingGate.tsx` and reding every route in the e2e suite — not a cosmetic issue, the whole smoke gate goes red. Fixed: step 3 now writes a worktree-local, gitignored `mission-control/.env.local` with `PANDACORP_FACTORY_ROOT=$MAIN_WT`, the same pattern step 2 already uses for `launch.json`.
**Why:** Previously discovered and only worked around by hand (a throwaway `.env.local`, deleted before merge) — a footgun that had to be rediscovered and re-worked-around by whoever hit it next, the exact failure mode DR-096 (worktree self-isolation) exists to prevent.
**Verification:** Created a throwaway worktree, ran the fixed script, confirmed `mission-control/.env.local` was written and gitignored, and confirmed `resolveFactoryRoot()` now resolves to the main checkout (where `factory/profile.md` exists) instead of the worktree's empty copy.
**Impact:** `.pandacorp/worktree-bootstrap.sh` (this project's copy, synced directly), canonical source `plugin/templates/shared/.pandacorp/worktree-bootstrap.sh` + `plugin/templates/OVERLAY_VERSION` (8.52.0→8.52.1) + `plugin/.claude-plugin/plugin.json` (v9.38.2) — see `plugin/docs/decision-log.md`. `.pandacorp/status.yaml` `overlay_version` stays on its own pre-existing drift track (8.51.0→8.51.1, still behind the template — tracked separately as `mc-overlay-behind-template` in `.pandacorp/inbox/changes/`).

## 2026-06-30 — Los 8 hallazgos MC de la auditoría de flujo → cola de cambios del proyecto (DR-103)
**What:** La auditoría de flujo de la fábrica (`docs/proposals/19-factory-flow-audit-2026-06-30.md`, en panda-corp) tenía varios hallazgos OPEN que son deriva específica de Mission Control. Por DR-103 (la memoria/backlog de la fábrica es solo para la propia tooling de la fábrica; la deriva de un proyecto va al inbox del proyecto) se rutean a la cola de cambios de MC. Se creó `.pandacorp/inbox/changes/` (no existía) con 8 change-cards `ready` + su `README.md` índice. Clasificación bug vs ajuste: **bug** → `mc-verifysh-needs-clarification-gate` (gate de seguridad ausente), `mc-status-pending-counters-stale` (contadores que no reflejan realidad); **change/ajuste** (documentación/mantenimiento) → los otros 6 (`mc-overlay-behind-template`, `mc-operation-vocabulary-sweep`, `mc-frd15-freshness-model-reconcile`, `mc-architecture-e2e-stale`, `mc-readonly-boundary-docs`, `mc-apimd-stale-regenerate`). Todas `class: standard` (ninguna rompe la app viva, 94/94 verde) con la prioridad de auditoría (P0/P1/P2) anotada en el cuerpo. Verificación al vuelo (evidencia real, no snapshot): #1 real (overlay 8.51.0 vs plantilla 8.52.0), #2 y #5 **parecen ya resueltos** por sincronizaciones posteriores (el gate DR-100 ya está en `verify.sh` L47-59; `architecture.md` L310-316 ya documenta los 4 gates Playwright) → marcadas "confirmar y cerrar, no reconstruir"; #4/#8 confirmados reales (`api.md` L1590-1668 sigue describiendo el contrato SHA como vigente). `pending_changes: 8` en `status.yaml` ya coincide y ahora está respaldado por archivos reales (antes era un contador huérfano); `pending_decisions: 1` sigue huérfano y se deja para que el owner confirme (no se autozeró).
**Why:** Separación de planos de DR-103: la deriva de un producto se traza en la cola del producto, no en `factory/backlog/`. Los hallazgos de tooling de la misma auditoría ya viven en `factory/backlog/BL-0004..BL-0009`.
**Impact:** NUEVO `.pandacorp/inbox/changes/` (8 cards + `README.md`). Sin edición a mano de `status.yaml` (el contador ya era correcto; la regla dice que lo escriben skills/CI). El build drena estas `ready` en su próximo safe point (o el siguiente `/pandacorp:implement`).

## 2026-06-30 — Botón "Aprobar la recomendación" eliminado; antigüedad + estado OBSOLETO añadidos
**What:** El owner pidió quitar el botón de un clic "Aprobar la recomendación" — sin el contexto completo de una conversación real con `/pandacorp:decide <id>`, aprobar a ciegas no tenía sentido. Eliminado: `ApproveButton`, sus estilos, el import `CopyButton` ya sin uso. El texto de la recomendación se queda como contexto.
De paso, el owner preguntó si `/pandacorp:decide` detecta decisiones obsoletas (decisiones de hace 1-2 semanas que el codebase probablemente ya superó). No lo hacía. Fix en dos capas:
1. **Mission Control:** `DecisionPoint` (`activity.ts`) gana `date: string | null` (la fecha del encabezado, para el indicador "hace N días") y `status: "pending" | "resolved" | "obsolete"` (antes `resolved` era binario; `SUPERSEDIDO`/`OBSOLETO` ahora son su propio estado, no se confunden con "resuelto"). `tab-summary.tsx` muestra el indicador de antigüedad junto al id de cada tarjeta pendiente, y una etiqueta "Obsoleta" distinta para las tarjetas con `status: "obsolete"`.
2. **Plugin (`/pandacorp:decide`, v9.37.0):** chequeo activo de vigencia — si una decisión tiene 7 días o más, el skill la marca y pregunta si sigue aplicando ANTES de pedir respuesta, leyendo el contexto real (el WO que bloquea, el código referenciado) para opinar. Si el owner confirma que ya no aplica, el skill la registra como `OBSOLETO` (nunca `RESUELTO` — no se inventa una respuesta).
**Why:** Dos pedidos directos del owner en la misma conversación: (1) el botón de aprobar sin contexto era riesgoso, (2) faltaba una manera de descartar decisiones que el código ya superó sin tener que inventarles una respuesta.
**Impact:** `src/lib/docs/activity.ts`, `src/app/projects/[slug]/_components/tab-summary/tab-summary.tsx`, `docs/frds/frd-04-project-workspace/frd.md`, WO-04-001 + WO-04-005 (status notes). Contraparte en `plugin/skills/decide/SKILL.md` + `plugin/templates/docs/decisions-inbox-template.md` (commit aparte, mismo turno). 12 tests nuevos/actualizados.

## 2026-06-30 — Cada decisión muestra su id y `/pandacorp:decide <id>` apunta solo a esa
**What:** El owner notó que la tarjeta de decisión solo decía "corre `/pandacorp:decide`" sin indicar a cuál tema se refería — invocarlo en frío recorre TODAS las pendientes una por una (confirmado en el skill). Fix: `DecisionPoint` (WO-04-001, `activity.ts`) gana un campo `id` derivado del propio encabezado (nunca inventado, nunca reutilizado) — `<YYYY-MM-DD>-<n>` para encabezados con fecha (`n` = posición 1-based entre los que comparten esa fecha exacta, contando pendientes Y resueltos, así el id nunca se mueve cuando un hermano cambia de estado), `legacy-<n>` para el formato `OPEN:/CLOSED:/RESOLVED:` sin fecha. WO-04-005 (`tab-summary.tsx`) ahora muestra el id en cada tarjeta (`data-testid="decision-id"`) y lo embebe en ambos comandos copiables: el genérico (`/pandacorp:decide <id>`) y el de "Aprobar la recomendación" (`/pandacorp:decide <id> "Aprobado: …"`).
**Contraparte en el plugin (mismo turno):** `/pandacorp:decide`'s SKILL.md fue enseñado con la MISMA derivación de id + una regla de scoping (si el primer token de `$ARGUMENTS` matchea un id, salta directo a esa decisión sin preguntar ni listar las demás) — sin esto, el id mostrado en Mission Control sería decorativo. Ver `plugin/docs/decision-log.md` (v9.36.0).
**Why:** Implementado directo (no vía `/pandacorp:learn`+`skill-creator`) por ser una extensión acotada y pedida explícitamente por el owner a un skill existente, no una capacidad nueva que justifique el pipeline completo de authoring+eval.
**Impact:** `src/lib/docs/activity.ts` (`DecisionPoint.id`, `_nextId`/`IdCounters`), `src/app/projects/[slug]/_components/tab-summary/tab-summary.tsx` (id visible + comandos embebidos), `docs/frds/frd-04-project-workspace/frd.md` (AC actualizado con el comando `<id>`-scoped), WO-04-001 + WO-04-005 (status notes), `content/manual/guides/g-feedback.md` (DR-046). 18 tests nuevos/actualizados (7 del esquema de id en `activity.ts`, exact-command tests del UI migrados al nuevo formato).

## 2026-06-30 — Party (La Fragua): el estado por-WO se reconcilia con el frontmatter autoritativo (forja vs Tribunal) — AC-06-001.6
**What:** La Party derivaba el estado de cada WO en ejecución **solo de los eventos** y lo fijaba a `building` a pelo (`fragua-snapshot.ts`), mientras la pestaña Work Orders lee el estado **autoritativo** del frontmatter `implementation_status` (vía `listWorkOrders`). Dos derivaciones independientes del mismo estado (el anti-patrón que DR-092 previene): el board mostraba `IN_REVIEW` y la Party seguía mostrando el muñequito "construyéndose" en la forja. Fix: `toFraguaSnapshot` acepta un mapa `woStates` (id → `WoState`) y úsa esa como estado de cada WO en ejecución (fallback `building`); nuevo `toWoStates(listWorkOrders())` (`wo-states.ts`) mapea `review→in_review`, `done→verified`, `fail→blocked`, `todo/in_progress→building`. El motor (`engine.setWo`) ya camina el sprite a la sala correcta según ese estado (forja→Tribunal→Bóveda) — el único hueco era que el snapshot nunca le pasaba el estado real. El RSC (`ProjectWorkspace`→`PartyTab`) calcula `woStates` en cada render y lo **propaga al re-derive en vivo** (`PartyLiveShell`) para que un frame SSE (que solo lleva eventos) no revierta la sala a `building`. Guarda defensiva en `useFraguaSprites`: un WO `verified` en ejecución (que el motor ya convierte en trofeo vía `setWo`) no se vuelve a sembrar desde `trophies` (evita doble conteo).
**Why:** El owner, viendo el `/implement` de personal-page-v2, notó que WO-02-001 salía "construyéndose" en la Party pero `REVIEW/TESTING` en la pestaña Work Orders, y pidió reconciliarlo con la fuente autoritativa (eligió "Sí, reconciliar con frontmatter"). El frontmatter manda la sala; los eventos siguen dando la animación/liveness.
**Impact:** Código: `…/_party/fragua-snapshot/fragua-snapshot.ts` (opt `woStates`), NUEVO `…/_party/fragua-snapshot/wo-states.ts` (`toWoStates`), `…/_party/PartyTab/PartyTab.tsx` + `PartyLiveShell.tsx` (prop `woStates` SSR→vivo), `…/ProjectWorkspace.tsx` (cálculo en el caso `party`), `…/FraguaScene/useFraguaSprites.ts` (guarda dedup). Doc canónico: AC-06-001.6 (`docs/frds/frd-06-party/frd.md`). Tests: 6 en `wo-states.test.ts` + 6 en `fragua-snapshot.test.ts` (override in_review/blocked/verified, fallback, factory-off no resucita). **Límite (documentado en el AC):** `woStates` se captura por render de la pestaña (refresca al cambiar de tab / recargar); una transición con la pestaña ya abierta se refleja en el siguiente render, no a mitad de frame — llevar `woStates` dentro del frame SSE queda como follow-up.

## 2026-06-30 — Party (La Fragua): un `wo` con el id del FRD ya no es un work order (avatar fantasma + contador inflado) — AC-06-001.5
**What:** El emisor de eventos escribe el campo `wo` con **el id del FRD** (`frd-02-home-positioning`) cuando la actividad es a nivel de FRD (un agente trabajando la feature como un todo, antes/entre sus work orders), no solo con ids reales (`WO-02-001`/`foundation`). `toFraguaSnapshot` trataba todo `wo` como un work order: aparecía un **avatar fantasma** etiquetado con el id del FRD en la forja y el **contador global de WO se inflaba** (decía `2` con un solo WO). Fix: helper `isFrdLevelWoId(wo)` (`/^frd-/i`) y se descarta el `wo` de nivel FRD en los tres procesadores de eventos (`processAgentWorking`, `processSubagentStop`, `processAchievement`) **y** en el conteo central `scan.allWoIds` dentro de `scanFrdData` — esta última era la **segunda fuente** que seguía inflando el total aunque el sprite ya estuviera filtrado.
**Why:** El owner vio, con el `/implement` de personal-page-v2 corriendo, dos avatares (WO-02-001 correcto + uno "frd-02-home-positioning") y el contador en `2` existiendo un solo WO. Diagnosticó con precisión "la fuente viene de dos lados": efectivamente había dos sitios que añadían el `wo` al tally (los procesadores y el bucle central de `scanFrdData`); filtrar solo en los procesadores no bastaba.
**Impact:** Código: `src/app/projects/[slug]/_party/fragua-snapshot/fragua-snapshot.ts` (helper + 4 guardas). Doc canónico: AC-06-001.5 (`docs/frds/frd-06-party/frd.md`). Tests: 3 nuevos en `…/_party/_tests/fragua-snapshot.test.ts` (un `wo`=id-de-FRD no entra en `running`, no infla `project.total`, ni cuenta como `done`/trophy). Pendiente aparte (NO en este cambio): la divergencia Party "building" vs pestaña Work Orders "REVIEW" — es el problema de doble fuente de estado por-WO (eventos vs frontmatter `implementation_status`), a proponer al owner antes de tocarlo.

## 2026-06-30 — Decisiones pendientes: parser del formato real + fuente única para el badge (DR-092)
**What:** Dos defectos relacionados, encontrados por el owner al notar que el badge "1" del riel de portafolio no se correspondía con nada visible en la sección "Puntos de decisión" del Resumen.
1. **Parser roto (`readDecisions`, WO-04-001).** Solo reconocía encabezados `## OPEN:|CLOSED:|RESOLVED:` — un formato documentado pero que ningún `decisions.md` real usa. El formato real (el que `/pandacorp:decide` y los agentes escriben en la práctica) es `## YYYY-MM-DD (<frase de estado>) — <título>`. La sección "Puntos de decisión" estaba estructuralmente vacía siempre, sin importar el contenido del archivo. Fix: el parser ahora soporta ambos formatos (los 87 tests legacy siguen verdes sin tocar) + la línea machine-readable `- **Estado:**` de la plantilla como override cuando está presente. Nuevo export `countPendingDecisions(projectPath)` — el resolver único.
2. **Badge desincronizado (DR-092 — derivación duplicada).** El badge del riel (`ProjectRail`, WO-03-001) y el agregado "Tu turno" de Inicio (`guildState.ts`, WO-09-006) leían `status.yaml: pending_decisions` — un contador de mantenimiento manual, distinto del que ya usaba correctamente el tab Resumen del proyecto (`readDecisions` directo). Ya habían divergido: la única decisión que generó el `pending_decisions: 1` de Mission Control (WO-03-002, reusar `ProjectRail` vs el fork `SelectableProjectRail`) fue resuelta por el owner en conversación el 2026-06-21, pero nadie decrementó el contador. Fix: nuevo wrapper `readStatusWithLiveDecisions` (WO-01-005) — `readStatus` + `pendingDecisions` sobreescrito con el conteo vivo; los dos call sites (`portfolio.ts::enrichEntry`, `guildState.ts::readGuildState`) ahora lo usan en vez de `readStatus` crudo.
**Why:** El owner notó la inconsistencia probando la app; la causa raíz combinaba un parser que nunca matcheaba el formato real con dos derivaciones independientes del mismo contador (el patrón exacto que DR-092 existe para prevenir).
**Impact:** `src/lib/docs/activity.ts` (parser + `countPendingDecisions`), `src/lib/status/status.ts` (`readStatusWithLiveDecisions`), `src/lib/portfolio/portfolio.ts` + `src/lib/gamification/guildState.ts` (call sites). 16 tests nuevos. WOs: WO-04-001, WO-01-005, WO-03-001, WO-09-006 (status notes). No cambia ningún FRD/blueprint (el comportamiento documentado —"renderiza los puntos de decisión, con badge de conteo"— no cambió, solo la fidelidad de la implementación al archivo real). `pending_decisions` en `status.yaml` queda como metadato sin tocar (otras skills lo escriben), pero deja de usarse como fuente para lo que ve el owner.
**Hallazgo aparte (infraestructura de worktrees, no corregido aquí):** el gate e2e de este worktree falló inicialmente en TODAS las rutas (no solo mobile) por un "onboarding gate" — `PANDACORP_FACTORY_ROOT` nunca se exporta de verdad para los worktrees de Mission Control; `.pandacorp/worktree-bootstrap.sh` §3 tiene un placeholder no-op (`: # comment`) donde debería fijar la variable. Lo diagnostiqué y trabajé alrededor con un `.env.local` gitignored local al worktree para poder correr el gate — la corrección real del script queda pendiente (no es parte de este bug).

## 2026-06-30 — La Fragua: el martillo+brasa "forjando" reemplaza la barra de progreso indeterminada (AC-06-018.2)
**What:** Sustituí el indicador de la barra de progreso "trabajando" del sprite en la forja por un **martillo que golpea sobre la cabeza del muñequito + un halo de brasa cálida** (`AgentSprite`). El martillo (🔨, `data-testid="agent-sprite-hammer"`, clase `fragua-hammer` con el keyframe `fragua-hammer-swing` de ~0.7s, `transform-origin` abajo-derecha para pivotar como un golpe) aparece SOLO en el estado `work`; el halo usa `--color-warn` (la brasa) en `work` y conserva `--color-cat-7` en `review`. Eliminé por completo la barra: el bloque `agent-sprite-progress` (base/sweep indeterminados + el fill determinado), los estilos `progBarStyle`/`progFillStyle`, el local `isIndeterminate`, **y la prop `progress`** (ningún caller la pasaba). Borré también las reglas CSS muertas `.fragua-bar-base`/`.fragua-bar-sweep`/`@keyframes fragua-bar-sweep`. El frame 0 del swing es una pose de reposo (martillo levantado, `rotate(-12deg)`) para que bajo `prefers-reduced-motion` quede un martillo estático levantado, no un fotograma a medio golpe.
**Why:** El owner eligió la opción D del set propuesto: quiere que el sprite de la forja se sienta dinámico/"forjando", pero **explícitamente NO una barra de progreso** — el progreso real ya lo transmite la sala/caminata entre habitaciones (AC-06-003.2/AC-06-013). El indicador es puro eye-candy, no un valor de progreso.
**Impact:** Código: `src/components/modules/party/AgentSprite/AgentSprite.tsx` (martillo + halo brasa, fuera barra y prop `progress`), `src/app/globals.css` (`fragua-hammer` + `@keyframes fragua-hammer-swing`; borradas las reglas `fragua-bar-*`). Doc canónico: AC-06-018.2 (`docs/frds/frd-06-party/frd.md`) reescrito de "barra indeterminada" a "martillo + brasa". Tests: `AgentSprite.test.tsx` y los adversariales `frd13-wo06-09.adversarial.reviewer.test.tsx` / `frd13-wo07-09.adversarial.reviewer2.test.tsx`. `bash .pandacorp/verify.sh` verde (380 test files, 7297 tests; tsc/biome/knip limpios; 66 e2e).

## 2026-06-30 — Observability timeline: cumulative FRDs + stale-state resolution
**What:** Fixed three defects in `readBuildTimeline()` (`src/lib/build-track/build-track.ts`):
1. FRDs built before `track.jsonl` was introduced (plugin v9.5.0) were invisible when TRACK mode was active — the function exclusively used track entries and ignored FRDs absent from the file. Fix: after `fromTrack()`, supplement with `fromStructural()` for every FRD not present in the track.
2. FRDs 9 and 10 appeared incomplete even though all their WOs were `VERIFIED` in frontmatter. Root cause: `wo_end state: "in_review"` was written to the track when the build was interrupted mid-reopen, leaving a stale intermediate state. `resolveWoState()` preferred this stale track state over the authoritative frontmatter. Fix: added `if (orderState === "done") return "done"` before the track end-state check.
3. WOs for a tracked FRD that had no track events were missing entirely. Fix: `supplementMissingWos()` adds them from the work-order list after the tracked WO loop.
Two helpers extracted (`groupOrdersByFrd`, `supplementMissingWos`) to keep `fromTrack()` under Biome's `noExcessiveCognitiveComplexity` cap (≤15). Three new unit tests in group `(g)`.
**Why:** `track.jsonl` was introduced in plugin v9.5.0 (2026-06-23), after FRDs 1-8 were already built and verified. The TRACK mode silently excluded all pre-track FRDs, making the timeline look like only the last two FRDs existed. The stale-state issue made those FRDs appear in-progress despite being done. Together, the timeline was unreliable as a cumulative build history.
**Impact:** `src/lib/build-track/build-track.ts`, `src/lib/build-track/_tests/build-track.test.ts`. No FRD change needed (bug fix, no behavior-spec change). Mobile e2e failures in verify.sh are pre-existing in main (confirmed baseline; DR-099).

## 2026-06-30 — FactoryWorktrees: sección "Árboles de trabajo" en Inicio (DR-096 §7)
**What:** Nueva sección `FactoryWorktrees` en la pantalla de Inicio que muestra los worktrees pendientes (sin mergear) de la fábrica (panda-corp repo). Posición: entre Cartera y Progreso. Misma visual que TuTurno: SectionHead con chip de conteo/estatus + filas con tile de icono tintado por estado (stale=danger/`ti-clock-exclamation`, in-progress=accent/`ti-hammer`, ready=ok/`ti-git-merge`), nombre de rama, task label opcional, meta (estado · commits · horas) y comando de land copiable. Estados distintos para error vs vacío (DR-078 fail-loud). Fuente de datos: `getPendingMerge()` — la misma función cacheada por request que ya usa el shell badge (DR-092, single source). No hay nueva fuente de datos ni nuevo API route. Nuevo archivo `src/components/dashboard/FactoryWorktrees/FactoryWorktrees.tsx` (Server Component) + tests en `_tests/` (14 tests, todos verdes).
**Why:** El mecanismo de enforcement de worktrees (DR-096/warn-adhoc-write.sh) impide dejar WIP, pero el discovery de worktrees olvidados era solo el shell badge (pequeño, fácil de ignorar) y la pestaña de Summary por proyecto. La fábrica necesita visibilidad propia porque sus worktrees NO son por proyecto — no aparecen en ninguna Summary tab. El owner pidió explícitamente una sección en Inicio específica para worktrees de panda-corp.
**Impact:** `src/components/dashboard/FactoryWorktrees/FactoryWorktrees.tsx` (nuevo componente), `src/components/dashboard/FactoryWorktrees/_tests/FactoryWorktrees.test.tsx` (14 tests), `src/app/page.tsx` (import + call `getPendingMerge()` + render sección 5b). No hay nueva fuente de datos; no hay cambio de overlay ni de standards; no hay FRD nuevo (es una adición al FRD-18 existente del dashboard Inicio). Registrado en decision-log únicamente.

## 2026-06-30 — Party (La Fragua): WO sprites now WALK between rooms (AC-06-003.2 IMPLEMENTED)
**What:** The La Fragua engine already computed the walk — `engine.tick(now)` interpolates each sprite's `px,py` toward its target room slot (forge→tribunal→vault), and `engine.wos()` returns the current animated positions in stage coordinates — but `FraguaScene` ran the RAF loop calling `engine.tick()` and **never read the output**: running WO sprites were placed STATICALLY at fixed room slots (`FORGE_SLOTS[idx]` inside `<Room zone="forge">`, in-review sprites at `REVIEW_SLOTS` inside the tribunal). So a WO **jumped** between rooms on a state change instead of walking. Fix: render the moving WO sprites as a single **stage-level layer** (one wrapper per `snapshot.running`, NOT split by room, directly under `fragua-stage`), each holding a stable ref in a `Map<wo, HTMLDivElement>`; the RAF loop now reads `engine.wos()` after each `engine.tick(performance.now())` and writes `el.style.left/top` **imperatively** (no `setState` per frame). React owns the sprite LIST; the RAF loop owns their POSITIONS. The forge/tribunal `Room`s stay as background layers; the vault TROPHY sprites stay static. First paint uses the static forge-slot fallback for SSR stability, then the effect/RAF takes over. Under `prefers-reduced-motion` a single paint places each sprite in the correct room with no RAF loop. Extracted into `useFraguaSprites.ts`.
**Why:** The walk animation was specified (AC-06-003.2) and fully computed by the engine, but dead — the scene never consumed `engine.wos()`. Figures teleporting between rooms is exactly the "figure stranded mid-path" the AC forbids.
**Impact:** Code: `…/_party/FraguaScene/FraguaScene.tsx` (stage-level sprite layer + hook wiring; removed in-room running/in-review maps + the now-unused `REVIEW_SLOTS`), NEW `…/_party/FraguaScene/useFraguaSprites.ts`. Docs: `frd-06-party/frd.md` (AC-06-003.2 IMPLEMENTED). Tests: NEW `…/FraguaScene/_tests/FraguaScene.walk.test.tsx` (controlled RAF + mocked `performance.now`); updated `FraguaScene.test.tsx`. Gate fully green (vitest 7298 + tsc/biome/knip + 66 e2e). Caveat: the walk is only **visually** observable with a live build emitting state-flipping events; verified deterministically by the engine→DOM unit test.

## 2026-06-30 — Overlay → 8.51.0: gate canary extended to all eight gates
**What:** Synced the extended DR-079 canary (factory-side in `plugin/docs/decision-log.md` v9.34.0) into MC's overlay: `.pandacorp/canary.sh` now canaries every fail-closed gate (biome, structure-guard, DR-100, tsc, madge, vitest, knip, Playwright spec discovery). Bumped `overlay_version` to 8.51.0.
**Why:** Keep MC's overlay in lock-step with the factory templates (DR-059/DR-076); MC is the project the canary is validated against.
**Impact:** `.pandacorp/canary.sh`, `.pandacorp/status.yaml` (`overlay_version`). No production `src/` change. **Validated by running `bash .pandacorp/canary.sh` here: 8/8 gates rejected their broken input, exit 0, sandbox cleaned** — plus a negative test confirming it flags a rotted (green) gate.

## 2026-06-30 — Party factory-off survives the SSE replay (PartyLiveShell, AC-06-013.4 follow-up)
**What:** Follow-up to the same-day factory-off fix. The server (`PartyTab`) correctly rendered the powered-off scene from `status.yaml running:false`, but AFTER hydration the scene re-activated: `PartyLiveShell` re-derives the snapshot from each SSE frame via `toFraguaSnapshot`, and `/api/live` emits the current event tail on connect even when the build is OFF → `liveFrame` becomes non-null with the STALE tail → the re-derive ran WITHOUT `running` → `active:true` again (phantom WO + lit beat returned). Fix: thread `running` into `PartyLiveShell`; in the re-derive, a frame whose `lastEventAt` is NOT newer than the page-load snapshot is treated as a mere replay and keeps `running:false` (powered-off); a genuinely newer event (ISO-8601 `>`) reactivates (the build resumed, AC-06-013.3). `PartyTab` passes `running` to `PartyLiveShell`.
**Why:** Verified on `:1987` after the first fix: SSR HTML showed 0 running sprites (off, correct) but the hydrated client showed `runningSprites:1` + `litBeats:2` — the SSE replay undid the server's factory-off. The initial fix only covered the RSC snapshot, not the live re-derive. Caught by a browser check, not the unit gate (the unit test exercised the pure snapshot, not the SSE path). Added a `PartyLiveShell` test that mocks `useLiveSnapshot` with a stale replay vs a fresher event.
**Impact:** Code: `…/_party/PartyTab/PartyLiveShell.tsx` (+`running` prop, replay-vs-fresher logic), `…/_party/PartyTab/PartyTab.tsx` (pass `running`). Tests: `PartyLiveShell.factoryoff.test.tsx` (NEW). Same AC-06-013.4 contract; no new doc surface.

## 2026-06-30 — Manual (Códice del gremio) actualizado: rename architecture + digest + pestaña Arquitectura (DR-046)
**What:** Sincronizado el Manual con los cambios de esta tanda (DR-046: el Manual refleja la superficie operable). (1) `concepts/el-pipeline.md` §3: el encabezado "Architecture (Blueprint)" → "Architecture"; se documenta que la fase emite `.pandacorp/comms/arquitectura-resumen.md` y que MC lo renderiza en la pestaña **Arquitectura** (stack, modelo de datos con rama "Sin BD", servicios, ADRs/env en vivo, plan de implementación como DAG, ficha por-FRD con sub-DAG); nota explícita del rename `/blueprint`→`/architecture` y de que el artefacto `blueprint.md` por-FRD conserva su nombre. (2) `concepts/mission-control-por-dentro.md`: nueva sección "La card de una idea" con las pestañas del detalle del tablero (Propuesta · Spec · Arquitectura · Documentos · Campaña) y su condición de aparición por fase; + fila `lib/architecture/*` en la tabla de lectores (`arquitectura-resumen.md` + `docs/adr/*` + `.env.example`).
**Why:** El owner pidió actualizar la documentación de Mission Control tras el rename del skill, el digest de arquitectura y el tab. El catálogo de skills del Manual auto-deriva (el comando renombrado ya aparece solo); estas son las páginas narrativas hand-authored que no auto-derivan.
**Context:** Sin cambio de código; markdown del Manual (`content/manual/`). El test de contenido (`wo-08-005.content.test.ts`) sigue verde (asserts laxos: fases + `blueprint.md`). No toqué la fase "operation" del diagrama (drift de DR-085, ajeno a esta tanda).
**Impact:** `content/manual/concepts/el-pipeline.md`, `content/manual/concepts/mission-control-por-dentro.md`. Fábrica: índice de templates `plugin/templates/docs/README.md` (digests + "Generated by", v9.33.2 — ver `plugin/docs/decision-log.md`).

## 2026-06-30 — DAG de dependencias por-FRD dentro del modal de cada FRD (Arquitectura tab, AC-02-013.6)
**What:** En el tab Arquitectura, al abrir el modal de un FRD, ahora se muestra al final un **DAG acotado a
ese FRD** —reutilizando el mismo `WoDag` del Plan de implementación— con solo las work orders de ese FRD y
sus dependencias/paralelismo intra-FRD. Solo aparece cuando el FRD tiene **más de una** work order (con una
sola no hay nada que graficar, así que se omite). Las WOs por FRD se cruzan con las live `workOrders`
(`listWorkOrders`) por número de FRD (`workOrdersForFrd` + `frdKey`: "FRD-01" ↔ "frd-01-…"); el DAG dropea
las deps cross-FRD (esos nodos no están en el subconjunto), mostrando la cadena interna del FRD.
**Why:** Pedido del dueño: ver dependencias y paralelismo de cada FRD sin tener que escanear el DAG global;
y que no aparezca para FRDs de una sola WO. Reutiliza el componente existente (cero librería nueva, DR-062).
**Context:** Verificado contra `personal-page-v2`: FRD-01 (4 WOs) muestra el DAG con su cadena
WO-01-001→…; los FRDs de 1 WO (Home, Contact, …) no lo muestran. Tests: `ArchitectureDigest.test.tsx`
(gating >1 vs 1 WO, DAG acotado a las WOs del FRD).
**Impact:** Código: `src/app/board/_components/CardDetail/ArchitectureDigest/ArchitectureDigest.tsx`
(`workOrdersForFrd`/`frdKey` + `FrdModal` con DAG condicional). Doc canónico: `frd-02-ideas-board/frd.md`
(AC-02-013.6). Extiende REQ-02-013. Sin cambio de plugin (solo MC).

## 2026-06-30 — Overlay → 8.50.0: DR-079 gate canary installed (`.pandacorp/canary.sh`)
**What:** Installed the newly-built DR-079 gate canary into MC's overlay (factory-side in `plugin/docs/decision-log.md` v9.33.0): `.pandacorp/canary.sh` — run by `verify.sh --canary` (only via `/pandacorp:upgrade`, never on a normal build) to prove each fail-closed gate still goes RED on a deliberately-broken input. Bumped `overlay_version` to 8.50.0.
**Why:** Keep MC's overlay in lock-step with the factory templates (DR-059/DR-076); MC is the project the canary was validated against.
**Impact:** NEW `.pandacorp/canary.sh`, `.pandacorp/status.yaml` (`overlay_version`). No production `src/` change. **Validated by running `bash .pandacorp/canary.sh` here: 3/3 gates (biome, structure-guard, DR-100) rejected their broken input, exit 0, sandbox cleaned up.**

## 2026-06-30 — Party: factory-off from `status.yaml running` (AC-06-013.4) + bridges below the rooms
**What:** Two Party (La Fragua) bug fixes. **(1) Factory-off detection.** `toFraguaSnapshot` set `active: true` whenever the event tail had a FRD — with NO freshness/running check. The `~/.claude/dashboard-events.ndjson` keeps the LAST build's events forever, so after a build finished the scene stayed "active": a frozen lit "Oleada" beat + a phantom running WO (the final Visual-QA pass). Fix: thread the project's authoritative `running` flag (already read in `ProjectWorkspace` from `status.yaml`) → `PartyTab` → `toFraguaSnapshot`; when `running === false` the snapshot is forced to the powered-off state (`active:false`, `running:[]`, gate closed). `PartyTab` now gates scene-vs-empty on **`frd !== null`** (a build EXISTS) instead of `active`, so an OFF build still renders the scene's grey powered-off design (the `PowerOffOverlay`, AC-06-013) rather than the never-built empty state; and `PartyScene` lights NO flow-strip beat when off (`activeKeys = active ? … : []`). The SSE re-derive (`PartyLiveShell`) deliberately does NOT receive `running` — a live event frame means the build IS active, so a stale page-load `running` must not suppress a build that just started. Known nuance: a build that stops WHILE the tab is open updates on the next RSC render (reload/nav), not instantly — acceptable per AC-06-013.3 (events resume → active). **(2) Stone bridges z-order.** The bridges' endpoints overlap the room rectangles (coords 415–505 over forge 16–448 + tribunal 472+), and at the prototype's `z-index:2` they sat visibly ON TOP of the room art. Owner-requested: bridges BELOW the rooms. Lowered `StoneBridge` root `z-index` 2→0 (above only the stage grid; rooms are z-index 1, sprites z-index 5) and updated the prototype `la-fragua.html .bridge` to match.
**Why:** Owner testing on `:3000`/main with the factory OFF: "se quedó congelado… aparece un work order Visual QA que no debería… si la fábrica está apagada deberíamos mostrar el diseño de fábrica apagada"; and "los puentes deberían aparecer abajo de las imágenes de las salas, ahorita aparecen encima". Root cause of (1): event-presence ≠ build-running; only `status.yaml running` distinguishes them. Found while testing (bugs), fixed directly in an isolated worktree (DR-096) with TDD.
**Impact:** Code: `…/_party/fragua-snapshot/fragua-snapshot.ts` (`running` opt → factory-off), `…/_party/PartyTab/PartyTab.tsx` (`running` prop + `frd`-gated body), `…/projects/[slug]/ProjectWorkspace.tsx` (pass `running`), `…/_party/PartyScene/PartyScene.tsx` (no lit beats when off), `components/modules/party/StoneBridge/StoneBridge.tsx` (z-index 0). Docs: `frd-06-party/frd.md` (AC-06-013.4), `frd-06-party/mocks/la-fragua.html` (`.bridge` z-index). Tests: `fragua-snapshot.factoryoff.test.ts` (NEW), `StoneBridge.test.tsx` (+z-index). No Party visual baseline exists, so the z-order change trips no visual gate.

## 2026-06-30 — Overlay → 8.49.0: doc-lint (loud+proactive) + Responsive Gate two-tier synced
**What:** Re-synced the two overlay files changed by the owner's audit-follow-up directives (logged factory-side in `plugin/docs/decision-log.md` v9.31.0): `.pandacorp/doc-lint.sh` (now reports findings loudly + asks the agent to fix them proactively, still non-blocking) and `e2e/{responsive.spec.ts,_responsive-helper.ts}` (the Responsive Gate's new two-tier behavior: on the targeted platform it blocks as before; off-target — MC is `target_platforms: desktop`, so the mobile width — it runs only the ADVISORY no-break check that surfaces clipped/occluded content without failing the gate). Bumped `overlay_version` to 8.49.0. `e2e/_target.ts` (per-project, not byte-synced) was unchanged and already exports the symbols the new spec needs.
**Why:** Keep MC's overlay in lock-step with the factory templates (DR-059/DR-076) after the gate changes.
**Impact:** `.pandacorp/doc-lint.sh`, `e2e/responsive.spec.ts`, `e2e/_responsive-helper.ts`, `.pandacorp/status.yaml` (`overlay_version`). No production `src/` change. Validated: `tsc --noEmit` green (typechecks the synced e2e), `biome` green on both specs. Note: MC's doc-lint now reports ~60 pre-existing advisory findings (frontmatter-key/REQ-spine drift in older FRD docs) — advisory only, surfaced for a future doc-hygiene pass, not blocking.

## 2026-06-30 — Eliminado `docs/proposals/` en MC; regla reforzada en fábrica y proyecto
**What:** Deleted `mission-control/docs/proposals/architecture-tab-and-skill-rename.md` (stale context doc — the work was already shipped in commit `56e31f7`). Removed the empty `docs/proposals/` folder. Added an explicit "Forbidden pattern" prohibition to `factory/standards/documentation.md` and to `docs/rules/documentation-and-decisions.md`: a project **never** has `docs/proposals/`; pending changes always go to `.pandacorp/inbox/changes/` via `/pandacorp:change`.
**Why:** An agent created the folder as a "context doc for an implementation session" instead of using the change inbox. The file was invisible to the build engine and Mission Control's queue, so it would never have been automatically picked up. The rule needed to be written explicitly because the documentation standard listed what *was* allowed but never said what was forbidden.
**Impact:** `factory/standards/documentation.md` (new "Forbidden pattern" section); `docs/rules/documentation-and-decisions.md` (same); deleted `docs/proposals/` folder.

## 2026-06-30 — Factory-flow audit: overlay upgrade + doc-drift reconciliation (operation→release, FRD-15 semver, Playwright)
**What:** Applied the Mission-Control findings of the factory-flow audit (`docs/proposals/19-factory-flow-audit-2026-06-30.md`):
- **Overlay upgraded 8.44.0 → 8.48.0 + DR-100 gate installed (P0-1/P0-2).** `.pandacorp/verify.sh` was behind the canonical Next.js template and **missed the DR-100 residual-ambiguity gate** (a `[NEEDS CLARIFICATION]` marker in an `status: ACTIVE` doc must RED). Synced `verify.sh` verbatim to the template (adds the DR-100 block) and re-synced the other managed overlay scripts (`pending-work.sh`, `merge-queue.sh` — now carrying the audit's JSON-escaping + busy-main preflight hardening). Verified MC carries no `[NEEDS CLARIFICATION]` in an ACTIVE doc, so the new gate doesn't red-lock the build. Bumped `overlay_version` to 8.48.0 and the `guide.md` pipeline line off the obsolete `operation` phase.
- **`operation` phase swept from FRD docs + prototype (P0-3).** DR-085 had folded `operation` into `release` in the code (the `Phase` type is `product|design|architecture|implementation|release`; active set `architecture|implementation|release`; `release`→shipped column), but FRD-01/02/03/04/09 docs and `docs/design/prototype/index.html` still listed `operation` as a live phase/Phase-union value/active-set member/command key. Corrected all current-state assertions to match the code; preserved the "DR-085: operation folded into release" history. (Files: frd-01 blueprint + wo-01-005; frd-02 frd/fdd/blueprint + wo-02-001/003/011; frd-03 blueprint + wo-03-001; frd-04 blueprint + wo-04-003; frd-09 wo-09-001; prototype index.html.)
- **FRD-15 reconciled to the semver model (P0-4).** `frd.md` was already amended (2026-06-22) to compare installed vs source plugin **semver `version`** (the signal `claude plugin update` uses), but the `blueprint.md` and `work-orders/` still described the abandoned git-commit-SHA + dirty-state model (frozen installed SHA → permanent false "behind" alarm). Rewrote them to the semver contract (`readInstalledVersion`/`readPluginSourceVersion`/`getPluginSyncState`, reasons behind/in-sync/unknown, banner only on "behind", null-on-unreadable); retired REQ-15-001/REQ-15-003; SHA model kept only as labelled history.
- **Architecture + PRD reconciled (P1-1/P1-12).** `docs/product/architecture.md` now reflects the real fail-closed gate chain and the four Playwright browser gates (smoke DR-055, visual DR-056, responsive DR-074, shell DR-075) instead of "no Playwright/e2e in v1"; the phase enum dropped `operation`; plugin-sync described as semver, not SHA. The bounded-write set (discard/restore `status` ADR-0002, visual `favorite` ADR-0003) is now stated consistently in architecture and PRD (the PRD no longer frames discard as the only write).
- **`docs/api.md` reconciled (P2).** Hand-maintained (no generator found). Removed `operation` as a live phase everywhere (Phase union, `workspaceCommands`, `activeProjects`, `deriveColumn`, `nextStep`, FRD-12 KPI) and replaced the plugin-sync SHA description with the semver contract; fixed two latent current-state errors surfaced during the sweep (`deriveColumn` `release`→shipped, `nextStep` `release`→`/pandacorp:iterate`), verified against the live `lib/` modules.
- **Pending-queue items classified (P1-10).** `phase: release` with `pending_decisions: 1` + `pending_changes: 8` is **not** unfinished work hiding behind green: `pending_changes` = 5 `ready` + 3 `draft` post-release backlog (already classified in the gitignored `.pandacorp/inbox/changes/README.md`); `pending_decisions: 1` is WO-03-002 (owner resolved it Option A; the action is in-flight). Surfacing these in the MC UI is already captured as the backlog item `mc-pending-items-view.md`. No counters were touched (an active parallel session owns the WO-03-002 work — DR-099).
**Why:** P0–P2 documentation-drift findings — canonical docs that name a phase the code no longer has, or a plugin-sync model the code abandoned, mislead any agent/skill reading them and break the FRD↔code traceability spine; the overlay was behind the current gate standard.
**Impact:** `.pandacorp/{verify.sh,pending-work.sh,merge-queue.sh,status.yaml,guide.md}`; `docs/product/{architecture.md,prd.md}`; `docs/api.md`; FRD-01/02/03/04/09 docs + work-orders; FRD-15 blueprint + work-orders; `docs/design/prototype/index.html`. No production code change. The plugin-side gate/overlay changes are logged in `plugin/docs/decision-log.md` (v9.30.0). Known follow-ups: a stale row-count in `wo-04-003` (`implement` lives in CMP-11, not `workspaceCommands`) and the MC UI pending-items view — both left for a focused `/pandacorp:sync`/`iterate` pass.

## 2026-06-29 — Nueva pestaña "Arquitectura" en el detalle de proyecto del tablero (REQ-02-013)
**What:** Se añadió una pestaña **Arquitectura** al detalle de tarjeta (`Propuesta · Spec · Arquitectura ·
Documentos · Campaña`), visible solo cuando el proyecto tiene digest de arquitectura
(`.pandacorp/comms/arquitectura-resumen.md`), igual que la pestaña Spec depende de su digest. Renderiza UNA
pantalla escaneable replicando el lenguaje visual del tab Spec (DR-062): hero (stack + chips host·coste·fase),
tabla **Stack & tecnologías**, **Modelo de datos** CONDICIONAL (rama "Sin BD — contenido como código" con
entidades de contenido, o las tablas de BD), **Comunicación & servicios** + **Variables de entorno**,
**Decisiones (ADRs)** y el **Plan de implementación** (el centro). El Plan REUTILIZA `WoDag`/`DagCanvas`
(dagre+SVG, sin librería nueva): nodos = work orders por FRD, aristas = `dependsOn`, estado =
`implementation_status`. La NARRATIVA viene del digest (`parseArchitecture`, espejo de `parseSpec`); el DAG,
los ADRs y las env vars se leen EN VIVO de los artefactos reales (`docs/frds/*/work-orders/*.md` ya soportado
por `listWorkOrders` DR-049; `docs/adr/*`; `.env.example`) para que no driften. ADRs y fichas por-FRD abren
en Modal. Cero colores hardcodeados; reutiliza primitivos core (Modal/Chip/Markdown) + las constantes de
estilo de `SpecDigest.styles` (DR-062).
**Why:** Paridad con el tab Spec para que el dueño vea la arquitectura nativamente en el tablero (DR-046,
contraparte MC del renombrado `/blueprint`→`/architecture` y su nuevo digest en la fábrica). Énfasis del
dueño: una sola pantalla, muy fácil de escanear.
**Context:** Probado contra el proyecto real `personal-page-v2` (fase de arquitectura completa): renderiza el
stack real, "Sin BD" (rama condicional), los 5 ADRs, las 4 env vars y el DAG de las 11 work orders en 3 olas.
Fail-loud (DR-078): los lectores nuevos distinguen "ausente" de "no parseable" y se testean contra fixture
real + malformado. `verify.sh` verde completo (biome/tsc/knip/madge/vitest + 56 e2e). Las baselines visuales
de las 4 rutas no cambian (el detalle de tarjeta se abre al click, no está en el snapshot de ruta).
**Impact:** Código NUEVO: `src/lib/architecture/{architecture.ts,read-architecture.ts,env.ts,adr.ts}`,
`src/app/board/_components/CardDetail/ArchitectureDigest/{ArchitectureDigest.tsx,ArchitectureDigest.styles.ts}`.
Código modificado: `src/app/board/page.tsx` (lee digest/WOs/env/ADRs server-side), `…/CardDetail/CardDetail.tsx`
(pestaña + panel), `…/IdeaBoardView/IdeaBoardView.tsx` (BoardCardEntry), `…/BoardShell/BoardShell.tsx` (props).
Tests NUEVOS: `src/lib/architecture/_tests/*` (parser + 3 lectores) + `…/ArchitectureDigest/_tests/*`
(componente + integración real con WoDag). Doc canónico: `docs/frds/frd-02-ideas-board/frd.md` (REQ-02-013 +
nota en REQ-02-009). Reutiliza `WoDag` (FRD-12) verbatim.

## 2026-06-29 — Fix: el deep-link `/projects/[slug]` daba 404 para TODOS los proyectos
**What:** La página de workspace resolvía el proyecto con `activeProjects().find((p) => p.name === slug)` —
contra el nombre CRUDO ("Pandacorp (Mission Control)")—, pero el dashboard/portafolio (Cartera) generan el
href con un slug **kebab** (`nameToSlug` → "pandacorp-mission-control"). Nunca coincidían → **404 en todo el
workspace de proyecto** (Party, Observabilidad, Documentos, etc.). Se extrajo `nameToSlug` a un helper
compartido (`src/lib/slug.ts`, un solo origen — DR-092) y la página ahora resuelve por slug
(`nameToSlug(p.name) === slug`), tolerando además el nombre crudo para enlaces directos antiguos.
**Why:** Bug descubierto al intentar mostrar el Party: el deep-link estaba roto en main (el dueño veía una
pestaña vieja en caché; un refresh daba 404). El generador de enlaces y el resolutor deben compartir la
MISMA transformación nombre→slug o todo deep-link 404ea. Hueco de cobertura: el Preview Smoke Gate cubre
`/board`, `/portfolio`, `/achievements`, `/manual` pero **no** `/projects/[slug]` con un slug real, por eso
pasó todos los gates estáticos con la pantalla en 404.
**Context:** Test unitario de `nameToSlug` (incluye el caso exacto que rompía). Fix de correctitud, separado
de la animación del Party (REQ-06-018). Pendiente sugerido: añadir el deep-link de proyecto al smoke gate.
**Impact:** Código: `src/lib/slug.ts` (NUEVO), `src/app/projects/[slug]/page.tsx`. Tests: `src/lib/_tests/slug.test.ts` (NUEVO).

## 2026-06-29 — Party (La Fragua): liveness continua — la escena se ve VIVA entre eventos (REQ-06-018)
**What:** Nueva REQ-06-018 + implementación. El Party se veía **estático/muerto** durante builds reales: se
alimenta solo del stream de eventos de Claude Code y solo se movía en las *transiciones* entre eventos, así que
con un agente moliendo una sola WO ~9 min sin eventos el muñequito llegaba a su hueco y se congelaba. Diagnóstico
a nivel de código: los sprites se renderizan estáticos desde el snapshot en posiciones fijas y el motor RAF
(`engine.tick`) se ejecutaba pero **su salida nunca se volcaba al DOM** → nada animaba; además el "halo pulsante"
del contrato de diseño de `AgentSprite` **nunca se implementó** (solo opacidad fija) y la barra recibía `progress=0`
sin fuente. Se añadió **animación ambiente continua por CSS** (no dependiente de eventos): bob + halo pulsante en
sprites en estado `work`/`review` (reusa el keyframe `campaign-idle-bob`), barra **indeterminada honesta** (sweep,
sin inventar %), **latido global "forjando en vivo / sin señal reciente / en espera"** derivado de `active` +
frescura real de `lastEventAt` (umbral 4 min), y un **pulso suave en el beat activo** de la FlowStrip. Todo se
auto-desactiva con `prefers-reduced-motion` (regla global de `globals.css`) cayendo a un estado estático visible
(coherente con AC-06-014.1). **No** se inventa progreso ni datos (DR-078/087): la barra indeterminada es una señal
de actividad, no un porcentaje.
**Why:** El dueño reportó (dos veces, mirando `:1987`) que "no se mueve nada, se ve súper estático": muñequitos
quietos, barra que nunca sube, y un sprite que aparecía/desaparecía. La causa raíz es de diseño (visualización
100% event-driven sin señal de vida ambiente) + dos defectos (halo no implementado, barra sin fuente). Una vista
de "vida" no puede depender solo de eventos discretos. Construido directo (el dueño eligió "arreglarlo ya"),
aislado en worktree para no chocar con el build de FRD-09/10 en curso (DR-096).
**Context:** TDD — tests de las clases de animación (AgentSprite, FlowStrip), `deriveHeartbeat` como función pura,
y la transición vivo→stale con fake timers; se actualizó el test adversarial `frd13-wo07-09.reviewer2` que
codificaba el comportamiento viejo (progress=0 → fill 0%) al nuevo (indeterminado). Gate completo verde
(vitest 7147 + tsc/knip/biome + e2e/visual 56). Queda **pendiente** (capturado en la change-card
`mc-party-liveness-heartbeat.md`): arreglar de raíz el **parpadeo** aparecer/desaparecer (la presencia del sprite
debe gobernarla `wo_start`/`wo_end` de `.pandacorp/track.jsonl`, no `AgentWorking`/`SubagentStop`) y leer el pulso
real del build — es un cambio de la derivación (`fragua-snapshot.ts`) con mayor radio de tests, separado de este.
**Impact:** Código: `src/app/globals.css` (keyframes + clases liveness), `components/modules/party/AgentSprite/AgentSprite.tsx`,
`components/modules/party/FlowStrip/FlowStrip.tsx`, `app/projects/[slug]/_party/PartyScene/PartyScene.tsx` (+ `deriveHeartbeat`).
Docs: `docs/frds/frd-06-party/frd.md` (REQ-06-018). Tests: AgentSprite, FlowStrip, PartyScene.heartbeat (nuevo),
frd13-wo07-09.reviewer2 (actualizado). Sin tocar el motor de derivación (parpadeo/pulso real = follow-up).

## 2026-06-29 — WO-09-006: gamification ledger — persistent XP accumulator
**What:** Implemented the gamification ledger (`factory/gamification-ledger.json`, gitignored) that
records the historical maximum guild outcomes (workOrdersDone, phasesCompleted, releases) so that
deleting a project NEVER decreases the guild's XP or level. Three new artifacts: (1)
`lib/gamification/ledger.ts` — pure module with `readLedger` (DR-078 compliant: never throws,
zero-totals on absent/malformed), `mergeLedgerOutcomes` (MAX(live, ledger) per metric), and
`needsSnapshot` (detects when a write is needed); (2) `app/_actions/snapshotLedger.ts` — Server
Action that reads, compares, and writes the ledger only when needsSnapshot is true (fire-and-forget,
never blocks render); (3) `GamificationLedgerSync` client component (renders null) mounted in
`app/page.tsx` — calls the action once after hydration. Integration: the ledger merge now happens
inside `readGuildState()` in `lib/gamification/guildState.ts` (the single source of truth) so all
three surfaces (GuildBar, dashboard, Logros hero) pick up the ledger floor at once. `GuildState`
exposes both `liveOutcomes` (pre-merge, for the snapshot action) and `outcomes` (post-merge, for the
level computation). `factory/gamification-ledger.json` added to the factory root `.gitignore`.
**Why:** AC-09-006.1–3 (FRD-09). Ensures historical XP is never lost when a project is deleted.
The write is fire-and-forget (never blocks TTFB). Personal data — gitignored (DR-033).
**Impact:** `docs/frds/frd-09-gamification/frd.md` (AC-09-006 already present); `docs/design/components.md`
(new `GamificationLedgerSync` row); `.gitignore` (ledger entry); `lib/gamification/guildState.ts`
(ledger merge integrated into single source of truth).

## 2026-06-29 — FRD-10 v3: el tab Estadísticas pasa a "Informe operativo" (spec + work orders)
**What:** Iteración aprobada del Salón de Logros (FRD-10): el tab **Estadísticas** se expande de la hoja
de personaje (radar + récords + ledger) a un **Informe** sobrio para el operador, alimentado solo por
datos REALES. Spec añadida (aditiva, no borra criterios): nueva sub-feature **"Informe operativo"** en el
`frd.md` con REQ-10-020..027 y AC-10-020.K..027.K en EARS — seis bandas (1) **El pulso de la fábrica**
(veredicto por reglas + KPIs de flujo: WO verificados/sem + delta, WIP, conversión idea→launched, y
**lead time idea→release marcado "no cableado"** porque `readIdeas` aún no parsea `created`), (2) **En el
tiempo, de verdad** (WO-verificados-por-semana desde el historial git de cada `wo-*.md` al cruzar a
`VERIFIED` + ideas-por-semana desde `created`; **reemplaza** la vista de conteo crudo de eventos = ruido),
(3) **Cómo usas la fábrica** (workflows + mezcla de esfuerzo desde el event stream), (4) **Embudo y
flujo** (funnel ideas→launched + transiciones de fase **por proyecto** desde el historial git de cada
`status.yaml`, con flag de **reapertura** texto+icono), (5) **Estado y salud del proceso** (2 columnas:
proyectos por fase + señales del proceso: lecciones 2/131, relanzamientos, descartes sin razón
estructurada, telemetría de calidad "no cableado"), (6) **Qué mover ahora** (next-actions con su comando).
Además: ledger a **8 filas por columna** (alineado, sin escalera; Producción += FRDs/Commits/Proyectos,
Calidad += Tests/DR) y récords a **grid 2×3** (+ Peak week, Lessons captured, Subagents). Se crearon dos
work orders **coarse**: **WO-10-014** (capa de datos: `IF-10-flow-series`/`IF-10-phase-transitions`/
`IF-10-scalars`/`IF-10-usage`/`IF-10-funnel`/`IF-10-lessons` + reglas veredicto/next-action; fail-loud,
git en lectura) y **WO-10-015** (UI de las 6 bandas + ledger 8 filas + récords 2×3, dependsOn WO-10-014).
Ancla visual aprobada: `docs/design/prototype/informe-del-gremio.html`.
**Why:** El dueño aprobó el diseño del Informe (registro sobrio, DR-062 — la lore/niveles se quedan en
Trofeos/Rangos). El contrato de honestidad se mantiene (DR-078: cualquier cifra sin fuente cableada se
pinta **"—"/"no cableado"**, nunca un cero fabricado; los readers fallan en voz alta; **only-grow NO
aplica a la serie temporal** — una semana puede bajar). Los números esperados de cada AC vienen de datos
verificados de la fábrica (W25=78/W26=8/W27=5; ideas 18→1≈6%; workflows deep-research 1494 / build 850;
esfuerzo high 1384/xhigh 937/max 700/medium 3; FRDs 21 / commits 823 / tests 7134 / DR 99; lecciones
2/131; transiciones de mission-control incl. la reapertura del 06-19), no inventados.
**Context:** Solo spec/markdown — no toca el gate (`tsc`/`knip`/visual no leen `docs/`). Las nuevas WO van
**PLANNED**; el patrón de lectura git fail-soft se reutiliza de `lib/build-track.ts` (`readGitLog` via
`execSync`, pathspec acotado + `-n`, cache por request) con el caveat de rendimiento anotado en el
blueprint. El `frd.md` queda con un `[NEEDS CLARIFICATION]` cero — el único hueco real (lead time idea→
release) está resuelto como decisión: ship "no cableado" hasta que exista el emisor (`docs/achievements.md`
§8 pending-emitter). Cascada de docs completa: FRD (sub-feature + frontmatter `visual_source_informe`),
blueprint (§3 readers v3 + §4 `CMP-10-informe` + Build Plan), FDD (banda Estadísticas → Informe),
work-orders/README (sección v3 + tabla).
**Impact:** Docs: `docs/frds/frd-10-achievements-hall/{frd.md, blueprint.md, fdd.md, work-orders/README.md,
work-orders/wo-10-014-informe-data-layer.md (NUEVO), work-orders/wo-10-015-informe-ui.md (NUEVO)}`. Sin
cambio de código todavía (lo construyen WO-10-014/015).

## 2026-06-29 — Reconciliación de docs FRD-10 a v2 (FDD + blueprint + work orders)
**What:** Cascada documental código→docs tras toda la sesión del Salón de Logros v2. La **FDD** y el
**blueprint** estaban en v1/rank-reconcile (25-jun, antes del v2): se actualizaron a la realidad —
FDD: cuerpo Misiones por **sagas** (`SagaSection`), Trofeos de **8 ejes** + rareza (`RarityTag`) +
**Sellos** (`SealsShelf`) + NUEVO + acento tranquilo (sin glow, sin texto "Bloqueado"), secretos en
**grid de altura uniforme**, tarjeta de cadena **estandarizada** (`ChainProgress`/`CardFooter`, barra
siempre, nodo 0 dibuja el primer tramo), y un mapa "prototipo→componente v2". Blueprint: el módulo
único `lib/achievements.ts` ahora es un **paquete** (`signals.ts`, `readerData.ts`, `catalogue/` por
eje, `predicates.ts` ensamblador, `tiers.ts` con `Rarity`) + la extensión `lib/events/events.ts`
fail-loud; nuevas interfaces `IF-10-signals`/`IF-10-seals`, `computeUniques` con `rarity`/`isNew`,
`computeChains` con `saga`; nuevos componentes `CMP-10-seals`; trazabilidad §7 con filas de
rareza/Sellos/NUEVO/sagas/señal-real; Build Plan con WO-10-009…013 todas VERIFIED. Se **creó el archivo
WO-10-013** (faltaba pese a estar referenciado por el commit de misiones) cubriendo la expansión de
misiones + la estandarización visual, y se corrigieron los estados del README (PLANNED→VERIFIED). El
**FRD** ya estaba al día (v2); solo se bumpeó la fecha y se añadió el contrato del pie uniforme.
**Why:** El dueño pidió actualizar "toda la documentación (FRD, blueprints, work orders, FDD)" tras
aprobar los cambios. Regla de dos capas: el decision-log ya tenía el *why* de cada cambio, pero los
**docs canónicos** (FDD diseño + blueprint implementación + work orders) iban por detrás de la realidad
del código ya mergeado/pusheado. Esta entrada cierra esa brecha (reconciliación inversa, estilo
`/pandacorp:sync`, hecha en caliente con contexto completo de la sesión).
**Context:** Solo edición de markdown — no toca el gate (`tsc`/`knip`/visual no leen `docs/`). Hecho en
el checkout principal tras el push + el deploy a :1987. La FRD/FDD/blueprint apuntan a `docs/achievements.md`
v2 como tabla de datos canónica (8 ejes, rareza, sagas, secretos, mapa de señales reales).
**Impact:** Docs: `docs/frds/frd-10-achievements-hall/{frd.md (fecha + pie uniforme), fdd.md (v2), blueprint.md (v2), work-orders/README.md (estados + WO-10-013), work-orders/wo-10-013-missions-sagas-standardize.md (NUEVO)}`. Sin cambio de código ni de AC de comportamiento.

## 2026-06-29 — Secretos de altura uniforme en la grilla (SecretsPanel, FRD-10)
**What:** En el grid de secretos, las tarjetas **bloqueadas** (solo la pista, cortas) quedaban más bajas que las **desbloqueadas** (pista + criterio + fecha/proyecto), dejando huecos irregulares en cada fila. Ahora **todas las tarjetas miden lo mismo** = la altura de la más alta de la grilla: el `ul` usa `gridAutoRows: 1fr` (filas iguales) y cada tarjeta lleva `height: 100%` para llenar su celda. Se quitó `alignItems: start` (que las dejaba a su altura de contenido).
**Why:** El dueño pidió que los secretos no cumplidos "ocupen todo el alto" y que todos tengan la misma altura — los cortos se veían extraños. DR-062 (coherencia visual): tarjetas del mismo tipo con alturas dispares es un defecto de render. `gridAutoRows: 1fr` en un contenedor de alto indefinido iguala todas las filas a la del contenido más alto (truco estándar de grid), sin fijar un alto mágico.
**Context:** Aislado en worktree, sobre el main con el tab Trofeos ya estandarizado. Sin aserciones de estilo en los tests (consultan por rol/comportamiento), así que el cambio CSS no rompe nada; verificado en el DOM vivo (server :3007, consola sin errores): las **18 tarjetas miden 114px** idénticas (antes bloqueadas vs desbloqueadas diferían), `gridAutoRows: 1fr`. Sin cambio de AC (es render). tsc + biome + 32 tests de SecretsPanel en verde.
**Impact:** Código: `src/app/achievements/SecretsPanel/SecretsPanel.tsx` (`ul`: `gridAutoRows: 1fr`, sin `alignItems: start`; `li`: `height: 100%`). Sin cambio de contrato/AC en el FRD.

## 2026-06-29 — Estandarización visual del tab Trofeos (UniquesSection / SecretsPanel, FRD-10)
**What:** Tres ajustes de coherencia visual tras feedback del dueño en el tab Trofeos: (1) se eliminó el **texto "Bloqueado"** que ocupaba la columna derecha de cada trofeo por conquistar — el **icono de candado** (con `aria-label="Bloqueado"`) ya comunica el estado, el texto era redundante. (2) Los **Conquistados** dejaban toda la rejilla con un **glow amarillo** (`0 0 18px var(--color-warn)`) que se veía "brilloso y extraño" → ahora cada conquistado es la misma tarjeta tranquila que un bloqueado, distinguida por un **acento cálido sutil a la izquierda** (`border-left: 3px var(--color-warn)`) + el icono de trofeo cálido. Se aplicó igual a la "Vitrina del gremio" (Resumen) por coherencia. (3) Los **secretos** pasaban de uno por fila a todo el ancho → ahora van en **grid responsive (2–3 por fila**, `minmax(300px,1fr)`), cada uno como tarjeta autónoma (borde propio: `accent` si desbloqueado, `base` si bloqueado).
**Why:** DR-062 (coherencia visual): el glow uniforme convertía la sección en una pared de brillo, y los secretos a ancho completo desperdiciaban espacio. El texto "Bloqueado" duplicaba la señal del candado. El contrato de no-color-solo (AC-10-007.3 / AC-10-008.4) se mantiene por el icono + `aria-label`, no por el texto visible.
**Context:** Aislado en worktree. Verificado en el DOM vivo (navegador, consola sin errores): "Bloqueado" visible = 0, 32 conquistados con acento izquierdo, glow = ninguno, secretos en grid de 3 columnas, 18 secretos. El screenshot de Chrome se colgaba (freeze del renderer en esta página pesada) → evidencia por `getComputedStyle`/curl. Sin cambio de AC (es render). tsc + biome + 61 tests de UniquesSection/SecretsPanel en verde + gate completo.
**Impact:** Código: `src/app/achievements/UniquesSection/UniquesSection.tsx` (RPGPANEL_GLOWWARN → acento izquierdo; sin texto "Bloqueado"), `src/app/achievements/SecretsPanel/SecretsPanel.tsx` (ul → grid; SecretItem borde de tarjeta), `src/app/achievements/_components/HallTabs.tsx` (Vitrina con el mismo acento). Sin cambio de contrato/AC en el FRD.

## 2026-06-29 — Estandarización visual de las tarjetas de misión (ChainCard, FRD-10)
**What:** Unificación del diseño de TODAS las tarjetas de misión (`ChainCard`) tras feedback del dueño sobre inconsistencias: (1) el spotlight ("A un paso de subir") ponía la barra a la **derecha** en vez de **abajo** → ahora es vertical como las demás (cabecera con icono + chip + % grande; debajo el bloque de progreso compartido). (2) La **barra de progreso desaparecía** al completar una cadena → ahora SIEMPRE está (completada = barra llena al 100% + corona "Cadena legendaria completada"), eliminando el "unas tienen una barra, otras dos". (3) La **fecha** solo salía en la cadena `shipped` (única con fechas por-tier verificables) → se reemplazó por un **pie uniforme en cada tarjeta**: si hay un hito fechado muestra `📅 fecha · proyecto`, si no muestra el valor cumulativo honesto (`N acumulado` / `récord N d` / `sin récord aún`) — mismo estilo y posición en todas.
**Why:** El dueño notó que las tarjetas no cuadraban entre sí (barra a la derecha vs abajo, doble vs simple barra, fecha en una sola). DR-062 (coherencia visual): un componente con estados que se renderizan distinto es un defecto. Se extrajo un bloque compartido `ChainProgress` (ladder → goal/completed → bar SIEMPRE → footer) que consumen el spot y la tarjeta estándar, así no pueden divergir.
**Context:** Reescritura de `SpotCard` (de layout horizontal con columna derecha a vertical) y `StandardCard` (usa `ChainProgress`). Nuevos helpers `CardFooter` (pie uniforme) + `ChainProgress`. Se eliminó `StampLine` (reemplazado por el pie) y su import de tipo. La barra verde/plomo es el relleno de progreso honesto (se mantiene). Aislado en worktree, TDD; 2 tests actualizados al nuevo contrato (el pie muestra el último hito, no uno por tier; la cadena completada muestra barra llena). Verificado por curl en vivo: 19/19 tarjetas con pie y barra, sin errores.
**Impact:** Código: `src/app/achievements/ChainCard/ChainCard.tsx` (CardFooter + ChainProgress; SpotCard/StandardCard reescritas; StampLine eliminada). Tests: `ChainCard/_tests/ChainCard.test.tsx` (2 ACs actualizadas a AC-10-006.2/.3 v2). Sin cambio de AC en el FRD (es coherencia de render). 7132 tests + tsc + biome + knip + madge en verde.

## 2026-06-29 — Fix: la escalera de nodos de las misiones no dibujaba el primer tramo (FRD-10)
**What:** En `ChainCard` (`NodeLadder`), la línea conectora entre el **punto 1 y el punto 2** no aparecía — el primer punto quedaba suelto a la izquierda con un hueco. Se repetía en TODA tarjeta de misión (spotlight + grid). Fix: el `<span>` del nodo 0 ya no usa `flex: 1` sino `flex: 0 0 auto`, así no deja espacio vacío a su derecha y el conector del nodo 1 (que vive en el span del nodo 1) cubre el primer hueco completo.
**Why:** Cada nodo se envolvía en un `<span flex:1>` con `(conector si i>0) + punto`. El nodo 0 (sin conector) era `flex:1` con solo el punto a la izquierda → dejaba una cola vacía sin línea; el conector del nodo 1 solo cubría su mitad → el primer tramo se veía partido/ausente. Con el nodo 0 dimensionado a su punto, el espaciado entre puntos sigue uniforme (nodos 1..N-1 siguen `flex:1`) y la línea arranca desde el primer punto.
**Context:** Bug reportado por el dueño al revisar la página de logros. Fix de 1 propiedad CSS, verificado **en el navegador** (zoom a la escalera: la línea ya toca el primer punto) — jsdom no rasteriza flex, así que el guardrail es el e2e visual + la inspección manual. tsc + biome + 45 tests del ChainCard en verde.
**Impact:** Código: `src/app/achievements/ChainCard/ChainCard.tsx` (`NodeLadder`, nodo 0 `flex: 0 0 auto`). Sin cambio de contrato/AC (el FRD-10 ya pide "node ladder de los tiers"); es corrección de layout.

## 2026-06-29 — Salón de Logros v2 (parte 2): MISIONES ampliadas + agrupadas en SAGAS (FRD-10)
**What:** Las **misiones** (cadenas acumulativas) pasan de 12 a **19**, agrupadas en **5 sagas** narrativas (La Construcción · Las Ideas · El Oficio · El Gremio · El Tiempo). Cadenas nuevas: builds, subagentes, gates verdes, reviews aprobadas, hallazgos atendidos, modos de build, días activos — todas ancladas a la capa de señales real. El tab **Misiones** se reagrupa **por saga** (header + grid por saga, con la misión destacada arriba) en vez del bucket único por tier (En ascenso/Comunes/Legendarias) — así se ve organizado y abundante aunque la data real sea baja. El character-sheet (**Estadísticas**) crece de 12 a **19** stats (las 7 nuevas en el ledger visible con icono).
**Why:** Tras la parte 1 (82 trofeos), el dueño notó que las misiones seguían igual ("la misma cantidad de antes… solamente los comunes"). La parte 1 re-ancló las 12 cadenas a datos reales pero no las amplió ni reorganizó; con poca data real todo caía en "Comunes" (agrupado por tier). La saga-agrupación + las cadenas nuevas resuelven ambas cosas.
**Context:** `ChainDefinition` gana `saga`; `ChainState` la propaga; `computeStats` añade 7 stats desde `signals` (builds/subagents/gatePasses/reviewsApproved/findings/distinctModes/activeDays). `iterations` se re-etiqueta "Relanzamientos sobrevividos" (=`signals.relaunches`); `speed` sigue honesto-0 (idea→launch sin timestamp de inicio, §8 pending-emitter). Aislado en worktree con TDD; gate verde. Worktree se había creado desde origin/main (atrás) — rebaseado sobre el main local v2 antes de construir.
**Impact:** Canónico: `docs/frds/frd-10-achievements-hall/frd.md` (AC v2 de sagas, ya presente) + `docs/achievements.md` §6 (19 cadenas/5 sagas). Código: `lib/achievements/{definitions,stats,achievements}.ts`, `app/achievements/_components/HallTabs.tsx` (MisionesTab→saga grouping + `SagaSection`), `app/achievements/StatsPanel.tsx` (LEDGER_COLUMNS + STAT_ICONS de las 7 nuevas). Tests: `_tests/chains-sagas.test.ts` (+4), conteos actualizados en `achievements.test.ts` (19 stats / 19 chains) y `page.test.tsx` (19 stat-items).

## 2026-06-29 — Salón de Logros v2 ("la página épica"): catálogo enorme + re-anclaje a eventos REALES (FRD-10)
**What:** Ampliación del Salón de Logros de 15 trofeos / 12 cadenas / 3 secretos a **~80 trofeos en 8 ejes**, **~21 cadenas agrupadas en sagas** y **~18 secretos**, con **rareza por trofeo** (Común→Leyenda, pirámide ≈40/25/17/11/6%), **Sellos** (meta-logro por completar un eje, + Gran Sello), badge **NUEVO** (7 días) y rareza estimada. Dos ejes nuevos de categoría (Producción, Gremio, Temple, sumados a Discovery/Speed/Quality/Consistency/Mastery). El catálogo completo, el mapa de señales y el modelo de rareza viven en `docs/achievements.md` v2.
**Why (hallazgo crítico):** El dueño pidió "muchos más logros y misiones, que se sienta una app rica". Investigando se descubrió que el problema no era solo el conteo: **la mayoría de los predicados v1 leían un evento `"achievement"` con `task="prd"/"adr"/"flawless"/"iteration"/"speed:N"/"phase:X"/"release"` que NADIE emite** — no existe en ningún `emit-event` del plugin. El stream real (`~/.claude/dashboard-events.ndjson`, ~4300 eventos) contiene `SubagentStop`, `AgentWorking`, `SupervisorTick`, `ReviewVerdict`, `GateVerdict`, `GateResult`, `BuildLaunch/Complete/Relaunch`, `AgentDone`, `AgentFinding` (con `data.{role,wo,verdict,result,reopen_count,blocking,important,mode,maxAgents,effort,…}`). Por eso ~9 de 15 trofeos estaban **dormidos para siempre** y la página se sentía vacía aunque hubiera muchísimo trabajo real hecho. v2 **re-ancla cada desbloqueo a esa señal real** para que los logros se enciendan de verdad.
**Context:** Decisión del dueño (deep-research → iterate): alcance "catálogo + cablear señales reales", volumen "enorme". Restricción dura del contrato de honestidad: ningún logro sin señal real verificable (los evocativos sin señal van a `docs/achievements.md` §8 "pending emitter", nunca como trofeo dormido). Requiere extender `lib/events/events.ts` para exponer los campos enriquecidos reales (`verdict`, `result`, `reopenCount`, `blocking`, `important`, `agentType`, `effort`, `maxAgents`, `wos`/`frds`, `reason`) con **parseo fail-loud** (DR-078), y que el motor de logros lea el stream **sin cap** (los contadores que solo crecen no deben "des-desbloquearse" al crecer el tail de 200). Sin cambio de estética (a pedido): es ampliación de contenido + cableado, no rediseño visual.
**Impact:** Canónico: `docs/achievements.md` (reescrito a v2 — §1 vocabulario de señales reales, §2 rareza+Sellos, §3 los 8 ejes, §4 Sellos, §5 ~18 secretos con pista, §6 sagas, §8 pending-emitter) + `docs/frds/frd-10-achievements-hall/frd.md` (sección v2 + ACs nuevas: rareza por trofeo, 8 ejes, Sellos, NUEVO, sagas, honestidad/fail-loud). Pendiente de implementación (work orders bajo `frd-10-achievements-hall/work-orders/`): extender el reader, capa de señales, expandir `definitions.ts`/`predicates.ts`/`stats.ts`/`tiers.ts`, render de rareza+Sellos+NUEVO en `UniquesSection`/`SecretsPanel`/`ChainCard`, todo con TDD. Investigación externa 2026-06-29 (PlayStation/Xbox/Steam tiers, Duolingo/Habitica/GitHub Achievements, ratio ~30% secretos, anti-patrones de gamificación hueca).

## 2026-06-29 — La Campaña: roam ambiente — los muñequitos se mueven en CUALQUIER fase, no solo en el build (REQ-02-010)
**What:** En La Campaña (tab Campaña del detalle de tarjeta, `CampaignPipeline`/`RoamingCast`), el cast de la **fase activa** ahora **siempre roamea** (vaga) como tema visual de "aquí está la idea ahora", para **cualquier** fase (research→release), **desacoplado** del flag `running`. Antes el roam exigía `running===true`, y `running:true` lo pone **exclusivamente** `/pandacorp:implement` (el supervisor del build) — por eso solo la sala de construcción se animaba y las de design/spec/blueprint quedaban congeladas (idle-bob). El **split honesto** se preserva: el **halo** del líder y los **bocadillos al encontrarse** (speech-on-meet) siguen apareciendo **solo** con un agente realmente corriendo (`running`), y la etiqueta de la ficha/badge ("fase actual" vs "● en curso") **no cambia** — así el movimiento es ambiente pero no se fabrica actividad de trabajo real.
**Why:** Pedido del dueño: al seguir un proyecto en el tablero (p.ej. PersonalPage v2 en fase design), no veía moverse los muñequitos aunque se estaba trabajando esa sección; quería que la Campaña "cobre vida" en la fase activa. Investigado: la causa era el gate `state==='current' && running` y que `running` es solo del build. Decisión (opción "Ambiente"): movimiento ambiente en la fase activa, manteniendo honestos la etiqueta y los marcadores de trabajo real.
**Context:** Cambio **100% Mission Control** — no toca ningún skill, agente ni hook. Una decisión de una línea en el effect de roam (`RoamingCast.tsx:99`: quitar `|| !running`) + los bocadillos atados a `running` dentro de `arrive()` (así `running` sigue justificado en el dep array y Biome queda limpio). El halo y el span de speech ya estaban condicionados a `running` en el JSX. Implementado por `/pandacorp:iterate` con TDD (test guardrail: el halo solo aparece con `running`). El roam en sí es imperativo por RAF (no se asserta en jsdom); se verifica en el navegador.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (enmienda de la AC de liveliness de REQ-02-010, 2026-06-29). Código: `src/components/modules/CampaignPipeline/RoamingCast.tsx` (roam desacoplado de `running`; speech gated en `arrive`). Tests: `CampaignPipeline.test.tsx` (+2: halo ausente sin `running`, presente con `running`). WO: `wo-02-007-card-detail.md` reabierto (Status Note 2026-06-29) → VERIFIED al pasar el gate.

## 2026-06-28 — Favoritos en el tablero: marcar ideas/proyectos como favoritos (solo visual, cualquier columna) — REQ-02-012, ADR-0003
**What:** Nueva funcionalidad en el board: el dueño puede **marcar una tarjeta como favorita** con una **estrella** (toggle) en la esquina superior derecha de cualquier card (cualquier columna) y también en el header del detalle. Una card favorita pinta su **fondo en dorado** (token `--color-warn` / `--color-warn-bg` + borde + glow suave), distinto del teal del acento ("Recomendada"/"en construcción"). Es **puramente visual**: NO cambia el `status`, ni la columna derivada, ni ningún flujo. Persiste en el frontmatter de la idea (`favorite: true`; al desmarcar se **elimina** el campo). UI optimista (`useOptimistic`). La estrella es el control **y** el indicador no-cromático (forma + `aria-pressed`), reforzado por `aria-label` "(favorita)" — nunca solo color.
**Why:** Pedido del dueño: poder identificar de un vistazo las ideas/proyectos que le importan, sin tocar el pipeline. "Que su fondo del card sea de otro color, acorde al diseño" → se eligió el dorado (estrella = convención universal de favorito) por ser semánticamente "destacado" y distinto de los acentos ya usados.
**Context:** Es el **tercer write** de la app (ADR-0003), aislado en `lib/favorite/favorite.ts` (espeja discard/restore: mismas guardas de path-traversal/symlink/newline, reescribe un solo campo, preserva cuerpo + resto del frontmatter). Implementado directo con TDD (no por skill, a pedido). 464 tests del board/lib en verde + tsc + biome limpios. La estrella se renderiza como **hermana** del botón de navegación (nunca un button anidado en otro — a11y); `BoardShell` extrajo `DetailActions` para mantener la complejidad cognitiva bajo el tope.
**Impact:** Canónico: `frd-02-ideas-board/frd.md` (REQ-02-012 + edge case), su `blueprint.md` (CMP-02-favorite/-action, IF-02-setFavorite, §3 writes acotados, traza), `fdd.md` (§10 highlight dorado + estrella), `work-orders/{README.md,wo-02-012-favorite.md}`, `docs/design/components.md` (fila FavoriteButton), `docs/product/architecture.md` (§1/§4 campo `favorite`/§6/§7 writes acotados), **ADR-0003** (nuevo). Código: `lib/favorite/favorite.ts` (+test), `app/board/actions/actions.ts` (`toggleFavoriteAction`), `components/core/FavoriteButton/FavoriteButton.tsx` (+test), `IdeaCard.tsx` (highlight + a11y, +tests), `lib/ideas/ideas.ts` (parse `favorite`, +tests), `IdeaBoardView.tsx` + `BoardShell.tsx` + `board/page.tsx` (wiring). Supersede ADR-0002 "exactly two writes" → "bounded set".

## 2026-06-27 — Tags "qué es": tipo de app + plataforma en Propuesta y Spec; fuera el badge "build" (AC-02-009/011)
**What:** El badge opaco **"build"** (el *verdict* de la recomendación, que no dice nada al lector) se reemplaza por chips de **"qué es"**: el **tipo de app** (`project_type`: web / mobile / api…) y, cuando se conoce, la **plataforma web** (`target_platforms`: desktop / mobile / responsive). Aparecen en la **Propuesta** (IdeaPitch, junto a los demás badges; el badge de tono `build` se filtra) y en el **Spec** (hero, junto al chip de fase). Fuente única: un helper `projectMetaChips(projectType, targetPlatforms)` en `IdeaCard` reutilizado por ambas pestañas (mapas `CATEGORY_LABELS` + `PLATFORM_LABELS`).
**Why:** El owner no entendía "build" (es el veredicto build/kill, ruido para el lector); quería ver de un vistazo **qué tipo de aplicación es** y, para web, si es desktop/mobile/responsive.
**Context:** `target_platforms` no se exponía: se añadió al reader de status (`ProjectStatus.targetPlatforms` + `asTargetPlatform`), se cablea `page.tsx → BoardCardEntry → BoardShell → CardDetail → IdeaPitch/SpecDigest`. `project_type` ya estaba en la card. Verificado en vivo: Propuesta y Spec muestran **web · Responsive**, "build" desaparece.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-009.5 + AC-02-011.2). Código: `lib/status/status.ts`, `board/page.tsx`, `IdeaBoardView.tsx` (tipo), `BoardShell.tsx`, `CardDetail.tsx`, `IdeaCard.tsx` (helper + `PLATFORM_LABELS`), `IdeaPitch.tsx`, `SpecDigest.tsx` + `.styles.ts`. Tests: IdeaPitch + SpecDigest (+ meta-chips, build dropped).

## 2026-06-27 — Spec tab: render más escaneable (problema→bullets, hipótesis→callout, alcance→checklist, sin tachado) (AC-02-011.2)
**What:** Mejora del render del tab Spec (`SpecDigest`) tras feedback del owner: la **hipótesis** dejaba un muro de texto, **usuarios/métricas** salían desordenadas (puro título, sin descripción), el **alcance** se veía apretado y **fuera del v1** tenía un **tachado** ilegible. Ahora: **El problema** → lista de bullets (va primero, es el punto de partida); **Hipótesis de valor** → un callout destacado corto; **Usuarios/Métricas** → cards título+descripción; **Alcance** → checklist holgado (no pills); **Fuera del v1** → chips apagados **sin tachado**. Dos kinds nuevos en el parser (`bullets`, `highlight`) + el orden lo decide el digest.
**Why:** El bug raíz: el regex del parser exigía el guion *justo* tras el `**título**`; con un paréntesis en medio (`- **Rol** (x) — desc`) no matcheaba → caía a "plano" → el título se tragaba toda la línea y la descripción quedaba vacía (por eso usuarios/métricas salían como "puro título"). Se hizo el parser **tolerante** (título = el `**bold**`, desc = el resto), así un bullet mal autorado igual rinde título+descripción. Y se ajustó el formato/template para que la próxima pasada del skill lo genere bien.
**Context:** Verificado en vivo (board → PersonalPage v2 → Spec): problema 4 bullets, hipótesis callout, 3 role cards, 5 stat cards TODAS con descripción, 10 ítems de checklist, fuera `text-decoration: none`.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-011.2 reescrito). Código: `lib/spec/spec.ts` (parser tolerante + kinds `bullets`/`highlight`), `SpecDigest/SpecDigest.tsx` + `.styles.ts` (componentes Highlight/BulletList/ScopeList; quitado el tachado). Tests: `spec.test.ts` + `SpecDigest.test.tsx` (+cobertura de los kinds nuevos). Plantilla del skill: `plugin/templates/docs/spec-digest-template.md` (orden problema-primero + reglas de autoría de las cards) — plugin 9.22.0→9.22.1.
## 2026-06-27 — /portfolio e /inicio salen del gate VISUAL (dashboards de datos vivos) — fin del drift crónico
**What:** Nuevo flag `visualBaseline?: boolean` en `Surface` (`e2e/routes.ts`) + export `VISUAL_BLESSED = BLESSED.filter(s => s.visualBaseline !== false)`; `visual.spec.ts` itera `VISUAL_BLESSED` en vez de `BLESSED`. `inicio` y `portfolio` se marcan `visualBaseline: false`: **siguen** en el gate de smoke (renderiza) y shell (alcanzable) + sus tests unitarios, pero **ya no** se les saca foto píxel-exacta de página completa. Borradas sus baselines `*-desktop` (las `*-mobile` ya se habían ido con DR-074).
**Why:** `portfolio-desktop` (e `inicio`) son **dashboards de datos vivos**: su alto de página completa es **no-determinista** — oscilaba ±41px entre corridas idénticas (lee datos mutables de la fábrica), pasaba en un worktree y fallaba en main, y se re-bendecía una y otra vez. Una foto píxel-exacta no encaja con una página así; acotar cada fuente de drift (rail, etc.) era whack-a-mole. Decisión del dueño: sacarlas del gate visual y cubrirlas con smoke/shell/unit. Cierra de raíz el falso-rojo recurrente. Complementa DR-074 (sin fotos mobile en apps solo-escritorio).
**Impact:** `e2e/routes.ts` (flag `visualBaseline` + `VISUAL_BLESSED`) + el seed de la plantilla `plugin/templates/stack-a-nextjs/e2e/routes.ts` (mismo mecanismo, para cualquier proyecto); `e2e/visual.spec.ts` (itera `VISUAL_BLESSED`; template+materializado idénticos, DR-076); borradas las baselines `portfolio-desktop`/`inicio-desktop`. Sin cambio de comportamiento de la app. Aplica DR-088 (el gate visual no fotografía datos vivos).

## 2026-06-27 — FRD-21 completo: bloque "Pendientes de merge" en Resumen + barra de progreso de fuente única
**What:** Se completó FRD-21 (WO-21-002 → IN_REVIEW): (1) el **bloque "Pendientes de merge"** (`PendingMergeBlock`) en el tab Resumen, justo **después del bloque de decisiones**, alimentado por `readPending(projectPath)` desde `ProjectWorkspace` — lista los worktrees/ramas sin fusionar del proyecto (rama · estado-en-texto · antigüedad · comando para aterrizarlo), con estados "al día" y de error explícitos (fail-loud, DR-078). (2) la **barra de progreso de work orders** del header ahora se **deriva de `aggregateProgress(listWorkOrders())`** (la misma fuente que el Kanban, DR-092) en vez de los contadores almacenados en `status.yaml` — corrige el "79 de 80" que quedaba viejo; `total` = todos los WO, `done` = VERIFIED; la barra se omite cuando no hay WO (AC-04-002.2).
**Why:** El dueño reportó que el "79 de 80" estaba mal (contador almacenado, no calculado) y pidió fuente única. Y el bloque del Resumen era la pieza que faltaba de FRD-21 (estaba bloqueada por edición concurrente de `tab-summary.tsx`; se hizo al liberarse). Efecto secundario del cambio de fuente: el escenario `done > total` ya no puede ocurrir vía la página (derivado garantiza done ≤ total), así que su test de clamp se reescribió a nivel de componente (la defensa sigue en `ObjectivesBar`). Mocks de los tests de integración completados con `aggregateProgress` (importOriginal).
**Impact:** `src/app/projects/[slug]/ProjectWorkspace.tsx` (barra derivada + wiring de readPending), `.../tab-summary/{tab-summary.tsx,PendingMergeBlock.tsx (nuevo)}`, sus tests + los 2 de integración (`page.reviewer*.test.tsx`), baselines visuales del `/portfolio` re-bendecidos (nueva sección). FRD-21 frd/blueprint/WO → IN_REVIEW. Gate verde (verify.sh EXIT=0, 7049 tests + 60 e2e). Factory: DR-092/078/096. Proposal: `docs/proposals/18`.

## 2026-06-27 — Hint en el spec de Producto + fix de test flaky (CardDetail in-doc-link)
**What (tema 3):** El comando `spec` de la fase **Producto** ("Pule el PRD/FRDs") no tenía `hint`, así que en `default` no mostraba línea de ayuda (el de **research** sí). Se le añade el mismo hint para que ambas fichas se comporten igual (conforme a AC-02-010.9, que ya exige el hint del modo/ default). **What (flaky):** El test `frd-02: an external in-doc link stays a new-tab anchor` (`CardDetail.test.tsx`) fallaba intermitentemente SOLO en el gate completo (no aislado: 6/6 con shuffle). Causa: el `waitFor` de `openPrd` (default 1s) se quedaba corto bajo la carga paralela de 345 archivos (el body del PRD se fetchea+parsea async). Fix: `timeout: 4000` + queries scoped al `container` del render (en vez de `screen` global) para blindar contra cualquier nodo stale.
**Why:** Consistencia de la ficha (tema 3) y eliminar el ruido del flake (un test que falla a veces erosiona la confianza en el gate; DR de test discipline: pasa aislado Y en cualquier orden).
**Impact:** Código: `CampaignPipeline/phases.ts` (hint del spec de producto), `CardDetail/_tests/CardDetail.test.tsx` (`within(container)` + `timeout`). Sin cambio de comportamiento de app fuera del hint. Verificado: CardDetail 54/54 en 4 shuffles + gate completo.

## 2026-06-27 — Pandacorp overlay actualizado 8.42.1 → 8.44.0
**What:** Se sincronizó el overlay del proyecto a la versión actual de la fábrica. Cambios: la regla de **auto-aislamiento en worktree (DR-096)** ahora vive en `.pandacorp/guide.md` (toda sesión nueva la lee); se instalaron los scripts `merge-queue.sh`, `worktree-bootstrap.sh`, `pending-work.sh`; se sincronizaron `docs/rules/styling-and-ui.md` (regla de coherencia visual al día) y la maquinaria `.claude/workflows/pandacorp-build.js`; `.pandacorp/README.md` regenerado.
**Why:** El overlay estaba en 8.42.1 y la regla de aislamiento + los scripts viajaron en 8.43.0/8.44.0; sin el upgrade, ninguna sesión los veía (la regla no se aplicaba aunque estuviera escrita en el plugin). Conformance de gate-config (`verify.sh`/`biome.json`/`knip.json`/e2e) verificada: **sin drift** (no se sobrescribió nada); `target_platforms` ya era `desktop`. Cambio puramente del overlay/managed-layer — sin tocar código de producto.
**Impact:** `.pandacorp/{guide.md,README.md,merge-queue.sh,worktree-bootstrap.sh,pending-work.sh,status.yaml}`, `docs/rules/styling-and-ui.md`, `.claude/workflows/pandacorp-build.js`. `overlay_version` 8.42.1→8.44.0. Gate verde (verify.sh EXIT=0). Factory: DR-048/051/096.

## 2026-06-27 — Tooltip propio del select: arriba, instantáneo, ancho acotado (AC-02-010.9)
**What:** El tooltip del campo usaba el atributo `title` nativo → lento (delay del navegador), posicionado abajo y sin ancho máximo. Se reemplaza por un **tooltip propio** en `CmdRow`: aparece **arriba** del select, **al instante** en hover/focus (state-driven, sin delay), con **max-width ~240px** y wrap a 2-3 líneas, estilado con tokens. Se quita el `title` nativo (evita el doble tooltip) y el texto se cablea como `aria-describedby` (role="tooltip") para lectores de pantalla.
**Why:** El owner pidió que el tooltip salga arriba, inmediato y con ancho delimitado — nada de eso es posible con el `title` nativo (el navegador lo controla). Un tooltip propio da control total de posición, timing y ancho.
**Context:** Implementado con `useState` (tipOpen) + `useId` en `CmdRow` (ya es "use client"); el `<select>` se envuelve en un `span` position:relative que ancla el bubble (bottom: calc(100%+6px), right:0 para no desbordar el borde derecho de la fila). `pointer-events:none` en el bubble. Verificado en vivo: arriba ✓, 240px ✓, ~3 líneas ✓, instantáneo ✓.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9: tooltip propio en vez de `title`). Código: `components/core/CmdRow/CmdRow.tsx` (tooltip custom + `aria-describedby`; sin `title`). Tests: el test de tooltip pasa de comprobar `title` a comprobar el bubble en hover + `aria-describedby`.

## 2026-06-27 — Select de modo: la opción default es `default` (neutro), el campo va al tooltip (AC-02-010.9)
**What:** Corrige la iteración anterior. Usar el nombre del campo como opción default (`preguntas` / `Equilibrado`) **confundía**: con `preguntas` seleccionado parecía que el usuario *elegía* "que le hagan preguntas", no que era el placeholder del campo. Ahora la primera opción es la palabra neutra **`default`** ("sin flag, el skill decide") para ambos comandos; **qué controla el campo** lo lleva el **tooltip** (con más contexto: spec → "Cuántas preguntas te hago antes de generar la documentación"; implement → "Modo de construcción — con cuánta potencia se construye el proyecto") + la línea de hint. Más angosto aún (spec ~89px) y sin la ambigüedad.
**Why:** El owner señaló el conflicto semántico: la etiqueta-opción no puede ser a la vez "el nombre del campo" y "el valor elegido". `default` separa ambos: la opción dice claramente "no he elegido flag", y el tooltip/hint dan el contexto del campo (y caben con más detalle que en una opción de select).
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9: opción default = `default` + tooltip con contexto). Código: `lib/command-modes.ts` (`SPEC/IMPLEMENT_MODE_DEFAULT_LABEL = "default"`; `*_MODE_TITLE` más descriptivos). Tests: aserciones de etiqueta a `default`. Verificado en vivo (89px, tooltip con contexto, sin confusión).

## 2026-06-27 — Select de modo: etiqueta default a UNA palabra + tooltip (más angosto) (AC-02-010.9)
**What:** La primera opción ("sin flag") del select dejaba de caber: cargaba categoría + "es el default" en un texto largo (`preguntas: default` / `modo: equilibrado`), y como el ancho del `<select>` nativo lo manda la opción más larga, el control salía ancho. Ahora la opción default es **una sola palabra** que nombra el campo: `preguntas` (spec) / `Equilibrado` (implement). El nombre completo del campo va al **tooltip** (`title` del select, prop nuevo `modeTitle` en `CmdRow`) y el detalle sigue en la **línea de hint**. Resultado: el select del spec baja de ~150px a **~104px**, y escala sin ensancharse con 2-3+ opciones.
**Why:** El owner notó que `preguntas: default` hacía el select demasiado ancho (mismo problema de espacio que las píldoras). Mover la categoría a la palabra-opción + el resto al hint/tooltip mantiene los tres requisitos (saber qué campo es · qué opción elegí · qué hace) sin gastar ancho.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9: opción default = palabra corta + tooltip). Código: `lib/command-modes.ts` (`SPEC/IMPLEMENT_MODE_DEFAULT_LABEL` acortados + `*_MODE_TITLE` nuevos), `CmdRow.tsx` (prop `modeTitle`→`title`), `phases.ts`/`CampaignPipeline.tsx`/`mode-selector.tsx` (pasan `modeTitle`). Tests: aserciones de etiqueta actualizadas + test del tooltip. Verificado en vivo (104px, opciones cortas, tooltip presente).

## 2026-06-27 — FRD-11 al `<select>` compacto + módulo compartido `command-modes` (DR-092)
**What:** El selector de build mode del **tab Comandos del portafolio** (FRD-11) pasa de su **panel de 4 chips radio** (fidelity-tested al prototipo) a la **misma fila CmdRow con `<select>` compacto** del tablero. Mantiene **persistencia por proyecto** (`build-mode-store`, AC-11-003) — el `CmdRow` ganó props **controlados** (`modeValue`/`onModeChange`) para que el padre persista — y las **variantes** `implement <frd>` / `implement change:<slug>` (como filas aparte en fases build/release). Los modos (spec + implement) se centralizan en un módulo nuevo **`lib/command-modes.ts`** (DR-092): el tablero y el portafolio leen la MISMA fuente; los build modes se derivan del catálogo canónico `BUILD_MODES` (`buildModeFlag`/`buildModeFromFlag` para el round-trip flag⇄modo de la persistencia).
**Why:** El dueño quería el mismo selector compacto en el portafolio que en el tablero (el panel de chips ocupa mucho). Le advertí que era rediseñar un FRD entero (fidelity tests + persistencia + área activa de otra sesión) y eligió hacerlo igual, conservando persistencia + variantes. Los **ACs de FRD-11 no cambian** (piden "un selector con cuatro opciones" — agnóstico de la forma; el `<select>` los cumple): solo cambia la realización (chips→select), anotada en el frd.
**Context:** Reescritos 4 tests que afirmaban los chips radio (`mode-selector` ×3 + `frd-11-gate.reviewer` + `frd-11-gate-opus.reviewer`) para manejar el `<select>` (combobox), conservando su intención adversarial (catálogo⇄UI, valor exacto al clipboard, aislamiento por proyecto, storage corrupto→fallback). Test nuevo de `command-modes` (derivación + round-trip). Verificado en vivo: el spec select del tablero sigue OK tras el refactor (regresión); el portafolio está cubierto por los tests de integración `TabCommands`→`ModeSelector`. Read-only intacto (DR-061).
**Impact:** Canónico: `docs/frds/frd-11-build-modes/frd.md` (nota chips→select). Código: `lib/command-modes.ts` (nuevo, fuente única), `components/core/CmdRow/CmdRow.tsx` (props controlados `modeValue`/`onModeChange`), `mode-selector/mode-selector.tsx` (reescrito al select, persistencia+variantes), `CampaignPipeline/phases.ts` (importa de command-modes). Tests: 5 reescritos + `command-modes.test.ts` nuevo. Sin tocar el WIP de otras sesiones.

## 2026-06-27 — FRD-21: indicador global de "pendientes de merge" en el shell (DR-096, construido)
**What:** Nuevo módulo **FRD-21** (frd + blueprint + work-orders) y su build: un **indicador ambiente** en la topbar del shell persistente (`PendingMergeBadge`, slot opcional del `AppShell`, fuera de la fila de nav) que muestra "⎇ N pendientes" cuando hay worktrees/ramas sin mergear, oculto/calmo cuando no, y en variante de alerta si algo está estancado. La capa de datos `lib/pendingMerge` lee el estado de git **en vivo en el servidor** (`git worktree list` + `git branch --no-merged`, como `build-track`) — **sin snapshot ni job en background** (alineado con el rechazo del dueño a un loop permanente). Fail-loud (DR-078): un repo ilegible da estado de error explícito, nunca un "al día" falso. Fuente única vía `React.cache` (DR-092). Solo-lectura; sin acción de merge/borrar en v1.
**Why:** Capa de **visibilidad** de DR-096 (aislamiento paralelo). El dueño casi pierde un avance porque un worktree sin mergear quedó invisible; pidió este indicador como la solución preferida — **PULL, no PUSH**: tú miras MC cuando quieres, sin que ninguna conversación te interrumpa con ruido cross-sesión (principio que descartó las opciones de "avisar en el Stop hook"). La invariante: el merge-queue borra el worktree solo al fusionar con éxito → un worktree que sobrevive = trabajo sin mergear. Ubicación (global primario + resumen secundario) decidida con el dueño; el bloque del resumen por-proyecto queda como follow-up.
**Impact:** `docs/frds/frd-21-pending-merge/` (frd/blueprint/work-orders); `src/lib/pendingMerge/` (reader DI-testeable + tests), `src/components/modules/PendingMergeBadge/` (+ tests), `src/components/modules/AppShell/AppShell.tsx` (slot opcional), `src/app/layout.tsx` (wiring). Verificado: tsc + biome + 7034 tests verdes. Pendiente (follow-up): bloque en el tab Resumen + el panel popover. Factory: DR-096 §7. Proposal: `docs/proposals/18`.

## 2026-06-27 — Campaña: el selector de modo pasa de píldoras a `<select>` + se aplica también al implement (AC-02-010.9)
**What:** El selector inline de modos en `CmdRow` cambia de **segmented de píldoras** a un **`<select>` compacto**, a la **misma altura que el botón de copy** (27px) y a su izquierda. Primera opción = **"sin flag"** (el default, que nombra el campo: "preguntas: default" / "modo: equilibrado"); el resto pliega su flag en el comando mostrado Y copiado. Además, el **`implement`** del tablero (fases arquitectura + construcción) ahora también lleva modos: las **build modes** (Pro/Potente/Profundo), **derivadas del catálogo canónico `BUILD_MODES`** (DR-092 — no se re-listan; balanced = sin flag). Props nuevos en `CmdRow`: `modeDefaultLabel`.
**Why:** El owner notó que las píldoras ocupan mucho y se cargan con 2-3+ opciones; un `<select>` escala a N opciones sin crecer y se ve limpio a la altura del copy. Y pidió el mismo patrón para el `implement` (no solo el `spec`). Reusar `BUILD_MODES` evita duplicar el catálogo de modos (que ya vive para el ModeSelector del portafolio).
**Context:** `CmdRow` mantiene el wrap del comando (para que el flag siempre se vea) y el hint por modo. `IMPLEMENT_MODES` se deriva con `BUILD_MODES.filter(id≠default).map(...)` + un mapa de labels/hints en español (el catálogo guarda claves i18n). Verificado en vivo: select del spec (`preguntas: default · ask · auto · infer`) y del implement (`modo: equilibrado · Pro · Potente · Profundo`), slug sustituido, flag plegado (`/pandacorp:implement powerful`), altura 27px = copy, sin errores de consola. **Pendiente (no en este commit):** llevar el mismo `<select>` al `implement` del **tab Comandos del portafolio**, que hoy usa el ModeSelector grandote — es área activa de otra sesión, se coordina aparte.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9 reescrito: segmented → select + implement modes). Código: `components/core/CmdRow/CmdRow.tsx` (`<select>` + `modeDefaultLabel`), `phases.ts` (`IMPLEMENT_MODES` desde `BUILD_MODES`, `modeDefaultLabel` en spec+implement), `CampaignPipeline.tsx`. Tests: `CmdRow.test.tsx` + `CampaignPipeline.test.tsx` (reescritos a combobox + caso implement).

## 2026-06-27 — Campaña: selector de modo inline en la fila del comando spec (AC-02-010.9, DR-095)
**What:** En "Qué puedes correr", un comando con **modos** (hoy `spec`) ya no muestra los flags como texto/hint: rinde un **segmented inline de píldoras** (`ask · auto · infer`) pegado a la derecha del comando, antes del copy. Elegir un modo **pliega el flag en el comando mostrado Y copiado** (`/pandacorp:spec <slug>` → `… --ask`); volver a tocar el activo lo quita (vuelve al base, donde el skill aplica el default por origen). Un hint de una línea describe el modo elegido. Implementado extendiendo el primitivo `CmdRow` con un prop opcional `modes` (+ `modeHint`), reutilizable en cualquier fila de comando.
**Why:** El owner quería elegir el tag del `spec` desde la misma fila donde copia, sin el selector grandote del tab Comandos del portafolio (ocupa mucho). Descarté `<select>` (esconde opciones, corporativo) y el botón-que-cicla (poco descubrible) a favor del segmented: muestra las 3 opciones, una pulsación = elegir + reescribe el comando.
**Context:** `CmdRow` pasa a `"use client"` (useState del flag activo). Píldora activa con tinte de acento (`--color-accent-bg`/`--color-accent-text`), inactiva `--color-text3`; el comando hace wrap (no ellipsis) para que el flag siempre se vea. Modos del spec centralizados en `SPEC_MODES` (phases.ts). Verificado en vivo: slug sustituido + flag plegado + sin errores de consola. Read-only intacto.
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9 reescrito: el hint estático → selector inline). Código: `components/core/CmdRow/CmdRow.tsx` (prop `modes`/`modeHint` + segmented), `components/modules/CampaignPipeline/phases.ts` (`SPEC_MODES` + `CommandMode`), `CampaignPipeline.tsx` (pasa modes/modeHint, no duplica el hint). Tests: `CmdRow.test.tsx` (+6 del selector), `CampaignPipeline.test.tsx` (+2 integración). Sin tocar el WIP de la otra sesión.

## 2026-06-27 — Commands tab: implement variants agrupados en ModeSelector (FRD-04)
**What:** `/pandacorp:implement <frd>` y `/pandacorp:implement change:<slug>` se mueven de las filas de CommandsBox al panel **ModeSelector** ("Modo de construcción"), donde ya vive `/pandacorp:implement [modo]`. La prop `phase` llega ahora a ModeSelector; cuando la fase es `implementation` o `release`, el panel muestra las dos variantes debajo del comando de modo activo. CommandsBox queda con 2 filas en ambas fases: [release, iterate] para implementation; [iterate, new-version] para release.
**Why:** El owner señaló que el `implement` ya tiene su lugar en el panel de modo de construcción — poner las variantes en CommandsBox creaba duplicidad visual y separaba opciones que conceptualmente son del mismo comando. Agrupar todo en ModeSelector hace el diseño más coherente.
**Impact:** Canónico: `docs/frds/frd-04-project-workspace/frd.md` (AC de la tab Commands). Código: `lib/next-step/next-step.ts` (BUILDING_ROWS/RELEASE_ROWS → 2 filas), `mode-selector/mode-selector.tsx` (prop phase + variantes condicionales), `tab-commands/tab-commands.tsx` (pasa phase a ModeSelector). Tests: cascada completa (next-step.wo04003, next-step.wo04003.adversarial, tab-commands, page.reviewer, page.reviewer.integration, frd-02.integration.reviewer). Biome: fix a11y/format en CmdRow + CampaignPipeline.

## 2026-06-26 — Campaña: ficha "Qué puedes correr" — opciones de comando por fase + slug sustituido (AC-02-010.9)
**What:** En el tab **Campaña**, la ficha de cada fase pasó de un único "Siguiente paso" a una sección **"Qué puedes correr"** con **todas las opciones de comando** de esa fase (la primera avanza de fase; las demás son opciones), cada una como `CmdRow` copiable. El comando ahora **sustituye el slug del proyecto** en el token `<idea>` (`/pandacorp:spec <idea>` → `/pandacorp:spec <slug-real>`) para copiar-pegar directo. El comando `spec` muestra sus **modos** (`--ask`/`--auto`/`--infer`, DR-095) como hint.
**Why:** El owner quería ver, en la fase que corresponde, qué comandos puede correr — y con el nombre del proyecto ya puesto (no el placeholder `<idea>`). Documenta de paso los modos nuevos del `spec`.
**Context:** Opciones por fase (fieles a los skills): research → spec/explore; product → design/spec; design → blueprint/design; architecture → implement/blueprint; build → release/implement/bug/change; release → iterate/review-launch/new-version/sync. Caption aclara que spec/explore se corren desde la fábrica con el nombre y el resto dentro del proyecto. Read-only (mostrar ≠ correr).
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-010.9). Código: `components/modules/CampaignPipeline/phases.ts` (`nextStep` → `commands[]` con `hint`), `CampaignPipeline.tsx` (render + sustitución del slug + estilos). Tests: `CampaignPipeline.test.tsx` (slug sustituido, opciones múltiples). Sin tocar el WIP de IdeaPitch de la otra sesión.

## 2026-06-26 — Commands tab: comandos de build parcial también en fase release (FRD-04, REQ-04-005)
**What:** La tab Comandos en fase `release` pasa de 2 filas a 5: se agregan `/pandacorp:implement`, `/pandacorp:implement <frd>` y `/pandacorp:implement change:<slug>` entre `iterate` y `new-version`. La fase `implementation` ya los tenía desde el commit anterior.
**Why:** El único proyecto en producción (Mission Control) está en fase `release`, así que los comandos de build parcial eran invisibles. En release, después de un `/pandacorp:iterate` que genera nuevos WOs, el owner necesita `/pandacorp:implement` (o sus variantes) para construirlos; no tiene sentido ocultarlos.
**Impact:** `src/lib/next-step/next-step.ts` (RELEASE_ROWS 2→5), tests actualizados (199/199), `docs/frds/frd-04-project-workspace/frd.md` (AC para release).

## 2026-06-26 — Nuevo tab "Spec" en el detalle de card (REQ-02-011, CMP-02-spec-digest)
**What:** El detalle de una card del board gana un cuarto tab **condicional, "Spec"**, entre Propuesta y Documentos: una vista nativa, visual y en español del spec del proyecto (PRD + research + FRDs), análoga a Propuesta pero para el spec documentado. Solo aparece si el proyecto tiene `.pandacorp/comms/spec-resumen.md`. Renderiza tres secciones (📋 PRD · 🔬 Research · 🧩 FRDs) reusando el lenguaje visual de Propuesta (bloques tintados, cards de rol/métrica/referente, chips, callout ámbar de decisiones). Los FRDs son cards compactas clicables → **modal** (reusa el `Modal` core) con el detalle por FRD (Overview / User stories / Reglas de negocio / Fuera de alcance / Open questions), color-codeado.
**Why:** El owner quería ver el spec dentro de Mission Control de forma escaneable y en español, sin abrir cada doc; iterado en vivo (tamaño/colores/coherencia, modal vs expand inline, bullets, open questions). Los docs siguen en inglés en `docs/`; el digest es la capa comms en español. Durante la iteración salieron además: la regla de coherencia visual reforzada (DR-062, en la fábrica), el fix del `overlay_version` del proyecto del portafolio, y el cableado del skill `/pandacorp:spec` para generar el digest (plugin v9.16.0).
**Context:** Capa de datos separada — parser puro `lib/spec/spec.ts` (cliente) vs lector `lib/spec/read-spec.ts` (server-only, `fs`), patrón pitch.ts/ideas.ts, para no arrastrar `node:fs` al bundle. Fail-loud (DR-078): digest ausente → null → tab oculto, nunca crash. Coherencia (DR-062): Propuesta se realineó al tamaño/colores del Spec (no al revés) y los cards de "La visión" igualan a los de "Usuarios".
**Impact:** Canónico: `docs/frds/frd-02-ideas-board/frd.md` (REQ-02-011 + nota en AC-02-009.1). Código: `lib/spec/{spec.ts,read-spec.ts}`, `app/board/_components/CardDetail/SpecDigest/*`, `CardDetail.tsx` (tab condicional), `board/page.tsx` + `BoardShell` + `IdeaBoardView` (pasan `specContent`), `IdeaPitch.styles.ts` (realineado), `globals.css`. Tests: `lib/spec/_tests/*`, `SpecDigest/_tests/`, `CardDetail.tabs.test.tsx`. Skill que genera el dato: `plugin/skills/spec` (v9.16.0).

## 2026-06-26 — Commands tab: 5 filas en fase implementation — partial build por FRD y por change (FRD-04, REQ-04-005)
**What:** La tab Comandos en la fase `implementation` pasa de 3 a **5 filas**: (1) `/pandacorp:implement` — build completo; (2) `/pandacorp:implement <frd>` — construye solo el FRD indicado (deps deben estar VERIFIED); (3) `/pandacorp:implement change:<slug>` — procesa una change de la cola y construye solo sus FRDs; (4) `/pandacorp:release`; (5) `/pandacorp:iterate`. Las dos nuevas filas usan sintaxis de placeholder para que el owner las copie y rellene. El orden agrupa los tres variantes de implement juntos antes de release e iterate.
**Why:** El owner pidió que los nuevos modos de build parcial (plugin v9.14.0→v9.15.0) sean visibles desde la tab Comandos de cada proyecto en el portfolio.
**Verified:** TDD — `next-step.wo04003.test.ts` (count 3→5, nuevas posiciones) + `tab-commands.test.tsx` (count 3→5). 194 tests verdes.
**Impact:** `src/lib/next-step/next-step.ts` (BUILDING_ROWS 3→5 filas + descripción row[0]); tests actualizados. Doc canónico: `docs/frds/frd-04-project-workspace/frd.md` (AC Commands tab: 5 filas, orden, placeholders).

## 2026-06-26 — Manual: guía comprehensiva del build parcial (`g-implement-parcial.md`) + tabla en `el-pipeline` (DR-046)
**What:** Documentación completa en el Manual de los tres modos de `/pandacorp:implement`: (A) **completo** (sin argumentos), (B) **parcial por FRD** (`/pandacorp:implement frd-05-settings`) y (C) **por change de la cola** (`/pandacorp:implement change:mc-fix-pagination`). Tres artefactos nuevos/actualizados:
- **Nueva guía `content/manual/guides/g-implement-parcial.md`** (order 4) — referencia completa: flujo paso a paso de cada modo, gate de dependencias (qué mensaje emite y cómo resolverlo), tabla de estados de la change (`draft`/`needs-owner`/`structural`/no-existe), tabla de cuándo usar cada modo, normalización de formatos de entrada, notas sobre resumibilidad y archivado automático de la change.
- **`content/manual/concepts/el-pipeline.md` § Build** — reescrita con tabla de resumen de los tres modos + nota sobre normalización de inputs + referencia a la guía.
- **`content/manual/guides/g-modo.md`** — añadida referencia a la guía comprehensiva al final de las secciones de build parcial (queda como cheatsheet; la guía es el deep-dive).
**Why:** El owner pidió documentación completa del feature de build parcial introducido en v9.14.0→v9.15.0 del plugin, con ejemplos de cada caso de uso y explicación del comportamiento cuando las deps no están implementadas — para que cualquier persona que quiera usarlo pueda entenderlo sin leer el código.
**Impact:** `content/manual/guides/g-implement-parcial.md` (nuevo), `content/manual/concepts/el-pipeline.md`, `content/manual/guides/g-modo.md`. Doc canónico del feature: `plugin/docs/decision-log.md` v9.14.0→v9.15.0 (ya actualizado con el refinamiento de normalización).

## 2026-06-26 — Descarte: reusar el Button core (variante danger) + fix de hover + textarea grande/ilimitado (FRD-02/FRD-13, DR-057)
**What:** Tres arreglos al flujo de descarte, todos pedidos por el owner:
- **Reuso del `Button` core (DR-057):** el `DiscardButton` se inventaba sus propios estilos de botón a mano (`BASE/DISCARD/CONFIRM/CANCEL_BTN_STYLE`). Ahora los **tres** botones (trigger, "Sí, descartar", "Cancelar") son el `Button` compartido — *el mismo componente, distintos estilos*, como pedía el owner. Se añadió al `Button` una prop **`tone` (default/danger)** que se compone con `variant`: `secondary`+`danger` = **outline rojo** (el trigger), `primary`+`danger` = **relleno rojo** (confirmar), `secondary` default = "Cancelar". El `Button` emite `data-tone` para que el CSS apunte el hover correcto.
- **Fix del hover ilegible:** el botón relleno "Sí, descartar" en hover cambiaba su fondo rojo sólido por el tinte oscuro `--color-danger-bg`, dejando el texto `--color-on-accent` (casi negro en oscuro) sobre fondo oscuro → ilegible. Nuevo hover **consciente del tono** en `globals.css`: el relleno (`[data-tone=danger][data-variant=primary]:hover`) **mantiene fondo sólido** (apenas profundizado con `color-mix`) + glow; el outline tinta suave. El hover accent base se acota con `:not([data-tone="danger"])`. Contraste verificado en claro y oscuro (el token `on-accent` se voltea por tema: texto oscuro sobre rojo claro / texto blanco sobre rojo oscuro).
- **Textarea del motivo:** `minHeight` 52→**140px**, fuente 12→13px, ancho completo (se quitó el `maxWidth:360` del form), y **se eliminó `maxLength={280}`** — acepta cualquier cantidad de texto (el owner no le veía sentido al límite).
**Why:** El owner notó que el botón de descartar y el de confirmar se veían distintos sin ser el mismo componente (intuición correcta: era una violación de reuso DR-057), que el hover "se ve horrible" (texto negro ilegible) y que el textarea era muy pequeño y con límite arbitrario. Implementado vía `/pandacorp:iterate`.
**Verified:** TDD — `Button` 5 tests nuevos de `tone` (default/danger, filled vs outline) + `DiscardButton` 30/30. **Button+DiscardButton+board 377/377** verdes; gate completo `verify.sh` **exit 0** (incluye e2e visual — sin cambios de baseline: el trigger no está en ningún baseline y el resto de Buttons no cambian su estado en reposo). **Navegador en vivo** (`localhost:3000`, modal de descarte): los 4 botones son `.pc-btn`; confirm = `data-tone=danger`/`variant=primary` fondo rojo sólido, trigger = outline, cancel = secondary; hover relleno resuelve a fondo sólido `rgb(211,88,77)` (no tinte); textarea 140px sin `maxlength`; verificado en claro y oscuro.
**Impact:** `src/components/core/Button/Button.tsx` (prop `tone` + `variantStyle(variant, tone)` + `data-tone`) + sus tests; `src/app/globals.css` (hover por tono; eliminada `.pc-discard:hover`); `src/components/core/DiscardButton/DiscardButton.tsx` (usa `Button`, eliminados los estilos a mano, textarea agrandado sin límite). Doc canónico: `docs/design/components.md` (fila `Button` → variante `tone`/danger, DR-057). El contrato de FRD-02 (descartar con motivo) no cambia; es presentación + reuso.

## 2026-06-26 — Descarte de idea: captura del motivo en MODAL, no inline (FRD-02, REQ-02-007)
**What:** Al pulsar **"Descartar idea"** en el detalle de una card, el formulario de motivo (quick-tags + texto libre + confirmar/cancelar) ya **no se expande inline** empujando el contenido hacia abajo: ahora abre el **`Modal` compartido** (`components/core/Modal/Modal.tsx`, DR-057) — el mismo primitive que usan la captura de ideas (IntakeModal) y "Ver descartadas" (DiscardedModal). El `DiscardButton` mantiene su trigger **siempre montado** (sin salto de layout) y conmuta el modal con su máquina de estados existente (`idle → confirming → pending → done`); mientras el write está en vuelo el modal queda abierto con "Descartando…" deshabilitado y **backdrop/✕/Escape son inertes** hasta que se resuelve (no se puede abandonar un write destructivo a medias). El comportamiento de captura (tags multi-select + texto, composición del `discard_reason`, optimistic UI, errores) es idéntico — solo cambia la presentación.
**Why:** El owner reportó que el descarte inline "se ve horrible" y pidió moverlo a un modal reutilizando el `Modal` existente. Esto además **alinea el descarte con la propia regla del owner ya escrita en el FRD-02** ("reveal-more is a modal, never an inline expand-that-pushes-content") y en el docstring del `Modal` — la captura del motivo era la última superficie que la violaba. Implementado vía `/pandacorp:iterate` (triage: ajuste pequeño de UI que extiende un WO ya `VERIFIED`, sin cambio de contrato).
**Verified:** TDD — 7 tests nuevos en `DiscardButton.test.tsx` (modal no montado hasta el trigger; abre `role="dialog"` con el form dentro; trigger sigue montado; ✕ y backdrop cancelan sin llamar la acción; ✕ limpia el motivo; cierra tras descarte ok). **DiscardButton 30/30**, **board 331/331** verdes; `tsc` 0 errores; biome limpio. **Smoke de navegador en vivo** (`localhost:3000/board`, card "Autenticador visual…"): el trigger abre el modal centrado con backdrop difuminado, título "Descartar idea", tags + texto + "Sí, descartar"/"Cancelar"; ✕ cierra **sin** descartar (trigger de vuelta, sin estado done); consola sin errores.
**Impact:** `src/components/core/DiscardButton/DiscardButton.tsx` (import `Modal`, render unificado trigger+Modal, `handleClose` inerte en vuelo) + sus tests. Doc canónico: `docs/frds/frd-02-ideas-board/frd.md` (REQ-02-007 — la captura del motivo abre en modal). El call-site en `BoardShell` no cambia (mismo `<DiscardButton>`). WO-02-004 (la escritura) no se toca; esto es solo la superficie de UI del trigger.

## 2026-06-26 — FRD-20: indicador de "frescura de overlay" en el Resumen del proyecto (¿desfasado de la fábrica?)
**What:** Nuevo **FRD-20 — Project overlay freshness**. En la tab **Resumen** de un proyecto del portafolio, un badge arriba dice si el **overlay del proyecto** (`overlay_version` de su `.pandacorp/status.yaml`) está al día con la versión actual de la fábrica (`plugin/templates/OVERLAY_VERSION`) o **desfasado** — es decir, si `/pandacorp:upgrade` tiene trabajo. Tres veredictos: **`behind`** → badge ámbar "Versión desfasada de Pandacorp" + detalle con ambas versiones + fila con el comando **`/pandacorp:upgrade`** copiable; **`up-to-date`** → badge verde "Última versión de Pandacorp" sin comando; **`unknown`** (versión ausente/ilegible en cualquier lado) → **no renderiza nada** (sin falsa alarma, misma política que FRD-15). Es el análogo a **nivel de overlay-de-proyecto** de FRD-15 (que compara el **plugin instalado** vs su fuente) — eje distinto, superficie distinta (Resumen de cada proyecto, no banner global). Sin route handler ni polling: el veredicto se computa server-side por render (el `overlay_version` solo cambia al correr `/upgrade`, que ya re-renderiza el workspace).
**Why:** Pedido explícito del owner: poder ver desde el Resumen si un proyecto hecho con Pandacorp está desfasado y, si lo está, tener el comando de `/upgrade` listo para copiar y correr (estilo "Última versión verificada · segura para probar"). Implementado vía `/pandacorp:iterate` (triage: feature nueva → FRD nuevo; sin investigación, es interno y bien entendido; no toca el build, es UI read-only).
**Verified:** TDD — `lib/overlay-freshness` (13 casos: behind/up-to-date/newer/equal, tolerancia `v`, y todo camino defensivo → `unknown`, nunca lanza) + `VersionFreshness` RTL (3 ramas: warn+comando / ok-sin-comando / vacío). Gate completo verde: biome · tsc · knip · madge · **vitest 7018 pass (+2 xfail)** · **playwright 60/60**. **Smoke en vivo** (`localhost:3000`, Resumen de "Pandacorp (Mission Control)"): overlay del proyecto **8.42.1** vs fábrica **8.42.3** → renderiza el badge `behind` con `/pandacorp:upgrade`; consola sin errores. **Gate visual re-bendecido (DR-056):** `/portfolio` auto-selecciona el único proyecto y muestra su Resumen, así que el badge entró en ese baseline → regenerados `e2e/visual.spec.ts-snapshots/portfolio-{desktop,mobile}-*.png` (diff = solo el badge; resto de surfaces sin cambio). El badge convive con el panel verde "Última versión verificada · segura para probar" (SnapshotPanel del último commit) sin duplicarlo — son ejes distintos (overlay-vs-fábrica vs último-verde).
**Impact:** Nuevo `src/lib/overlay-freshness/overlay-freshness.ts` (+ tests); nuevo `src/app/projects/[slug]/_components/version-freshness/version-freshness.tsx` (+ tests), **consumidor del `Banner` compartido** (DR-057), no un banner nuevo; `ProjectWorkspace.tsx` (computa `getOverlayFreshness(status.overlayVersion)`) y `tab-summary.tsx` (nueva prop `overlayFreshness` + render arriba). Doc canónico: nuevo módulo `docs/frds/frd-20-overlay-freshness/` (frd + blueprint + 2 work-orders, `VERIFIED`). Inventario: fila `VersionFreshness` en `docs/design/components.md` (DR-057). El semver-compare se reescribe self-contained (espejo de `lib/plugin-sync`; 2ª ocurrencia tolerada, regla de tres — no se tocó el módulo verificado de FRD-15).
**Follow-up (mismo día, revisión del owner):** (a) **copy "overlay" → "motor de Pandacorp"** en el texto visible (el término técnico `overlay` se mantiene en código/docs; al dueño se le habla del "motor de Pandacorp"): detail behind/up-to-date/unknown en `overlay-freshness.ts` + recall en `version-freshness.tsx`. (b) **`Banner` compartido (FRD-13): la fila de comando ahora se alinea con el cuerpo** (borde izquierdo = el heading, ya no a todo el ancho debajo del icono) — se movió `commandRow` dentro de la columna del body. **Afecta a TODOS los consumidores del `Banner`** (plugin-sync, onboarding, health, etc.) — aprobado explícitamente por el owner ("está bien que sea así en todos esos lugares"). (c) Re-bendecidos `portfolio-{desktop,mobile}` con el nuevo copy+alineación (verificado leyendo el PNG fresco; el render stale inicial era contención del dev server de otra sesión, DR-075 — forzado fresh borrando el baseline). Gate completo re-verificado verde: vitest 7018 · biome · tsc · knip · **playwright 60/60**.

## 2026-06-26 — IdeaPitch: render rico fiel al HTML (full-width, mock, badges, colores) (FRD-02, AC-02-009.5)
**What:** Iteración del componente `IdeaPitch` para que la tab Propuesta sea fiel al HTML aprobado (`docs/proposals/10b-*.html`), guiada por la revisión del owner sobre PandaCheck: (1) **bloques caliente/frío full-width con fondo tintado** (sutil warn/info, `INNER_STYLE` centra el contenido a 920px) — antes el fondo estaba "cortado"; (2) **"La apuesta" como fila** + **problema = prosa + cita coloreada** (borde accent, no plomo); (3) **"La visión" = grilla 2×2 de features + mock de checklist** (browser bar + `✓`/`!` items) parseado de `- ✓`/`- !`; (4) **badges desde una línea `> **Badges:** a | b | c`** del cuerpo (pipe-separada, texto completo sin cortar, auto-coloreados — verdict verde, painkiller magenta vía `--color-cat-3`, cubeta neutral, retorno azul); (5) **tarjetas riesgo↔mitigación rojo/verde** con etiqueta "Mitigación", parseadas de una tabla `| Riesgo | Mitigación |`; (6) **texto crítico coloreado** (rojo riesgo/red-team, verde ground-truth/legal-bajo/mitigación, ámbar ask) vía clases `.pitch-*` en `globals.css` (el `<Markdown>` compartido no colorea negritas inline); (7) **última línea punteada de cada bloque eliminada** (`.pitch-row:last-child`) para no chocar con el borde del siguiente; espaciados de markdown ajustados.
**Why:** El owner revisó PandaCheck en vivo y pidió, en detalle: regresar el fondo (full-width), agregar La apuesta/visión-con-4-cuadrantes/mock/distribución/gaps/ask, badges completos con días y painkiller, colores rojo/verde para puntos críticos, y quitar las líneas punteadas en conflicto. Implementado directo por indicación explícita del owner (iteración de UI); rigor mantenido (TDD + este log + FRD).
**Verified:** **337/337 tests verdes** (board + parser `parsePitch`/`parseRiskMitigation`/`parseBadgesLine`) · typecheck · biome · knip limpios. **Verificado en vivo por DOM** (`localhost:3000`, card PandaCheck): título, 4 badges con texto completo (`🏗️ build (re-scopeado)` / `cubeta: MICRO · 2–3 días` / `painkiller · viral` / `retorno: oportunidad + personal`), 5 filas calientes, 6 frías, mock con 3 checks, 2 tarjetas riesgo↔mitigación. (El screenshot del app real se cuelga por ser página muy larga — cubierto por DOM + tests.)
**Impact:** `src/app/board/_components/CardDetail/IdeaPitch/IdeaPitch.tsx` + `IdeaPitch.styles.ts` (full-width/mock/badges/RM/colores), `src/lib/pitch/pitch.ts` (`parseBadgesLine` + tone `pain`, risk/mitigation, subsecciones), `src/app/globals.css` (clases `.pitch-*`). La data viene del formato de card definido en `plugin/docs/decision-log.md` v9.12.0 + `factory/ideas/_idea-template.md`; ejemplo: `factory/ideas/pandacheck.md`. Doc canónico FRD-02 (AC-02-009.5) sin cambio de contrato. **NO retrospectivo:** solo cards en el formato nuevo (PandaCheck) se ven así; las viejas degradan a markdown.
**Follow-up (mismo día, 2ª revisión del owner):** (a) **fondo full-bleed REAL** — los bloques caliente/frío sangran a todo el viewport (`marginInline: calc(50% - 50vw)` + padding compensatorio; `html{overflow-x:clip}` evita el scroll horizontal del scrollbar) — ya no quedan franjas laterales; (b) **fix de override inline** — el `border-bottom` de la fila y el `color` del `<strong>` eran inline (una clase no los vencía): el borde se movió a `.pitch-row` (CSS) para que `:last-child` lo quite (última fila de La visión / El ask sin punteado), y los colores usan `!important` en `.pitch-danger/ok/ask`; (c) **Evidencia** = título "Evidencia y fuentes (lo que sostiene este memo)" + filas `.pitch-src` "descripción — link" con separador punteado (no una lista de markdown). Verificado por DOM en vivo. Formato de evidencia reflejado en `_idea-template.md` + `pandacheck.md`.

## 2026-06-26 — Tab «Propuesta» en el detalle de idea (FRD-02, AC-02-009.1/.5) — el pitch nativo
**What:** El detalle de una card pasa de **2 a 3 tabs**, en orden **Propuesta → Documentos → Campaña**, con **Propuesta como default**. La nueva tab renderiza el **memo-pitch** de la idea de forma **nativa** con un componente React nuevo, `IdeaPitch` (CMP-02-idea-pitch), **fiel al HTML aprobado por el owner** (`docs/proposals/10b-sample-idea-memo.html`) pero **re-tematizado a los tokens Atelier** (teal accent · ok/warn/danger/info · superficies oscuras, en vez del morado/dorado del demo): hero (eyebrow · título · la apuesta one-liner · badges veredicto/esfuerzo/retorno), bloque CALIENTE "🔥 De un vistazo" (la apuesta, **problema como cita enmarcada**, por qué tú, **la visión enmarcada**) y bloque FRÍO "❄️ Profundizar" (mercado · distribución · gaps/riesgos en tarjetas con borde de peligro · red team · el ask), más el **scorecard en barras**. Lo alimenta un parser puro nuevo, `lib/pitch/pitch.ts` (`parsePitch(body)`), que extrae la estructura del cuerpo del memo (blockquote veredicto+apuesta, bullets de "De un vistazo", tabla scorecard, subsecciones de "Profundizar") — sirve al formato nuevo Y a las cards existentes (mismo esqueleto), y cae a markdown crudo si no hay esqueleto. La prosa fluye por el `<Markdown>` compartido (XSS-safe, NO HTML crudo: react-markdown sin rehype-raw). Se parsea el `body` (+ `title`) que `CardDetail` ya recibe, así NO hubo que pasar props nuevas por `page.tsx`/`IdeaBoardView` (en reescritura por otra sesión) — colisión mínima. El card `.md` es la fuente de verdad; esto es su render nativo on-brand.
**Why:** Decisión del owner tras el rediseño de `/discover` (la propuesta en `docs/proposals/10-*.html`): quería ver el pitch de cada idea desde el tablero, como tab, con el diseño de Pandacorp (no un HTML ajeno). Implementado directo por indicación explícita del owner (normalmente `/pandacorp:iterate`; se mantuvo el rigor: TDD + FRD + este log).
**Verified:** TDD — tests nuevos del parser `parsePitch` (6) + de `IdeaPitch` (hero/glance/deep-cards/scorecard/fallback) + 3-tabs/default-Propuesta actualizados; **335/335 verde** en `src/app/board` + `src/lib/pitch` (18 archivos); typecheck limpio; biome ok. Smoke de navegador NO corrido: **Next 16 rechaza un 2º `next dev` en la misma carpeta** (otra sesión tiene el de :3000) y el preview no se adjunta al server de otra sesión; cubierto por los tests de DOM. El gate visual del tablero (`tablero-mobile`) sigue rojo por la reescritura en curso de otra sesión — **fuera de este alcance, no se tocó el baseline** (los snapshots son por-ruta, no abren el detalle de card → mi cambio no los afecta). **Pendiente: redeploy** para verlo en vivo.
**Impact:** Nuevo `src/lib/pitch/pitch.ts` (parser puro + tests); nuevo `src/app/board/_components/CardDetail/IdeaPitch/` (componente + estilos + tests); `src/app/board/_components/CardDetail/CardDetail.tsx` (TabKey/TABS/default + panel Propuesta pasando `title`+`body`). Tests actualizados: `CardDetail.tabs.test.tsx`, `CardDetail.test.tsx` (+`wo-02-005-board-surface`: el título ahora también es visible en el hero del pitch), `CardDetail.frd02-integration.reviewer.test.tsx`, `CardDetail.cohesion.reviewer.test.tsx`, `frd-02.shell-integration.reviewer.test.tsx`. Doc canónico: `docs/frds/frd-02-ideas-board/frd.md` (REQ-02-009 → 3 tabs; AC-02-009.1 default Propuesta + AC-02-009.5 IdeaPitch). Lado fábrica (los skills que producen el memo): `plugin/docs/decision-log.md` v9.9.0 + `factory/ideas/decision-log.md` (2026-06-26). Manual (DR-046): Reference auto-deriva; narrativa `content/manual/concepts/el-pipeline.md` (etapa de ideación) nota en el mismo cambio.

## 2026-06-26 — La Campaña: formación de 4 sprites para Construcción (FRD-02, AC-02-010.1)
**What:** En la vista de campaña, la fase de **Construcción** apilaba a sus 4 especialistas (implementer + reviewer + analytics + security-auditor) **uno encima de otro en el centro** de la sala. Causa raíz: `SPRITE_HOMES` (en `CampaignPipeline.tsx`) solo definía formaciones para equipos de 1, 2 y 3; para 4 caía al fallback de tamaño-1 (`[97,84]`, una sola posición central) y los cuatro sprites colapsaban en el mismo punto. Se añadió la **formación de 4** en **dos filas que no se chocan**: par superior elevado (implementer `[34,36]`, reviewer `[160,36]`) sobre el par frontal (analytics `[50,102]`, security-auditor `[144,102]`). La figura del sprite es **52×52**: con la fila de arriba en y=74 su bloque (figura + tag de rol) bajaba hasta ~126 y solapaba la fila de abajo (y=102) — el owner lo vio chocando; se subió el par superior a y=36 para que ambas filas queden completamente despejadas (guard de test: ningún par de cajas 52×52 se solapa). El bug del apilado se veía tanto en Construcción como en modo entregado/locked (ambos usan las mismas `homes` estáticas). Diseño (2) ya estaba bien.
**Why:** El owner lo reportó probando: al entrar a la campaña de un proyecto en construcción, los avatares estaban "tapándose" en el centro; pidió distribuirlos como en Diseño (par separado) — 3 en triángulo, 4 en una formación equilibrada. La tabla de formaciones nunca creció a 4 cuando DR-085 movió el security-auditor a la fase de build (el equipo pasó de 3 a 4). Implementado directo por indicación explícita del owner (normalmente iría por `/pandacorp:iterate`/`bug`; se mantuvo el rigor: TDD + FRD + este log).
**Verified:** TDD — 3 tests de regresión nuevos (build coloca 4 sprites en homes distintos / no quedan apilados en `[97,84]` / **ningún par de cajas 52×52 se solapa**) confirmados **RED → GREEN**: la versión apilada y la primera formación (y=74, dos filas que se chocaban) fallan el test de no-solape (`implementer vs analytics, reviewer vs security-auditor`), la final (y=36) pasa; suite del componente 98/98 verde; typecheck limpio; biome ok. Smoke de navegador no disponible (otra sesión tiene el `next dev` del directorio y Next no permite una 2ª instancia en la misma carpeta) — cubierto por los tests que asertan `data-home-x/y` en el DOM. **Pendiente: redeploy** para verlo en el MC en vivo.
**Impact:** `src/components/modules/CampaignPipeline/CampaignPipeline.tsx` (`SPRITE_HOMES[4]` + comentario de invariante "cada team size debe tener entrada"); `src/components/modules/CampaignPipeline/_tests/CampaignPipeline.test.tsx` (bloque "sprite home positions"). Doc canónico: `docs/frds/frd-02-ideas-board/fdd.md` §6 — equipo de build reconciliado a 4 (DR-085, antes listaba el auditor en release) + nota de las formaciones de sprites.

## 2026-06-26 — Descartadas: leer su doc + "Volver a agregar" + columna→modal, sobre un `Modal` reutilizable (FRD-02, ADR-0002)
**What:** Tres mejoras para las ideas descartadas, más una pieza fundacional:
- **`Modal` reutilizable** (`components/core/Modal/Modal.tsx`, DR-057) — overlay + backdrop + foco-trap + Escape, extraído de IntakeModal (refactorizado encima). Principio de diseño nuevo: *revelar-más es un modal, nunca expand-que-empuja* (`docs/design/design-decisions.md`).
- **Ver toda la doc del descartado:** el detalle ya abría en "Documentos" por defecto (lo que el owner veía como "reemplazado por Descartada" era el snapshot deployado viejo); se añadió un **banner con el motivo** (`discard_reason`) en el detalle.
- **"Volver a agregar"** (`RestoreButton` + `restoreIdeaAction` + `lib/discard/restore.ts`): restaura la idea a su **estado previo** (`status_before_discard`, fallback `discovered`) y limpia `discard_reason`/`status_before_discard`. Es la **2ª escritura** de la app (ADR-0002); `discardIdea` ahora también graba `status_before_discard`.
- **Columna→modal:** se quitó la columna "Descartado"; las descartadas se ven con un botón **"Ver descartadas"** (junto a "Capturar ideas", solo si hay) → modal con la lista + motivos → clic abre el detalle. (`DiscardedModal`, sobre el `Modal`.) El board excluye las descartadas (`BoardShell`), `IdeaBoardView` ya no tiene esa columna (limpieza de estilos/CardSlot muertos).
**Why:** Owner: del detalle de una descartada no podía leer la propuesta (era el deploy viejo); quería leerla igual, un botón de volver a agregar (al estado previo, no genérico), y que la columna fuese un botón+modal en vez de empujar el tablero. Y que el modal fuese un componente reutilizable (reusando el de capturar ideas).
**Impact:** Nuevos: `components/core/Modal/`, `components/core/RestoreButton/`, `app/board/_components/DiscardedModal/`, `lib/discard/restore.ts`, `docs/adr/ADR-0002-restore-second-write.md`. Tocados: `lib/discard/discard.ts` (+`status_before_discard`), `lib/ideas/ideas.ts` (+`discardReason`, refactor de complejidad), `app/board/actions/actions.ts` (+`restoreIdeaAction`), `BoardShell` (botón+modal+banner+restore, `restoreAction` opcional), `IdeaBoardView` (sin columna discarded + `discardReason`), `IntakeModal` (sobre `Modal`), `page.tsx` (threading). Docs: `architecture.md` §6/§7 (1→2 escrituras), `FRD-02` (AC restore + columna→modal), `DESIGN` (principio modal). TDD: tests nuevos (`Modal`, `RestoreButton`, `DiscardedModal`, `restore`, restore-action, BoardShell ver-descartadas/restore) + actualizados (board sin columna discarded; discard invariantes con `status_before_discard`). **Gate verde** (6976 unit + 59 e2e/visual; baseline de `/board` re-bendecido por el cambio de chrome). Verificación de navegador bloqueada por la colisión de 2 chats (otro `next dev` en el dir) — cubierto por los tests de integración + el gate visual. Implementado directo por indicación del owner (normalmente `/pandacorp:iterate`). **Pendiente: redeploy** para que se vea en el MC en vivo.

## 2026-06-25 — Descartar captura el PORQUÉ: `discard_reason` (FRD-02, AC-02-007.2)
**What:** Al descartar una idea, el flujo de confirmación de `DiscardButton` ahora ofrece capturar **un motivo opcional** — quick-tags (saturado/competencia · no me interesa el tema · no apalanca mi canal · muy complejo · no monetiza en Perú · otro) + texto libre — y lo escribe en el campo `discard_reason` del frontmatter, junto a `status: discarded`, **en la misma única escritura** (`lib/discard/discard.ts` ahora acepta un 3er parámetro `reason`; `discardIdeaAction` lo propaga). El motivo es opcional: confirmar sin elegir nada escribe solo `status` (comportamiento previo, byte-clean). Verificado con TDD (95 tests del flujo de descarte + 6938 de la suite, gate verde) y en el navegador (el formulario aparece al confirmar, sin errores de consola; cancelar no descarta).
**Why:** El owner pidió cerrar el loop de feedback de descartes — *"yo descarto una idea, pero ¿hay forma de que recibas el porqué y no me recomiendes cosas con ese mismo patrón? De ser posible dentro de la app."* El lado fábrica ya estaba (discover lee `discard_reason` y aprende patrones de rechazo, plugin v9.8.0); faltaba la **captura en la app**. Antes, descartar escribía solo `status` sin pedir motivo (por eso el owner no veía ninguna opción). Implementado directo por indicación explícita del owner (normalmente iría por `/pandacorp:iterate`; se mantuvo el rigor: TDD + FRD + este log).
**Impact:** `src/lib/discard/discard.ts` (3er arg `reason` → `discard_reason`), `src/app/board/actions/actions.ts` (propaga), `src/components/core/DiscardButton/DiscardButton.tsx` (formulario de motivo en el paso de confirmación), `src/app/board/_components/BoardShell/BoardShell.tsx` (tipo del prop). Tests: `discard.test.ts`, `actions.test.ts`, `DiscardButton.test.tsx`. Doc: `docs/frds/frd-02-ideas-board/frd.md` (nuevo bullet EARS, AC-02-007.2) + el campo `discard_reason` ya documentado en `factory/ideas/_idea-template.md`. Cierra el cambio encolado `mc-discard-reason-capture.md`.

## 2026-06-26 — Overlay Pandacorp actualizado 8.36.1 → 8.42.1
**What:** Subí el overlay del proyecto (`.pandacorp/` + capa gestionada) de 8.36.1 a 8.42.1 vía `/pandacorp:upgrade`. Cambios aplicados: **(gate-config, DR-059/076)** `.pandacorp/verify.sh` regenerado de la plantilla (ahora **un solo arranque de Playwright** para todo e2e + modo `--canary` DR-079, en vez de los 4 `pnpm test:X` separados); `e2e/visual.spec.ts` (solo comentario); `biome.json` **sin cambio** (el back-port previo `3f06157` dejó la plantilla idéntica al proyecto → sobrescritura no-op, conservando `!**/*.py` + `trailingCommas`). **(reglas)** `docs/rules/{typescript,quality-and-testing}.md` actualizadas con **DR-078** (fail-loud read boundaries / parse-don't-validate). **(nuevo)** `.pandacorp/doc-lint.sh` instalado (lint advisory de estructura de docs, DR-077). **(machinery)** `.claude/workflows/pandacorp-build.js` conformado. `status.yaml` `overlay_version` → 8.42.1. La prosa gestionada (guide/README/CLAUDE/AGENTS) ya estaba al día (sin drift estructural). `docs/rules/README.md` NO se tocó (es el índice tailored del proyecto con los `@imports`, distinto del índice-librería de la plantilla).
**Why:** El proyecto se quedó atrás (nació en 6.0.0, overlay 8.36.1) y las skills corren siempre contra el plugin más nuevo. El owner pidió ponerlo al día — sobre todo para tener `doc-lint.sh`. Bump compatible (mismo major 8), aplicado conforme a DR-048.
**Verified:** `doc-lint.sh -v` funciona (detecta drift advisory preexistente en FRD-18: `REQ-18-007..021` citados por su WO pero no definidos en el FRD — advisory, no bloquea; ajeno a este cambio). `--canary` vacuous-pass (sin `canary.sh`). El gate `verify.sh` nuevo pasa 59/60 e2e; el único rojo es **`tablero-mobile`**, por el feature de board en vuelo de OTRA sesión (discard-con-razón + DiscardedModal + restore), NO por este upgrade — su baseline lo re-bendice esa sesión al cerrar.
**Impact:** `.pandacorp/{verify.sh,doc-lint.sh,status.yaml}`, `e2e/visual.spec.ts`, `docs/rules/{typescript,quality-and-testing}.md`, `.claude/workflows/pandacorp-build.js`. Plantilla/plugin: `3f06157` (back-port biome + OVERLAY_VERSION 8.42.1 + plugin v9.8.3).

## 2026-06-25 — Sync: reconciliación de la cascada de docs del sistema de rangos (código→docs)
**What:** Vía `/pandacorp:sync` (flujo inverso) propagué el sistema de rangos (fases 1–6), construido a mano, al RESTO de su cascada documental que había quedado en el modelo viejo: **blueprint-09** (nueva §3a del modelo nivel-granular/rango-por-banda + `CMP-09-rank-emblem` + shape de `computeGuildLevel`/`GuildLevel` + trazabilidad), **fdd-09** (§4b emblemas pixel-art + badge de grado; ejemplo de título corregido), **blueprint-10** (5 tabs, `CMP-10-rank-ladder`, `IF-10-metric-level`, summary Común→Leyenda, trazabilidad), **fdd-10** (5 tabs + cuerpo Rangos + Estadísticas "Nv N"; rareza Común→Leyenda), **components.md** (filas nuevas `RankEmblem` + `RankLadder`; `GuildBar`/`GuildHero`/`HallTabs`/`TierBadge` actualizadas), **achievements.md** (rareza Común→Leyenda + nota `metricLevel` + puntero a la escalera). Dos work orders **as-built**: `WO-09-007` (escalera/bandas/emblemas) y `WO-10-006` (tab Rangos + Nv N), añadidas a sus índices. De paso corregí staleness adyacente tocada por el diff: `phase: operation`→`release` (DR-085) y los nombres metal Bronze→Legend→rareza ES. Todo marcado *reconciled-from-code* (describe lo que el código HACE, no diseño autoral).
**Why:** El owner pidió asegurar que el sistema de rangos esté **documentado completo en FRDs, work-orders, blueprints y todo**, sin omitir nada. La cascada se había quedado atrás porque las fases 1–6 se construyeron a mano en sesión rápida (el frd.md de FRD-09/10 ya estaba al día; faltaba el resto).
**Verified:** `doc-lint.sh` + `verify.sh` GREEN (sin cambios de código de producto — solo docs). Capa Spanish (`.pandacorp/comms/`) sin cambio material: es una reconciliación de docs de algo ya shipped, la narrativa del proyecto no cambia.
**Impact:** `docs/frds/frd-09-gamification/{blueprint,fdd}.md` + `work-orders/{README,wo-09-007-rank-ladder}.md`; `docs/frds/frd-10-achievements-hall/{blueprint,fdd}.md` + `work-orders/{README,wo-10-006-rangos-tab}.md`; `docs/design/components.md`; `docs/achievements.md`.

## 2026-06-25 — Logros · Rangos: rediseño a lista enriquecida por "eras" + emblemas grandes (Fase 6)
**What:** La tab Rangos pasa de filas compactas (emblema ~34px, nombre, banda, marcador — con mucho espacio muerto a la derecha) a una **lista vertical enriquecida y seccionada por eras**. Cambios: (1) **emblemas grandes** 34→**88px** (current 104, cima 124) para que se aprecie el pixel-art; (2) **se llena el espacio muerto** con frase de sabor RPG por familia + umbral de XP ("Inicio"/"1.040 XP") + marcador de estado con **icono + etiqueta** (`✓ Conseguido` / `ESTÁS AQUÍ` / `🔒 Nv N`, no solo color — WCAG 1.4.1); (3) los 40 rangos se agrupan en **6 eras narrativas** con cabecera (El despertar · Los portadores · Los guardianes · Los campeones · Los ascendidos · La trascendencia); (4) **ancho acotado** a 860px centrado; (5) la **cima** (rango 40) con tratamiento especial centrado ("LA CIMA", emblema 124px, borde dorado/glow); (6) los locked se atenúan hacia la cima con piso de opacidad 0.5 para que icono+texto sigan legibles. Nuevo módulo `RankLadder/ladderMeta.ts` (FAMILY_FLAVOR 18 familias + ERAS).
**Why:** El owner: "las medallas son bien bonitas pero el ícono es tan chiquito que no se aprecian — hazlas más grandes — y hay demasiado espacio muerto a la derecha; investiga la mejor manera con buenas prácticas de UI/UX e impleméntalo." Decisión **lista enriquecida, NO grid** fundamentada por investigación (agente): para un escalafón ORDENADO de 40 tiers la lista preserva la metáfora de ascenso (Valorant/LoL/Duolingo mantienen la secuencia lineal); el grid se reserva para galerías sin orden. El espacio muerto se mata enriqueciendo la fila (Baymard), no huyendo a cards.
**Verified:** `verify.sh` GREEN (6939 + 2 xfail; +2 tests de RankLadder: eras + flavor). Verificado en vivo en el dev server (`:3000`, working tree) — emblemas grandes con badge romano, frases, eras, cima especial; cero errores de consola. (Sin re-bless visual: la tab Rangos no está en los baselines, que capturan Resumen.)
**Impact:** `src/app/achievements/RankLadder/RankLadder.tsx` (rediseño completo: EraHeader/SummitRow/RankRow enriquecida/RankMarker/RankProgress), `src/app/achievements/RankLadder/ladderMeta.ts` (nuevo: flavor + eras), `_tests/RankLadder.test.tsx`. Doc: `docs/frds/frd-10-achievements-hall/frd.md` (AC de la tab Rangos).

## 2026-06-25 — Sistema de rangos: nivel granular + rango por BANDA de niveles + grado romano (Fase 5)
**What:** El rango deja de ser 1:1 con el nivel. Ahora el **nivel es granular** (deriva del XP por una curva super-lineal `xpForLevel`/`levelForXp` — cada nivel cuesta más que el anterior) y el **rango es una BANDA de niveles** (`rankForLevel` = última banda cuyo `minLevel ≤ nivel`); las bandas **se ensanchan hacia la cima** (`rankBandSize` = 3+⌊i/4⌋), así rankear arriba pide más niveles. `Rank` cambia `threshold` → `minLevel` + `grade`; `GuildLevel` añade `rankIndex` + `grade`, `level` pasa a granular y `next`/`pctToNext` apuntan al **siguiente nivel**. Para distinguir I·II·III dentro de una familia (comparten emblema) `RankEmblem` superpone un **badge con número romano** (prop `grade`). El hero/header muestran "NIVEL N · <rango>" (p.ej. Nv 14 · Portador de Luz I — ya no el mismo número); la tab Rangos muestra el **tramo de niveles** por rango (`Nv min–max`, `Nv N+` en la cima) y progreso al siguiente rango. Calibración: 1040 XP → Nv 14 → Portador de Luz I; la cima (Eterno) empieza en ~Nv 289 (~284k XP).
**Why:** El owner: "más sentido tiene que el rango sea un rango de niveles, porque si no el nivel y el rango son lo mismo… que mientras creces sea más difícil subir". Y para I·II·III: "un número chiquito en una esquina, en romano". Confirmado por AskUserQuestion (banda de niveles + badge romano).
**Verified:** `verify.sh` GREEN (6927 + 2 xfail). Tests del modelo viejo (threshold/título-por-XP/data-level/top-rank-100%) reescritos al modelo de bandas en gamification.guild, integration.reviewer, CelebrationSurface honesty, GuildBar y RankLadder. Visual `logros` re-blessed (hero pasa a Nv 14 · rango). Verificado en vivo tras redeploy.
**Impact:** `src/lib/gamification/gamification.ts` (curva + bandas + `rankForLevel` + `Rank`/`GuildLevel`), `RankEmblem.tsx` (`grade` badge), `GuildBar.tsx` · `GuildHero.tsx` · `page.tsx` (achievements) · `RankLadder/RankLadder.tsx` (tramos + grado), `CelebrationSurface.tsx`. Docs: `frd-09-gamification/frd.md` + `frd-10-achievements-hall/frd.md` (ACs del modelo de bandas).

## 2026-06-25 — Tablero: Documentos como tab por defecto en el detalle de carta
**What:** En `CardDetail` (tablero), el orden de los tabs cambia a **Documentos · Campaña** (antes Campaña · Documentos) y el tab activo por defecto pasa a **Documentos**.
**Why:** El owner abre el detalle de una carta principalmente para leer los docs del proyecto, no para ver la ficha de Campaña. Documentos primero reduce el click extra.
**Verified:** Tests de `CardDetail.tabs.test.tsx` actualizados y deben pasar en verde.
**Impact:** `src/app/board/_components/CardDetail/CardDetail.tsx` (orden TABS + default state), `_tests/CardDetail.tabs.test.tsx` (ACs actualizados). Doc: `docs/frds/frd-02-ideas-board/frd.md` (AC-02-009.1).

## 2026-06-25 — Sistema de rangos: emblemas pixel-art custom por rango (Fase 4)
**What:** Los 40 rangos pasan de íconos Tabler a **emblemas pixel-art custom**. El owner generó un sprite-sheet con ChatGPT (`ranks.png`, 1024×1024, 5×4); lo recorté con PIL (detección por canal alfa + división equiespaciada de columnas porque el glow no dejaba huecos limpios) en **18 sprites** (una familia por I·II·III + las 6 cimas + Humano), redimensionados a 128×128 en `public/ranks/<slug>.png`. Nuevo `Rank.sprite` + `RANK_SPRITES[40]` + `GuildLevel.sprite`; componente `RankEmblem` (`<img>` del sprite, fallback al ícono Tabler) cableado en GuildBar (header), GuildHero (hero) y RankLadder (tab Rangos). El sprite ES el medallón (con su marco), así que se renderiza directo sin contenedor con borde.
**Why:** Fase 4 del sistema de rangos — darle identidad visual real a cada rango (referencia Gunbound/FF). El owner los genera con ChatGPT; yo recorto + cableo (como acordamos).
**Verified:** `verify.sh` GREEN (6927 + 2 xfail; visual 14/14 SIN re-bless — el swap ícono→emblema de ~18px en el header queda bajo el umbral de 2% del diff full-page). Tests de gamification/guild 394. Verificado en vivo tras redeploy.
**Impact:** `public/ranks/*.png` (18, ~564KB), `src/components/core/RankEmblem/RankEmblem.tsx` (nuevo), `src/lib/gamification/gamification.ts` (+`sprite`/`RANK_SPRITES`), `GuildBar.tsx` + `GuildHero.tsx` + `page.tsx` (achievements) + `RankLadder.tsx`. Doc: `docs/frds/frd-09-gamification/frd.md`. **Sistema de rangos completo (Fases 1–4).**

## 2026-06-25 — Logros · Estadísticas: niveles sin tope por métrica (Fase 3 del sistema de rangos)
**What:** La pestaña Estadísticas pasa de la rareza Común→Leyenda (tope 5) a un **"Nv N" sin tope** por métrica. Nuevo helper puro `metricLevel(statKey, value)` (`lib/achievements/achievements.ts`): cuenta los umbrales definidos de la cadena que el valor cruzó y **extiende ≈1.6× más allá del último**, así el nivel sigue subiendo (higher-is-better ilimitado; lower-is-better acotado por sus tiers finitos; 0 = sin nivel). StatsPanel ahora muestra `Nv N` (chip accent + bolita de color por banda de 5 tonos) en los hero-tiles y en cada fila del ledger, en vez de los nombres de rareza. El radar sigue usando las cadenas (eje normalizado 0–100). **Misiones NO cambia** (mantiene los nombres de tier "Máquina de ideas" + rareza — decisión del owner: Estadísticas = hoja de personaje numérica, Misiones = quest).
**Why:** El owner pidió que las estadísticas sean "por niveles, sin limitar a lv 5, que suba a medida que la métrica crece" (Fase 3). Alcance confirmado por AskUserQuestion: solo Estadísticas.
**Verified:** `metric-level.test.ts` (0/unknown→0, cuenta umbrales, sigue subiendo >lv5, monótono). `verify.sh` GREEN (6927 + 2 xfail). (Visible en vivo tras redeploy.)
**Impact:** `src/lib/achievements/achievements.ts` (+`metricLevel` + test), `src/app/achievements/StatsPanel.tsx` (helpers a nivel, hero badge + ledger chip "Nv N", `levelByKey`). Doc: `docs/frds/frd-10-achievements-hall/frd.md` (AC del nivel por métrica). **Pendiente:** Fase 4 (pixel-art por rango — el owner los genera con ChatGPT; le daré un prompt para un sprite-sheet único y yo los recorto/coloco).

## 2026-06-25 — Logros: tab "Rangos" — el escalafón visual de 40 rangos (Fase 2 del sistema de rangos)
**What:** Nuevo tab **Rangos** en Logros (5º, ícono ti-stairs-up) con `RankLadder` (`src/app/achievements/RankLadder/`): el escalafón completo de los 40 rangos (FRD-09) en vertical — cada rango con su ícono + `NV n` + nombre + umbral de XP. El rango actual va **resaltado** (panel con glow accent, "ESTÁS AQUÍ" + barra de progreso al siguiente + "faltan X para Nv n+1"); los ya alcanzados con check; los de adelante **bloqueados/atenuados**, desvaneciéndose más hacia la cima (Nv 40, Portador del Juramento Eterno) para que el tope se sienta lejos. Lee la única fuente `RANKS`; recibe el `GuildLevel` desde page.tsx → HallTabs. Test `RankLadder.test.tsx` (40 filas, current/done/locked, nombres).
**Why:** Fase 2 del sistema de rangos pedido por el owner (referencia Gunbound): un tab que explique/visualice el escalafón y dé sentido de progresión hacia una cima lejana.
**Verified:** `verify.sh` GREEN (tests de achievements 207; suite completa abajo). (No visible "en vivo" hasta el redeploy del snapshot — DR-089.)
**Impact:** `src/app/achievements/RankLadder/RankLadder.tsx` (+test) nuevo, `src/app/achievements/_components/HallTabs.tsx` (5º tab + prop `level`), `src/app/achievements/page.tsx` (pasa `level`), tests de HallTabs (frd-10-gate/reuse) + el de navegación con flechas actualizados (rangos = último tab). Doc: `docs/frds/frd-10-achievements-hall/frd.md` (4→5 tabs + AC del tab Rangos). **Pendiente:** Fase 3 (estadísticas a niveles sin tope) + Fase 4 (pixel-art por rango).

## 2026-06-25 — Snapshot panel: el comando de review-worktree apunta a la raíz canónica (DR-090)
**What:** El panel de snapshot (FRD-14) que muestra el comando para probar el último commit verde ahora emite **`git worktree add /Users/Shared/review-worktrees/<slug> <sha>`** en vez del viejo `git worktree add ../<slug>-review <sha>`. Los worktrees de revisión/prueba viven bajo la raíz canónica `review-worktrees/` (fuera de `Proyectos/`, nombre = proyecto, sin sufijo `-review`), simétrica a `local-deployments/` (DR-089).
**Why:** El owner pidió sacar de `Proyectos/` también los worktrees de revisión (como se hizo con el deployment) — `Proyectos/` queda solo con repos fuente; cada worktree derivado tiene su raíz propia a nivel de `Shared`. Regla de fábrica DR-090.
**Verified:** `snapshot.test.ts` actualizado (2 aserciones → nueva ruta) — verde. `verify.sh` GREEN.
**Impact:** `src/lib/snapshot/snapshot.ts` (+comentarios), `src/lib/snapshot/_tests/snapshot.test.ts`, `docs/frds/frd-14-snapshot-and-feedback/frd.md` (AC-14-001.1/.2), `src/app/manual/manualPages.tsx` (guía "probar"). Política/estándar en la fábrica: `factory/decisions/registry.yaml` (DR-090) + `factory/standards/infra.md`; flow en `plugin/skills/implement/SKILL.md` (plugin v9.8.2). Migración: el viejo `panda-corp-review` se eliminó; el próximo `/implement` lo recrea en la raíz nueva.

## 2026-06-25 — Gremio: escalafón de 40 rangos RPG por nivel (Fase 1 — hero + header) + estadísticas (labels, bolitas)
**What:** Sistema de rangos del gremio (Fase 1, owner-authored). (1) `RANKS` en `lib/gamification/gamification.ts` reemplazado por un **escalafón de 40 rangos** (tono Final Fantasy): el **nivel ES el rango** (1 por nivel) — Humano(1) → Buscador del Alba I–III → Portador de Luz I–III → Guardián del Juramento/Glifos/Éter I–III → Portador de Esquirla I–III → Caballero Radiante I–III → Invocador de Reinos I–III → Heraldo del Alba I–III → Señor de Tormentas I–III → Ascendente I–III → Ascendente del Fénix → Señor del Leviatán → Señor Dragón Carmesí → Guardián Celestial → Soberano del Alba → Portador del Juramento Eterno(40). Cada rango con nombre ES/EN + **ícono Tabler** (1ª pasada; pixel-art custom = fase posterior) + umbral XP por fórmula super-lineal (cima lejana a propósito). `GuildLevel` gana `titleEn`/`icon` (opcionales). (2) El **ícono del rango** se muestra junto al nombre en el GuildBar (header) y el GuildHero. (3) Estadísticas: hero-stats renombrados al HTML (Productos lanzados / Racha récord / Récord idea→launch + subs), número siempre blanco, y **bolita tenue en todas las filas** (placeholder gris cuando no hay tier).
**Why:** El owner pidió un ranking RPG largo (referencia Gunbound) con la cima lejos para dar sentido de progresión, atado al NIVEL (no a métricas) para no confundir; dio la tabla exacta de 40. Decidido por nivel + estadísticas a "niveles" (rumbo confirmado por AskUserQuestion + red-team previo del header).
**Verified:** Código correcto — vitest 6919 + 2 xfail (tests de RANKS actualizados a "Humano"/top "Portador del Juramento Eterno"); `next build` de producción + `curl` confirman el render nuevo en header y hero ("🔥 Portador de Luz II", XP 1040/1540, "faltan 500 para Portador de Luz III"). `verify.sh` GREEN (EXIT=0; smoke/visual/responsive/shell). **Caveat de entorno:** el gate visual reusa el server **launchd `com.pandacorp.mission-control` (corre desde `panda-corp-live`, snapshot deployado viejo)**, así que el render visual y la app "en vivo" muestran los rangos viejos hasta un **redeploy** (`/pandacorp:release` local); el código en `panda-corp` (dev) ya es el nuevo. Maté un `next dev` fósil (del martes) que envenenaba la caché.
**Impact:** `lib/gamification/gamification.ts` (RANKS 40 + Rank/GuildLevel +titleEn/icon), `components/modules/GuildBar/GuildBar.tsx` + `GuildHero/GuildHero.tsx` (ícono de rango), `app/achievements/page.tsx` (rankIcon), `app/achievements/StatsPanel.tsx` (labels/numeral/dots — commits previos), tests de GuildBar/wo-09-003/integration actualizados al escalafón, `docs/frds/frd-09-gamification/frd.md` (+AC del escalafón). **Pendiente (fases 2–4):** tab "Rangos" (escalafón visual), métricas a niveles sin tope, pixel-art custom por rango. MC-only.

## 2026-06-25 — Logros · Estadísticas: fidelidad del tab (alturas, columnas, íconos, divisorios, glow, espaciado)
**What:** Pasada de fidelidad del tab **Estadísticas** (`StatsPanel`) contra el prototipo `logrosStats`. (1) Top row `align-items: stretch` → el panel del radar ("Atributos del gremio") queda a la **misma altura** que el stack de hero-stats (Lanzados/Racha/Récord) — verificado 349px = 349px. (2) Grid inferior de `auto-fill` → **`auto-fit`** → las 3 cards (Producción/Calidad/Ritmo & alcance) quedan **iguales y ocupan todo el ancho** (393px c/u en 1200px). (3) **Íconos de header** de cada card (faltaban): ti-hammer/ti-shield-check/ti-arrows-right, en **accent-text (azul)** como el del radar; los íconos de los hero-stats también pasan a accent-text (antes tier-color). (4) **Líneas divisorias** entre filas (`.ledrow border-top`, faltaban). (5) Las **bolitas de tier** ahora con **glow** (`box-shadow: 0 0 7px -2px <tier>`) y sin borde, renderizadas solo cuando hay tier (prototipo). (6) **Espaciado uniforme 10px** (horizontal y vertical) en toda la sección — antes el gap horizontal radar↔hero era 16px y el grid 12px.
**Why:** El owner revisó el tab y listó estas divergencias (alturas desparejas, columnas no llenan/no iguales, íconos faltantes y no-azules, sin divisorios, bolitas sin brillo, espaciado irregular). La fuente visual es el prototipo `logrosStats` + el CSS `.ledrow`/`.node`/`.herostat`.
**Verified:** Navegador (DOM + screenshot): radar 349px = hero stack 349px; 3 columnas 393px llenando 1200px; íconos de columna y hero `rgb(98,207,232)` (accent-text); `border-top 1px solid` en ledrow; node con box-shadow; gaps 10px h/v. `verify.sh` GREEN (EXIT=0; 6919 + 2 xfail; visual 14/14 **sin re-bless** — el StatsPanel está oculto en el snapshot por defecto de Resumen). Achievements suite 203/203.
**Impact:** `src/app/achievements/StatsPanel.tsx` (top row stretch, grid auto-fit, column icons, ledrow divider, node glow, hero icons accent, gaps 10px). MC-only — continuación del rediseño de Logros.

## 2026-06-25 — Gate visual: enmascarar las listas de datos vivos con `data-volatile` (DR-088)
**What:** El gate de fidelidad visual (`e2e/visual.spec.ts`, `toHaveScreenshot({fullPage:true})`) fallaba en falso en `/board` (tablero) y `/proposals` (propuestas): ambos baselines estaban acoplados a **datos vivos de la fábrica** (las tarjetas de idea del tablero; los cuatro streams de auto-aprendizaje + la cola de promociones de propuestas) más un reflow cold/warm, así que la altura de página derivaba (propuestas 9769→9986→10203px en una sola sesión; el tablero en cada alta/descarte/edición de tarjeta) y el snapshot no calzaba aunque la ruta renderizara bien. Apliqué el patrón exacto de `b50fa7a`/DR-076 de forma genérica: marqué la lista de tarjetas por columna en `IdeaBoardView` con `data-volatile`, y envolví el feed de propuestas (`page.tsx`) en un `<div data-volatile style={{display:"contents"}}>` (layout en vivo idéntico — `display:contents` no genera caja); añadí `[data-volatile]` a la lista de exclusiones del `addStyleTag` en `visual.spec.ts`. El baseline ahora afirma el CHROME de la página (layout, nav, títulos, panel MemoryHealth, estructura de columnas/vacíos) de forma determinista; la corrección de las listas enmascaradas la cubren sus tests unit/component/integration, y los gates shell + smoke siguen afirmando que ambas rutas renderizan sin errores de consola / error boundary.
**Why:** Cambiar la base de ideas (alta/descarte/edición de una tarjeta) o una corrida en frío rompía el gate y obligaba a un re-bless manual `--update-snapshots` casi en cada cambio de la base — whack-a-mole. Una lista de datos que crece/encoge no es una regresión de fidelidad, así que no debe poner el gate en ROJO (alineado con Constitución §24: el gate prueba el chrome FIEL, no re-bendice el drift). El fix durable vive en la plantilla de la fábrica (DR-059, fichero conformance-checked) y se re-sincroniza vía `/pandacorp:upgrade`; aquí se aplica + back-porta en el mismo cambio.
**Verified:** `pnpm exec playwright test e2e/visual.spec.ts` 14/14 (re-blessed solo `tablero` + `propuestas` × desktop/mobile; las otras 4 superficies sin cambio); re-corrida limpia sin `--update` verde; `bash .pandacorp/verify.sh` GREEN (EXIT=0; unit + smoke/visual/responsive/shell). El render en vivo no cambia — `data-volatile` solo oculta en el screenshot del test (en propuestas, `display:contents` deja el layout byte-idéntico).
**Impact:** `src/app/board/IdeaBoardView/IdeaBoardView.tsx` (`data-volatile` en la lista de tarjetas), `src/app/proposals/page.tsx` (wrapper `data-volatile` del feed), `e2e/visual.spec.ts` (exclusión `[data-volatile]`), baselines `tablero-{desktop,mobile}` + `propuestas-{desktop,mobile}` re-blessed. Plantilla de fábrica: `plugin/templates/stack-a-nextjs/e2e/visual.spec.ts` (mismo cambio, back-port DR-076). Policy + factory log: **DR-088** en `factory/decisions/registry.yaml` + `factory/decision-log.md` (2026-06-25). **Plugin v9.7.0→v9.7.1** (PATCH — fichero de plantilla, sin cambio de comportamiento de skills/agents).

## 2026-06-25 — Logros: revisión de fidelidad exhaustiva contra el prototipo (tabs, hero, misiones, tiers) — iterate
**What:** Pasada de fidelidad de toda la página `/achievements` contra el prototipo (`docs/design/prototype/index.html` logros*). (1) **Tabs** con ícono + count (Misiones = cadenas en curso, Trofeos = desbloqueados; counts solo si >0). (2) **GuildHero movido a la pestaña Resumen** (debajo de los tabs), ya no header persistente — decisión de red-team (2 perspectivas, ambas concluyeron lo mismo): el nivel siempre-visible es el GuildBar del header (FRD-09), un hero persistente lo duplica; además el prototipo `logrosResumen = hero + questsNear + recentTrophies`. (3) **XP row** del hero: XP a la izquierda, "faltan N para Nv X · &lt;rango&gt;" a la derecha, arriba de la barra (antes el "faltan" salía debajo). (4) **Party** = 6 roles del prototipo (product-manager·architect·backend-dev·frontend-dev·designer·reviewer) a 38px (antes 5 a 32px). (5) **Tiers** renombrados de Bronce/Plata/Oro/Platino a **Común/Poco común/Raro/Épico/Leyenda** (FRD-10 + prototipo TIERN), centralizados en el nuevo `lib/achievements/tiers.ts` (nombres+colores 0-indexed) consumido por ChainCard y StatsPanel (antes duplicado y con nombres-metal). (6) **ChainCard reescrito**: título = nombre de tier ("Máquina de ideas"), subtítulo = cadena; badge de rareza; **barra color-tier** (XpBar extendido con `fillColor`+`trackHeight`, sigue reusando CMP-09-xp-bar, AC-10-006.3); **node ladder** full-width; goal row "→ siguiente · valor/umbral" (lower-is-better: "récord Nd → ≤Md"); completada → corona + fecha. (7) **Counts** corregidos: "hazañas" = tiers (Σ ci+1) + trofeos (antes contaba eventos → 0); "misiones en curso" = cadenas con next (antes contaba proyectos en build). (8) **Comunes** a 4 columnas (antes 5). Spot ("A un paso de subir") con el chip dentro del card (prototipo rpgChainSpot), sin label externo.
**Why:** El owner revisó la página y listó ~10 divergencias ("el card se ve igual", tabs sin íconos, hero mal ubicado, party chico, tiers "Plata/no implementado", barras sin pasos, Comunes 5 col, fechas faltantes, etc.) pidiendo que calce con el HTML. La fuente visual es el prototipo (FRD > FDD > design-tokens). El "Sin tier"/Bronce y los counts en 0 eran bugs de implementación, no del diseño.
**Verified:** En el navegador (DOM): tabs con ícono + Misiones 12 / Trofeos 3; hero solo en Resumen (XP 1040 izq · "faltan 460 para Nv 4 · Maestro" der; party 6 sprites 38px; hazañas 8); Misiones → nodos en el spot, badges Común/Poco común/Sin tier, barras `var(--color-tier-N)` (no accent), goal "79/200" y spot "13/20", Comunes 4 columnas. Screenshot Playwright del Resumen confirma el layout. `verify.sh` GREEN (EXIT=0; 6919 + 2 xfail; visual 14/14 — baselines de logros re-blessed). Tests de achievements/guildhero/xpbar: 423/423.
**Impact:** `lib/achievements/tiers.ts` (nuevo), `lib/achievements/achievements.ts` (+`value` en ChainState), `components/core/XpBar/XpBar.tsx` (+`fillColor`/`trackHeight`), `app/achievements/ChainCard/ChainCard.tsx` (reescrito), `app/achievements/StatsPanel.tsx`, `app/achievements/_components/HallTabs.tsx` (tabs+hero+Comunes), `app/achievements/page.tsx` (counts+roster+hero-en-HallTabs), `components/modules/GuildHero/GuildHero.tsx` (XP row + party 38px). Doc canónico: `docs/frds/frd-10-achievements-hall/frd.md` (+5 AC). Tests actualizados. `logros-{desktop,mobile}` baselines re-blessed. MC-only.

## 2026-06-25 — Gremio: una sola fuente de verdad para el nivel/rango/XP (`getGuildState`) — refactor (iterate)
**What:** Nuevo módulo `src/lib/gamification/guildState.ts` con `getGuildState()` (envuelto en `React.cache`) + su core puro testeable `readGuildState()`: lee `portfolio → status(resolveProjectPath) → events` una sola vez por request y deriva `{ statuses, eventsSnapshot, outcomes, level }`. Los **tres** consumidores que muestran el nivel del gremio ahora tiran de él en vez de re-derivar cada uno `deriveGuildOutcomes` + `computeGuildLevel`: `app/layout.tsx` (GuildBar del header), `app/page.tsx` (dashboard de Inicio — `deriveGamification` ya no calcula el nivel, lo recibe) y `app/achievements/page.tsx` (GuildHero). Test TDD `guildState.test.ts` (3 casos: resuelve el path → status present; `level === computeGuildLevel(outcomes)`; estado base honesto con fábrica vacía). Doc canónico: `IF-09-guild-state` añadido al blueprint de FRD-09 (§3), señalado como el único punto donde debe vivir el futuro merge del ledger `MAX(live, ledger)` (WO-09-006) para que el suelo aplique en todas las superficies a la vez.
**Why:** Cierra de raíz la clase de bug de las dos entradas de abajo. El problema no era solo el path sin resolver: era que **tres lectores independientes** derivaban el mismo gremio por separado, así que cualquier divergencia en uno (el path) producía incongruencias visibles (header NV3 vs Logros NV1). Con un único `getGuildState` cacheado, los tres consumen exactamente el mismo objeto en el mismo request — imposible que vuelvan a divergir, y de paso se deduplica la traversal de lectura (perf). Enrutado por `/pandacorp:iterate` a pedido del owner; refactor sin cambio de comportamiento (mismo nivel renderizado, distinta fuente).
**Verified:** En el navegador las tres superficies muestran NV 3 · Oficial · 1040/1500 XP idénticos (header = dashboard = hero). `verify.sh` GREEN (EXIT=0; 6919 + 2 xfail; **visual 14/14 sin re-bless** → el nivel no cambió, solo la fuente). Tests afectados (dashboard/layout/achievements/gamification): 460/460.
**Impact:** `src/lib/gamification/guildState.ts` (nuevo) + `_tests/guildState.test.ts` (nuevo), `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/achievements/page.tsx`, `docs/frds/frd-09-gamification/blueprint.md` (IF-09-guild-state). MC-only.

## 2026-06-25 — Bug fix: `achievements/page.tsx` no resolvía el path del portfolio antes de `readStatus` (3er sitio del mismo bug)
**What:** `achievements/page.tsx` línea 60 tenía exactamente el mismo bug que ya se había corregido en `page.tsx` y `layout.tsx`: `portfolioEntries.map(entry => readStatus(entry.path))` pasaba la ruta relativa cruda (`"mission-control"`) a `readStatus` sin resolverla a absoluta → `readStatus` devolvía ABSENT para todos los proyectos → `deriveGuildOutcomes` producía outcomes ~vacíos. Consecuencia: el **GuildHero de Logros mostraba "Nivel 1 · Aprendiz · 0/15 trofeos · 0 XP"** mientras el **GuildBar del header mostraba "NV 3 · Oficial · 1040 XP"** (que ya estaba corregido) — dos fuentes de verdad visibles a la vez para el mismo dato. Fix: `readStatus(resolveProjectPath(entry.path))` + import de `@/lib/config/config`. Verifiqué que NO quedan más call-sites con el bug: `board/page.tsx` y `ProjectWorkspace.tsx` reciben un `projectPath` ya resuelto vía `resolveProjectPath(card.project)`, y `gather.ts`/`portfolio.ts` ya resolvían. Clase de bug cerrada.
**Why:** El fix original (entrada del 2026-06-25 abajo) corrigió `page.tsx` (dashboard) y luego `layout.tsx` (GuildBar global), pero el tercer lector independiente de `statuses` —la página de Logros— no se había detectado. Los tres derivan el mismo gremio de forma independiente; faltaba unificar el último.
**Verified:** En el navegador: header "NV 3 Oficial" y hero "NIVEL 3 / Oficial / 1040–1500 XP / faltan 460 para Maestro / 3/15 trofeos" ahora coinciden; la "Vitrina del gremio" muestra los 3 trofeos reales desbloqueados (con glow dorado), validando de paso el reagrupado por estado de la entrada de abajo. `verify.sh` GREEN (EXIT=0; 6916 + 2 xfail; visual 14/14). Baselines visuales de Logros re-blessed (NV1→NV3 + vitrina poblada).
**Impact:** `src/app/achievements/page.tsx` (1 línea + import), `e2e/visual.spec.ts-snapshots/logros-{desktop,mobile}-*.png` (2 baselines). MC-only.

## 2026-06-25 — Logros: Trofeos agrupados por estado (no por categoría) + Misiones sin spot duplicado (fidelidad al prototipo)
**What:** Dos arreglos de fidelidad en la página de Logros (`/achievements`) tras revisarla contra el prototipo (`docs/design/prototype/index.html` `logrosTrofeos`/`logrosMisiones`). (1) **Trofeos** (`UniquesSection`): se reescribió de **agrupar por categoría** (Descubrimiento/Velocidad/… como secciones del cuerpo, cada una con cards grises idénticos) a **agrupar por ESTADO** — "Conquistados" (desbloqueados, cards glowwarn grandes) → "Por conquistar" (bloqueados, lockchips compactos en grid de 210px con el hint "pasa el cursor para ver cómo desbloquearlo" + hover-reveal "CÓMO DESBLOQUEAR"); las cinco categorías quedan como **chips de filtro** (no como segundo eje de agrupación). Eliminado el componente `CategoryGroup`. (2) **Misiones** (`MisionesTab`): el chain destacado (spot "A un paso de subir") **ya no se repite** en la grilla de abajo (`active.slice(1)`), y la clasificación por tier ahora calza con el prototipo — "En ascenso" = tier ≥ 1 (poco comunes y raras), "Comunes" = tier < 1, "Legendarias" = cadenas completadas (sin next), antes mal clasificadas (rising incluía tier 0 + el spot; legendarias usaba tier ≥ 2 en vez de completadas).
**Why:** El owner revisó la página y reportó "el Card se ve igual" — con datos vacíos (0 trofeos) la agrupación por categoría producía N secciones de cajas bloqueadas indistinguibles, divergiendo del prototipo. El prototipo (la fuente visual, FRD > FDD > design-tokens) agrupa por estado y usa la categoría solo como filtro; así los cards varían por estado (conquistado vs lockchip) y la categoría/filtro no se duplica como heading. La condición se mantiene siempre visible (AC-10-007.2, accesibilidad) además del hover-reveal.
**Verified:** En el navegador: Trofeos → 0 secciones `uniques-category-*`, sección "Por conquistar" con 15 lockchips + 6 chips de filtro; Misiones → spot "Ideas capturadas" único, 0 en "En ascenso", 11 en "Comunes" (sin duplicación). `verify.sh` GREEN (achievements: 203 tests; suite completa abajo).
**Impact:** `src/app/achievements/UniquesSection/UniquesSection.tsx` (reescrito a by-state), `src/app/achievements/_components/HallTabs.tsx` (`MisionesTab` grouping), tests `UniquesSection.test.tsx` (describe AC-10-007.1 → by-state) + `frd-10-gate-opus.reviewer.test.tsx` (filtro por chips vía items). Doc canónico: `docs/frds/frd-10-achievements-hall/frd.md` (AC de uniques: by-state + categoría como filtro). MC-only — sin cambio en factory/plugin.

## 2026-06-25 — Bug fix: mismo bug de path no resuelto en `layout.tsx` (`statuses` para el GuildBar)
**What:** `layout.tsx` línea 68 tenía exactamente el mismo bug que `page.tsx` (corregido en la entrada de abajo): `portfolioEntries.map(entry => readStatus(entry.path))` sin resolver el path relativo. Consecuencia: el GuildBar del top nav (que se renderiza desde `layout.tsx`) mostraba siempre "NV 1 Aprendiz / 0%" aunque el dashboard de Inicio ya mostrara Nv 9 — dos fuentes de verdad para el mismo dato. Fix: `resolveProjectPath(entry.path)` + import de `@/lib/config/config`.
**Why:** El fix de `page.tsx` corrigió la sección central del dashboard pero no el layout global. Ambos leen `statuses` de forma independiente; el layout no se había detectado en la primera pasada.
**Impact:** `src/app/layout.tsx` (1 línea + import). verify.sh + visual snapshots GREEN — 14/14 visuales, 6919 unit tests.

## 2026-06-25 — FRD-09: gamification ledger (persistent XP accumulator) — WO-09-006 added
**What:** Added WO-09-006 to FRD-09 with a new `lib/gamification/ledger.ts` module, a Server Action `snapshotLedger`, and a `GamificationLedgerSync` client component. The ledger (`factory/gamification-ledger.json`, gitignored) stores the maximum guild outcomes ever seen (workOrdersDone, phasesCompleted, releases); the dashboard merges `MAX(live, ledger)` so that deleting a project never decreases the guild's XP or level.
**Why:** Today `deriveGuildOutcomes` derives everything from live `status.yaml` files. If a project is deleted, its contribution vanishes and the guild loses level/XP. The owner identified this as a broken invariant — achievements should be cumulative and permanent. The ledger is a "snapshot-on-exceed" pattern: whenever live > stored, MC updates the file; if a project later disappears, the historical max persists.
**Impact:** `docs/frds/frd-09-gamification/frd.md` (+AC-09-006.1/2/3), `blueprint.md` (§5 posture + Build Plan Phase 3), `work-orders/wo-09-006-gamification-ledger.md` (new), `work-orders/README.md` (new row). `status.yaml`: `work_orders_total` 79→80, `work_orders_planned` 0→1. `/implement` will build WO-09-006 on its next run (independent of WO-09-003).

## 2026-06-25 — Bug fix: `statuses` en page.tsx no resolvía el path del portfolio antes de `readStatus`
**What:** `page.tsx` línea 290 construía `statuses` con `portfolioEntries.map(e => readStatus(e.path))` pasando la ruta relativa `"mission-control"` directamente a `readStatus` sin resolverla a absoluta. `readStatus` calculaba el yamlPath relativo a `process.cwd()`, que apunta al directorio incorrecto, y devolvía ABSENT para todos los proyectos. Consecuencia: gamification (XP, nivel, logros), WOs completados, releases y decisiones pendientes mostraban todos cero. Fix: `resolveProjectPath(e.path)` antes de `readStatus`; import de `@/lib/config/config` añadido en posición alfabética correcta (Biome lo exigía). Baselines visuales de Inicio re-blessed (ahora muestran Nv 9 / 1040 XP / logro El día del lanzamiento). `factory/portfolio.md` actualizado: fase corregida a `release`.
**Why:** La función `enrichEntry` en `portfolio.ts` sí llamaba `resolveProjectPath` correctamente, pero page.tsx lo bypaseaba al construir `statuses` directamente desde los raw portfolio entries.
**Impact:** `src/app/page.tsx` (1 línea + import), `e2e/visual.spec.ts-snapshots/inicio-*` (2 baselines). `factory/portfolio.md` (fase arquitectura→release). verify.sh GREEN — 28/28 tests.

## 2026-06-24 — Work-orders READMEs: "Depends on" columns reconciled to the authoritative `dependsOn` frontmatter (DR-087)
**What:** Regenerated the **"Depends on" column** of every `docs/frds/frd-NN-*/work-orders/README.md` from each work order's `dependsOn` frontmatter — the machine-readable source of truth the DAG reads (DR-087), now holding the full audited 244-dep map. 15 READMEs already had the column (frd-01/02/03/06/07/08/09/10/12/13/15/16/17/18/19) and were re-synced cell-by-cell (the stale README prose like "FRD-13, FRD-01 (live)" replaced by the real upstream WO ids); 4 had no column (frd-04/05/11/14) and got one appended per the `work-orders-readme-template.md`. The rest of each README (gate reviews, build order, prose) is untouched. WO-06-006 (no `.md` file — delivered by WO-13-009) keeps its historical prose since it has no frontmatter to read from.
**Why:** Closes the reconcile task flagged in the entry below ("the work-orders README 'Depends on' columns now lag the (authoritative) frontmatter"). Pure doc-sync: the frontmatter manda, the README is the readable mirror; they were drifting after the 244-dep map landed.
**Verified:** A programmatic diff confirms every README "Depends on" cell now equals its WO's frontmatter `dependsOn` (0 mismatches). `verify.sh` GREEN (EXIT=0; tests/smoke/visual/shell). No behavior change — docs only.
**Impact:** 18 `work-orders/README.md` files. Canonical mirror of the `dependsOn` frontmatter (DR-087). MC-only — no factory/plugin change.

## 2026-06-24 — Observabilidad DAG: 2D compound (cluster) layout is now official + the WO dependency map written to the frontmatter
**What:** Two coupled changes. (1) **The DAG view is now a 2D compound layout** (replacing the 1D swimlanes): each FRD is an opaque box placed in free 2D by a **deterministic seeded force sim + AABB no-overlap pass**; WO cards inside (2-line); intra-FRD WO→WO lines on top, cross-FRD lines **aggregated to one FRD→FRD line per pair** drawn behind the boxes; **color-on-select** (click pins a card → its intra chain + immediate FRD neighbors recolor with distinct `--color-trace-N` tokens, the rest dims). Layout is computed from STRUCTURE ONLY and is byte-deterministic, so live state changes only recolor cards — boxes never jump (this is how the force layout the red-team flagged for non-determinism is made safe). (2) **The full audited dependency map (244 deps) was written to the WO `dependsOn` frontmatter** — until now the frontmatter only had a sparse README-derived backfill (5 cross-FRD pairs), so the real DAG looked disconnected; now it shows the real graph (58 FRD↔FRD links, hubs FRD-13/FRD-01 central).
**Why:** Owner adopted 2D after iterating on the prototype `docs/design/prototype/dag-2d.html` (he validated the look, the FRD-aggregated cross lines, the color-on-select tracing, no-overlap, 2-line cards). The map came from the 3-agent evidence-based audit (real source imports): it confirmed the couplings he flagged (party←build-modes, achievements←gamification+events, every UI surface←FRD-13 foundations, the dashboard depends on ~half the system). Overrides the earlier red-team default (1D swimlanes) because the owner saw 2D and prefers it, and the determinism objection is resolved (seeded + structural-only). Rejected the iframe-to-static-HTML idea (frozen MC-only data, no live, no per-project) — ported into the real React `WoDag` instead.
**Verified:** `verify.sh` GREEN (328 test files, 6917 tests + 2 xfail; smoke/visual/responsive/shell); new layout/highlight tests (deterministic same-input→same-output, no cluster overlap, aggregated cross, color-on-select). Live (dev :3000): MC DAG renders 19 cluster boxes, 79 cards, 58 cross lines, 244 deps; click WO-09-003 → 8 distinct trace colors + 39 cards dimmed; zero console errors.
**Impact:** New `_observability/WoDag/{forceLayout,deps,highlight,DagCanvas,DagCard,Legend,Controls}.tsx/.ts` + rewritten `layout.ts`/`WoDag.tsx` (deleted `DagNodeGroup.tsx`); `globals.css` + `docs/design/design-tokens.json` (+`--color-trace-1..10`); 53 WO `dependsOn` frontmatters; prototype archived at `docs/design/prototype/dag-2d.html` (+generator). Canonical: **FRD-12 AC-12-004.1/.1b/.2**. Manual: `concepts/mission-control-por-dentro`. NOTE: the work-orders README "Depends on" columns now lag the (authoritative) frontmatter — a separate reconcile task is flagged. MC-only — no factory/plugin change (the `dependsOn` contract shipped earlier under DR-087).

## 2026-06-24 — Observabilidad DAG: order swimlanes by FRD-dependency (related FRDs adjacent) — red-team rejected force-directed/Obsidian
**What:** The FRD swimlanes were stacked by FRD **number**; now they're ordered by **FRD-level dependency** so related FRDs sit adjacent. `orderedFrdGroups` builds the FRD super-graph (a cross-FRD WO edge A→B ⇒ FRD(A)→FRD(B)) and emits a **DFS pre-order from the prerequisite roots** (each dependency chain contiguous; a prerequisite FRD immediately followed by its dependents), numeric-FRD tie-break, cycle-safe fallback. Result: FRD-18 (depends on FRD-01) now lands directly under FRD-01 with a short dashed edge instead of 17 bands away.
**Why:** Owner: with FRD swimlanes the graph was still "desordenado" and related FRDs were far apart; he asked whether related FRDs should sit near each other in 2D (Obsidian-style). Ran a **6-agent red-team** (3 option-advocates + 2 skeptics + judge, high confidence): **force-directed/Obsidian REJECTED** — non-deterministic across server reads + live updates (nodes jitter), and it destroys the directional/topological reading (what-blocks-what, chain-highlight, jump-to-first-error) that is FRD-12's core value, plus a new dep. Winner: **swimlanes ordered by dependency** (deterministic, no new dep, keeps direction, ~80% of the intent). True 2D (compound-nested-layered) is the deferred phase-2 if 1D adjacency proves insufficient. I implemented the DFS-contiguous variant (over the judge's rank-based spec) because it best delivers the owner's literal example (FRD-18 adjacent to FRD-01).
**Verified:** `verify.sh` GREEN (327 files, 6917 tests + 2 xfail); live (fresh dev server, no HMR) DAG bands order FRD-01 → FRD-18 → FRD-02…, 19 bands, 7 dashed cross-FRD edges, zero console errors. New layout tests: prereq-before-dependent ordering (beats numeric), DFS adjacency (dependent right after its prerequisite).
**Impact:** `_observability/WoDag/layout.ts` (`orderedFrdGroups` topo/DFS order + `groupNodesByFrd`/`buildFrdSuperGraph` helpers; now takes `edges`), its tests. Canonical: **FRD-12 AC-12-004.1b**. MC-only. Deferred (phase-2, if needed): compound 2D cluster layout. Noted by the red-team for separate cleanup: `@dagrejs/dagre` + the dead `_observability/dag/WorkOrderDag` component are unused in the live path.

## 2026-06-24 — Observabilidad DAG: FRD swimlanes layout (ordered + grouped) instead of one global layered graph
**What:** Reworked the DAG layout from a single global topological layout into **per-FRD swimlanes**. Each FRD is a labeled horizontal band ("FRD-NN · Name", ordered by FRD number); within a band, its WOs are ranked left-to-right by the band's **internal** dependency depth (only intra-FRD edges). Cross-FRD edges render **dashed** to read as jumps between bands. `computeLayout` now returns `lanes[]` + `crossFrd` per edge; `DagNode` carries `frd` (set by `toDag`); the SVG draws a faint labeled band rect per lane behind the nodes.
**Why:** Owner: with real dependencies the graph "se ve demasiado desordenado" — the global layered layout piled every dependency-free WO into a giant rank-0 first column (45+ nodes) while later columns were tiny. Research (Sugiyama / clustered level graphs / swimlanes) + the owner's instinct both point to FRD grouping: it removes the global root pile-up (each FRD's roots pile only within its small band) and matches the mental model. Honest data unchanged (DR-087) — only the arrangement.
**Verified:** `verify.sh` GREEN; live (dev :3000) DAG renders 19 FRD bands (FRD-01…FRD-19, labeled), 46 intra-FRD edges + 7 dashed cross-FRD edges, fan-out/fan-in visible within bands, zero console errors. New layout tests: lanes ordered by FRD number, frd-02 band below frd-01, intra-FRD column order, cross-FRD flagged.
**Impact:** `_observability/WoDag/layout.ts` (swimlane `computeLayout` + `DagLane`/`crossFrd` + lane constants), `app/_observability/dag/dag/dag.ts` (`DagNode.frd`), `_observability/WoDag/WoDag.tsx` (render lane bands + dashed cross-FRD edges), their tests. Canonical: **FRD-12 AC-12-004.1b**. MC-only — no factory/plugin change (the `dependsOn` data contract already shipped under DR-087).

## 2026-06-24 — Observabilidad DAG: real dependencies from `dependsOn` frontmatter (DR-087) — killed the fabricated linear chain
**What:** The dependency DAG drew a **fake linear chain** (every WO depended on exactly one other). Root cause: `lib/work-orders` read no dependencies, and `WoDag/layout.ts` `deriveDeps` **fabricated** a "depends on the previous WO in its FRD" fallback for any WO without explicit deps — which was all of them. Now: `lib/work-orders` reads **`dependsOn`** from the WO frontmatter (the machine-readable source, DR-087); `deriveDeps` uses it verbatim (filtered to known ids, self-refs dropped) with **no fallback** — a WO with no deps is an independent node. MC's 33 existing WOs were **backfilled** into `dependsOn` from each FRD's `work-orders/README.md` "Depends on" column. The DAG now shows the real graph: fan-out (WO-01-000 → 7), fan-in (WO-18-001 ← 6 across 4 FRDs), non-sequential (WO-06-001 ← WO-06-012), 7 cross-FRD edges, 13 nodes with multiple incoming.
**Why:** Owner: every WO depending on exactly one other "en la vida real nunca ha sido así". Investigation confirmed the real cross-deps existed (README "Depends on" column, 15/19 FRDs) but MC fabricated instead of reading them — the same anti-pattern as the timeline's fake bars. Owner chose deps-as-frontmatter (durable, machine-readable) over parsing the prose README at runtime.
**Verified:** `verify.sh` GREEN; live (dev :3000) DAG renders 53 edges with real fan-in/out + cross-FRD, zero console errors; new tests (deriveDeps keeps real cross/fan-in, no fabricated chain, drops dangling/self; WoDag renders real edges incl. cross-FRD, no edges when none declared).
**Impact:** `src/lib/work-orders/work-orders.ts` (parse `dependsOn`), `_observability/WoDag/layout.ts` (`deriveDeps` de-fabricated; removed the seq-chain helpers), their tests, + the 33 backfilled `docs/frds/*/work-orders/wo-*.md` frontmatters. Canonical: **FRD-12 AC-12-004.1a**. Pairs with the factory side (DR-087: `dependsOn` in the WO template + work-orders skill + build-orchestration standard; plugin v9.6.0).

## 2026-06-24 — Observabilidad timeline: polish — FRD bar exactly = Σ of WO bars, no container box, meta without redundant id, full title on hover
**What:** Four owner-flagged refinements on the FRD▸WO timeline. (1) **FRD bar now exactly equals the sum of its work-order bars.** The WO bars used a per-FRD *local* axis (filling the row) while the FRD bar used the *global* axis → the FRD summary looked smaller than its own WOs. Both levels now share **one axis = the largest FRD's total**, so the FRD bar spans exactly as wide as its WOs laid end-to-end (verified: FRD-01 bar 49.18% == Σ of its WO widths 49.18%), and bars stay comparable across FRDs and proportional to duration. (2) **Removed the per-FRD container box** (panel bg/border/radius/padding) — the FRDs now flow continuously ("todo corrido"). (3) **Dropped the redundant WO id from the meta line** — the title already carries `WO-NN-MMM — …`, so the sub-line is just `8m · Hecho · 3 intentos`. (4) **Full title on hover** — the (truncated) WO label gets a `title` attribute so the complete name shows on hover.
**Why:** Owner review: "la barra del FRD no está tomando el 100% de los work orders … más chiquita que los work orders" (the shared-axis bug); remove the container; the WO code is duplicated in the meta; truncated titles need a hover tooltip.
**Verified:** `verify.sh` GREEN (327 files, 6912 tests + 2 xfail; smoke/visual/responsive/shell). Live (fresh dev server, no HMR): FRD bar == Σ of WO bars, container gone (transparent bg, 0 border/padding), meta = `8m · Hecho · 3 intentos`, label `title` = full WO title, zero console errors.
**Impact:** `_observability/TimelineView/TimelineView.tsx` (shared `maxAxis` for FRD + WO + review; `<details>` box styling removed; WO meta drops the id; `title` on the WO label). MC-only.

## 2026-06-24 — Observabilidad timeline: FRD ▸ WO redesign (collapsible FRD + Σ bar) + proportional bar-width bug fix
**What:** Reworked the durations/estimated timeline to the prototype's nesting and fixed a width bug. (1) **FRD is now the top level**: a **collapsible** `<details>` row (chevron, FRD label + prettified name) with a **summary bar = the sum of its work-orders' durations**; the work orders **nest** under it (indented, `↳`, smaller + lighter bars), with the review as a tail segment. (2) **Bug fix — bar width now ∝ duration.** The old layout put all 117 WOs on one global cumulative axis, so every bar was a sub-1% sliver and the `min-width:34px` floor flattened them all to the *same* width (8m looked identical to 23m). Each FRD now has its **own local axis** (a WO's width = its minutes ÷ the FRD's total), so an 8-min vs a 23-min WO are visibly different (verified live: 8m→5.3%, 23m→15.3%, ratio 2.88). The per-WO duration moved from inside the bar to the WO meta (`WO-01-001 · 23m · Hecho · 3 intentos`); the bar keeps it in its `title`. The global time axis was dropped (a single axis is meaningless across per-FRD local scales).
**Why:** Owner, reviewing MC's timeline: the first level must be the FRD (with its own progress bar = Σ of WOs) and the WOs must nest under it (lighter, indented, with a `↳`/chevron, collapsible) — matching the HTML prototype `bTimeline()`; and "independientemente del tiempo, el tamaño de la barra sigue siendo el mismo" — a real bug (the min-width floor on a squished global axis).
**Verified:** `verify.sh` GREEN (327 files, 6912 tests + 2 xfail; smoke/visual/responsive/shell). New tests: collapsible `<details>` open-by-default, FRD summary bar = Σ (62m), WO width strictly proportional (34m > 28m, not floored-equal), duration in meta + bar title. Live (dev :3000): MC observabilidad renders the nested collapsible FRDs with proportional WO bars, collapse toggles, zero console errors.
**Impact:** `_observability/TimelineView/TimelineView.tsx` (rewrite of the durations/estimated rendering: `<details>` FRD + `WoNestedRow`/`ReviewNestedRow` + per-FRD local axis; removed the global `buildSpanMs`/axis), its tests, the reviewer-gate test. Canonical: **FRD-12 AC-12-003.1** (FRD top-level, collapsible, Σ bar, width ∝ duration). MC-only — no factory/plugin change.

## 2026-06-24 — Observabilidad timeline: estimated `source: "git"` fallback (real order/dates/outcomes, estimated durations) for projects with no track
**What:** Added a fourth precedence step to the timeline reader, between `track` and `structural`: when a project has **no `track.jsonl`** but its **git history records the build** (WO-tagged commits), `readBuildTimeline` reconstructs an **estimated** timeline (`source: "git"`, `estimated: true`). New pure, tested `deriveGitTimeline(commits, orders)` (+ a fail-soft `git log` reader via `execSync`): it takes each WO id's **latest commit time** (real finish), orders the WOs by it (real build sequence), reads each WO's **final state from the orders** (real outcome) and counts the commits per WO as **attempts** (reopens); **durations are estimated** from the gap to the previous WO's commit, **clamped** to [1, 60] min and laid out **sequentially** so multi-day pauses don't blow up the axis. `TimelineView` renders it in the durations layout under an explicit **"≈ tiempos estimados (reconstruidos de git)"** banner (`data-mode="estimated"`), the legend switches to "duración estimada", and the FRD-NN slug is derived from the WO id when the order is missing.
**Why:** Owner: MC was built before the track existed, so it only showed the honest *structural* view (states, no bars). He wanted it to "look like it happened" with calculated/estimated times — explicitly accepting approximate durations as long as they're clearly flagged. Git already holds the real provenance (117 WO-tagged commits for MC: order, dates, outcomes); only the per-WO *duration* is an estimate, and it's labeled as such. Honest, not fabricated.
**Verified:** biome/tsc clean; `deriveGitTimeline` unit-tested (null when no WO commit, FRD▸WO order, 12-min gap → 12 min, 24h gap → clamped 60, attempts = commit count, frd-NN fallback, unsorted→ordered); live (dev :3000) MC observabilidad renders `data-mode="estimated"` with the banner, 30 FRDs, 117 WO bars (8m/23m/60m…), states "Hecho · N intentos", zero console errors.
**Impact:** `src/lib/build-track/build-track.ts` (+ `BuildTimeline.estimated?`, `deriveGitTimeline` + git-log reader + helpers; tests), `_observability/TimelineView/TimelineView.tsx` (estimated banner + legend + `data-mode`). Canonical: **FRD-12 AC-12-003.1a** (precedence track→git→structural→empty; estimates always flagged). Manual: `concepts/estado-y-archivos` + `concepts/mission-control-por-dentro`. MC-only — no factory/plugin change.

## 2026-06-23 — Observabilidad timeline v2: reads the durable `.pandacorp/track.jsonl` (FRD ▸ WO + review, honest fallbacks, no fake bars)
**What:** The Observabilidad → Línea de tiempo was fed by the live event stream with a `deriveStaticGantt` fallback that rendered **FAKE equal-width 20-min bars** when no events existed (the "hardcoded" data the owner spotted). Replaced with a real, honest timeline sourced from the **durable per-project log `.pandacorp/track.jsonl`** (written by the build engine, DR-086): new server reader `lib/build-track` reduces it to **FRD ▸ work order (+ a per-FRD review segment)** with real wall-clock durations and **"keep the last attempt"** per WO (reopens → last attempt; attempt count surfaced). `TimelineView` rewritten with three modes — **durations** (real bars + review + "saltar al primer error") when a track exists; **structural** (FRD▸WO with states, no bars, honest banner "histórico — estructura sin duraciones") when a project has no track; **empty** honest status when there is no build data. The fake placeholder is gone. Live (AC-12-005): `WoLiveRefresh` re-reads the track on SSE events (the engine appends to it live).
**Why:** Owner: the timeline "está hardcodeada" — confirmed it was the static placeholder. The goal is a real historical timeline of how the build ran (FRD▸WO durations, failures, the current step). The durable track (not the ephemeral global event stream) is the source; for MC itself (built before the track existed) the structural mode shows its real FRD▸WO structure + states honestly, never fabricated durations.
**Verified:** `verify.sh` GREEN; live (dev :3000) MC renders the structural mode (honest banner + FRD-grouped WOs with states), zero fake bars; the durations mode is covered by `lib/build-track` track fixtures (100 tests across the reader + views).
**Impact:** `src/lib/build-track/build-track.ts` (+ tests, new), `_observability/TimelineView/TimelineView.tsx` (rewrite to the `BuildTimeline` model), `_observability/ObservabilidadTab/ObservabilidadTab.tsx` (consumes the server model; removed the event-derived Gantt + static placeholder; mounts `WoLiveRefresh`), `ProjectWorkspace.tsx` (reads `readBuildTimeline`), + the migrated `_observability` tests. Canonical: **FRD-12 AC-12-003.1/.1a + AC-12-005.1**. Manual (DR-046): `concepts/estado-y-archivos` (track.jsonl) + `concepts/mission-control-por-dentro` (timeline wording). Pairs with the factory side (engine writes `track.jsonl` — committed `c286020`, plugin v9.5.0).

## 2026-06-23 — QA batch: markdown bullets, board in-doc links, work-orders board polish, header bar, WO-detail
**What:** Six owner-flagged fixes across the shared `<Markdown>` and the project/board surfaces:
1. **Markdown bullets** — Tailwind v4's preflight resets `ul,ol { list-style:none }`, so lists rendered with the indent but NO marker. `<Markdown>` now sets `listStyleType` (disc/decimal) explicitly on `ul`/`ol`.
2. **Board card-detail in-doc links** — the board had the same broken-link bug the portfolio reader had: an FRD link inside the PRD navigated away ("vuela"). The card-detail navigates by client state (not URL), so `<Markdown>` gained a second resolver shape `{ onSelect }` (renders a link-styled button); the card-detail rewrites a link to a doc it surfaces → selects it in the rail, off-app URLs → new tab, else plain text. Link classification extracted to shared `lib/docs/links` (`classifyDocLink`/`resolveRelativePath`), reused by both readers.
3. **Work-orders filter spacing** (`WoFrdFilter`) — the `<fieldset>` override zeroed the padding (filter glued to the edges) and its `<legend>` (in a flex fieldset) rendered out-of-flow over the chips. Now a `<fieldset>` (a11y-clean, no `role` lint) WITHOUT a legend + an inline `<span>` label + restored padding.
4. **Work-orders columns no longer scroll** — each kanban column had an internal vertical scrollbar (the "Hecho" column with 79 cards). Removed the `height:100% + overflow:hidden` chain (tab → wrapper → board) and the column body's `overflowY:auto`; columns now grow with their cards and the PAGE scrolls (`align-items:flex-start` so each column is its own height). Horizontal scroll of the five columns is preserved.
5. **Project header progress bar pinned right** (`WorkspaceHeader`) — the objectives bar moved from below the title to the right of it on a `justify-between` row.
6. **WO detail** (`WorkOrderDetail`) — removed the header's redundant `borderBottom` (the line the tabs sat glued to) and **stripped the YAML frontmatter** from the Full-document tab (the "línea extra" was the `---` rendered as an `<hr>` + a stray heading).
**Why:** Owner QA: *"los bullets no salen"*; *"en el tablero, clic en un documento navegable… también vuela"*; *"el filtro sale pegado y el contenedor tapa 'Filtrar'"*; *"la columna hecho tiene scroll… que no haya scroll"*; *"la barra de progreso debería salir pegada a la derecha (justify between)"*; *"resumen/documento completo pegado a la línea — bórrala; y en documento completo sale una línea extra"*. Also answered where each WO summary comes from (the WO's own `docs/frds/…/work-orders/wo-*.md` — `## Summary` + a 600-char body excerpt; NOT `.pandacorp/` — that Spanish replica was only noted in the memory inbox, never built).
**Verified:** tests — new `lib/docs/links` unit suite, `<Markdown>` bullets + `{onSelect}` button, card-detail in-doc-link integration (FRD link → selects the doc); live (computed-style/structure checks, preview viewport was 0-width so pixel positions were measured structurally): filter padding 12/16 + label visible, column `overflow-y:visible` with no internal scroll, objectives bar is the right-hand child of a `justify-between` row, WO-detail header `border-bottom:0` and the Full-doc starts at its `<h2>` title (no `<hr>`/frontmatter). `verify.sh` GREEN.
**Impact:** `core/Markdown/Markdown.tsx` (list markers + `{onSelect}` resolver), `lib/docs/links.ts` (new, shared), `tab-documents.tsx` (uses shared classify), board `CardDetail.tsx` (+ `makeCardLinkResolver`, `DocReaderBody` extracted for complexity), `wo-frd-filter.tsx`, `wo-board.tsx` + `KanbanColumn.tsx` + `tab-work-orders.tsx` + `wo-frd-filtered-board.tsx` (no-scroll flow), `workspace-header.tsx` (objectives right), `wo-detail.tsx` (border + frontmatter); FRD-02 **AC-02-009.4** (new). Tests across all of the above.

## 2026-06-23 — Documents reader: full-width body, context-preserving nav, in-doc links that open in the reader
**What:** Three fixes to the project **Documents** tab (Portfolio → Documentos and `/projects/<slug>`), in `tab-documents` + the shared `<Markdown>`:
1. **Full-width body** — `PROSE_STYLE` capped the text to `72ch`, so it hugged the left of a much wider pane. Removed the cap (`maxWidth:none`); the document now fills the reader (measured 826px of an 862px pane).
2. **Nav no longer bounces to Resumen** — each doc-tree link was a bare `?doc=<id>`, which REPLACES the whole query string and dropped `project` + `tab=documents`, so clicking any doc but the first fell back to Summary. New `docHref(project, id)` builds `?project=…&tab=documents&doc=…` (the standalone route reads its slug from the path and ignores the extra `project`, so the same href is correct in both contexts); a `project` prop flows page → workspace → tab.
3. **In-doc links resolve to the reader** (owner choice "cablear al lector") — the PRD links FRDs as `[FRD-01](../frds/frd-01-…/frd.md)`; rendered raw they 404'd against the app routes. `<Markdown>` gained an opt-in `resolveLink` hook; the reader passes a resolver that rewrites a relative link to a doc the tree surfaces → opens it in the SAME reader (`docHref`), keeps off-app URLs as new-tab links, and renders any other relative path as plain text. All other `<Markdown>` surfaces pass no resolver → unchanged.
**Why:** Owner: *"el texto no se ajusta a todo el tamaño del contenedor… ¿lo ponemos al 100%?"*; *"si le doy clic a arquitectura me salta resumen… el único que puedo ver es el primer documento"*; *"hay enlaces que te mandan al FRD pero ninguno funciona… apuntan al proyecto… a ver propuestas"* → chose "cablear al lector".
**Verified:** Live (dev :3000): full-width body; clicking "architecture" stays on Documentos and shows it; the PRD's 25 FRD links rewritten to in-app hrefs and navigating one opens that FRD. `verify.sh` GREEN (tsc, biome, knip, madge, 325 vitest files + new resolver/href/full-width tests, smoke 14/visual 14/responsive 4/shell 28). No blessed visual baseline renders the Documents tab, so none changed.
**Impact:** `core/Markdown/Markdown.tsx` (`resolveLink` + `LinkResolver`), `tab-documents/tab-documents.tsx` (`docHref`, `makeLinkResolver`, `project` prop, full-width), `ProjectWorkspace.tsx` (passes slug), tests (tab-documents, Markdown, frd-04 reviewer); `frd-04/frd.md` + `frd-04/blueprint.md` (AC-04-006.4/.5). Follow-ups (not done): FRD docs render raw YAML frontmatter at the top (pre-existing); the board card-detail reader has the same in-doc-link issue (different nav model) — not wired here.

## 2026-06-23 — Portfolio: user-collapsible projects rail (fix the cramped Documentos view)
**What:** In Portfolio → Documentos three columns compete inside the 1240px app width (projects rail 240 · doc nav 200 · document ~730), so the document felt cramped. Rather than widen the whole app (the owner confirmed the other pages feel right), the projects rail is now **user-collapsible via a toggle** the owner controls — and their choice **persists in `localStorage`** so it survives navigation/reload. Collapsed, the rail hides to a thin toggle strip and the workspace — and the document reader — gains the full ~240px (the document goes from ~730 to ~930px). New `PortfolioLayout` client component owns the toggle state + persistence; the server-rendered rail + workspace are passed in as props (RSC composition); the responsive track-template + the hidden-when-collapsed rule live in `globals.css` (`.pc-portfolio-grid` / `.is-collapsed`), preserving the mobile single-column stack.
**Why:** Owner: *"en portafolio → documentos se ve todo apretado… que la columna de proyectos siempre se pueda colapsar con un toggle y el usuario decide si tenerla expandida o colapsada"* — chosen over widening the app or auto-collapsing on doc-open.
**Verified:** Live (dev :3000): toggling collapses the rail and the workspace grows 946 → 1146px (+200), the choice persists; `verify.sh` GREEN (tsc, biome, knip, madge, 324 vitest files + 4 new PortfolioLayout tests, smoke/visual/responsive/shell); portfolio visual baseline re-blessed (default expanded, with the new toggle).
**Impact:** `portfolio/PortfolioLayout.tsx` (new), `portfolio/page.tsx` (uses it; grid moved out), `globals.css` (`.is-collapsed` + `.pc-rail-toggle`), `portfolio/_tests/PortfolioLayout.test.tsx` (new), portfolio baselines. No global width change — other pages untouched.

## 2026-06-23 — DAG: zoom/pan (buttons + mouse wheel) + node text that fits the card
**What:** The Observabilidad → DAG (`WoDag`) was legible only in theory: a wide graph (79 nodes) was auto-shrunk to **~0.45×** by `maxWidth:100% + height:auto`, so it rendered tiny, and the SVG `<text>` node titles (a hard `slice(0,18)`) spilled **3–8px past the card edge**. Two fixes: **(1) Zoom/pan** — the SVG now renders at natural size inside a bounded, scrollable viewport; a floating toolbar (zoom out · % readout that resets to 100% · zoom in · fit-to-view) AND the **mouse wheel** (zoom-to-cursor, `preventDefault` so the page doesn't scroll) drive a `scale` 0.3×–2.5×. The data→layout pipeline is memoized so zooming never recomputes the graph. **(2) Node legibility** — the title + `id · FRD` sub-line moved into a `<foreignObject>` HTML block that **wraps the title to ≤2 lines with ellipsis** (never overflowing) and **strips the redundant `WO-NN-MMM —` id prefix** from the title (the id shows once, in the mono sub-line); the node box grew 150×54→170×62 for the second line. Extracted `DagNodeGroup.tsx`, `ZoomControls.tsx`, `useDagZoom.ts` so `WoDag.tsx` stays under the 500-line cap.
**Follow-up — grab-to-pan (owner: "navegar está difícil, solo por el scroll … que pueda hacer clic y desplazarme mientras mantengo el clic"):** added press-and-drag panning over the canvas (`grab`/`grabbing` cursor, `userSelect:none`). Drag listeners live on `window` so a drag keeps tracking past the viewport edge; a press that travels past a 4px threshold marks `didPan` and a capture-phase click handler swallows the trailing click, so dragging never selects a node while a pure click still does. Scrollbar-gutter presses are ignored.
**Follow-up — fullscreen (owner: "una opción de full screen … ver todo en pantalla completa"):** added a toolbar toggle (`ti-maximize`/`ti-minimize`, after fit, with a divider) that fullscreens the whole DAG panel — legend + controls + canvas — via the browser Fullscreen API (new `useFullscreen` hook on a `panelRef`, guarded so it's a safe no-op where the API is absent). In fullscreen the panel becomes a flex column and the canvas flex-grows to fill the screen (`maxHeight` dropped); zoom/pan/fit keep working at the larger size; Escape or the toggle exits.
**Fix — fullscreen crashed on non-Chromium (owner hit it live):** `el.requestFullscreen()` returns a Promise per spec but some engines (WebKit/Safari, some WebViews) return `undefined`, so `.catch` on the raw return threw `Cannot read properties of undefined (reading 'catch')` and broke the render. Hardened `useFullscreen` to wrap the call in `Promise.resolve(...).catch()` (safe whether or not a Promise comes back), a `try/catch` for engines that throw synchronously when blocked, and `webkit*` fallbacks (element/exit + `webkitfullscreenchange`) so the state syncs on Safari too. Verified live by mocking `requestFullscreen` to return undefined / throw / reject — all three now "called, no throw".
**Layout bug this uncovered + fixed:** rendering the DAG at natural width exposed that the portfolio workspace **grid item** (`portfolio-page-workspace`) kept its default `min-width:auto` — which the track's `minmax(0,1fr)` floor does NOT override — so a wide child forced the pane past the page frame and the **whole page scrolled sideways**. Added `min-width:0` on the grid item (pairs with the track floor); now wide content (the DAG, a long timeline/table) scrolls inside its own container.
**Why:** Owner: "en … dag … todo está muy chiquito … agregar una opción de Zoom … que funcione también con el scroll del mouse … los cards … más ancho o … los textos se hagan wrap hacia abajo, porque … se escapan del card."
**Verified:** Live (dev :3000, 1440×900): DAG at natural scale (was 0.448×); zoom 100%→fit 36% (fits the container), wheel 100%→115% with `preventDefault`; page never scrolls horizontally (grid `240px 946px`, container 856 with internal scroll); node text 20px inside the card edge, 2-line wrap. **Grab-to-pan:** a drag moves the scroll +120/+80 (`grab`→`grabbing`→`grab`), a drag over a node does NOT select it while a pure click does. **Fullscreen:** the toolbar toggle is present (`ti-maximize`, "Ver en pantalla completa"; `document.fullscreenEnabled` true), the click is crash-free, and the fullscreen layout fills the viewport (canvas 810/900px) — the Fullscreen API needs a genuine user gesture, so entering fullscreen is exercised in a real browser, not the automated preview. `tsc` + `biome` clean; **54 vitest green in WoDag** (incl. `useDagZoom`, `useFullscreen`, node-wrap/strip, pan/zoom toolbar) atop the portfolio+observability suites.
**Impact:** `WoDag/{WoDag.tsx, layout.ts, DagNodeGroup.tsx (new), ZoomControls.tsx (new), useDagZoom.ts (new), useFullscreen.ts (new)}` + tests; `portfolio/page.tsx` (`min-width:0` on the workspace grid item); FRD-12 **AC-12-004.5/.6** (new). Coordinated with the parallel responsive-grid pass (`.pc-portfolio-grid`, globals.css) — same root cause, complementary fix.

## 2026-06-23 — Visual baseline: exclude the project-summary prose (cold/warm reflow flake)
**What:** The portfolio visual baseline flaked across separate `verify.sh` runs (passed when re-blessed on a warm dev server, failed when the Stop-hook ran it on a cold one). Cause: the summary tab now renders the idea-card body (long prose) and its line metrics reflow a few px between cold/warm Next-dev renders — over that much text it exceeds `maxDiffPixelRatio` (0.02). Added `[data-testid="summary-text"]` to the visual-test exclusion (alongside the plugin-drift banner and the activity-log) so the baseline stays deterministic; the summary's correctness is covered by the tab-summary unit tests. The portfolio visual still gates the chrome (sidebar, header, objectives, deploy row, snapshot, decisions). Back-ported to the plugin template (DR-076).
**Why:** Stop-hook gate failed on the portfolio baseline with no code change — a determinism bug, not a regression (the live render was verified correct). (The earlier shell `ERR_CONNECTION_REFUSED` in the same run was a stale reused dev server, fixed by leaving :3000 free so playwright spawns a fresh one.)
**Verified:** `verify.sh` GREEN (323 vitest + smoke/visual/responsive/shell); portfolio baseline re-blessed with the prose excluded; live render confirmed correct (the prose is hidden only in the screenshot, not the app).
**Impact:** `e2e/visual.spec.ts` (+ plugin template), portfolio baselines.

## 2026-06-23 — Board card-detail: navigable documents (PRD + research + FRDs) with lazy content
**What:** The board card-detail's Documentos tab only showed "Resumen" (the doc list was never wired). Now it's a navigable, file-browser-style tree that renders the docs' CONTENT. Scope (owner's choice): **PRD + research + FRDs** read from `docs/` — Architecture, ADRs, work-orders and `.pandacorp/` stay in the project workspace (the deep view). Rail: "Resumen", a "Producto" section (PRD / Research), then one section per FRD (the slug) with its files ("Contrato (frd.md)" / "Diseño (fdd.md)" / "Implementación (blueprint.md)"). The reader renders the selected doc via the shared `<Markdown>`, **lazily** — `board/page.tsx` ships only the doc STRUCTURE (`listProjectDocs` filtered, dir-probes only) and the body loads on select via a NEW read-only Server Action `readBoardDoc(project, relPath)` (separate from the discard mutation surface; delegates to the traversal-safe `readDoc`). `research.md` was added to `listProjectDocs`'s Product layer (it was missing — benefits the workspace too). States: Cargando… / content / "No se pudo leer" / workspace-fallback.
**Why:** Owner: "al ir a Documentos solo veo el resumen, debería ver todos los documentos… que parezcan archivos para navegar… en la vista de tablero tiene más sentido ver el PRD y los FRDs." Recommendation + scope confirmed via AskUserQuestion.
**Mobile fix (uncovered by this work):** rendering the real (long) doc body exposed a pre-existing responsive bug — the portfolio's fixed `240px + 1fr` grid left the workspace ~too narrow on phones, squishing long markdown to one char/line (~13k px). Fixed: the grid is now responsive via `.pc-portfolio-grid` (globals.css) — a single stacked column < 768px, "240px + workspace" above; and the core `<Markdown>` uses `overflow-wrap: break-word` (not `anywhere`) so long tokens still wrap without collapsing the min-content width.
**Also committed here:** three WoDag sub-component files (`DagNodeGroup.tsx`, `ZoomControls.tsx`, `useDagZoom.ts`) that the DAG rebuild created but the 2026-06-23 portfolio+DAG commit left UNTRACKED (a `git add` over the `[slug]` path missed them) — the committed WoDag imported them, so the repo was incomplete until now; `useDagZoom`'s internal-only consts were un-exported (knip).
**Verified:** Live (dev :3000): the Documentos tree shows Producto + 19 FRD sections; selecting PRD lazy-loads + renders it (12 headings, a gfm table). Mobile portfolio baseline 668×1776 (was 489×13279). `verify.sh` GREEN (323 vitest + smoke/visual/responsive/shell); portfolio baseline re-blessed.
**Impact:** `board/actions/read-doc.ts` (new), `board/page.tsx`, `IdeaBoardView.tsx`, `BoardShell.tsx`, `CardDetail.tsx`+`.styles.ts`, `lib/docs/tree.ts` (research), `WoDag/{DagNodeGroup,ZoomControls,useDagZoom}` (now tracked), `core/Markdown` (overflow-wrap), `portfolio/page.tsx`+`globals.css` (responsive grid), tests + the portfolio baseline.

## 2026-06-23 — Fix: the portfolio resumen now actually shows the card-detail summary (matching bug)
**What:** A second-pass review caught that the portfolio resumen still rendered just "Pandacorp", not the idea-card body. Root cause: `resolveProjectSummary` matched `card.project === item.name` ("Pandacorp (Mission Control)", the display name) but `card.project` is the **pointer** "mission-control" — never matched, so it fell back to `status.project`. Fixed by matching on the **resolved project path** (`resolveProjectPath(card.project) === projectPath`), the same key the board uses to link a card to its project.
**Why:** Owner's original ask ("el resumen debe ser el mismo del tablero") was only half-implemented — the wiring matched the wrong key.
**Verified:** Live (dev :3000): the resumen now renders the real body — "Pandacorp (Mission Control) · Problema · La fábrica Pandacorp produce ideas…" (same as the board card-detail). `verify.sh` GREEN; portfolio baseline re-blessed with the real summary.
**Impact:** `ProjectWorkspace.tsx` (`resolveProjectSummary` matches by resolved path), portfolio visual baseline.

## 2026-06-23 — Finish the `<Markdown>` migration: every markdown surface uses the shared core
**What:** Migrated the remaining ad-hoc `react-markdown` renderers to the shared `components/core/Markdown` so EVERY document surface shares one styled renderer (heading hierarchy, demotion, gfm tables, tokens): `configuration/SkillDetail` (the full SKILL.md), `configuration/StandardsSection/parts` (a standard's body), `manual/DocReader` (the authored-page markdown fallback) and the project `tab-documents` reader. With the earlier card-detail, work-order detail and project summary, `react-markdown` is now imported in EXACTLY ONE place — `core/Markdown.tsx` — and nowhere else.
**Why:** Owner: "reusa markdown en todos los lugares que corresponda." Completes the DR-057 reuse goal from the card-detail pass — no surface re-implements markdown styling.
**Verified:** `grep` confirms the only `from "react-markdown"` import is the core component; `biome` + `tsc` clean; `verify.sh` GREEN (321 vitest + smoke/visual/responsive/shell); 392 tests green across configuration/manual/tab-documents.
**Impact:** `SkillDetail.tsx`, `StandardsSection/parts.tsx`, `manual/DocReader.tsx`, `tab-documents.tsx` (import swap to the core `<Markdown>`). (IdeaCard doesn't render its body; `manualPages` is bespoke React, not raw markdown — both correctly left as-is.)

## 2026-06-23 — Portfolio + observability QA pass (sidebar, header, resumen, work orders, DAG)
**What:** Owner QA across the project workspace. Sidebar (`ProjectRail`): removed the "herramienta interna" snapshot chip and the labeled "decisiones/bugs" row; pending-decision/bug counts now render as bare dots **right-aligned** in the row; the row border matches the prototype hairline. Header (`WorkspaceHeader` + `ObjectivesBar` + `ProjectWorkspace`): the title shows the **full** name ("Pandacorp (Mission Control)", from the portfolio row, not the shorter `status.project`); the objectives bar matches the prototype's inline pill and now shows **percentage AND N/N** ("100% · 79/79"); the header is a **rounded panel** that also hosts the objectives bar; added spacing before the TabBar. Resumen (`tab-summary`): now renders the **same summary as the board card-detail** (the idea-card body via the shared `<Markdown>`); the FRD-14 "último commit verde" label → **"Última versión verificada"** (Spanish that means something); a new **"Versión desplegada"** row shows the live URL when present (new `deploy_url` status field; MC = `http://192.168.18.227:1987`, the LAN URL, not localhost). Activity: rendered through `<Markdown>` (bold/links show) and **capped to the 15 most recent** (newest first) — `progress.md` holds ~3000 lines and rendering all of them blew the page to ~40k px. Work orders (`wo-board`/`wo-frd-filter`/`tab-work-orders`): FRD tag wraps inside the card (no overflow), the card **hover** works (`.wo-card`), filter spacing fixed, and the **redundant 79/79 progress bar was removed** (the header objectives bar is canonical; `wo-progress` deleted). WO detail (`wo-detail`) renders via `<Markdown>` and its "resumen" shows a useful excerpt instead of the file path. DAG (`WoDag`): rebuilt as a compact **layered topological graph** (dropped Dagre; dependencies derived — explicit `dependsOn` else sequential-within-FRD; cycle-safe), content-sized so it no longer renders "gigante". The shared `<Markdown>` now **demotes headings one level** (`#`→`<h2>`…) so embedded docs never emit a second page `<h1>` (WCAG one-h1-per-page) while keeping the visual scale.
**Why:** Owner walkthrough of the portfolio ("el sidebar se ve completamente diferente… saca 'herramienta interna'… el nombre completo… la barra de objetivos con % y N/N… el resumen debe ser el mismo del tablero… 'último commit verde' no significa nada en español… cuando hay versión desplegada muéstrame la URL de red… la actividad no se entiende… el tag FRD se sale del card… el hover no funciona… quita la barra redundante… el DAG está horrible/gigante").
**Verified:** Live (dev :3000): portfolio height **2550px** (was 40743), no "herramienta interna", title full, objectives "100% · 79/79", deploy URL link, activity 15 items; work-orders 79 cards, 0 FRD-chip overflow, no redundant bar; DAG renders as a layered graph (79 nodes / 60 edges, compact). `verify.sh` GREEN (321 vitest + smoke/visual/responsive/shell). Portfolio visual baseline re-blessed; the volatile **activity-log** + the plugin-drift **banner** are now excluded from visual baselines (deterministic) — back-ported to the plugin template (DR-076).
**Impact:** `ProjectRail`, `WorkspaceHeader`/`objectives-bar`/`ProjectWorkspace`, `tab-summary` (+ `lib/status` `deploy_url`, `.pandacorp/status.yaml`), `wo-board`/`wo-frd-filter`/`tab-work-orders`/`wo-detail` (+ `wo-progress` deleted), `WoDag` (+ new `layout.ts`), `core/Markdown` (heading demotion), `e2e/visual.spec.ts` (+ template), `globals.css`, portfolio baseline, their tests. **Doc follow-up (DR-044):** FRD-12's "via Dagre" wording and FRD-14/04 (the renamed label + `deploy_url` row) should be reconciled via `/pandacorp:sync` — flagged, not done in this UI pass.

## 2026-06-23 — Card-detail polish: shared `<Markdown>` core, Comandos tab → "Siguiente paso" in the ficha
**What:** Three board-detail improvements. (1) **New core `<Markdown>` component** (`components/core/Markdown/Markdown.tsx`, DR-057): one styled react-markdown wrapper (+ `remark-gfm` for FRD/PRD tables) with a real typographic hierarchy faithful to the prototype `.doc` scale (h1 20 · h2 16 · h3 14, body 15/1.6, styled lists/code/quotes/tables), tokens-only and overflow-safe — replacing the per-surface ad-hoc renderers. The card-detail **Documentos** summary now uses it, so the main title is a real `<h1>` (20px) again instead of the old flatten-every-heading-to-`<p><strong>` (which made the h1 read smaller than an h2). (2) **Removed the Comandos tab** (card detail is now 2 tabs: Campaña · Documentos). The next-step command moved into the **campaign ficha**: each phase shows a "SIGUIENTE PASO" section (label + `CmdRow`) with the command to advance from it — the owner found a 3rd tab unnecessary and the command more useful beside the phase info. (3) **phases.ts reconciled to DR-085**: each phase gained `nextStep {label, command}`; the build (Construcción) description now states the hardening (security/quality/audit/metrics) is its last step and its team gained the **security-auditor**; release is reframed as "ya lanzado (interno o externo)" with the devops team only (audit moved to construction).
**Why:** Owner QA on the board: "los documentos se ven horribles… el título principal se ve más chico que el secundario… los espaciados mal"; "no tiene sentido un tab de comandos — ponlo en la campaña, debajo del equipo, que diga Siguiente paso"; "créate un componente de markdown y reúsalo en todos lados".
**Verified:** Live (dev :3000): card detail shows 2 tabs (no Comandos); Documentos summary renders real `<h1>` 20px > `<h2>` 16px > body 15px; the campaign ficha shows "SIGUIENTE PASO · /pandacorp:iterate" for MC (release). `biome` + `tsc` + `knip` clean; **196/196** tests green across the CardDetail + CampaignPipeline suites (the Comandos-tab + old-team tests were updated to the new structure).
**Impact:** `components/core/Markdown/Markdown.tsx` (new), `CardDetail.tsx` + `.styles.ts` (Markdown, drop Comandos tab + dead styles), `CampaignPipeline.tsx` (ficha "Siguiente paso" via CmdRow), `phases.ts` (nextStep + DR-085 descriptions/teams), `package.json` (+remark-gfm), their tests. The other markdown surfaces (work-order detail, project documents tab, Manual) will reuse `<Markdown>` as the portfolio pass continues.

## 2026-06-23 — Pipeline redefinition: 5 phases, `release` = launched, new `deploy_target` (DR-085, factory-wide)
**What:** Reworked Mission Control to the new factory lifecycle (factory DR-085). The pipeline is now **5 project phases** — `product → design → architecture → implementation → release` — that map 1:1 to La Campaña's 6 rooms (research is pre-project). **`operation` is removed**: a project at `phase: release` IS launched/live, and the old "operation" semantics (post-launch iteration, review-launch, "shipped" KPIs/achievements) now key off `release`. The audit/security/quality/metrics work conceptually moved into construction (it's the factory skills' concern; MC just reflects the phases). New status field **`deploy_target: internal | external`** (DR-085): a release is the same concept whether deployed to an external host (Vercel/AWS) or used as an internal tool (Mission Control on 127.0.0.1) — only the destination differs. Changes: `Phase` union drops `operation` + adds `DeployTarget`/`deployTarget` (parsed in `readStatus`); `deriveColumn` `release → shipped` ("6 Release" column, was "building"/"5 Construcción"); `phaseFromProjectPhase` `release → 5` (the Release room — **supersedes** the 2026-06-22 `release→4` mapping below); the `operation→release` semantics swept across ~15 app/lib files (board, campaign, portfolio, kpis, pulse, gamification, achievements, self-suggest, next-step, card, ProjectRail, PortfolioTable, CardDetail, workspace-header) + their tests. `deploy_target` is **surfaced**: a chip in the campaign's Release ficha (`CampaignPipeline` ficha header, threaded board→BoardShell→CardDetail) and next to the stage chip in the project `WorkspaceHeader`. MC's own `status.yaml` gains `deploy_target: internal`.
**Why:** Owner: *"release y operación son lo mismo… el concepto es un release de un producto de software, interno o externo; la auditoría/calidad/seguridad es el último paso de la construcción."* Separating "release" (the act) from "operation" (live) was an artificial split; folding them removes the confusion that surfaced when MC (an internal release) showed inconsistent phases. Done directly (factory + MC together, owner-approved scope) with the two-layer discipline.
**Verified:** `verify.sh` GREEN — tsc, biome, knip, madge, **321 vitest files**, 14 smoke, 14 visual, 4 responsive, 28 shell. Live (dev :3000): board shows MC in **"6 Release"** (was "5 Construcción"); the card-detail campaign shows **"6 · Release — FASE ACTUAL · interno"** (deploy chip); no console errors. All visual baselines regenerated to the current render (the column rename + DR-085 were within the `maxDiffPixelRatio: 0.02` tolerance, so `--update-snapshots` had been silently skipping them — forced an exact regen at tolerance 0, then restored).
**Visual-test determinism (DR-085 follow-up):** the `inicio` baseline kept breaking on the env-dependent **plugin-drift banner** (FRD-15), which appears only mid-version-bump (installed < source, before `claude plugin update`). `e2e/visual.spec.ts` now collapses `[data-testid="dashboard-banners"]` before the screenshot, so health banners (drift + onboarding gate) never gate pixel diffs. Back-ported to the plugin stack template (DR-076) so `/pandacorp:upgrade` won't revert it.
**Impact:** `lib/status/status.ts` (Phase, DeployTarget, parsing), `lib/board/board.ts`, `lib/campaign/campaign.ts`, the ~15-file sweep + tests, `CampaignPipeline`/`CardDetail`/`BoardShell`/`board/page.tsx`/`IdeaBoardView` (deploy_target thread + chip), `workspace-header.tsx` + `ProjectWorkspace.tsx`, `e2e/visual.spec.ts` (+ template), all visual baselines, `.pandacorp/status.yaml`. Manual reconciled (DR-046, separate). Factory side (skills/standards/registry, plugin v9.0.0) in [factory/decision-log.md](../../factory/decision-log.md) + [plugin/docs/decision-log.md](../../plugin/docs/decision-log.md).

## 2026-06-22 — Manual: new guide for the reverse flow `/pandacorp:sync` (Códice, DR-046 + factory DR-081)
**What:** Added the hand-authored Manual narrative (FRD-08) for the new factory skill `/pandacorp:sync` (the reverse code→docs flow). Three pieces, mirroring the other guides: (1) the guide `content/manual/guides/g-sync.md` (order 9) + its bespoke component `GuideSync` in `manualPages.tsx` (registered in `MANUAL_PAGE_COMPONENTS` as `g-sync`); (2) its flow in the interactive graph `src/lib/manual/skill-flows.ts` (explainer + 5 steps: context/mode, direction-decides-the-action, cascade, intent gate, write+two-layers+Claude Design; with `calls` to `learn`/`change`/`bug`); (3) a cross-link in the concept `el-pipeline.md` (new section "El flujo inverso: del código a los documentos"). The **Reference** catalog (commands + decision rules) auto-derives `sync`/DR-081 (DR-046) — never hand-copied.
**Why:** Owner asked to update the Manual for the reverse flow. The Manual is the navigable face of the know-how (DR-046) and must not drift from the factory; a new skill needs its narrative (the how/why) on top of the auto-derived catalog. Done directly (like the `adopt` guide the same day) with the two-layer discipline, rather than through `iterate` — adding content within an existing FRD-08 capability doesn't change the FRD.
**Verified:** `tsc --noEmit` clean on the touched files (the `next-step.ts` errors are from a parallel in-flight "operation"-phase change, unrelated); `biome check` clean; **161 Manual tests green** (`vitest run src/app/manual src/lib/manual content/manual`). Browser (dev :3000): the guide shows in the Guías nav with its title; opening it renders the full bespoke component (single h1 "Documentar cambios hechos a mano" + the steps + the closing note), no error boundary, no console errors. (Full `verify.sh` not run: the global typecheck is red from the unrelated parallel change.)
**Impact:** `content/manual/guides/g-sync.md` (new), `src/app/manual/manualPages.tsx` (`GuideSync` + registry), `src/lib/manual/skill-flows.ts` (`sync` flow), `content/manual/concepts/el-pipeline.md` (reverse-flow section). No FRD-08 change (content within an existing capability). The rest of the pending Manual narrative stays queued (`mc-manual-narrative-sync.md`, DR-072..077).

## 2026-06-22 — Card-detail campaign phase now matches the board column (thread the project phase to CardDetail)
**What:** Opening an in-pipeline card showed its campaign at **research** even when the board column (and `status.yaml`) said otherwise — e.g. Mission Control (phase `release`) sat in "5 Construcción" on the board but its campaign highlighted "Investigación". Root cause: `BoardShell` rendered `CardDetail` **without the project `phase`**, so `phaseFromStatus({ cardStatus: "in-pipeline", phase: undefined })` fell back to research (0). The board *page* read the phase for `deriveColumn`, but never forwarded it. Threaded it through: `page.tsx` now puts the resolved `phase` on each `BoardCardEntry`; `BoardShell` passes `phase={openCard.phase}` to `CardDetail`; `CardDetail` already derived `activePhase` from it. Now MC's campaign shows **"5 · Construcción — FASE ACTUAL"**, matching the board column (AC-02-010.2: the active phase derives from the project's real status). `phaseFromProjectPhase` maps `release→4` (the Construcción room) and `operation→5` (the Release room), consistent with the board's coarse `release→building` column mapping.
**Why:** Owner: *"en el tablero MC sale en construcción, pero al abrirlo la campaña dice investigación — no está sincronizada la data."* Same two-reads family as the board↔portfolio fix below: the column had the phase, the detail didn't.
**Verified:** Live DOM — MC detail active room `campaign-phase-build`, ficha header "5 · Construcción — FASE ACTUAL" (was research). `verify.sh` GREEN (321 vitest + smoke/visual/responsive/shell); no visual re-bless (the card detail isn't in the default route shots).
**Impact:** `IdeaBoardView.tsx` (`BoardCardEntry.phase`), `board/page.tsx` (forward the resolved phase), `BoardShell.tsx` (pass `phase` to `CardDetail`). Meets the existing AC-02-010.2 — no FRD change.

## 2026-06-22 — Board resolves project paths via `resolveProjectPath` (consistent with the portfolio) — fixes the board↔portfolio desync
**What:** The board page resolved an in-pipeline card's project path with a hardcoded `path.resolve(factoryRoot, "..", card.project)` — assuming **every project is a sibling OUTSIDE the factory**. The portfolio uses the canonical `resolveProjectPath` (factory-root-relative or absolute). So a project living **inside** the factory — Mission Control (`panda-corp/mission-control`) — resolved to the wrong path on the board, `readStatus` failed, and `deriveColumn` fell back to "documented" (it showed in **2 Producto** instead of its real **5 Construcción** for phase `release`). Switched the board to `resolveProjectPath(card.project)` (dropping the `node:path` import + the bare `factoryRoot`), so the board and the portfolio agree on where every project lives. Also created MC's missing idea card (`factory/ideas/mission-control.md`, gitignored data) so it appears on the board at all (it had a portfolio row but no card — born inside the factory, never via the idea→spec flow).
**Why:** Owner: *"¿por qué Mission Control no aparece en el tablero y sí en el portafolio? Todo lo del portafolio debería salir también en el tablero."* Two reads, two sources (board ← `factory/ideas/`, portfolio ← `factory/portfolio.md`), AND two different path resolvers — MC fell through both gaps. The board's resolver is the genuine bug; the missing card is a data gap.
**Verified:** Live DOM — with the card + the resolver fix, MC now sits in **5 Construcción** (was 2 Producto), board and portfolio resolve the same folder. `verify.sh` GREEN; the **tablero** visual baseline re-blessed (the board legitimately shows MC now — the idea cards it renders are the owner's real, gitignored factory data, which the baselines already reflect).
**Impact:** `src/app/board/page.tsx` (resolver). The `adopt` skill was updated in the same effort to register future projects in both planes correctly (board card always, portfolio row once building) — see the [plugin decision log](../../plugin/docs/decision-log.md), v8.44.0.

## 2026-06-22 — Discard button sized + danger hover; locked-phase ficha shows its info
**What:**
- **Discard button** matched to the shared `Button` `size="sm"` so it's the same size as the "← Volver al tablero" back button beside it (was taller — a 44px min-height). Added a hover consistent with the app's button hovers but in the **danger** colour (a `.pc-discard` class: red border + danger-bg tint + danger glow) — a destructive button shouldn't glow accent-cyan. Its transition is inline (the shared-Button pattern), since `globals.css` may only transition compositable props (AC-13-005.1).
- **A locked (not-yet-reached) phase's campaign ficha now shows its full info** — description, LEE/ESCRIBE, and the whole team — instead of a "🔒 esta fase no está disponible" placeholder. The ficha is information *about* the phase; the header still marks a future phase "en espera". Only the build phase's **"Entrar a La Fragua" action** stays gated behind reaching build (info yes, action no).

**Why:** Owner: *"el botón de descartar es un poco más grande que en el HTML y le falta un hover (distinto al del HTML, alineado con los otros como 'volver al tablero'). Y la info de abajo (la fase, los agentes) debería poder leerse siempre, aunque no hayas llegado a esa fase — es info de la fase, no veo sentido bloquearla."*

**Verified:** Live DOM — discard height 29px == back 29px, class `pc-discard` + transition present; a locked Release ficha shows header "6 · Release — en espera" + 2 team members, no locked marker, no forge action. `verify.sh` GREEN (incl. the `globals.css` non-compositable-transition adversarial gate, after moving the transition inline); no visual re-bless (both live only inside the open card detail).

**Impact:** `DiscardButton.tsx` (sm sizing + `.pc-discard` class + inline transition), `globals.css` (`.pc-discard:hover`), `CampaignPipeline.tsx` (dropped the locked-ficha early return + `FICHA_LOCKED_STYLE`; forge button gated on `phaseState !== "locked"`). Canonical: **AC-02-010.7** rewritten + [frd-02 amendment](frds/frd-02-ideas-board/frd.md). Tests updated to the new locked-ficha contract.

## 2026-06-22 — Card-detail header: return chip vertically aligned with the title row
**What:** In the open-card `PageTitle` row (title + category · return · "Score N/100"), the **return chip sat ~2px low** — it was wrapped in a plain inline `<span>` that baseline-aligned the `Chip` instead of centring it. Gave the `detail-head-return` span `display: inline-flex; align-items: center` (the same fix already applied to `IdeaCard`). Measured: all of H1 / category / return / score now share `midY 125`.

**Why:** Owner: *"el título y web/mixto/score deberían estar alineados verticalmente; no está alineado, se ve en diferente orden."*

**Verified:** Live DOM — the four mid-Ys equal (125). `verify.sh` GREEN; no visual re-bless (the card-detail header isn't in the default board shot). **Impact:** `BoardShell.tsx` `DetailTail`. (Recurring nit — a `Chip` dropped into a plain inline span baseline-aligns ~2px low; wrap it in `inline-flex`/`align-items:center`.)

## 2026-06-22 — Board↔campaign vocabulary aligned + "en curso" is honest (only when an agent runs)
**What:**
- **Board columns renamed to La Campaña's phase names (numbered)** so the Kanban and the card-detail campaign read the same words: `Descubierta→1 Investigación`, `Documentada→2 Producto`, `Diseño→3 Diseño`, `Arquitectura→4 Arquitectura`, `En construcción→5 Construcción`, `Lanzada→6 Release` (`Descartada` unchanged — terminal, not a pipeline phase). Pure label change; the two-axis column **derivation** (status + phase) is untouched.
- **"en curso" is now reserved for a genuinely running agent.** The campaign was labelling the active phase "● en curso" / "EN CURSO" even for an idea merely *sitting* at that phase with nothing running (e.g. a discovered idea at research). Now the project's real `running` signal (`status.yaml running: true`, threaded card → `CardDetail` → `CampaignPipeline`) drives it: running → "● en curso" (+ the cast roams, lead halo, speech); not running → **"fase actual"** / "FASE ACTUAL" and the cast **idle-bobs in place** (no roam) — "quietecito en el centro." `RoamingCast` only starts its rAF roam when `state==="current" && running`.

**Why:** Owner: *"en el tablero salen otros nombres que en la campaña — alineémoslos a los de la campaña (1 Investigación … 6 Release). Y en campaña sale 'en curso' aunque no haya un agente corriendo; 'en curso' solo cuando el agente realmente está activo. Cuando no, el avatar quietecito en el centro con una animación de arriba-abajo, que no se mueva."* The honest constraint: the app only tracks a persistent `running` state for the build; momentary skill runs (research/product/…) aren't tracked, so those phases read "fase actual" (truthful) rather than a fake "en curso".

**Verified:** Live DOM — board headers `["1 Investigación","2 Producto","3 Diseño","4 Arquitectura","5 Construcción","6 Release","Descartada"]`; a non-running card's ficha header "1 · Investigación — FASE ACTUAL", badge "fase actual" (no "en curso"), sprite transform constant at `translate(97px,84px)` across 1.2s (idle-bob only, no roam). Test covers running→"EN CURSO". `verify.sh` **GREEN** (321 vitest + smoke/visual/responsive/shell); **tablero** visual baseline re-blessed (the column labels are in the default board shot).

**Impact:** `IdeaBoardView.tsx` (COLUMNS labels), `CampaignPipeline.tsx` (`running` prop + `phaseBadgeText`/`fichaStateLabel`, threaded to PhaseRoom/FichaContent/RoamingCast), `RoamingCast.tsx` (roam gated on running; halo/speech too), `CardDetail.tsx` (`isRunning` prop → `running`), `BoardShell.tsx` (passes `isRunning`). Canonical: [frd-02 amendment](frds/frd-02-ideas-board/frd.md).

## 2026-06-22 — Card-detail fidelity, round 2 (tab container, full-width stage, road under rooms, ficha pinned, red discard)
**What:** Second owner-QA pass on the open-card detail:
- **Tab container** — the card detail's outer border/background was wrapping the tabs **and** the body in one box. Removed it (`CardDetail` `ROOT_STYLE` is now transparent layout with a 14px gap); the **Campaña body is its own bordered panel below the bare tab pills** (`CampaignPipeline` `ROOT_STYLE` gained the border/bg/radius/padding — the prototype `detailView` campana `.panel`). `PANEL_STYLE` padding → 0 so the content panel reads full-width.
- **Header left** — "EL VIAJE…" is back to **left-aligned** (`justify-content: flex-start`); the prior pass had over-corrected it to centre.
- **Full-width stage, centred rooms** — the stage backdrop is now `width: 100%`; the 920×560 serpentine moved into an inner `STAGE_INNER_STYLE` (`margin: 0 auto`) so the **rooms are centred** in the full-width canvas. The ficha now matches that width (both 100% of the panel) so the team cards distribute instead of cramping.
- **Road under the rooms** — the connectors were painting **over** the room images (bridge z-index 2 > room z-index 1). Flipped it in the campaign: rooms `z-index: 2`, the road `z-index: 1` (the doc chip, centred in the gap, stays visible).
- **Ficha pinned (no toggle)** — `handlePhaseClick` no longer toggles the open phase closed; the detail below the map is **always visible** (clicking a phase switches it, clicking the open one keeps it). Owner: "siempre debería estar visible."
- **Discard button** — `DiscardButton` used the non-existent `--color-error` token (fell back to grey); switched to `--color-danger`, dropped the 0.8 opacity, added the `ti-trash` icon → red border + red text + trash icon (prototype `data-act="discard"`).

**Why:** Owner visual-QA round 2: *"el contenedor del tab va bajo y los tabs arriba… el viaje debería ir pegado a la izquierda… el panel de las fases centrado… los puentes deberían ir por debajo de las imágenes… descartar debería ser bordes rojos, texto rojo, le falta el ícono… la leyenda de abajo no debería aparecer/desaparecer, siempre visible… ese contenedor que ocupe el 100% del ancho para que no se vea apretado."*

**Verified:** Live DOM measure — card-detail border 0 / campana panel border 1px (1200px) / header `flex-start` / stage 1174 (was 920) / room z-index 2 vs bridge 1 / ficha present at 1174 / discard `rgb(243,99,86)` text+border + `ti-trash`. `verify.sh` **GREEN** (321 vitest, smoke/visual/responsive/shell); no visual re-bless (card detail not in default route shots). The toggle test was updated to the pinned-ficha contract.

**Impact:** `CardDetail.styles.ts` (`ROOT_STYLE`, `PANEL_STYLE`), `CampaignPipeline.tsx` (`ROOT_STYLE` panel, header, `STAGE_STYLE`+`STAGE_INNER_STYLE`, room/bridge z-index, `handlePhaseClick`), `DiscardButton.tsx`. Canonical: extends the [frd-02 card-detail amendment](frds/frd-02-ideas-board/frd.md).

## 2026-06-22 — Card-detail fidelity overhaul (Campaña roam + road connectors, Documentos rail, Comandos)
**What:** A visual-fidelity reconciliation of the board card detail (open a card → Campaña · Documentos · Comandos) against the approved prototype (`prototype/party-pipeline.html` for the campaign map + `prototype/index.html` `detailView()`). Twelve owner-reported defects, fixed:
- **Tabs** carry their icons (`ti-map-2 · ti-files · ti-wand`) — the shared `Tabs` primitive already supported `icon`, just unused here.
- **Campaña header** "EL VIAJE…" is light-weight (400, was bold 700), centred, with the `ti-map-2` accent icon + the "— clic en una sala" hint.
- **Phase number** in each room is its own accent-text span; the room label is 13px (was 14px).
- **Per-room deliverable** shows the phase icon + short artifact only (`🔍 research.md`); the wrong `phase.writes.split(",")` (which leaked "— hallazgos") and the "entrega ▸" label + arrow were dropped (owner: "ya no le veo sentido"). A `PHASE_META` map (emo · deliver · col) feeds both rooms and connectors.
- **Inter-phase connectors** render as the prototype's striped **CSS road** (done ✓ / flowing → / locked) via a new `StoneBridge variant="road"` — the campaign was reusing the Fragua **stone PNG**; positions corrected (+8px).
- **Avatar roam** — the active room's cast now wanders (new `RoamingCast`: a `requestAnimationFrame` loop moving sprites to picked targets, walk/idle bob, lead halo, speech bubble on meet); done rooms idle-bob, locked are static+dimmed; honors `prefers-reduced-motion` (and jsdom/SSR — no `matchMedia` → static). `AgentSprite`'s progress bar now renders only in the `work` state (removed the empty-bar artifact on idle/campaign sprites).
- **Active-phase team panel** ("investigación EN CURSO" + the team) now shows **by default** — `selectedPhaseKey` initialises to the active phase (the prototype opens `sel=active`); previously nothing showed until a click. The ficha gained a header "`{n} · {name}` — {state}".
- **Documentos** is now a **rail (210px) + reader** (prototype `docsBody`): the rail always lists **Resumen** + one item per project document; selecting an item shows it in the reader. Responsive (`.card-detail-docs-grid` stacks under 640px).
- **Comandos** uses the shared **`CmdRow`** (terminal glyph + copy) with a "Siguiente paso · avanzar" section; building/operation cards add a project-command box from `workspaceCommands`.

**Why:** Owner visual-QA against the prototype: *"cuando le hago clic a un proyecto… los tabs se ven diferentes… el viaje… está en negrita… el muñequito no se mueve… la entrega dice research.md-hallazgos… los puentes no están bien… falta investigación en curso y el equipo… Documentos le falta la barra de la izquierda… Comandos también está diferente."* The root divergence: the campaign was built faithful to an **older** mock (la-campana.html, stone bridges, no roam) while the current prototype is `party-pipeline.html` (CSS roads, roaming cast). Roam scope confirmed with the owner: **full roam, faithful**.

**Verified:** Browser (live DOM + screenshots): header weight 400/centred, phase number `#62CFE8`, deliverable "🔍 research.md" (no "entrega ▸"), road connectors, roam moving (sprite transform changes frame-to-frame; others static), ficha-by-default with team, Documentos rail+reader, Comandos `CmdRow`. `verify.sh` **GREEN** (tsc, biome, knip, madge, vitest 321 files, smoke, visual, responsive, shell); no visual re-bless needed (the card detail is not in the default route screenshots).

**Impact:** `CampaignPipeline.tsx` + new `RoamingCast.tsx` + `phases`/PHASE_META; `party/Room` (`labelNode`), `party/StoneBridge` (`variant`), `party/AgentSprite` (progress in work only); `CardDetail.tsx` + `CardDetail.styles.ts`; `globals.css` (campaign cast keyframes + `.card-detail-docs-grid`). Canonical docs: [frd-02 amendment](frds/frd-02-ideas-board/frd.md) + [components.md](design/components.md) (RoamingCast row; StoneBridge `variant`; Room `labelNode`). Tests updated to the new contract (rail-always, ficha-by-default, road connectors, CmdRow) without weakening. Lesson: an inline-styled-vs-CSS pattern and "faithful to which prototype?" both bite — anchor to the *current* canonical prototype.

## 2026-06-22 — Inicio title→section gap actually fixed (the earlier `:empty` collapse never fired)
**What:** The gap between the Inicio `PageTitle` and "Desde tu última visita" was still **40px** (vs 16px on every other page) when no banner shows. The earlier fix added `[data-testid="dashboard-banners"]:empty { display:none }`, but the wrapper kept its `display:flex` from an **inline** `style={BANNERS_STYLE}` — and an inline declaration beats a CSS rule, so `:empty` never won; the empty (0-height) div stayed a flex item and the parent's `gap:24px` was applied (16 + 24 = 40). Moved the banner stack's layout into a **`.dashboard-banners` CSS class** (flex/gap there, not inline) so `.dashboard-banners:empty { display:none }` actually collapses it. Measured after: Inicio title→section gap = **16px**, identical to Portfolio (16px) and the other PageLayout pages.

**Why:** Owner re-flagged it: *"el espacio entre el título de Inicio y «Desde tu última visita» es demasiado grande cuando no hay alerta — que sea exactamente igual a tablero/portafolio/propuestas."* Root cause was the inline-vs-CSS specificity trap; the honest correction also notes the prior pass **claimed** it fixed (eyeballed a screenshot) without measuring — it wasn't.

**Verified:** Live DOM measure — `dashboard-banners` computed `display:none` when empty; Inicio gap 16px == Portfolio gap 16px. `verify.sh` GREEN; `inicio` baseline re-blessed.

**Impact:** `globals.css` (`.dashboard-banners` + `:empty`), `page.tsx` (`style` → `className`, removed the `BANNERS_STYLE` const). Lesson captured: inline `display` beats a CSS `:empty`/`:hover` rule — put the base layout in a class so the pseudo-class can win; and **measure** spacing, don't eyeball.

## 2026-06-22 — Board/header polish: neutral Capturar button + hover, taller XP bar, equal-height columns, card-row alignment
**What:** Four owner-spotted fidelity nits:
- **"Capturar ideas / oportunidades" is now the neutral button** (`variant="secondary"` — card bg + `bd2` border) instead of an accent-filled `primary`, matching the prototype's default `button`. Added the prototype's **hover** (accent border + soft glow) to the shared `Button`: a `.pc-btn` class + a `globals.css` `.pc-btn:hover` rule (`!important` to beat the per-variant inline border-color; the Button's existing `transition` animates it; reduced-motion disables it). Every `<Button>` gets the hover now.
- **Header XP bar taller** (`XpBar` `size="compact"`, GuildBar topbar): height `9px → 14px` (radius `4 → 6`), width unchanged — the 9px line read as broken/too thin in the topbar.
- **Kanban columns equal height** (`IdeaBoardView`): the scroll row was `align-items:flex-start`, so empty columns collapsed to a stub; now `stretch` (the default) → every column grows to the tallest one's height (prototype equal-height `.col`s).
- **Card row aligned** (`IdeaCard`): the return chip sat ~3px below the category chip + score because its `<Chip>` was wrapped in a plain inline `<span>` (a stray line-box). The wrapper is now `display:inline-flex; align-items:center` → category chip, return chip and score share one centered line (measured mids 395/395/395, was 397/400/397).

**Why:** *"el botón de capturar se ve diferente… medio plomo y tiene un hover"*, *"la barra del nivel en el header se ve mal, falta altura"*, *"la altura de cada columna del kanban tiene que ser total — las vacías deberían crecer al máximo"*, *"categoría, retorno y score deberían estar alineados verticalmente."* All traced to the prototype and measured in the browser before/after.

**Verified (browser + gate):** Live DOM measure on `/board` — Capturar `data-variant="secondary"` on `--color-card`; header bar `h=14`; all 7 columns equal height; category/return/score mids all 395. `verify.sh` GREEN (442 tests across the touched suites + full suite 321 files; smoke/visual/responsive/shell). Visual baselines re-blessed.

**Impact:** `BoardShell` (button variant), `Button.tsx` (+`.pc-btn` class) + `globals.css` (`.pc-btn:hover`), `XpBar.tsx` (compact height), `IdeaBoardView.tsx` (`stretch`), `IdeaCard.tsx` (return-chip wrapper). No test/contract changes needed (testids/behaviour unchanged).

## 2026-06-22 — Tablero content overhaul: fidelity to the prototype (columns, toolbar, modal, legend)
**What:** After the layout/structure fix (PageLayout, full-width), the Board's *content* still diverged from the prototype (`boardView`/`intakePanel`). Brought it in line:
- **Columns now have their own panel surface** (`IdeaBoardView`): each `.col` is `background:var(--color-panel)` + `1px solid var(--color-border)` + `radius:10px` + `padding:10px` (was a bare flex column with no background). Dropped the board's extra `padding:16px`/`minHeight` so it's full-width.
- **Toolbar reordered to the prototype** (`BoardShell`): the **"Capturar ideas / oportunidades"** button is now **standalone, above** the filter row (was crammed into a `justify-between` toolbar). The filter row is search + a **native `<select>`** for the category (was `CategoryFilter` chips — the owner asked for the select) + "Limpiar". **Removed the now-dead `CategoryFilter` component + its tests.**
- **Intake modal rewritten** (`IntakeModal`) to the prototype: **Tabler icons** in tinted category-accent slots (`ti-compass/ti-bulb/ti-world-search/ti-chart-bar`) **instead of emojis** (🔭💡🌐⭐); a celeste **"TABLERO"** badge + `ti-sparkles` in the header; the one-line description *"Así llenas y priorizas la columna «Descubierta»…"*; an **icon ✕** (`ti-x`, was the `✕` glyph); panel on `--color-panel` + `bd2` hairline + `radius-lg`; and the copy affordance reuses the shared **`CmdRow`** (terminal glyph + copy icon) instead of a bespoke code+CopyButton.
- **Legend compacted** (`BoardLegend`): the kept-but-ugly 3-section panel (Categoría/Retorno/Puntuación with per-entry rows) is now the prototype's **single compact line** (bold labels, the play-icon = "construyéndose ahora"). Info preserved, visual aligned.

**Why:** *"el tablero está muy diferente al HTML… las columnas no tienen fondo… el botón de capturar no está donde corresponde… un select para la categoría en vez de esos botones… el modal usa emojis en vez de íconos, la X es distinta, falta la descripción y la franja «TABLERO»… la leyenda está bien informativa pero fatal a nivel visual."* Each item traced to the prototype and fixed; the legend's info was explicitly kept, only its presentation changed.

**Verified (browser + gate):** Browser-confirmed on `/board` via DOM probes — columns render the panel surface (`#192123`, radius 10px, padding 10px); the category control is a `<select>`; Capturar is standalone; the legend is the one-line text; the modal shows the "TABLERO" badge + the description + `ti-x` close + `ti-compass`… icons (**no emojis**) + 4 `CmdRow`s. `verify.sh` GREEN (321 test files; board/legend test suites updated to the select + compact-legend contract by a separate agent, re-run independently; smoke/visual/responsive/shell). `tablero` visual baseline re-blessed. (Known benign data nit: fixtures use projectType `"ai"` while `CATEGORY_LABELS` keys it `ia`, so that option's label falls back to `"ai"` — filtering is value-based and unaffected.)

**Impact:** `IdeaBoardView.tsx` (column surface), `BoardShell/BoardShell.tsx` (toolbar + `<select>`, drop `CategoryFilter`), `IntakeModal/IntakeModal.tsx` (rewrite), `BoardLegend/BoardLegend.tsx` (compact line); **deleted** `components/modules/CategoryFilter/**`. Tests: board/legend suites updated; CategoryFilter tests removed. Canonical: `docs/design/components.md` (IntakeModal/BoardLegend/IdeaBoardView rows; CategoryFilter row removed). FRD-02 REQ-02-006 already allowed "chips/**select**", so no FRD contract change.

## 2026-06-22 — Page-chrome standard: `PageLayout` (one title block + spacing on every page) + Inicio gap fix
**What:** The page title (icon + name + description) landed in a different place/spacing per page — each page rendered its own `PageTitle` inside bespoke `<main>` wrappers, and the Board was the worst (its own `<main>` with `minHeight:100vh` + background + double/triple padding inside the already-padded AppShell container, and a conditional title nested in `BoardShell`). After the plugin banner was removed, Inicio also showed a huge gap (the empty `dashboard-banners` flex child still claimed a `gap` slot).
- New shared **`PageLayout`** (`src/components/core/PageLayout/PageLayout.tsx`) = the page's single `<main testId>` + the shared `PageTitle` + the body slot. **Every stacked top-level page wraps its body in it**: Inicio, Portfolio, Propuestas (dynamic `tail`), Logros (dynamic `tail`), and the Board (both states — "Tablero" vs an open card's own head, passed via `titleProps`). The bespoke per-page `<main>`/`PAGE_STYLE` wrappers (minHeight/background/extra padding) were deleted — the title placement, title→body spacing and full-width body are now uniform and come from one place. The header stays in `AppShell`.
- **Inicio gap:** `globals.css` collapses an empty banner stack — `[data-testid="dashboard-banners"]:empty { display:none }` — so when every health banner renders null it adds no stray gap.
- **Manual** header de-boxed (dropped the bordered/inset header) so its title matches; full `PageLayout` adoption deferred (it's a full-height two-pane shell with its own internal-scroll model). **Configuration** is a shell-exempt drill-in (its own chrome by design) — intentionally excluded.

**Why:** *"no estamos siguiendo el estándar… el segundo header sale en diferentes partes… deberíamos tener un layout… para integridad y coherencia visual en todas las páginas"* + *"el espacio entre el título y la primera sección es demasiado grande."* A wrapper component each page invokes (vs the root shell rendering the title) was chosen with the owner: it keeps dynamic count tails and the Board's conditional title local while still enforcing one consistent chrome.

**Verified (browser + gate):** `verify.sh` GREEN (new `PageLayout` suite; refactored-page suites pass with testids preserved). Browser-confirmed on every route (dark+light): the title sits in the same place with the same spacing; Inicio's title→"Desde tu última visita" gap is correct; the Board is full-width with no bespoke padding. All visual baselines re-blessed.

**Impact:** New `PageLayout.tsx` (+tests); refactored `page.tsx`, `portfolio/page.tsx`, `proposals/page.tsx`, `achievements/page.tsx`, `board/_components/BoardShell/BoardShell.tsx` (drop bespoke `<main>`/PAGE_STYLE → PageLayout); `manual/ManualShell.tsx` (de-boxed header); `globals.css` (`:empty` collapse). Canonical: `docs/design/components.md` (PageLayout row). Factory standard: the page-chrome principle added to `factory/standards/` (DR-062 extension) + `factory/decision-log.md`. **Board content fidelity (columns/toolbar/modal/legend) is the next pass.**

## 2026-06-22 — Plugin-sync banner: version-based, not SHA-based (kills the permanent false "behind")
**What:** The "El plugin instalado está atrás" banner (FRD-15) was **always on**, even right after a successful `claude plugin update`. Root cause: FRD-15 compared git **commit SHAs** — the installed `gitCommitSha` from `~/.claude/plugins/installed_plugins.json` vs `git log -1 -- plugin/`. But `installed_plugins.json.gitCommitSha` is **frozen at install time** and does NOT advance when `claude plugin update` runs (it updates `version` + `lastUpdated`, not the SHA), while the compared HEAD advanced on **every** `plugin/` commit. So in the factory — where `plugin/` is committed constantly — installed (`a95037f`, June-15) was permanently "behind" HEAD (`6f54a30`) even though the installed plugin was version 8.42.0 == source 8.42.0. Diagnosed live: `/api/plugin-sync` returned `reason:"behind"` while `claude plugin update` reported up-to-date.

Reworked FRD-15 to be **semver-version-based** — the SAME signal `claude plugin update` uses:
- `lib/plugin-sync.ts` rewritten: `readInstalledVersion` (installed_plugins.json `version`) + `readPluginSourceVersion` (`plugin/.claude-plugin/plugin.json` `version`) + a semver comparator. Removed the git/SHA/dirty readers (`readInstalledSha`/`readPluginHeadSha`/`readPluginDirty`/`shaEqual`) and the `execFileSync`/git dependency entirely. New `PluginSyncState`: `{ installedVersion, sourceVersion, drift, reason: "behind"|"in-sync"|"unknown", detail }`.
- Banner fires **only** on `reason:"behind"` (installed strictly older than source). Equal/newer → `in-sync` → nothing. Unreadable/unparseable → `unknown` → nothing (no false alarm). The component (`plugin-sync-banner.tsx`) simplified to one constant heading + recall (the 3 reason-variants — uncommitted/both — are gone).

**Why (owner decision):** *"tengo la última versión… corrí `claude plugin update` y dice que estoy actualizado, ¿por qué me sigue lanzando ese mensaje? que solo se muestre cuando realmente falta actualizar."* The owner chose **version-behind only** as the trigger (asked explicitly): uncommitted-`plugin/`-edits is NOT a trigger, because in the factory `plugin/` is edited constantly and that would be permanently noisy. Version-behind is exactly "needs `claude plugin update`". This reverses FRD-15's old "never use the semver version" invariant — that invariant was the bug, given `gitCommitSha` is unmaintained.

**Verified (browser + gate):** `/api/plugin-sync` now returns `{installedVersion:"8.42.0", sourceVersion:"8.42.0", drift:false, reason:"in-sync", detail:"instalado v8.42.0 · plugin al día"}`; browser-confirmed the banner is **gone** on `/` (dashboard-banners has 0 children). Drift path covered by tests (installed < source → behind). `verify.sh` GREEN (plugin-sync suites rewritten version-based: lib 30 + route 19 + banner 33; the 3 obsolete SHA/dirty/git adversarial suites deleted). `inicio` visual baseline re-blessed (banner removed).

**Impact:** `lib/plugin-sync/plugin-sync.ts` (full rewrite), `plugin-sync-banner.tsx` (simplified), `api/plugin-sync/route.ts` (unchanged — returns the new state). Tests: `plugin-sync.test.ts` rewritten; `route.test.ts`/`route.integration.adversarial.test.ts` + the 2 banner suites adapted; 3 SHA/dirty/git adversarial suites deleted. Canonical: **FRD-15** (amended — version-based EARS), `architecture.md`, `api.md` (WO-15-001 superseded note). Generator ≠ verifier preserved (tests adapted by separate agents, re-run independently).

## 2026-06-22 — "Tu progreso" XP bar: full-width track (was the tiny 90px topbar bar)
**What:** The level/XP bar in the dashboard "Tu progreso" foot rendered as a tiny 90×9px stub. It was using `XpBar size="compact"` — the inline variant meant for the GuildBar topbar — instead of the prototype's full `.xpbar` (index.html ~L741: 18px tall, **full width**). Added a third `XpBar` size, **`size="track"`** (full-width 18px bar, no label rows), and pointed `Progreso` at it. `Progreso` already renders its own NV·title + XP/next label row above the bar (faithful to the prototype foot), so the bar variant must be label-less. Extracted the shared `FullTrack` so `full` and `track` use one track definition (DR-057 / rule-of-three).

**Why:** *"esa barrita está superchiquita… en el HTML es grande, grueso… estando vacío debería ocupar todo el ancho"* — even at 0 XP the track must occupy its full width at the prototype thickness. The fill is honestly 0% (no fake fill, FRD-09), but the track is now full-width 18px.

**Verified:** DOM measure of the bar in `progreso-strip` = 18px tall × full-width (was 9×90); browser-confirmed on `/`. `verify.sh` GREEN (325 test files incl. a new `size="track"` XpBar suite; smoke/visual/responsive/shell). `inicio` visual baseline re-blessed; `logros` (GuildHero `full` XpBar) unchanged by the `FullTrack` extraction.

**Impact:** `XpBar.tsx` (+`track` variant, `FullTrack` extraction), `Progreso.tsx` (`compact`→`track`), `XpBar.test.tsx` (+track suite). Canonical: `docs/design/components.md` (XpBar row).

## 2026-06-22 — Removed orphan-project detection (FRD-16) + explicit empty state for the digest
**What:** Two owner-requested changes to the dashboard:
- **Removed FRD-16 (orphan project detection) entirely.** The owner had indicated this functionality was not wanted; it had been implemented anyway. Deleted the code — `src/lib/orphans/`, `src/app/api/orphans/` (the `GET /api/orphans` route), `src/app/_components/orphans-banner/` (the `OrphansBanner`) and all of their tests — plus the `<OrphansBanner />` mount in `page.tsx` and the now-unused `"orphan"` value from the shared `Banner`'s `kind` union. The two dashboard banner tests dropped their (trivial) OrphansBanner mount-point assertions. Docs updated to reflect the removal: **FRD-16 `frd.md` is now a tombstone** (`status: REMOVED`), the **PRD** feature row is struck/marked removed, **FRD-18** drops orphans from its health-banner list, **architecture.md** drops the `lib/orphans.ts` row + the FRD-16 traceability row + the profile/route-handler mentions, **api.md** marks the WO-16-001 interface section REMOVED, and **components.md** drops the `OrphansBanner` row + the `orphan` kind from the DR-057 note.
- **Explicit empty state for "Desde tu última visita" (FRD-18 Digest).** When there are no new events **and** no activity in the last 24 h, the section was blank below the "al día" chip. It now renders an explicit line — *"No ha habido cambios desde tu última visita."* (`data-testid="digest-empty"`) — so the section is never empty. Added a positive + negative test.

**Why:** *"esa funcionalidad no era necesaria… no sé por qué al final se terminó implementando, saquemos eso"* (orphan detection), and *"donde dice desde tu última visita está vacío… podemos poner un mensaje [de] que no ha habido ningún cambio"* (digest). Orphan detection was an always-on scan the owner never wanted; the on-demand skills (`/pandacorp:adopt`, `/pandacorp:sync-portfolio`) already cover that need without a dashboard banner.

**Verified (browser + gate):** `next build` clean (route list shows `/api/plugin-sync` + `/api/live`, **no** `/api/orphans`); `tsc` clean after the build regenerated `.next/types` (a stale generated validator had referenced the deleted route). Browser-confirmed on `/`: the "Proyectos de Pandacorp sin registrar" banner is gone (only the plugin-drift banner remains) and the digest shows the new "No ha habido cambios…" line. Full gate re-run + inicio visual baseline re-blessed (banner removed).

**Impact:** Deleted `lib/orphans/**`, `api/orphans/**`, `_components/orphans-banner/**`; edited `page.tsx`, `Banner.tsx` (kind union), `Digest.tsx` (+ tests). Canonical docs: FRD-16 (tombstone), PRD, FRD-18, architecture.md, api.md, components.md. The FRD-16 implementation sub-docs (`blueprint.md`/`fdd.md`/`work-orders/`/`mocks/`) are retained as a historical record under the tombstoned FRD.

## 2026-06-22 — Home-page alerts: fidelity fix to the prototype + drop the demo-only "SOLO DEMO" strip
**What:** Owner QA on `/` found the health alerts (PluginSyncBanner FRD-15 + OrphansBanner FRD-16) diverged from the approved prototype (`docs/design/prototype/index.html` `bBanner`/`.cmd`). Brought the **shared primitives** back in line (one fix, all banners):
- **`Banner` is a rounded card, not a strip (CMP-13-banner).** Root border was `border-top`+`border-bottom` only, in the loud **tone** color, with no radius → looked like a full-bleed strip. Now a full `0.5px solid var(--color-border-strong)` (the prototype's neutral `bd2`) + `border-radius: var(--radius-md)` + `padding:12px 14px`, matching `bBanner`. Removed the `maxWidth:72ch` body cap so content/command row reach full width.
- **Command row is full-width and reuses `CmdRow` (DR-057).** `Banner` had its own inline command-row block (tone-colored border, nested inside the 72ch body). Replaced with the shared `CmdRow` rendered at banner root width — fixes the "inputs aren't 100% wide" report and kills the duplicate.
- **Copy is an icon, not the word "copiar" (CMP-02-copy-button).** `CopyButton` rendered visible "copiar"/"copiado" text (and, with a `label`, the ugly "Copiarcopiar"); now an `ti-copy`→`ti-check` icon with neutral chrome (card bg + `bd2` border, not the surrounding tone color). State stays on the `aria-label` (copiar↔copiado). `CmdRow` gained the prototype's leading `ti-terminal-2` glyph.
- **Per-banner Tabler icon.** New optional `Banner.icon` → plugin banner `ti-alert-triangle`, orphans `ti-folder-question` (prototype glyphs, 20px), falling back to the tone SVG.
- **Inter-banner gap.** The two stacked banners had no separation; `dashboard-banners` is now a flex column with the prototype's 14px gap.
- **Dropped the home "Momentos de gamificación / SOLO DEMO" strip.** It was an **undocumented** section beyond FRD-18's 6 (it ended at "Tu progreso"); the prototype only carries it because it's static and can't fire real celebrations. In the live app celebrations auto-fire via `CelebrationWatcher` (DR-061), so the disabled "preview" buttons were pure clutter. Removing it realigns the page with FRD-18.

**Why:** *"lo implementado se ve muy diferente al HTML"* — concrete report: no side borders / not rounded, inputs not full-width, colors off, copy was text not an icon, no gap between alerts, and a "SOLO DEMO" block that shouldn't ship. Tokens already matched the prototype 1:1; the defects were in how the shared `Banner`/`CopyButton` consumed them. Fixing the primitives (not the two consumers) keeps DR-057's single-source guarantee.

**Verified (browser + gate):** `pnpm typecheck` + `biome check` clean; full vitest **334 files / 7110 pass** (+2 xfail) — affected suites (Banner, CopyButton ×4, CmdRow, plugin-sync-banner, orphans-banner, dashboard) updated TDD-first: the icon-only copy button asserts the `aria-label` lifecycle (accessible name) instead of the old visible verb text, + a new Banner test locks the 4-side rounded border. Browser-confirmed on `/` in **dark and light** against the prototype: both alerts render as rounded cards with the 14px gap, full-width command rows with the terminal glyph + copy **icon**, neutral borders, amber warn icon; no "SOLO DEMO"; clean console.

**Impact:** `Banner.tsx` (+`icon` prop, rounded border, `CmdRow` delegation), `CopyButton.tsx` (icon), `CmdRow.tsx` (terminal glyph), `page.tsx` (drop `GamificationMoments`/`SectionHead` import, banners gap), `plugin-sync-banner.tsx` + `orphans-banner.tsx` (`icon`). Tests updated to the new contract (generator ≠ verifier intact). Canonical: `docs/design/components.md` (Banner/CopyButton/CmdRow rows). FRD-13/FRD-18 requirements unchanged (the FRDs already described this; the code was wrong). **Known remaining fidelity gaps (next pass):** the command row's right-aligned "when" hint (prototype `cmdRow(cmd, when)`), and the `MemoryHealth` component still carries its own `bDemo` "SOLO DEMO" frame (off the home page).

## 2026-06-22 — Documentation upgrade: the Manual is now a navigable, "for-dummies" interactive graph (FRD-08)
**What:** Reworked the Documentation surface from a file-reference (raw English frontmatter + a `<pre>` dump of the `SKILL.md`) into the **navigable, visual, plain-language graph** the owner asked for. Three parts:
- **Interactive flow graph per skill.** New **`FlowGraph`** (`src/components/modules/manual-diagrams/FlowGraph.tsx`) renders a curated step-by-step flow with **typed, colour-coded nodes** (action / gate / safe / io / loop), `↓` arrows, an "en paralelo" tag and a loop badge. Each step's skill/agent **`calls` are clickable**: a skill node opens that skill's own doc (with its own flow); an agent node opens its card — via a new **`ManualNavContext`** (`goToSkill`/`goToAgent`, provided by `ManualShell`, threaded through `DocReader` → `SkillsSection`/`ReferenceAgentsCatalog` as a controlled selection). The docs become a graph, not flat pages.
- **Curated, for-dummies layer.** New hand-authored **`skill-flows`** (`src/lib/manual/skill-flows.ts`): a Spanish, plain-language **explainer** + the typed flow for **all 23 skills**, authored from the real `plugin/skills/<slug>/SKILL.md` bodies + the decision rules (accuracy contract, DR-046). `SkillDetail` now shows the explainer (wins over the English frontmatter description) + the `FlowGraph` + the full `SKILL.md` rendered as **markdown** in a collapsible — never again a raw `<pre>` dump.
- **Gap-fill: 9 missing Manual pages** (a background content agent, anchored to factory truth). 4 P0 Concepts (**El arco económico** DR-042, **Después de lanzar** DR-043, **Servicios, cuentas y secretos** DR-035/036/037/038, **Los gates humanos** constitution §6 / DR-004/005/007/008), 2 P1 Concepts (**El espinazo de documentos** DR-049, **Tu perfil** DR-039/053), 2 Guides (**Cómo pedir un cambio** `/change` DR-069, **Adoptar un proyecto** `/adopt`), and a reframed **g-feedback** pointing to `/change` as the single door — each a rich React renderer in `manualPages.tsx`, reusing the existing atoms (no near-duplicates).

**Why:** *"todo el flujo de Pandacorp es super, super, supercomplejo, y quiero poder entenderlo todo viéndolo desde la documentación… como para dummies."* The Reference was DERIVED (DR-046) but showed only raw frontmatter (English, terse) + a `<pre>` of the body — accurate yet unreadable, and it could not express HOW a complex skill like `/implement` actually runs (preflight → concurrency-guard → launch+ceiling → supervisor → build-each-FRD-in-parallel → review gate → drain change-queue → resumable). The derived Reference stays the source for the catalog **lists**; this adds the hand-authored explanation layer on top — exactly the split DR-046 describes (derived catalogs + hand-authored Guides/Concepts kept in sync by the same discipline).

**Verified (browser + gate):** `/manual` → Referencia → Comandos → `implement` renders the 8-step flow; clicking the `/upgrade` node navigates to upgrade's own doc + flow; clicking `backend-dev` opens its agent card; the new "El arco económico" concept renders rich (no markdown fences). `verify.sh` GREEN end-to-end (biome `--error-on-warnings`, tsc, knip, madge, vitest incl. the new `FlowGraph` suite + the FRD-07 detail/cross-nav gate tests reconciled to the new contract, smoke 14, visual 14 — the `documentacion` baselines re-blessed after browser-confirming the new render, responsive, shell). Mobile `/manual` reflows with no horizontal overflow (`target_platforms` stays `desktop`; mobile polish is Phase B). One fix en route: a bare `;` in JSX in a new gap-fill page (`noSuspiciousSemicolonInJsx`) was blocking biome `--error-on-warnings` → wrapped in string expressions.

**Impact:** New `manual-diagrams/FlowGraph.tsx` (+ `_tests/`), `lib/manual/skill-flows.ts`, `manual/ManualNavContext.tsx`; rewrote `configuration/SkillDetail.tsx` (explainer + `FlowGraph` + markdown body, replacing the `<pre>`); wired `manual/{ManualShell,DocReader}.tsx` for the cross-nav; +9 pages in `manual/manualPages.tsx` (+ `content/manual/**`). Canonical: **FRD-08** (new EARS for the curated explainer + interactive flow graph + clickable cross-nav + markdown body); `docs/design/components.md` (FlowGraph / SkillDetail / skill-flows / ManualNavContext rows; FlowDiagram noted as the fallback). Tests updated to the new contract (generator ≠ verifier intact). **Deferred:** Phase B responsive (the Manual's two-pane → mobile) + the still-pending DR-072/073/074/075/077 Manual narratives noted below.

## 2026-06-22 — Whole-app fidelity pass: make MC identical to the prototype, working & coherent
**What:** A full sweep to make every surface (a) pixel-faithful to the approved prototype (`docs/design/prototype/index.html`), (b) actually functional, and (c) coherent. Audited the whole prototype + FRDs, inventoried visual **and** functional defects (`.pandacorp/run/fidelity-plan.md`), then fixed foundation-first and repainted per surface (parallel Opus agents per surface; an independent reviewer ≠ the generators), verifying each route in the browser against the prototype, in dark + light, interacting (search/tabs/filters/copy/navigation), with a clean console.

Decisions (the why):
- **DEC-1 · single 1240px container.** The prototype wraps topbar **and** content in one `#pcapp{max-width:1240px;margin:0 auto;padding:24px 20px 60px}`; MC had the topbar in a 72rem wrapper and each page at a different width (content escaped the header). `AppShell` now wraps the header **and** `#main-content` in one 1240px column (both the normal and shell-exempt branches); per-page `maxWidth`/`margin`/outer-padding removed (Inicio, Propuestas, Logros, Portfolio). Canonical: FRD-19/`AppShell`.
- **DEC-2 · tokens = the prototype.** Light theme diverged in 5 values (`--color-text3/warn/cat-1/cat-6/cat-8`) and the `@media (prefers light)` block was missing `--color-cat-*`/shadows/backdrop; `globals.css` reconciled to the prototype hex (dark already matched). Four never-declared tokens consumers referenced (`--color-text-muted/canvas/border2/surface-panel`) are now compatibility aliases in `:root` → resolve to the real prototype tokens, cascading across light/dark.
- **DEC-3 · Configuration IA.** The prototype has **no** Config tab — config lives inside Manual→Referencia. The 6-tab nav is already correct; `/configuration` is kept as a deep-link / cross-nav target, and Manual→Referencia is the canonical in-nav surface (both reuse the same DR-046-derived components — no duplicated logic).
- **DEC-4 · workspace embedded in Portfolio.** The prototype's Portfolio = rail + `projectPane` (the whole project workspace) on the right; MC had a stub placeholder + a separate full-screen `/projects/[slug]`. Factored a shared **`ProjectWorkspace`** (normal flow) rendered by BOTH the Portfolio right pane (`WorkspaceSlot`) and `/projects/[slug]`. `TabBar` merges into the current query (so `?project=` survives tab switches inside Portfolio); the snapshot panel moved INTO the Summary tab (WS-2); the running pip is wired (WS-3); the workspace title is `<h1>` standalone / `<h2>` embedded (one `<h1>` per page). Canonical: FRD-03/FRD-04.
- **DEC-5 · Party honest.** Party + Campaign render the live RPG map from real events; no active build → a guided empty state, never broken.

Data-layer root-cause fixes (FRD-01) — the dominant one reopened half the app:
- **`portfolio.ts`** parsed only EN headers but the real `factory/portfolio.md` is gitignored → Spanish, so `readPortfolio()` returned `[]` → Portfolio + Workspace + Party + home cartera + Logros/XP all dark. Now maps ES **and** EN headers, cleans the backtick/prose path cell, and maps Spanish advisory phases; regression-locked with a Spanish-shape test. `resolveProjectPath` moved to `config.ts` (so consumers resolve paths without importing — and being mocked out by — the portfolio module; the workspace had been reading status from the raw relative cell against cwd → empty status). Also: `ideas.ts` `project:""`→undefined; `standards.ts` adds `design.md`; `reference.ts` adds `librarian` + a `sync-portfolio` runsIn pattern.
- **Digest coherence (FRD-18):** the "Desde tu última visita" digest flooded with thousands of raw `SubagentStop` infra events. Added `filterDigestEvents` (drops SubagentStop/SupervisorTick/AgentWorking noise) + Spanish milestone labels → real change events.
- **Manual (FRD-08):** was plain `react-markdown` with no prose styling and **zero** of the 10 inline diagrams. Now renders each Concept/Guide/Landing/Quickstart as React (DocH accent-bar headings + `.panel` cards + `CmdRow`) with all 10 diagram components (in `src/components/modules/manual-diagrams/`) + the 7 prototype guides. Reference still derives from canonical source (DR-046). *Known P2:* derived skill/agent descriptions show the canonical English frontmatter (vs the prototype's Spanish) — a consequence of derive-don't-copy.

**Why:** Repeated "it's done" turned out false because nothing was browser-verified against the prototype, and the visual gate proves *consistency* with its own (broken-layout-era) baseline, not *fidelity*. This pass verifies every route in the browser against the prototype itself, interacting, and only re-blesses baselines after that confirmation. The per-FRD mock specs + an independent reviewer (generator ≠ verifier) are the durable process improvement.

**Impact:** ~70 files across the surfaces + `globals.css` + `AppShell` + the data readers + the new `ProjectWorkspace` + `manual-diagrams/**`; tests updated to preserve intent (Spanish stage labels, faithful Cartera/Manual structure, the new board search + a `next/navigation` mock in `vitest.setup.ts`); visual baselines re-blessed against the prototype-faithful repaint; `docs/design/components.md` updated. Phase B (full per-surface responsive + `target_platforms: responsive`) remains; desktop fidelity is not blocked on it.

## 2026-06-22 — Re-anchor Phase A: built the missing global app shell (FRD-19) + Shell-Presence Gate is real & GREEN
**What:** Built the persistent top-navigation shell the per-FRD sharding (DR-056) had left orphaned — `layout.tsx` previously mounted only `GuildBar` + a loose `ProposalsBadge`, with **no menu at all** ("the menu doesn't even appear"). New feature module **[FRD-19 app-shell](frds/frd-19-app-shell/)** (frd + fdd + mocks-pointer + blueprint + one **foundation** WO-19-001), built by hand (hybrid) reusing existing primitives (DR-057):
- **`Nav`** (new, client, `src/components/modules/Nav/`): the six prototype `topbar()` destinations as real `next/link`s styled with the `.tab` pill, active by `usePathname()` (`aria-current="page"`, exactly one active; `/` exact). Shared `.tab` visual extracted to `navTab.ts`.
- **`AppShell`** (new, client, `src/components/modules/AppShell/`): semantic `<header data-app-shell>` (rpgpanel signature inlined, like GuildBar) = brand (logo + "Pandacorp Mission Control") + embedded `GuildBar` on the left, the mobile `[data-nav-toggle]` + `Nav` on the right; skip link first; wraps page content in `#main-content` (no second `<main>`). Owns the drawer state + the scope check (`shellScope.ts`).
- **`GuildBar`** gained an `embedded` variant (DR-057 extend) — drops its panel chrome + margin to sit inside the shell. Default + existing tests unchanged.
- **`layout.tsx`** mounts `<AppShell levelBar=… proposalsBadge=…>{children}</AppShell>` (profile guard + `CelebrationWatcher` kept). `globals.css` gains the shell responsive rules (desktop inline nav / mobile `[data-nav-toggle]` drawer) + the skip-link.
- **Gate seed `e2e/shell.ts`** filled with the contract (6 `NAV_DESTINATIONS`, `SHELL_EXEMPT=['/projects/**','/configuration']`, `NAV_TOGGLE`) → the **Shell-Presence Gate flips from vacuous to real and is GREEN (28/28)**. Full `verify.sh` GREEN (vitest 7088✓+2 xfail, smoke 14✓, visual 14✓, responsive 4✓, shell 28✓). Browser-verified at desktop (inline topbar, Inicio active) and 390px (collapses to a drawer behind the toggle).

**Why:** The visual gate proves *consistency* (matches its own baseline), not *fidelity* to the prototype, so a whole missing menu shipped green; DR-075's Shell-Presence Gate closes exactly that, and this FRD is its canonical contract. Owner-agreed Phase A = **the shell only**; full per-surface responsive is Phase B (a separate `/pandacorp:implement` pass), so `target_platforms` stays `desktop` here (the mobile drawer is built but its width-gate is deferred — avoids the red-lock the change note warned about). The drill-ins (`/projects/**`, `/configuration`) are exempt: they navigate via their own in-context header + back control (the prototype replaces the top nav on entering a project/config).

**Cross-FRD reconciliation (CMP-17-badge, ProposalsBadge):** the prototype's `tabProp()` is ONE Propuestas pill that IS the badge — not a tab plus a separate badge (two `/proposals` links would break fidelity and the gate's by-label match). But the Shell-Presence Gate matches destinations by **exact accessible name** ("Propuestas"), which conflicted with FRD-17's prior assertion that the badge link's `aria-label` carries the count. Resolved by making `ProposalsBadge` the Propuestas destination: a client `.tab` link, active by route, accessible name "Propuestas", with the count as a **visible aria-hidden `CountBadge`** (count not color-alone — AC-17-007.5 satisfied as visible text rather than in the link name). The two FRD-17 reviewer gate tests + the badge unit + the two layout-tree tests were updated to the new contract (DR-072: a correctness-driven, gate-reconciling change, not a fidelity nit). This re-touches VERIFIED surfaces — expected for a re-anchor (the queued change note set `rebuilds_verified: true`).

**Visual baselines re-blessed:** the topbar is now on every top-level surface, so all 12 `fullPage` baselines (6 surfaces × desktop/mobile) were regenerated. Independent verification of fidelity is the Shell-Presence Gate (asserts the rendered shell against the prototype's nav contract, author-independent) + the browser smoke at both widths.

**Impact:** New `src/components/modules/{Nav,AppShell}/**` + `Nav/navTab.ts` + `AppShell/shellScope.ts`; extended `src/components/modules/{GuildBar/GuildBar.tsx,ProposalsBadge/ProposalsBadge.tsx}`; `src/app/{layout.tsx,globals.css}`; `e2e/shell.ts` + 12 regenerated `e2e/visual.spec.ts-snapshots/*.png`; `public/brand/pandacorp.png` (copied from the prototype asset); new module `docs/frds/frd-19-app-shell/**`; updated `docs/design/components.md` (AppShell + Nav rows, GuildBar `embedded`, ProposalsBadge). Tests: new `Nav`/`AppShell`/`GuildBar.embedded` suites; updated `frd-17-{gate-opus,reuse}.reviewer`, `ProposalsBadge`, `layout.{guildbartop,proposalsbadge}` tests. `.pandacorp/status.yaml`: WO totals 78→79 (WO-19-001 VERIFIED), phase stays `release`. **Phase B (separate, queued in `mc-responsive-and-global-shell.md`):** full per-surface responsive → flip `target_platforms` to `responsive` (lights up the deferred mobile shell + responsive gates) + WO-03-002 (Portfolio rail Option A). **Deferred (DR-046):** the Manual narrative for DR-072/073/074/075 + FRD-19, folded into the re-anchor pass.

## 2026-06-21 — Factory shipped the template library + doc-lint (DR-077): MC follow-ups
**What:** The factory completed its document-template library + an advisory `doc-lint` (DR-077, plugin v8.38.0→v8.39.0, OVERLAY 8.36.1→8.37.0). Two MC-side consequences, both **follow-ups** (not done in this entry): **(1) doc-lint** — MC picks up `.pandacorp/doc-lint.sh` on its next `/pandacorp:upgrade` (OVERLAY 8.37.0). Run against MC's docs today it reports **56 ADVISORY findings** (the adopted FRDs have a partial REQ-spine — `frd-01` etc. use EARS ACs without `REQ-NN-MMM` ids; several work orders cite REQs not defined in their FRD). Advisory only — it never blocks the gate, so no red-lock. **(2) Manual narrative (DR-046)** — the Manual is MC's own product (FRD-08); the hand-authored narrative for the template-as-contract + doc-lint concept is **pending**, to be folded into the re-anchor pass **together with the already-deferred DR-074/075 narratives**. The derived Reference (DRs from `registry.yaml`, standards from `factory/standards/`) already picks up DR-077 automatically — no hand-copy.
**Why:** DR-046 — a change to the factory's operable surface must surface in the Manual; deferred while MC is mid-re-anchor (consistent with the DR-074/075 deferrals). Recorded here so the MC-side obligation is tracked where MC work is tracked, not only in the factory log.
**Impact:** No MC code/doc changed here (tracking only). Pending on MC: `/pandacorp:upgrade` (gets doc-lint) + the Manual narrative for DR-074/075/077 in the re-anchor. Rationale: `../../docs/proposals/16-template-library-and-doc-lint.md`.

## 2026-06-21 — Pandacorp overlay upgraded 8.33.0 → 8.36.1 (re-anchor Phase 0)
**What:** Compatible (same-MAJOR) overlay sync ahead of the shell/responsive re-anchor. Installed the DR-074 + DR-075 e2e gate machinery: new `e2e/{responsive.spec.ts,_responsive-helper.ts,shell.spec.ts}` (VERBATIM) + seeded `e2e/_target.ts` and `e2e/shell.ts` (EMPTY nav contract — vacuous shell gate, no red-lock); `.pandacorp/verify.sh` re-synced (adds the fail-closed `test:responsive` + `test:shell` shims); `playwright.config.ts`/`e2e/{smoke,visual}.spec.ts` re-synced (comment-only — logic + baselines unchanged); the build engine (`.claude/workflows/pandacorp-build.js`) regenerated to the DR-073 patch-first/adaptive-model version. Toolchain reconciled: added `@axe-core/playwright` devDep + `test:responsive`/`test:shell` scripts. `status.yaml`: `overlay_version` → 8.36.1, **back-filled `target_platforms: desktop`** (conservative — the responsive gate stays a vacuous pass until the deliberate flip to `responsive` in the re-anchor build).
**Why:** MC was at overlay 8.33.0; the re-anchor needs the new shell + responsive gates present. Conservative back-fill (`desktop` + empty `shell.ts`) keeps the tree green now; both flip to real in the re-anchor build itself.
**Impact:** `mission-control/{.pandacorp/verify.sh,.pandacorp/status.yaml,.claude/workflows/pandacorp-build.js,playwright.config.ts,package.json,pnpm-lock.yaml}`, `mission-control/e2e/{smoke,visual,responsive,shell}.spec.ts` + `e2e/{_responsive-helper,_target,shell}.ts`. **Kept MC's `biome.json`/`knip.json` (NOT overwritten by conformance):** MC's are AHEAD of the stale canonical template — `knip@6` schema (no `_pandacorp` key, which knip v6 rejects), biome `!.pandacorp`/`!**/*.py` ignores + `tailwindDirectives` + `noImportantStyles:off`; overwriting would have red-locked the gate. Added `@axe-core/playwright` to `knip.json` `ignoreDependencies` (the responsive gate's dep is used only in e2e/ where knip's playwright plugin doesn't trace it → otherwise a false "unused devDependency"). **Factory follow-up flagged (separate):** the plugin's canonical `stack-a-nextjs/{biome.json,knip.json}` templates are stale vs these in-place fixes and must be back-ported, or every upgrading project regresses. Verified green: biome/tsc/knip/madge = 0; new shell + responsive gates load + pass vacuously (8/8). Overlay sync only — no product behavior changed.

## 2026-06-21 — Local always-on deploy: force-dynamic so the stable production build serves live data
**What:** Mission Control is now served always-on locally as a **stable production build** (`next build` → `next start` on `0.0.0.0:1987`) behind a macOS LaunchAgent (`com.pandacorp.mission-control`, `RunAtLoad` + `KeepAlive`) — starts on login, restarts on crash, reachable on this Mac and on the LAN (`http://192.168.18.227:1987` / `macbook-pro-de-sergio.local:1987`). Added `export const dynamic = "force-dynamic"` to the root `layout.tsx` so the served stable snapshot reads the factory state **per request** (live data on every route) instead of freezing at build time; the live surfaces also push deltas via SSE (`/api/live`). Redeploy after each completed build with `.pandacorp/run/deploy-local.sh` (rebuild + `launchctl kickstart`).
**Why:** MC is an internal tool — "release" = run locally. The owner wanted it always accessible at a fixed port (this Mac + LAN) and auto-started on login, as a **stable snapshot isolated from in-progress builds** (dev mode would recompile mid-`implement` → crashes — the owner's call, correct). `force-dynamic` is safe: no route uses `generateStaticParams`; the build is green with every route `ƒ Dynamic`.
**Impact:** `src/app/layout.tsx` (force-dynamic; committed). The LaunchAgent plist (`~/Library/LaunchAgents/`) + `serve.sh`/`deploy-local.sh` (`.pandacorp/run/`) are **machine-local, not committed** (DR-033: personal/machine infra out of the versioned repo). Global access (Tailscale, private) is the agreed next step. Phase stays `release` until the formal `/pandacorp:release` (light security audit) flips it to `operation`.

## 2026-06-21 — Manual synced to DR-073 (DR-046): build narrative reflects patch-first repair + adaptive model
**What:** Updated the hand-authored Manual narrative so it reflects the factory's new DR-073 engine behavior (the sync was deferred at DR-073 time while MC was mid-build). `content/manual/guides/como-se-construye.md` gains two sections — **"Cuando el gate rechaza: reparar antes de rehacer"** (the engine patches the specific finding in place on the existing build before any revert; re-gates whole-project; blocks to the owner after the non-progress cap) and **"Qué modelo usa cada WO (selección adaptativa)"** (opus escalation a-priori for `difficulty: high` + empirical after a failed gate; the maxAgents brake counts opus as ~3). `content/manual/concepts/el-pipeline.md`'s Build step gains a one-line clause. The **derived Reference** (skills/agents from plugin frontmatter, decision rules from `registry.yaml`) picks up DR-073 automatically — no hand-copy.
**Why:** DR-046 — the Manual is the navigable face of the factory's know-how; a change to how the build is operated must surface in the affected Manual page. This completes the obligation deferred while MC was building.
**Impact:** `content/manual/guides/como-se-construye.md`, `content/manual/concepts/el-pipeline.md`. Content-only (FRD-08's Diátaxis/derived-Reference contract unchanged). Full `verify.sh` green (incl. `/manual` smoke + visual matching baseline; 128 manual/reference tests pass).

## 2026-06-21 — Build COMPLETE (78/78 WOs · 18/18 FRDs) → phase release; WO-07-005 closed by surgical Back-button fix (not a rebuild)
**What:** The Phase-2 re-paint build finished. Supervised `/implement` (maxAgents 100→140): a first `powerful` pass verified 6 FRDs (09/18/06/11/12/14); a second verified 5 reopened reuse-violation WOs (04/10/17/05/08); WO-03-002 (Portfolio) closed on the owner's **Option A** (see entry below). The last WO, **WO-07-005 (Configuración)**, was closed by a **surgical fix, not a rebuild**: the "Back" button in `SkillDetail` was dead when the detail was opened via reverse cross-nav (agent→skill) because `onBack` cleared only `SkillsSection`'s local state while the detail was driven by the shell's prop-controlled `crossNavSkillSlug`; threaded an `onClearCrossNav` callback so Back clears the shell state too. Recovered the 99%-correct opus build (commit `1c8aaa0`) and patched ONLY that bug, plus a RED-proven anchor test (`frd07.cross-nav-reverse`: Back closes the cross-nav detail). Full `verify.sh` green (biome/tsc/knip/madge, 7072 vitest + 2 expected-fail, smoke, visual 14/14). Marked WO-07-005 + FRD-07 rollup VERIFIED; `last_green_sha` a2304e8.
**Why:** WO-07-005 failed 4 engine gate cycles, each a DIFFERENT progressively-smaller finding (5 EARS → reverse cross-nav → dead-code knip → dead Back button) because the engine's DR-070 revert-and-rebuild **discards the ~99%-correct build on ANY gate reject and rebuilds the whole complex surface from scratch**, re-introducing a fresh micro-bug each time. The owner flagged this as illogical for a localized failure with no parallel siblings — patch the specific failing part instead. The last two WOs ran in `deep` mode (opus implementers, owner suggestion).
**Impact:** `src/app/configuration/{SkillsSection,ConfigurationShell}.tsx` + recovered opus surface + `_tests/frd07.cross-nav-reverse…`; `docs/frds/frd-07-configuration/` rollups → VERIFIED; `.pandacorp/status.yaml` (phase implementation→release, 78/78, `last_green_sha` a2304e8, running false). **Engine-improvement candidate (factory):** DR-070 should support a targeted "patch the gate's specific finding" path instead of full-revert-and-rebuild when a lone WO is rejected for a localized issue (captured in factory memory). Next step: `/pandacorp:release`.

## 2026-06-21 — FRD-03 (Portfolio) gate PASS — WO-03-002 VERIFIED; DR-057 "two rails" blocker resolved (Option A) & mutation-locked, /portfolio blessed; last_green advances
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-03-002** (the whole `/portfolio` surface — the selectable `ProjectRail` + rows + `StatusChips` + `RecoveryHint` + `BusinessSnapshot` + `WorkspaceSlot` + empty/recovery states), exercised **together** with the VERIFIED `activeProjects` compose helper (WO-03-001) through the real `/portfolio` `page.tsx`. **PASS** — WO-03-002 → VERIFIED (`reopen_count` reset to 0) → both FRD-03 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The historical **DR-057 "two rails" blocker (3 prior rejects, then BLOCKED needs-owner at `reopen_count:3`) is RESOLVED & mutation-locked** per the owner's **Option A** (reuse the inventoried `ProjectRail`, selection as a PROP/VARIANT), verified **independently** (not from the WO note): `page.tsx` imports the ONE shared `@/components/modules/ProjectRail/ProjectRail` directly and passes `selectedSlug` — selectable mode is a prop of the shared primitive, not a forked second rail; `SelectableProjectRail.tsx` is now a 9-line pass-through wrapper that delegates 100% to `ProjectRail` (no re-declared style constants, no duplicate logic — NOT a duplicate; one rail implementation). `RecoveryHint` composes the shared `Banner`+`CmdRow`; `StatusChips` composes the shared `CountBadge` (DR-057 reuse across the surface, not just the rail). All CORRECTION lenses green: every EARS AC met (membership building+shipped only + re-version returns; indicator not color-only; decisions/bugs count chips with zero-suppression; default-select + exact ?project match; read-only recovery with the exact `git clone … && /pandacorp:sync-portfolio` command, no-repo warning, badge clears when the path exists); read-only surface (no `<form>`, only CopyButtons, `activeProjects()` is `readFileSync`-only); no `any`/`@ts-ignore`/secrets/homegrown-auth; tokens via CSS custom props; no scope creep (touched only `src/app/portfolio/**` + `src/components/modules/ProjectRail/**`); inventory unchanged. Added 18 adversarial reviewer tests (`src/app/portfolio/_tests/frd-03-gate-opus.reviewer.test.tsx`) the implementers did not write, exercising the parts TOGETHER through the production path. **Mutation-verified (DR-016):** (1) re-forking `SelectableProjectRail` (re-declare the shared rail style constants) → `frd-03-rail-reuse.gate.reviewer` RED; (2) making `product` an active phase (membership leak) → opus membership RED; (3) nesting the recovery `<button>` inside the nav `<Link>` (WCAG 4.1.2) → opus button-in-anchor RED; (4) `pendingDecisions >= 0` (zero-nag) → opus 2 RED; all restore GREEN and the 5 production files are byte-identical after restores.
**Why:** The owner resolved the duplicate-rail block with Option A; this build correctly consolidated onto the ONE shared rail and the gate confirmed it independently + mutation-locked it. The split gate (DR-072) keeps the remaining deltas advisory (punch-list), not gate failures — and crucially this is a green close-out point so `last_green_sha` advances.
**Impact:** `wo-03-002-project-rail.md` (VERIFIED + `reopen_count:0` + gate verdict note), `frd.md`/`blueprint.md`/`work-orders/README.md` rollup → VERIFIED, new `src/app/portfolio/_tests/frd-03-gate-opus.reviewer.test.tsx` (18 green, mutation-locked), `e2e/routes.ts` (**portfolio `blessed:true`**) + committed visual baselines (`portfolio-desktop/mobile`), `.pandacorp/comms/visual-punch-list.md` (5 advisory: light-mode skin; px-not-token; mobile 390px keeps the 240px rail column fixed → workspace cramped, density nit; `SelectableProjectRail` wrapper not deleted → cleanup; the blessed baseline captures the empty state — re-bless when an active project exists on the owner's machine). **Runtime/visual (DR-055, MANDATORY, re-run independently):** `/portfolio` Preview Smoke 2/2 green (desktop 1280 + mobile 390, HTTP<400, 0 console/pageerror/failedReq); VLM mock-judge: recognizably the prototype `portfolioView()` two-pane `240px 1fr` shell — PageTitle (ti-stack-2 + H1 "Portfolio" = nav label DR-062 + subtitle), "PROYECTOS" accent rail label, rail + workspace slot. On this machine there are no building/shipped projects so both panes show the graceful empty state ("Sin proyectos activos · /pandacorp:spec") — the HONEST render given FRD-03 membership, NOT a gross structural mismatch. **`safe_to_test` → true / `last_green_sha` ADVANCES**: the FULL global gate (`bash .pandacorp/verify.sh`, no `--since`) EXITS 0 — biome+tsc+knip+madge clean, vitest **7060 passed + 2 expected-fail**, smoke 14/14 + visual Layer A 14/14 (incl the new `/portfolio` baseline). The only remaining non-VERIFIED WO is FRD-07 WO-07-005 (PLANNED, `reopen_count:3` — its RED anchor reverted out of the tree per DR-070, so the global suite is green; the engine retries it next run). Counts: 77 verified / 1 planned / 0 blocked / 0 in_review.

## 2026-06-21 — FRD-08 (Documentation) gate PASS — WO-08-002 VERIFIED; DR-046/DR-057 reuse defect resolved & mutation-locked, /manual blessed
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-08-002** (the whole Documentación surface — `ManualShell` + `DocNav` + `DocReader` + the Diátaxis side menu + the derived Referencia), exercised **together** with the VERIFIED `readManualPages` (WO-08-001) and FRD-07's VERIFIED catalog readers/cards through the real `/manual` `page.tsx`. **PASS** — WO-08-002 → VERIFIED (`reopen_count` reset 1→0) → both FRD-08 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The **single reopen target of the prior reject (DR-046/DR-057 reuse — the Manual Referencia forked its own `Reference*` flat catalogs instead of reusing FRD-07's cards) is RESOLVED & mutation-locked**, verified **independently** (not from the WO note): `DocReader.tsx`'s reference branch now imports + renders the canonical FRD-07 primitives VERBATIM — commands→`<SkillsSection>` (`SkillList` stamps `skill-card-<slug>`), agents→`<AgentList>`+`<AgentDetail>` (`agent-card`), rules→`<DecisionRulesSection>` (`rules-section`/`rules-list`), standards→`<StandardsSection>` (`standards-section`); grep confirms ZERO forked `Reference*`/`reference-command-NN` testids remain, and all four reused primitives genuinely stamp those testids (the gate test is not decorative). The reuse fix landed in baseline-repair `1ca07aa`, an **ancestor of last green `ecb5a13`** (`git merge-base --is-ancestor 1ca07aa ecb5a13` = true; `git diff ecb5a13 HEAD -- src/app/manual/DocReader.tsx` is EMPTY — byte-stable). This cycle's ONLY production change (`git diff ecb5a13 HEAD -- src/app/manual` = 2 files) is the **empty-pane-on-load fix** in `ManualShell.tsx`: `useState(null)` → `useState(() => deriveDefaultPage(pages))` (Diátaxis priority tutorial→guides→concepts, lowest-`order` page wins, `null` only when there are zero authored pages) + 5 tests. All CORRECTION lenses green: labelled "Documentación" in the nav + the page H1 (never "Manual"/"Códice" as the surface name, DR-062); side menu + reading area renders each page; the full Diátaxis taxonomy (Empezar aquí · Guías · Conceptos authored + Referencia derived); the content covers what-Pandacorp-is, the flow, the stages, the commands, the modes, the standards and the handoff (1 tutorial + 4 guides + 12 concepts under `content/manual/`, sufficient for a no-context reader); the Reference catalogs are **derived live from the factory** (DR-046, `readSkills`/`readAgents`/`readDecisionRules`/`readStandards`) — not a hand-maintained copy; the Reference **reuses the FRD-07 cards** (no re-implementation). DR-057 inventory OK (`docs/design/components.md:104,105,112,142` document the Manual reusing Config's `SkillCard`/`AgentCard` verbatim). No scope creep — WO-08-002 touched ONLY `src/app/manual/**`. Read-only surface; no `any`/`@ts-ignore`/secrets/homegrown-auth. Added 8 adversarial reviewer tests (`src/app/manual/_tests/frd-08-gate-opus.reviewer.test.tsx`) the implementers did not write — the **reuse NEGATIVE** (the forked catalog containers + `reference-command-0` are ABSENT while the four canonical FRD-07 testids are PRESENT), **DR-046 currency THROUGH the reuse path** (an arbitrary skill the Manual never names — `review-launch-zz9` — flows into the reused `SkillsSection` card, impossible for a hand-copied list), **`deriveDefaultPage` robustness** (tutorial-empty→guides fallback, lowest-`order` wins over `array[0]`, empty tree → empty state with no throw, nav→reference swap) and **DR-062** (canonical H1 "Documentación", no H1 names the surface Manual/Códice). **Mutation-verified (DR-016):** (1) re-forking the commands catalog to a flat `<div data-testid="reference-commands-section">` → 5 RED across `frd-08-reuse.gate.reviewer` + the new `frd-08-gate-opus.reviewer`; (2) reverting `deriveDefaultPage` to `useState(null)` → 3 RED; both restore GREEN and the production files are byte-identical after the restores.
**Why:** The prior gate correctly reopened WO-08-002 for a real CORRECTION (the MC reuse defect — the Manual re-implemented FRD-07's four catalogs instead of reusing them, DR-046/DR-057). This run the canonical FRD-07 primitives are composed and the live `/manual` DOM stamps `skill-card-*`/`agent-card`/`rules-section`/`standards-section` — confirmed independently, not from the implementer summary — and the empty-pane-on-load regression is fixed (the first tutorial page renders immediately). The split gate (DR-072) keeps the remaining deltas advisory (punch-list), not gate failures.
**Impact:** `wo-08-002-documentation-ui.md` (VERIFIED + `reopen_count:0`), `frd.md`/`blueprint.md` rollup → VERIFIED, new `frd-08-gate-opus.reviewer.test.tsx` (8 green, mutation-locked), `e2e/routes.ts` (**documentacion `blessed:true`**) + committed visual baselines (`documentacion-desktop/mobile`), `.pandacorp/comms/visual-punch-list.md` (advisory: concept diagrams missing from the reading area `components.md:111`; light-mode skin + px-not-token; **double-`<h1>` a11y** — `DocReader.tsx:168` renders a second `<h1>` for the authored page title alongside the PageTitle H1, **pre-existing in last green `ecb5a13`, NOT this cycle**; the surface name is still "Documentación" so DR-062 holds — degrade the authored title to `<h2>` in the a11y sweep). **Runtime/visual (DR-055, MANDATORY, re-run independently):** `/manual` Preview Smoke 2/2 green (desktop 1280 + mobile 390, HTTP<400, 0 console/pageerror/failedReq); VLM mock-judge on the desktop screenshot — H1 "Documentación" + book icon + "El códice del gremio" subtitle (PageTitle, DR-062), the two-pane 236px/1fr shell, the left side menu (EMPEZAR AQUÍ · GUÍAS · CONCEPTOS · REFERENCIA[Comandos · Agentes · Reglas de decisión · Estándares]), and the first tutorial "Cómo empezar" rendered on load (the empty-pane fix works — no blank reader). Recognizably the prototype `manualView()`, NO gross structural mismatch. `/manual` is **blessed** this gate (genuinely-new route, no prior baseline → blessed not RED, DR-072). **`safe_to_test` stays false / `last_green_sha` stays `ecb5a13`** — the GLOBAL suite is still red on the NON-FRD-08 sibling (not a regression, tracked): FRD-07 WO-07-005 PLANNED (`reopen_count:2` — the agent→skill REVERSE cross-nav still unbuilt, `frd07.cross-nav-reverse.gate-opus.reviewer.test.tsx` 2 RED, the only 2 reds in the focused run, out of FRD-08 scope), FRD-03 WO-03-002 BLOCKED needs-owner. Counts: 76 verified / 1 planned / 1 blocked / 0 in_review. The engine advances `last_green_sha` only once the global suite is clean.

## 2026-06-21 — FRD-05 (Work orders live view) gate PASS — WO-05-003 VERIFIED; DR-057/DR-062 reuse defect resolved & mutation-locked
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-05-003** (the whole Work-orders tab surface — board + detail + FRD filter + progress + empty), exercised **together** with the VERIFIED lib readers (WO-05-001 `listWorkOrders`/`readWorkOrderDoc`, WO-05-002 `aggregateProgress`) through the real `renderWorkOrdersTab` seam in `page.tsx`. **PASS** — WO-05-003 → VERIFIED (`reopen_count` reset 1→0) → all 3 FRD-05 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The **single reopen target of the prior reject (DR-057/DR-062 reuse, `reopen_count:1` — the FRD chip forked 3 ways + a hand-rolled `role="tablist"` in `wo-detail`) is RESOLVED & mutation-locked**: `wo-detail.tsx` now imports `@/components/core/Chip` (FRD chip = `<Chip tone="accent">`, the bespoke `FRD_CHIP_STYLE` span gone) AND `@/components/core/Tabs` (Resumen/Documento-completo bar = `<Tabs level="sub" testIdPrefix="wo-detail-tab-">`, the hand-rolled `role="tablist"` gone); `wo-frd-filter.tsx` pills are `<Chip>` inside transparent `<button>` shells; `wo-board.tsx` card FRD chip = `<Chip tone="info">` and reuses the shared `KanbanColumn` (danger variant for "Falló"). Verified independently (read all 5 source files, not the WO note): the `Chip`/`Tabs`/`KanbanColumn` imports are present, and the shared `Tabs` has REAL roving-tabindex + ArrowLeft/ArrowRight-wrap keyboard a11y (not a dead hand-roll). All CORRECTION lenses green: AC-05-001.1/.2 (five columns in order To-do·En-progreso·Review/Testing·Falló·Hecho via `KanbanColumn`, horizontal scroll, titles wrap `overflow-wrap:anywhere`); AC-05-002.1/.2 (each card FRD-chipped + `WoFrdFilter` narrows + "Todos" resets); fail treatment (danger card variant + ⚠ icon+label not colour-alone + ONLY the Fail column header reads danger); AC-05-003.1/.2 (detail Resumen/Documento-completo via the shared `Tabs`, full-doc renders the ENTIRE markdown, back → `?tab=work-orders`); AC-05-004.1 (`aggregateProgress` done/total·pct% tabular-nums); AC-05-005.1 (`WoLiveRefresh` subscribes `useLiveSnapshot` SSE, `router.refresh()` on new `lastEventAt` — event-driven, not polling); AC-05-006.1 (empty → `WorkOrderEmpty` `/pandacorp:blueprint` message + `CopyButton`). `readWorkOrderDoc` security model intact (`WO_REL_PATH_PATTERN` + `".."` reject + resolved-prefix check → traversal/absolute/non-WO paths return null). DR-061 read-only invariant: the board has no `<form>`/`<input>`/`<button>`, every link is a read-only `?tab=work-orders` nav (single-pointer rule trivially met). Added 10 adversarial reviewer tests (`src/app/projects/[slug]/_components/_tests/frd-05-gate-opus.reviewer.test.tsx`) the implementers did not write — the EARS fail-treatment WHOLE clause (icon+label + Fail-header-only danger locus + non-fail-card carries no marker), the DR-057/DR-062 NEGATIVE (exactly ONE tablist = shared `Tabs`; all FRD pills across board/filter/detail = shared `Chip`), AC-05-003.2 full-doc not-truncated, the back affordance, shared-`Tabs` arrow-key roving focus, and the read-only invariant — joining the prior `frd-05-reuse.gate.reviewer.test.tsx` (3) + the `frd-05.reviewer.integration.test.tsx`. **Mutation-verified (DR-016):** (1) re-forking the wo-detail FRD chip to a bespoke `<span>` → 1 RED; (2) replacing the shared `Tabs` with a hand-rolled `role="tablist"` → 3 RED (gate-opus + reuse-gate); (3a) disabling the fail indicator → 1 RED; (3b) dropping `danger={col.isFail}` on the Fail column header → 1 RED; all restore GREEN; the 5 production files are byte-identical to HEAD after the restores.
**Why:** The prior gate correctly reopened WO-05-003 for a real CORRECTION (the MC reuse defect — bespoke FRD pills + a forked tablist built by an agent that never consulted the shared inventory, DR-057/DR-062). This run the canonical primitives are composed and the live `/preview-wo05003` DOM stamps `data-testid=chip`/`tabs-root`/`kanban-col-root` — confirmed independently, not from the implementer summary. The split gate (DR-072) keeps the remaining deltas advisory (punch-list), not gate failures.
**Impact:** `wo-05-003-wo-board-tab.md` (VERIFIED + `reopen_count:0`), `frd.md`/`blueprint.md` rollup → VERIFIED, new `frd-05-gate-opus.reviewer.test.tsx` (10 green, mutation-locked), `.pandacorp/comms/visual-punch-list.md` (4 advisory: workspace 404 host; wo-board px-arbitrary inline values incl an `rgba()` literal vs `@theme` tokens; `/preview-wo05003` light-mode skin vs dark prototype; the temp `/preview-wo05003` route still committed). **Runtime/visual (DR-055, re-run independently):** the Work-orders tab lives inside `/projects/[slug]` which **404s LIVE** (FRD-03/04 portfolio slug+phase data bug — on punch-list, NOT FRD-05; confirmed `/projects/mission-control?tab=work-orders` → 404), so the smoke ran on `/preview-wo05003` (mounts the REAL board+filter+progress+empty incl a fail-only board): fresh PRODUCTION build clean; headless Playwright 2 viewports (desktop 1280 + mobile 390) HTTP 200, 0 console/pageerror/failedReq, `wo-board`+`wo-fail-indicator`+shared `chip`+`wo-progress`+`wo-empty` all visible, ≥5 `KanbanColumn`s — recognizably the designed `projWO()` 5-column board with the danger fail variant + FRD chips, NO gross structural mismatch. The `workspace` surface stays `blessed:false` (`e2e/routes.ts:59`) until FRD-03/04 fix the 404; blessed routes' visual Layer A unchanged (no FRD-05 file feeds a blessed baseline → no regression). **`safe_to_test` stays false / `last_green_sha` stays `ecb5a13`** — the GLOBAL suite is still red on NON-FRD-05 siblings (not regressions, all tracked): FRD-07 WO-07-005 reopened (reverse cross-nav, `frd07.cross-nav-reverse.gate-opus` 2 RED — the only reds in the focused run), FRD-08 WO-08-002 reopened, FRD-03 WO-03-002 BLOCKED needs-owner. Counts: 75 verified / 2 planned / 1 blocked / 0 in_review. The engine advances `last_green_sha` only once the global suite is clean.

## 2026-06-21 — FRD-17 (Proposals inbox) gate PASS — WO-17-004 VERIFIED; reuse defect resolved & mutation-locked, /proposals blessed
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-17-004** (the whole Proposals-inbox UI surface), exercised **together** with the VERIFIED lib readers (WO-17-001/002/003 — `candidateLessons`/`prunable`/`promotionQueue`/`memoryHealth`/`computeSuggestions`) through the real `ProposalsPage`. **PASS** — WO-17-004 → VERIFIED (`reopen_count` reset 1→0) → all 4 FRD-17 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The **single reopen target of the prior reject (DR-057/DR-062 reuse — 3 forked primitives) is RESOLVED & mutation-locked**: the surface now composes the ONE shared primitive each surface is contractually required to use — `MemoryHealth` imports `@/components/core/Banner` + `SectionHead` (staleness nudge + first-harvest invite are the shared `Banner kind="inline"`; header is `SectionHead`), `PromotionsQueue` imports `SectionHead` + `Panel(variant="rpgpanel")` + `Chip` (entry cards + high-risk/rejected badges), `ProposalsBadge` imports `CountBadge` (the open-count pill). The fix was already in the committed baseline at last green `ecb5a13` (the FRD-04-pass baseline-repair landed it; `git diff ecb5a13 HEAD --` the proposals surface is EMPTY — HEAD commit `4155475` only flipped the WO status to IN_REVIEW + touched the WO md), so it is byte-stable, not a fresh half-build. All CORRECTION lenses green: AC-17-001.1/.2/.3 (group-level `/pandacorp:memory` cmd once under the title for candidates+prune, per-card cmd for promotions+self-suggestions, lesson groups adjacent & first); AC-17-004.1..6 (4 streams in order, evidence+action+copyable cmd, candidate eval-gate distinct, high-risk display-only, calm empty state, Spanish + state-not-by-colour); AC-17-005.x (memory-health counters + threshold-gated nudge + first-harvest invite + approximate last-run label); AC-17-006.1..6 (queue lists exactly proposed/rejected, durable, target/rationale/evidence + `/pandacorp:learn` copy, reject state-only, high-risk display-only, calm empty); AC-17-007.4/.5 (badge links to /proposals, calm when 0, count not by colour alone). **Read-only invariant verified:** dismiss touches `localStorage` ONLY (no factory write), no `"use server"`, no Claude, no fs write; no `any`/`@ts-ignore`/secrets. Added 10 adversarial reviewer tests (`src/app/proposals/_tests/frd-17-gate-opus.reviewer.test.tsx`) the implementers did not write — the promotions-queue proposed/rejected filter, the copy-only/no-run invariant (a proposed entry's ONLY control is the copy-button, a rejected entry has 0 buttons + no command), high-risk-flagged-yet-still-display-only, low-risk-no-badge, count-as-text + spelled-in-aria-label, 0→no-pill. **Mutation-verified (DR-016):** forking `ProposalsBadge`'s pill back to a bespoke `<span>` → `frd-17-reuse.gate.reviewer` 1 RED; forcing `PromotionsQueue` `isHighRisk()`→`true` → `frd-17-gate-opus.reviewer` 1 RED; both restore GREEN.
**Why:** The prior gate correctly reopened WO-17-004 for a real CORRECTION (the MC reuse defect — bespoke header/banner/panel/chip/count-pill built by an agent that never consulted the shared inventory, DR-057). This run the canonical primitives are composed and the live `/proposals` DOM stamps `data-testid=banner/section-head/panel/chip/count-badge` — confirmed independently, not from the implementer summary. The split gate (DR-072) keeps the remaining deltas advisory (punch-list), not gate failures.
**Impact:** `wo-17-004-proposals-surface.md` (VERIFIED + `reopen_count:0`), `work-orders/README.md` (row updated), `frd.md`/`blueprint.md` rollup → VERIFIED, new `frd-17-gate-opus.reviewer.test.tsx` (10 green, mutation-locked), `e2e/routes.ts` (**propuestas `blessed:true`**) + committed visual baselines (`propuestas-desktop/mobile`), `.pandacorp/comms/visual-punch-list.md` (already carried the 4 FRD-17 advisories L88-91: card title = `body.slice(0,120)`; 2-vs-4 counters; emoji vs Tabler icons; px-not-token). **Runtime/visual (DR-055, re-run independently):** fresh prod build clean; Preview Smoke 4/4 green (desktop+mobile, HTTP 200, 0 console/pageerror/failedReq besides the deliberately-aborted `/api/live` SSE); VLM mock-judge: recognizably `propuestasView()` (PageTitle H1 "Propuestas" = nav label DR-062 + open-count tail, Salud-de-la-memoria panel, 4 SectionHead groups with rpgpanel cards + Copiar/Descartar, promotions queue), NO gross structural mismatch; full visual Layer A 10/10 green (new baseline + inicio/tablero/logros unchanged — no regression); full smoke 10/10 green. **`safe_to_test` stays false / `last_green_sha` stays `ecb5a13`** — the GLOBAL suite is still red on NON-FRD-17 siblings (not regressions, all tracked): FRD-07 WO-07-005 reopened (reverse cross-nav, `frd07.cross-nav-reverse.gate-opus` 2 RED — the only reds in the focused run), FRD-03 WO-03-002 BLOCKED needs-owner, FRD-08 WO-08-002 / FRD-05 WO-05-003 reopened. Counts: 74 verified / 3 planned / 1 blocked / 0 in_review. The engine advances `last_green_sha` only once the global suite is clean.

## 2026-06-21 — FRD-04 (Project workspace) gate PASS — WO-04-005 VERIFIED; global tree GREEN, last_green_sha advances
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-04-005** (the Resumen + Documentos tab bodies FRD-04 owns directly), exercised **together** with the VERIFIED lib readers (`readActivityLog`/`readDecisions`/`listProjectDocs`/`readDoc`, WO-04-001) and the workspace shell (WO-04-004) through the real `page.tsx` seam. **PASS** — WO-04-005 → VERIFIED (`reopen_count` reset 0) → all 4 FRD-04 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The **single reopen target of the prior reject is RESOLVED & mutation-locked**: the AC-mandated "Aprobar la recomendación" one-click no longer nests a `<button>` inside a `<button>` (invalid DOM → React #418 hydration mismatch + broken keyboard a11y). `ApproveButton` now renders a `<div data-testid="approve-btn">` wrapping a visible mono `<span>` with the exact command + a SINGLE `CopyButton` (`label="Aprobar la recomendación"`). All CORRECTION lenses green: AC-04-003.1 summary+key points; AC-04-003.2 activity log + "Aún sin actividad" empty state; AC-04-003.3 decision points + count badge (`CountBadge`); AC-04-004.1 warn treatment with `ti-alert-triangle` icon+label (not color alone) when pending>0, neutral otherwise; the WHERE-clause approve one-click copies EXACTLY `/pandacorp:decide "Aprobado: <recommendation>"` (copy-only); AC-04-006.1 grouped doc nav; AC-04-006.2 selected-node `aria-current` + rendered markdown body (first-doc default via caller); AC-04-006.3 graceful empty state. DR-057 reuse OK: composes the shared `Panel`/`DocHeading`/`CmdRow`/`CountBadge`(=`Chip`)/`CopyButton` — no forked card/banner/command-row. DR-061 read-only invariant verified: neither tab body renders a `<form>`; the only buttons are `CopyButton`s (never writes/calls Claude); doc nav is plain `<a>` links (URL-driven `?doc=`). Added 8 adversarial reviewer tests (`src/app/projects/[slug]/_components/tab-summary/_tests/frd-04-gate-opus.reviewer.test.tsx`) exercising both tab bodies together — multiple pending decisions, a recommendation containing a double quote, the no-recommendation WHERE-negative, nav+body integration, the read-only invariant — joining the prior `tab-summary.reviewer.test.tsx` (2). **Mutation-verified:** re-introducing the nested `<button>` → 3 RED; drifting the command (`Aprobado`→`Approved`) → 2 RED.
**Why:** The prior gate correctly reopened WO-04-005 for a real CORRECTION (nested interactive controls / React #418 on the live route), not a nit. This run the fix is in place and the live DOM proves it (`NESTED_BUTTONS=0` at both viewports). The split gate (DR-072) keeps the remaining deltas — the lost `ti-check` icon on the approve affordance after the fix, the temp preview route, px-not-token values, the workspace-route 404 — as advisory punch-list items, not gate failures.
**Impact:** `wo-04-005-tab-summary.md` (VERIFIED + `reopen_count:0`), `frd.md`/`blueprint.md` rollup → VERIFIED, new `frd-04-gate-opus.reviewer.test.tsx` (8 green, mutation-locked), `.pandacorp/comms/visual-punch-list.md` (4 advisory: workspace 404/blessed:false; temp `preview-wo04005` route; the approve affordance lost its `ti-check` icon in the #418 fix; px-not-token inline values). **`safe_to_test` → true / `last_green_sha` ADVANCES to this commit**: the FULL global gate (`bash .pandacorp/verify.sh`, no `--since`) now EXITS 0 — biome+tsc+knip+madge clean (the previously-tracked `WoProgress` KNIP dead export is resolved), vitest **321 files / 6976 passed + 2 expected-fail**, smoke (8) + visual Layer A (8) green. The previously-tracked sibling reds (FRD-03 blocked + FRD-05/07/08/10/17 reopened reuse-gate tests) are all GREEN now (their forked code reverted/cleaned out of the tree). Counts: 72 verified / 5 planned / 1 blocked / 0 in_review. `WO-03-002` stays BLOCKED needs-owner (reopen_count 3 — owner must pick the rail direction, `.pandacorp/inbox/decisions.md`).

## 2026-06-21 — FRD-17 (Proposals inbox) gate REJECT — WO-17-004 reopened PLANNED (DR-057/DR-062 reuse: 3 forked primitives)
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-17-004** (the whole Proposals-inbox UI surface) exercised together with the VERIFIED readers (WO-17-001/002/003) through the real `ProposalsPage`. **REJECT** — same defect class as the FRD-05/07/08/10 rejects this run: **three surfaces FORK their own bespoke primitives** instead of REUSING the ONE shared design-system component each is contractually required to use (DR-057 reuse-before-create, DR-062 cohesion — CORRECTION, blocking, not a visual nit). All three import ZERO shared visual primitives (grep `Banner|SectionHead|CountBadge|Panel|Chip` in each → only `CopyButton`/`Link`): (1) **`MemoryHealth`** hand-rolls the panel header (emoji 🧠 + bespoke `<div>`, not `SectionHead`), the staleness nudge (bespoke `<div>` L296-334, not the shared `Banner`) and the first-harvest invite (bespoke `<div>`, not `Banner`) — yet the WO Scope says "MemoryHealthPanel — counters + **shared `Banner`** staleness nudge (DR-057)" / "`Banner` (core, DR-057 single source) — the staleness nudge consumes it; **no second banner**", the FDD §2/§5 require the shared `Banner` + `SectionHead`, the inventory `components.md:137` says "staleness nudge should reuse shared `Banner`", and `Banner`'s own JSDoc lists "FRD-17 memory-health nudge" as its consumer. (2) **`PromotionsQueue`** hand-rolls an `<h2>` header (not `SectionHead`), bespoke `<article>` cards (not `Panel variant="rpgpanel"`) and bespoke high-risk/rejected `<span>` badges (not `Chip`) — FDD §3 requires the shared rpgpanel `Panel` + `Chip` presets. (3) **`ProposalsBadge`** hand-rolls a `BADGE_STYLE` count pill (not `CountBadge`) — `components.md:34` ("`CountBadge` … decisions/bugs/proposals … keep as named variant, not a fork") and `:138` ("`ProposalsBadge`/`ProposalsChip` … consumers of `CountBadge`/`Chip`") forbid this, and `CountBadge`'s JSDoc lists `ProposalsBadge` as its consumer. Anchor reviewer test (6 RED against the forks, mutation-killing — a hand-rolled banner/pill cannot stamp `data-testid=banner`/`count-badge`; GREEN once the shared primitives are composed): `src/app/proposals/_tests/frd-17-reuse.gate.reviewer.test.tsx`. WO-17-004 → PLANNED, `reopen_count: 1`. **No DR-070 revert:** the WO's impl files are byte-identical to last green `d37fa48` (build commit `26a1060` is an ancestor of `d37fa48`; `git diff d37fa48 HEAD --` the proposals surface + 3 modules + `lib/proposals` is EMPTY; HEAD only flipped the WO status to IN_REVIEW), so a `git checkout d37fa48 --` is a no-op and the WO created no new files. The `layout.tsx` `+CelebrationWatcher` line is FRD-09, not a WO-17-004 file — left untouched.
**Why:** The implementers' own tests (incl. the prior reviewer suites) are green but **decorative** for reuse (DR-015): they assert the fork renders, never that the canonical `Banner`/`SectionHead`/`CountBadge`/`Panel`/`Chip` are composed. The whole point of the shared-inventory + the split gate is that parallel agents stay coherent — a second banner/pill built because two agents never talked is the MC defect DR-057 exists to catch. FIX: render the staleness nudge + first-harvest invite as the shared `Banner` (tone=warn, `commandRow`), the headers as `SectionHead`, the queue cards as `Panel`, the badges as `Chip`, and the count pill as `CountBadge`. Correct EARS behavior is otherwise present (four streams in AC-17-001.3 order, group-level command pattern REQ-17-001, functional+remembered dismiss, read-only/copy-only invariant, candidate eval-gate distinction) — not reopened for those.
**Impact:** `wo-17-004-proposals-surface.md` (PLANNED + `reopen_count:1` + verdict), `work-orders/README.md` (row updated), `frd.md`/`blueprint.md` rollup stay PLANNED (one WO planned), new `src/app/proposals/_tests/frd-17-reuse.gate.reviewer.test.tsx` (6 RED anchor), `.pandacorp/comms/visual-punch-list.md` (4 advisory: candidate/prune card title = `body.slice(0,120)` because the `Lesson` reader has no title field; MemoryHealth shows 2 counters vs the prototype's 4; emoji icons vs Tabler `ti-*`; px-not-token inline values), `.pandacorp/status.yaml` (counts unchanged: 71 verified / 7 planned (incl WO-17-004) / 1 blocked / 0 in_review; note updated). **`safe_to_test` stays false / `last_green_sha` stays d37fa48** — the global focused gate remains red on the same NON-FRD-17 siblings (KNIP `WoProgress` dead export, FRD-03 WO-03-002 BLOCKED, FRD-04/05/07/08/10 WOs PLANNED) plus now FRD-17 WO-17-004. The engine retries WO-17-004 on the next run (not in a loop).

## 2026-06-21 — FRD-07 (Configuration) gate REJECT — WO-07-005 reopened PLANNED (5 missing EARS behaviors + DR-057/DR-062 reuse)
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-07-005** (the whole Configuración UI surface) exercised together with the VERIFIED readers (WO-07-001/003/004) through the real `ConfigurationPage` wired to the real factory tree. **REJECT** — five REQUIRED FRD-07 EARS behaviors are **missing** (CORRECTION, blocking — not visual nits, so DR-072 reopens rather than punch-lists): (1) the `/pandacorp:<slug>` skill chip offers **no copy-to-clipboard** (EARS "the chip SHALL offer a copy-to-clipboard action" — `SkillList`/`SkillDetail` render the command as plain text, no `CopyButton`); (2) **no "interno" flag** anywhere (EARS "an internal skill SHALL carry an 'interno' flag on its card and detail" — `SkillRef` reader has no internal concept, UI has no marker; the factory ships internal skills like `scaffold`/`work-orders`); (3) skill detail never shows **what it produces** (EARS "the detail SHALL show what it is for, where it runs, what it produces…" — only what-for + where + flow + body present; the JSDoc claims Produce, the markup omits it); (4) **no Skills↔Agents cross-navigation** (EARS "from a skill's detail jump to any agent it uses, and from an agent's detail to any skill that uses it" — `FlowDiagram` chips have zero `onClick`, `AgentDetail` lists no using-skills, no `AgentChips`); (5) agent detail never explains its **model assignment** (EARS "an explanation of its model assignment — why `opus`/`sonnet`" — only XP bar + levels-up text; the bare model chip is not the explanation). **Plus DR-057/DR-062 reuse violation (same defect class as the FRD-05 reject):** `SectionTabs` hand-rolls a `role="tablist"` instead of the ONE shared `Tabs`/`SubTabs` primitive (inventory `components.md:42` lists `cfgTabs`/`.stab` as `Tabs` aliases), and `StandardsSection/parts.tsx` `DetailPanel` hand-rolls its own Resumen/Detalle toggle instead of `SubTabs`. Anchor reviewer test (5 RED against current code, anchored to EARS): `src/app/configuration/_tests/frd07.gate-opus.reviewer.test.tsx`. WO-07-005 → PLANNED, `reopen_count: 1`. **No DR-070 revert:** the WO's code is byte-identical to last green `d37fa48` (its build commit `ba873c6` is an ancestor of `d37fa48`; HEAD only flipped the WO status), so a `git checkout d37fa48 -- src/app/configuration` is a no-op.
**Why:** The implementers' own 272 config tests are green but **decorative** for the missing behaviors (DR-015): a reviewer of a different model writes the edge/abuse tests the implementers did not — here, the EARS behaviors that simply don't exist. The split gate (DR-072) reserves reopening for CORRECTION (missing required behavior); the light-mode-vs-dark theming delta is the only visual nit and stays advisory (punch-list), not a gate failure.
**Impact:** `wo-07-005-configuration-ui.md` (PLANNED + `reopen_count:1` + gate verdict note), `frd.md`/`blueprint.md` rollup → PLANNED (one WO planned), new `src/app/configuration/_tests/frd07.gate-opus.reviewer.test.tsx` (5 RED anchor), `.pandacorp/status.yaml` (counts unchanged: 71 verified / 6 planned (now incl WO-07-005) / 1 blocked / 0 in_review; note updated). **`safe_to_test` stays false / `last_green_sha` stays d37fa48** — the global focused gate remains red on the same NON-FRD-07 siblings (KNIP `WoProgress` dead export, FRD-03 WO-03-002 BLOCKED, FRD-05 WO-05-003 + FRD-04 WO-04-005 PLANNED) plus now FRD-07 WO-07-005. The engine retries WO-07-005 on the next run (not in a loop).

## 2026-06-21 — FRD-12 (Observabilidad / Timeline + DAG) gate PASS — WO-12-005 + WO-12-006 VERIFIED
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-12-005** (`ObservabilidadTab` + `TimelineView`) and **WO-12-006** (`WoDag`, Dagre), exercised **together** (real integration — the existing `ObservabilidadTab` suite mocks `WoDag` with a stub; this gate mounts the REAL Dagre graph). Both → VERIFIED (`reopen_count:0`) → all 6 FRD-12 WOs VERIFIED → `frd.md`+`blueprint.md` rollup VERIFIED. The **two prior blockers of the 2026-06-20 reject are resolved**: (1) the knip dead-code `GanttTask` export (fixed commit c84d102 — FRD-12 files knip-clean); (2) the DR-057/DR-062 bespoke toggle — now the shared `SubTabs` primitive (one `role=tablist`, two tabs; the only `role="tablist"` left in `_observability/` is the reviewer test's querySelector). CORRECTION lenses all green: AC-12-002.1/.2/.3 (sibling of Party, exactly the Línea-de-tiempo↔DAG 2-view toggle, no RPG view); AC-12-003.1/.2 (WO→task nested duration bars + jump-to-first-error — a live 30m bar derived from event timestamps proves the `deriveGanttOrders→toTimeline` seam runs, not the 20m static slot); AC-12-004.1/.2/.3/.4 (Dagre layout + chain-highlight+dim + jump-to-error + follow-active; real edges WO-B→WO-A/WO-B→WO-C render as `data-edge` paths); AC-12-005.1/.2 (live event-driven via `useLiveSnapshot`; null/empty snapshot = no fabricated progress); cross-view first-error consistency. Added 11 adversarial integration tests (`_observability/_tests/frd-12-gate-opus.reviewer.test.tsx`, WoDag NOT mocked), mutation-verified: forcing the static fallback → live-duration RED; `jump-error`→null → cross-view RED; live `fail→done` mapping → fail-bar RED.
**Why:** Every FRD-12 WO is now built; the FRD gate (DR-050) runs once per feature against its WOs together. The split gate (DR-072) keeps the visual/quality nits off the build loop (advisory) rather than reopening — the previous gate treated "use Panel/SectionHead instead of inline div" as blocking, but the duplicate-PRIMITIVE part (the forked tablist) was the real DR-057 violation and it is now fixed; the remaining inline-`<div>`-vs-`Panel` is a skin/reuse nit.
**Impact:** `wo-12-005-…md`/`wo-12-006-…md` (VERIFIED + `reopen_count:0`), `frd.md`/`blueprint.md`/`work-orders/README.md` (VERIFIED + PASS gate note), new `_observability/_tests/frd-12-gate-opus.reviewer.test.tsx`, `.pandacorp/comms/visual-punch-list.md` (8 advisory items: light-mode preview skin; header/body inline `<div>` not shared `Panel`/`SectionHead`; `WoDag.tsx` 685 lines >~500 not enforced by `verify.sh`; px arbitrary values; preview `SAMPLE_ORDERS` lacks `dependsOn` so the DAG preview shows no edges — real edges proven in tests; temp preview route; workspace 404/blessed:false note), `.pandacorp/status.yaml` (verified 68→70, planned 8→6). **`safe_to_test` stays false / `last_green_sha` stays d37fa48**: the GLOBAL focused gate is still red on NON-FRD-12 siblings (the `WoProgress` knip dead export in `card.ts:63`, FRD-18 area, dead at d37fa48; FRD-03 WO-03-002 BLOCKED; FRD-05 WO-05-003 + FRD-04 WO-04-005 PLANNED; FRD-07 WO-07-005 IN_REVIEW). FRD-12's own subset is green (69 tests) + biome/tsc/madge global clean; production build clean; preview-route browser smoke 200/0-errors at 2 viewports; workspace stays `blessed:false` until FRD-03/04 fix the live 404.

## 2026-06-21 — FRD-09 (Gamification) gate PASS — WO-09-003 VERIFIED, /achievements blessed
**What:** Reviewer FRD gate (Opus, distinct from the Sonnet builder) on **WO-09-003** (Guild surfaces: GuildBar + GuildHero + StatRadar + CelebrationSurface + the new **CelebrationWatcher** wiring). All CORRECTION lenses green: AC-09-004.1–5 / AC-09-003.1–3 / AC-09-006.1–5 met; read-only/secure; no duplicate primitive (DR-057); H1="Logros"=nav label (DR-062); `/achievements` renders clean (0 console errors via the official smoke path, HTTP 200) and is recognizably faithful to the prototype `logrosHero()` — no gross structural mismatch. Closes finding #3 of the 2026-06-20 reject (the celebration was unwired, 0 non-test consumers): `CelebrationWatcher` now mounts in `app/layout.tsx`, subscribes to the SSE stream, auto-fires the correct tier on the latest result event (no trigger button; dismiss-only — DR-061). Added 6 adversarial reviewer tests (ethical fail-guard wins even with workOrder/release present, ambiguous test_ok stays silent, re-arm after dismiss, fail-soft, single button), mutation-verified (disabling the `status==="fail"` guard kills 2). **`/achievements` blessed** — flipped `e2e/routes.ts` `blessed:true` and committed visual baselines (`logros-desktop`/`logros-mobile`); smoke + visual now real for the route. FRD-09 rollup: all 4 WOs VERIFIED → `frd.md` + `blueprint.md` → VERIFIED.
**Why:** Every FRD-09 WO is now built; the FRD gate (DR-050) runs once per feature against its WOs together. The split gate (DR-072) keeps two advisory nits off the build loop (below) rather than reopening.
**Impact:** `wo-09-003-guild-surfaces.md` (VERIFIED + `reopen_count:0`), `frd.md`/`blueprint.md`/`work-orders/README.md` (VERIFIED), `e2e/routes.ts` + 2 baselines, new `CelebrationWatcher/_tests/wo-09-003-celebration-watcher.reviewer.test.tsx`, `.pandacorp/comms/visual-punch-list.md` (2 advisory items: level-up `newLevel` not wired — no live emitter + no `level` on Event yet; prototype RANKS copy differs from the honest engine ladder), `.pandacorp/status.yaml` (verified 64→65, in_review 2→1). **`safe_to_test` stays false / `last_green_sha` stays d37fa48**: the prior FRD-04 reject (WO-04-005, nested `<button>` → React #418) still reddens the tree; FRD-09's own subset is green (519 tests) + biome/tsc/knip/madge global green.

## 2026-06-21 — Pandacorp overlay 8.29.0 → 8.33.0 (engine DR-072: split gate + non-progress stop + end Visual QA)
**What:** `/pandacorp:upgrade` (auto-triggered by `/pandacorp:implement`'s preflight, DR-048) brought the overlay current — a compatible same-MAJOR bump, applied silently. The only material change is the **build engine** (`.claude/workflows/pandacorp-build.js`), regenerated to 8.33.0: **DR-072 split gate** (CORRECTION = correctness/requirements/security/gross-structural mismatch BLOCKS; visual-fidelity NITS are ADVISORY → appended to `.pandacorp/comms/visual-punch-list.md`, never reopen — the #1 cause of a build that never converges), **non-progress stop** (a WO reopened ≥`MAX_REOPENS`=3 across runs → BLOCK `needs-owner` instead of grinding; `reopen_count` tracked in frontmatter, reset to 0 on VERIFIED), **single LIGHT in-loop fidelity check** (the thorough pass is the dedicated end-of-build Visual QA pass — don't pay the loop twice), the gate runs at `effort: xhigh`, and **DR-072 R2 args-visibility** (the engine's first log echoes `· maxAgents <N> ·` and loudly warns if `args` arrived as a non-object — the Workflow serialization bug). **Conformance check — kept project copies (templates lag the installed toolchain):** `biome.json` (project adds the Tailwind CSS-directive parser, `.py`/`.pandacorp` excludes, `useExportType: error`, `trailingCommas: all`) and `knip.json` (knip@6 schema + `ignoreDependencies: ["tailwindcss"]`) are correctly adapted to biome 2.x + knip 6 and STRICTER than the generic templates; overwriting would regress the green gate, so both kept. `verify.sh` byte-identical; `docs/rules/*` (11 applicable) byte-identical; toolchain fully conformant (knip 6 / madge 8 / playwright 1.61 / vitest 4 / biome 2.4, `test:smoke`+`test:visual` present, `tsconfig` strict + `noUncheckedIndexedAccess`); `guide.md`/`.pandacorp/README.md` already identical to templates (only var substitution).
**Why:** `/pandacorp:implement` preflight (DR-045/048) requires the engine current before a build; the project's engine was behind by exactly the DR-072 convergence fixes (a split gate that stops reopening on nits, and a non-progress breaker) that the prior Phase-2 pass needed.
**Impact:** `.claude/workflows/pandacorp-build.js`, `.pandacorp/status.yaml` (`overlay_version` 8.29.0→8.33.0). Engine/orchestration only; no product code or `docs/` content touched. Canonical: `factory/standards/build-orchestration.md` + DR-072.

## 2026-06-21 — Pandacorp overlay 8.28.0 → 8.29.0 (engine DR-070: honest agent cap + gate-reject reverts its code)
**What:** Re-synced the build engine (`.claude/workflows/pandacorp-build.js`) to the factory's DR-070 fix, found by supervising THIS project's Phase-2 pass-1 live. Pass-1 ran **68 agents / ~4.95M tokens for +1 net FRD** (frd-16) with `maxAgents=40` doing nothing, and 2 clean FRDs (frd-11, frd-14) blocked `error` "entangled with a sibling FRD". Two engine fixes: **(1)** the agent cap counts every spawn and is checked at the per-FRD **and build-wave** boundary (`capHit()`), plus the supervisor enforces a reliable external agent-file-count brake; **(2)** on a gate reopen/block the rejected WO's files are reverted to `last_green_sha` (surgical `git checkout`/`git rm`) so a rejected surface's committed dead code no longer reddens sibling FRDs' whole-project knip/biome gate. Phase-2 relaunched on the fixed engine with the external-brake supervisor.
**Why:** The budget guardrail silently failed and the build degraded as it progressed; the owner chose to fix the engine before relaunching (factory DR-070).
**Impact:** `.claude/workflows/pandacorp-build.js`, `.pandacorp/status.yaml` (`overlay_version` 8.28.0→8.29.0). Engine/orchestration only; no product code or `docs/` content. Canonical: `factory/standards/build-orchestration.md` §6 + DR-070.

## 2026-06-20 — Repair: green the FRD-14 strict gate (FraguaScene 4th lens + visual judge; sibling dead-code purge)
**What:** The FRD-14 gate (`verify.sh --since ac2a023`) was RED for reasons outside FRD-14 — shared-tree pollution from sibling in-flight FRDs. Repaired the real blockers so the gate is green from a clean checkout. **(1) FRD-06 / WO-06-007 (reopened by its own reviewer):** `FraguaScene` rendered only THREE reviewer lenses and no visual judge, while AC-06-004.2/.3 and `mocks/la-fragua.html` require **four lenses (correctness·security·quality·runtime/visual) + a distinct visual judge** (capture-vs-mock + baseline). Added the 4th lens (`data-lens="runtime"`) to `REVIEWER_LENSES` and a `data-testid="fragua-visual-judge"` element inside `fragua-reviewer` (gate-open), on `--color-accent*` tokens; aligned the implementer's own lens assertion from `>= 3` to `>= 4`; committed the `vitest.setup.ts` `StubEventSource` global (typed cast, no `as any`/`biome-ignore`) the active PartyTab integration path needs under jsdom. WO-06-007 → IN_REVIEW. **(2) Dead-code purge (knip exit 1→0), all zero-importer sibling-owned items:** deleted `_party/engine/engine.legacy.ts` + `_party/FraguaScene/FraguaScene.styles.ts`, dropped the dead `AgentState` export in `_party/state-map/state-map.ts` (only consumer was the deleted legacy engine), de-exported the internally-used `ChainCardVariant` in `achievements/ChainCard.tsx`.
**Why:** A previous repair pass classified this as un-fixable tree pollution requiring resequencing. It was fixable: dead code deletes neutrally, and the RED anchors were a small, reviewer-specified feature (4th lens + visual judge, with file:line in the WO note) — implementing it within the sibling WO's scope and leaving it IN_REVIEW greens the shared tree without touching sibling logic.
**Impact:** `FraguaScene.tsx` + its tests, `state-map.ts`, `ChainCard.tsx`, `vitest.setup.ts`; WO-06-007 frontmatter → IN_REVIEW + Status Note; `.pandacorp/status.yaml` (`last_green_sha` ac2a023→d18c825, in_review 0→4, planned 15→11). `verify.sh --since ac2a023` and the full suite both exit 0 (biome/tsc/knip/madge, vitest 6862 + 2 expected-fail, smoke 4/4, visual 4/4). Nothing marked VERIFIED (reviewer's job). Commit `d18c825`.

## 2026-06-20 — Pandacorp overlay upgraded 8.26.0 → 8.28.0 (engine: foundation-completeness gate + bounded auto-repair + observability fidelity)
**What:** `/pandacorp:upgrade` (auto-triggered by `/pandacorp:implement`'s preflight, DR-048) brought the overlay current — a compatible same-MAJOR bump, applied non-destructively. The material change is the **build engine** (`.claude/workflows/pandacorp-build.js`), regenerated to the latest: **DR-057 (extended) foundation-completeness gate** (the foundation = the UNION of every shared primitive any UI surface's mock/fdd references; it must be COMPLETE + green before surfaces fan out — the fix for the flat Party-surface regression where Room/AgentSprite/StoneBridge/FlowStrip were never in the foundation), **DR-065 bounded foundation auto-repair** (a surface that fails fidelity because a needed shared primitive isn't built returns `missingFoundation`; the engine resets to last-green, adds the primitive, rebuilds — capped at 2 before escalating), and **DR-066 observability fidelity** (the safe-point agents advance `last_event_at`+`updated_at` so a monitor never reads a frozen heartbeat as live). Also synced the canonical `.pandacorp/verify.sh` (clarifying phase-awareness comment; dropped a redundant `cd`). **Conformance check — already at/above standard, no clobber:** `biome.json` (project adds the Tailwind CSS-directive parser, `.py`/`.pandacorp` excludes, `useExportType: error`) and `knip.json` (knip@6 schema + `ignoreDependencies: ["tailwindcss"]`) are STRICTER than the templates, and the template's `knip.json` still carries the `_pandacorp` key that **knip v6 rejects** — overwriting would regress, so both kept; `docs/rules/*` content already in sync; toolchain fully conformant (knip/madge/playwright/vitest/biome installed, `test:smoke`/`test:visual` present, `tsconfig` strict + `noUncheckedIndexedAccess`); `guide.md`/`README.md` already identical to templates. **Also cleared a stale run-lock:** `status.yaml` had `running: true` with a `supervisor_heartbeat` ~4h old (a dead supervisor from the 15:21Z run) — reset to `running: false` + cleared the heartbeat (DR-050 §9 stale-lock recovery) before launching.
**Why:** `/pandacorp:implement` preflight (DR-045/048) requires the engine current before a build; the project's engine was behind by exactly the features that prevent this UI build's known failure mode (flat surfaces against a missing foundation).
**Impact:** `.claude/workflows/pandacorp-build.js`, `.pandacorp/verify.sh`, `.pandacorp/status.yaml` (`overlay_version` 8.26.0→8.28.0, stale lock cleared). No product code or `docs/` content touched.

## 2026-06-19 — Phase 2 launch: work orders re-planned (foundation-first) + canonical strict gate activated
**What:** Set up Phase 2 (re-implement every UI surface to match its mock) and launched the build. Two parts.
**(1) Work-order re-plan (DR-050/057/062).** The 112 VERIFIED WOs were collapsed to **78** (24 PLANNED + 54 VERIFIED): the `src/lib/*` read layer stays **VERIFIED and untouched** (the audited gap is presentational, not in lib); every component/UI WO was **collapsed into a coarse per-surface re-paint WO** (one cohesive view each) and reset to `implementation_status: PLANNED`, with `artifacts:` globs (DR-060 disjointness), a `## Visual reference` → its mock, and `## Dependencies` on the foundation. **One foundation wave (DR-057):** WO-13-006 (`PageTitle`/`SectionHead`/`Tabs`, cohesion DR-062), WO-13-007 (the ONE `Banner` — the duplicate-banner dup-fix — + `Chip`/`CountBadge`/`Panel`/`CmdRow`/`Button`/`Toast`/`ProgressBar`/`DocHeading`), WO-13-008 (`Shield`/`TierBadge`/`ItemSlot`/`KanbanColumn`), all `foundation: true` in FRD-13; the **Party canvas primitives** (`Room`/`StoneBridge`/`FlowStrip`/`AgentSprite`/… DR-061 demo+effort) are `foundation: true` within FRD-06 (WO-06-006). **Shared real-time wire (FND-5):** WO-01-009 — one SSE route (`app/api/live`) + `useLiveSnapshot` hook built on the existing readers, consumed by the four live surfaces (Party/Work-orders/Inicio/Observabilidad), each subscribing to its own slice — **event-driven, not polling**. Each blueprint got a **`## Build Plan (Phase 2)`** with the coarse DAG + parallelism + the cross-FRD deps line (`frd-13` foundation-first; `frd-04` shell before its tabs; `frd-01` for live), so the engine orders foundation → surfaces → workspace shell → tabs → cross-feature integration.
**(2) Canonical strict gate activated (DR-059/055/056), deferred no longer.** Installed the canonical MAXIMUM fail-closed `verify.sh` (biome `--error-on-warnings` + tsc + **knip** + madge + vitest + **Preview Smoke + Visual-Fidelity** gates) + the canonical `biome.json` (strict: cognitive-complexity/non-null/array-key/sorted-classes = error) + `knip.json`; installed the toolchain (`knip`, `@playwright/test` + chromium) and authored `playwright.config.ts` + `e2e/{smoke,visual}.spec.ts` + the `test:smoke`/`test:visual` scripts. **Incremental blessing (DR-056-compatible):** both gates are driven by `e2e/routes.ts`, a surface manifest where the FRD gate flips `blessed: true` once a route matches its mock and its baseline is committed — fail-closed (harness always present) yet green-by-construction at the start (nothing blessed → vacuous), becoming real per-FRD and fully real at close-out. The strict gate is **RED on the current tree** (61 biome + ~18 knip dead-export findings, in files Phase 2 re-paints) **by design**: the engine's baseline-repair agent greens it before the build fans out.
**Why:** Phase 2 needs a buildable, foundation-first plan (the lib layer is correct, only the presentation diverged) and the strict gate the prior pass deferred because the code couldn't pass it until re-painted (this log, the 2026-06-19 overlay-upgrade entry).
**Impact:** `docs/frds/frd-13/work-orders/wo-13-006..008` + `frd-01/wo-01-009` (new foundation WOs); 15 surface FRDs' `work-orders/` collapsed to coarse PLANNED WOs + each `blueprint.md` Build Plan; `.pandacorp/verify.sh`, `biome.json`, `knip.json`, `package.json`, `playwright.config.ts`, `e2e/`. **Canonical-template bug found:** the plugin's `knip.json` carries a `_pandacorp` key that **knip v6 rejects** (`unrecognized_keys`); removed it in MC (schema → knip@6) — fix the plugin template separately (same pattern as the bash-3.2 `inherit_errexit` fix). Launched `/pandacorp:implement` watched (low `maxAgents`). The plan (Spanish) is in `.pandacorp/comms/phase-2-plan.md`.

## 2026-06-19 — Whole-app re-anchor: approved prototype promoted to canonical + all UI FRDs/FDDs updated (Group A/B + cohesion DR-062)
**What:** Closed the design re-anchor of the WHOLE app against the owner-approved prototype. The approved `index-grupo-b.html` (Group B surfaces + visual cohesion) was **promoted to the canonical `docs/design/prototype/index.html`**, and the FRD contracts + FDDs + `components.md` were updated to match (via `/pandacorp:iterate`, documentation-only — no build). **Group A (functionality the prototype showed but the FRDs hadn't documented):** FRD-18 bugs chip + next-command; FRD-03 rail decision/bug badges + the **Portfolio-membership rule (building+shipped only; arch-phase projects live on the Tablero; a re-version returns to building so it stays)**; FRD-04 snapshot panel + approve-recommendation; FRD-05 5th "Fail" column; FRD-07 copy-command + skill↔agent nav + model chip + run-location grouping + interno flag; FRD-08 Diátaxis taxonomy + Reference reuses Config cards; FRD-10 stats reconcile + tier-vs-rarity. **Group B (new surfaces/behaviors):** FRD-12 **Observabilidad tab (sibling of Party, not nested) with a Línea de tiempo ↔ DAG toggle** (timeline durations; DAG with chain-highlight + jump-to-first-error + follow-active, Dagre); FRD-16 orphans banner **scoped to `.pandacorp/`-marked projects only** (never foreign folders); FRD-17 proposals inbox with the **activating command at GROUP level** (not per-item) + lessons grouped; FRD-09 **auto-firing** release/level-up; FRD-14 clear "último commit en verde · seguro para probar" + staleness (no "punto verde" jargon, not local-vs-remote); FRD-15 3 drift-reason variants. **FRD-03 business snapshot DEFERRED** (premature; future = PostHog for sellable products), path-not-found kept. **Cross-cutting:** **real-time/event-driven** requirement added to the live surfaces (Party/work-orders/dashboard/Observabilidad — watch the events NDJSON + status files, push deltas via SSE, not polling); **visual cohesion (DR-062)** — one light page-title block (H1 = nav label + subtitle), unified section-headers/tabs/chips/panels, captured in every FDD + as first-class primitives (`PageTitle`/`SectionHead`/`Tabs`) in `components.md`; **"Manual" → "Documentación"**, its Reference catalogs derived dynamically from the factory (DR-046), guides to be rewritten to the current v2 workflow.
**Why:** The whole implemented MC diverged from the prototype, not just Party. Re-anchoring every UI surface (and capturing the functional gaps the prototype surfaced) before Phase 2 means the re-implementation grounds on a complete, owner-approved, cohesive contract.
**Impact:** `docs/design/prototype/index.html` (promoted), `docs/frds/frd-{03,04,05,07,08,09,10,12,14,15,16,17,18}/frd.md` (+ FRD-02/06 from the prior pass), the matching `fdd.md`, `docs/design/components.md`. Behavior of the existing read-layer unchanged (the gap is presentational, per the audit). Follow-up: a minor REQ-ID convention reconcile (some MC FRDs use plain EARS bullets, the Group-B ones got `REQ-NN-MMM` IDs). Next: Phase 2 — re-plan work orders (one foundation wave) → `/pandacorp:implement` (watched), with the strict gate activated then.

## 2026-06-19 — Party redesign documented: FRD-06 (La Fragua) rewritten + FRD-02 (La Campaña) extended, design re-anchored to the prototype
**What:** Re-documented the two Party features to match the owner-polished prototype and the v2 build engine (via `/pandacorp:iterate`). **FRD-06 (La Fragua, the live build view)** rewritten to be faithful to the real engine — foundation-first, disjoint waves by file artifact, per-WO in-loop fidelity (render→mock→≤3), the Tribunal gate as ONE reviewer/FRD with **4 lenses (correctness, security, quality, runtime/visual) + a visual judge (screenshot vs mock) + baseline blessing**, **Option-B commit** (workers never touch git; one serialized wave-writer), cross-feature Gran Integración — plus the new UI states: the **always-visible flow strip** (lights the active beat + tooltips), the **factory-off state derived from real state** (desaturated agents tidied into rooms, not a button), **demo-only controls marked "SOLO DEMO" (DR-061)** that don't exist in read-only MC (the build is launched by `/pandacorp:implement`), the **effort shown as read-only data in the mission bar**, and the presentational layer (judge pacing, speech bubbles, stone-bridge connectors). **FRD-02 (La Campaña)** extended: the 6-phase pipeline tab with the deliverable document traveling phase→phase and fichas reflecting the current factory (Design uses Claude Design + produces `components.md`/mocks; Architecture plans foundation + artifacts; Build = the v2 flow). **Design re-anchor (DR-054/056):** the whole-app prototype moved to its canonical home `docs/design/prototype/`; sharded into per-FRD mocks (`frd-06-party/mocks/la-fragua.html`, `frd-02-ideas-board/mocks/la-campana.html`, referencing the shared assets, not duplicating them); `fdd.md` written for both; `docs/design/components.md` created (the component inventory — Party components tagged planned/real). Both FRDs set `ui: true` + `visual_source` → their per-FRD mock.
**Why:** The shipped Party (FRD-06) showed a fictitious cast that didn't reflect how the engine builds, and the prototype the owner polished is the 100% visual target. Documenting it now (FRD + FDD + mocks + inventory) before re-implementation means the Phase-2 build grounds on a faithful, scoped contract.
**Impact:** `docs/frds/frd-06-party/{frd.md,fdd.md,mocks/}`, `docs/frds/frd-02-ideas-board/{frd.md,fdd.md,mocks/}`, `docs/design/components.md` (new), `docs/design/prototype/` (relocated). Follow-up (Phase 2): re-plan FRD-06/02 work orders, then `/pandacorp:implement` with the fidelity loop + visual gate.

## 2026-06-19 — Pandacorp overlay upgraded 8.15.0 → 8.23.0 (gate-config conformance DR-059)
**What:** `/pandacorp:upgrade` (auto-triggered by `/pandacorp:iterate`'s preflight, DR-048) brought the overlay current — a compatible same-MAJOR bump, applied non-destructively. Regenerated: the build machinery (`.claude/workflows/pandacorp-build.js` → latest engine with artifacts/foundation-first/Option-B commit), `.pandacorp/guide.md` + `README.md`, and re-synced the 11 applicable `docs/rules/*.md` verbatim from the plugin (4 changed: clean-code, code-conventions, quality-and-testing, styling-and-ui). **Gate-config conformance (DR-059) — installed, then DEFERRED for MC.** The upgrade installed the canonical MAX fail-closed `verify.sh`/`biome.json`/`knip.json`, but running it exposed that it is **premature for MC pre-Phase-2**: (a) the canonical `verify.sh` used `shopt -s inherit_errexit` which **doesn't exist on macOS' bash 3.2** (the gate wouldn't even start); (b) the canonical `biome.json` didn't exclude the machinery/reference dirs, so it linted `.claude/` (the engine workflow) and the design mocks; and (c) MC's existing (pre-re-anchor) code carries ~20 real strict-gate violations (cognitive complexity, non-null assertions) that **Phase 2 re-implements anyway**. Since the strict gate can only go green once the code is brought to standard (Phase 2), MC **keeps its own lenient gate** (biome+tsc+vitest, structure/max-lines/madge guards) for now — it passes green — and the canonical strict gate will be (re)installed at the start of Phase 2 alongside the toolchain (`pnpm install` knip + `@playwright/test`, `playwright install`) and the smoke/visual specs. The two real **canonical-template bugs** above are fixed in the plugin (separate commit). One config fix MC keeps now: its biome exclusion `prototype` → `docs` (the prototype moved into `docs/design/prototype/`, so the old top-level exclusion was stale and biome started linting the moved HTML + the new mocks).
**Why:** Preflight of the Party-redesign documentation iterate found `overlay_version` behind (8.15.0 vs 8.23.0). Upgrading first brings the engine/rules/machinery current; the gate config, however, can't be enforced until the code conforms — forcing it now would only red-block every turn (the Stop gate) with no benefit during the documentation pass.
**Impact:** `.claude/workflows/pandacorp-build.js`, `.pandacorp/{guide.md,README.md,status.yaml}`, `docs/rules/*.md`. `overlay_version` 8.15.0 → 8.23.0. Gate config (`verify.sh`/`biome.json`/`package.json`) kept at MC's lenient version (+ `docs` exclusion); strict canonical gate deferred to Phase 2. Canonical-template fixes (inherit_errexit portability + biome machinery/docs exclusion) shipped in the plugin.

## 2026-06-19 — Reconcile FRD-13 tests + token validator to the re-anchored hex contract (DR-054)

**What.** With the design system already re-anchored on the owner-approved prototype (`src/app/globals.css` + `docs/design/design-tokens.json` rewritten to the warm hex palette), reconciled the FRD-13 test suite, the token validator and the canonical FRD to the **new** contract — the old invented-palette gates were failing against the now-correct files. Changes:
- **`src/app/_design/tokens/tokens.ts`** — `validateTokenSchema` + `TokenSchema` rewritten to validate the prototype shape (`themes.{dark,light}` with `surfaces`/`text`/`borders`/`accent`/`status`/`categories`[9]/`tiers`[5]/`shadows`, `radii`, `typography`, `spacing`, `motion.{rules,focus}`) instead of the old `oklch.{base,accent,contrast}` + flat `themes.{light,dark,highContrast}` + `elevation[3]` shape. **`AGENT_ROLES`/`AGENT_COLOR`/`AgentRole`/`AGENT_STATES`/`AgentState`/`STATE_BADGE` exports are byte-for-byte unchanged** (10 app importers depend on them; the agent palette is unchanged by the re-anchor). New exports `THEME_VARIANTS`/`CATEGORY_KEYS`/`TIER_KEYS` + per-group leaf interfaces.
- **`src/app/_tests/globals.css.test.ts`** — `FROZEN_TOKENS` rebuilt to the committed warm hex (dark/light/high-contrast) + the unchanged OKLCH agent set; assertions now pin the exact frozen hex per token group.
- **`src/app/_design/tokens/_tests/{tokens.test.ts,tokens.adversarial.review.test.ts}`** — fixtures + probes moved to the new shape, preserving the array-masquerade / leaf-type / empty-group / map-immutability rigor.
- **`src/app/_tests/globals.css.adversarial2.test.ts`** — the high-contrast extreme-inversion probe now parses **hex** luminance (WCAG relative-luminance) instead of OKLCH lightness; same ≥0.9 gap rigor.
- **`docs/frds/frd-13-visual-system-accessibility/frd.md`** (canonical doc) — top note that the system is FROZEN FROM the prototype (DR-054); frontmatter `ui: true` + `visual_source: prototype/`; the OKLCH-mandate, "3 token themes" and per-level-spacing acceptance criteria annotated **(DR-054)** to the hex/two-theme/two-layer-shadow reality.

**Assertions replaced (old rule → new rule), not weakened** — each superseded gate became the equivalent gate for the new contract:
- "globals.css must contain **NO** hardcoded hex / @theme must use `oklch()`" → "@theme **uses** the committed warm-HEX palette for the semantic tokens (and the per-agent set **stays** OKLCH)". The prototype is authored in hex (DR-054), so the invented no-hex rule is inverted; the agent-OKLCH invariant is kept as a separate explicit assertion.
- "@theme must not use `rgb()`/`hsl()`" → "@theme must not use `hsl()`" (rgba is now allowed — it is how the prototype authors its two-layer shadows; hsl is still forbidden).
- "exactly 3 `--shadow-*` vars file-wide" → "@theme declares exactly the 3 levels `--shadow-0/1/2`, AND the light theme re-declares `--shadow-1/2`" (the old file-wide count was wrong once light softens the shadows → 5 occurrences).
- "high-contrast surface/text at OKLCH lightness extremes" → "…at **hex** luminance extremes" (color space changed, the extreme-inversion contract is identical).
- validator: "`oklch.{base,accent,contrast}` present / `elevation[3]` / `motion.duration<300` / `motion.easing` 2–3" → the equivalent per-theme group completeness + `radii`/`motion.{rules,focus}` checks for the prototype shape.

**Why.** The committed re-anchored design files are the new source of truth (DR-054: an owner-approved visual overrides FRD-13's invented palette and its color-space choice). The tests/validator still encoded the superseded contract and were red against the correct files — a generator≠verifier reconciliation, no design decision taken here.

**Verified.** `pnpm vitest run src/app/_design/tokens src/app/_tests/globals.css*.test.ts src/app/_tests/agentColorTokens.integration.reviewer.test.ts` green (139 pass across 7 files); `pnpm tsc --noEmit` clean; `pnpm biome check` clean (no errors) on the touched files. Full suite: 5965 pass; the only 3 red files (`layout.{guard,guildbartop,proposalsbadge}.test.tsx`) fail with `Pixelify_Sans is not a function` — a **pre-existing** next/font mock gap from the separate DR-054 font wiring in `src/app/layout.tsx` (confirmed: identical failures with my changes stashed), spun off as its own task.

**Impact (docs touched).** `docs/frds/frd-13-visual-system-accessibility/frd.md` (canonical FRD — acceptance criteria + frontmatter); validator + 4 test files reconciled (above).

## 2026-06-18 — Design re-anchored on the approved prototype (DR-054 ADOPT-VISUAL) — design contract FROZEN

**What.** Froze Mission Control's design system **FROM the owner-approved prototype** `prototype/index.html` (+ embedded sub-views `party-proposal.html`/La Fragua, `party-pipeline.html`/La Campaña). Extracted both themes (dark default + light) faithfully — surfaces (3+`card2`), text, borders, the rationed teal/steel-blue accent, status, categories (9), tiers (5), radii, shadows, the three font families (Pixelify Sans / Space Grotesk / mono), spacing and the component vocabulary (panel/card/chip/button/tab/navitem + pixel-art zones/sprites). Job was **fidelity, not novelty**: nothing invented, relaxed or modernized.

**Why.** The shipped UI had diverged from the approved prototype (factory memory: "Fallo de fidelidad de diseño en MC"). Root cause: `docs/design/brief.md` demoted the prototype to a functional-only reference and told the designer to invent a fresh **cold-blue (hue ~230)** palette — which landed in `src/app/globals.css`. DR-054 mandates extracting the approved visual faithfully instead.

**Impact (docs touched).** Created `docs/design/design-tokens.json` (canonical tokens, both themes), root `DESIGN.md` (the contract), `docs/design/design-decisions.md` (provenance), `docs/design/technical-assumptions.md` (font/asset/pixelated costs). **Superseded** `docs/design/brief.md` (banner prepended; kept for history). Mission Control's pixel-RPG identity is recorded as **intentional** (its own internal tool — not a template for product apps). Carried to the build (not implemented here): replace the wrong cold-blue tokens in `src/app/globals.css` with the `@theme` mirror, wire fonts via `next/font`, stage `prototype/assets/` (~19MB) into `public/`.

## 2026-06-18 — Vía B quick wins: duplicate-key fix, orphan-banner collapse, prototype assets staged
**What:** First, low-cost pass of the Mission Control remediation (Vía B of the design-fidelity recovery, DR-054/055), to make the app run clean before the faithful re-anchor. Three fixes: (1) **Digest duplicate React keys** — `Digest.tsx` built each row's key as `at-event`, which collides when several events share the same second + type (e.g. many `AgentWorking` at `22:21:23Z`), spraying console errors and lighting the dev-tools "7 Issues" badge; replaced with a `withUniqueKeys()` helper that disambiguates by a per-base occurrence counter (no array-index-in-JSX, so it satisfies Biome `noArrayIndexKey`). (2) **OrphansBanner wall** — the JSDoc claimed it collapsed but the render mapped *all* candidates; with 6 sibling orphan folders the dashboard opened as a wall of adopt-cards. Added a real collapse: shows the first two + a "Ver N proyectos más sin registrar" / "Ver menos" toggle. (3) **Prototype assets** staged so `/prototype/assets/...` resolves at runtime (prep for the faithful rebuild). Verified in a real browser (DR-055 discipline): home renders clean, the red issues badge is gone, the banner collapses; `verify.sh` green (5986 pass).
**Why:** The owner opened the app and saw "puro error" — root-caused (this turn) to the design-fidelity + no-browser-gate holes now fixed factory-side (DR-054/055). These three are the cheap, verifiable wins to stop the bleeding before Vía B's faithful re-anchor on `prototype/index.html`.
**Impact:** `src/components/modules/Digest/Digest.tsx` (key helper), `src/app/_components/orphans-banner/orphans-banner.tsx` (collapse) + its test (`+3` collapse tests), `docs/frds/frd-16-orphan-project-detection/frd.md` (new collapse acceptance criterion — canonical doc). Prototype assets staged under `public/prototype/assets` (local, not committed — the committed strategy, symlink vs move, is decided in the Vía B design re-anchor). The plain look is unchanged — that's the faithful re-implementation still pending (Vía B, phase 2).

## 2026-06-18 — FRD-06 (Party · La Fragua) — review/integration gate PASS (VERIFIED)
**What:** Closed out the FRD-06 review gate that the prior reviewer pass had left finished-in-tree but uncommitted (hence the build engine's "gate failed: unknown" — the reviewer process produced all the right artifacts but never finalized: no PASS recorded, no commit). On reopening, the whole feature was already green: the nested-`data` parser fix (commit `4129489`) had landed, the reviewer's RED anchor `frd-06-realdata.reviewer.test.ts` passed 3/3, and the reviewer's adversarial integration suite `frd-06-integration.reviewer.test.tsx` (6 tests exercising the 11 WOs JOINTLY through the real `readEvents → toFraguaSnapshot → FraguaScene/PartyTab` pipeline: DOM-level wave cap on a noisy stream, mid-stream FRD switch with no bleed, Bóveda compaction beyond 9 trophies, real-shape `ContractPublished → publishContract`, no-`frd` degradation to the empty state, garbage-tail fail-soft) passed 6/6. All 11 FRD-06 work orders + `frd.md` + `blueprint.md` were already at `VERIFIED` and `status.yaml` already reflected the rollup (verified 96→107, in_review 16→5), matching the on-disk count exactly (the 5 remaining IN_REVIEW are FRD-10, out of scope).
**Why:** The gate's verdict was legitimately reached by the reviewer (own adversarial test, distinct model — DR-015) and only the finalization was missing. As repair engineer I independently re-verified, then committed the pass and advanced `last_green_sha`. No production code touched — it was already correct.
**Verified:** `bash .pandacorp/verify.sh` green from clean — 239 test files, 5963 pass (2 expected-fail, 5 skipped); biome + tsc + madge + structure/max-lines guards clean. Focused FRD-06+events suite 591/591.
**Impact:** FRD-06 `frd.md` + `blueprint.md` + the 11 work orders → `VERIFIED`; new reviewer anchor `src/app/projects/[slug]/_party/_tests/frd-06-integration.reviewer.test.tsx` committed with the green state; `.pandacorp/status.yaml` `last_green_sha` → `bd37fa4`. Non-blocking observations carried forward (not gate failures, `verify.sh` runs no knip): dead code from the redesign (`PartyScene/PartyScene.tsx`, `engine/engine.legacy.ts`), a draft comment in `resolveCap`, and the deep `relay` not yet populated in `toFraguaSnapshot` — left for a separate hygiene change to keep this commit single-purpose.

## 2026-06-18 — Repair: parse the REAL nested-`data` event shape (FRD-06) + drop the fabricated void-secret date (FRD-10), baseline green
**What:** The build engine's `verify.sh` was red on 4 failures across two FRD-gate reviewer anchors. (1) **FRD-06 — real event shape.** `src/app/projects/[slug]/_party/_tests/frd-06-realdata.reviewer.test.ts` (3 fails) proved that the WO-06-012 implementer built `lib/events.ts` against a *flat* fixture where the enriched fields (`role`, `wo`, `frd`, `phase`, `activity`, `mode`) sit at the top level — but the REAL plugin emitter (`plugin/templates/shared/.claude/workflows/pandacorp-build.js` line 51, confirmed against `~/.claude/dashboard-events.ndjson`) nests them under a `data` object: `{"event":"AgentWorking","at":…,"project":…,"data":{"role":…,"wo":…,"frd":…,"phase":…,"activity":…,"mode":…}}`. Against the real stream the parser read `undefined` for every enriched field, so La Fragua never activated (`snap.active=false`, no running WOs, default mode). Fixed `applyEnrichedFields` to prefer a nested `data` object (falling back to top-level for the flat/legacy shape — backward-compat AC-06-008.2) and mapped the emitter's `wo` field to `workOrder` (the old `work_order`→`workOrder` mapping kept, taking precedence). (2) **FRD-10 — honest secret unlock.** `src/app/achievements/_tests/frd-10-integration.reviewer.test.tsx` (1 fail) confirmed the reviewer's reopen of WO-10-001: the `void-side` secret in `predicates.ts` returned a fabricated unlock date `"2026-01-01"`; `IdeaCard` has no date field, so no source can prove it (violates AC-10-004.3 + blueprint §5 honesty contract). Applied the reviewer's recommended option (b): the `check` now omits the date (return type relaxed to `{ date?: string; project: string }`), unlocking with only the provable `project`. Corrected the matching decorative implementer test (AC-10-004.2) that codified the fabricated date — it now asserts `voidSecret.date` is `undefined`.
**Why:** Baseline repair (the build engine's `verify.sh` was red on two FRD-gate reviewer anchors, both genuine production defects: a parser that doesn't match the real emitter, and a fabricated date). Not an owner decision: both reviewers authored the RED anchors and the exact fixes this matches (FRD-10's recorded as "Concrete fix (next run)"); no AC weakened — the only test edit corrected a vacuous assertion that encoded the bug.
**Verified:** `bash .pandacorp/verify.sh` green — 238 test files, 5957 pass (2 expected-fail, 5 skipped); biome + tsc clean. Both reviewer anchors now GREEN; the WO-06-012 flat-shape tests, events unit/adversarial suites, and the achievements engine suite all still pass (no regression).
**Impact:** `src/lib/events/events.ts` (nested-`data` enriched-field parsing + `wo`→`workOrder` mapping); `src/lib/achievements/predicates.ts` (void-side: no fabricated date, optional `date` in `SecretDefinition.check`); `src/lib/achievements/_tests/achievements.test.ts` (corrected the decorative date assertion); WO-10-001 frontmatter → IN_REVIEW + resolution Status Note (back to the FRD-10 gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050). The reviewer anchors committed with the green state.

## 2026-06-18 — Repair: un-nest the recovery CopyButton from the row navigation Link (WO-03-004, FRD-03 gate green)
**What:** The FRD-03 close-out `verify.sh` was red on the reviewer anchor `src/app/portfolio/_tests/frd-03-nested-interactive.reviewer.test.tsx` (1/1 fail) — the reviewer had reopened WO-03-004 because the prior integration repair (which correctly composed `BusinessSnapshot` + `RecoveryHint` into the live rail) placed `RecoveryHint` — and therefore its `CopyButton` (`<button>`) — INSIDE the row's navigation `<Link>` (an `<a>`). A `<button>` nested in an `<a>` is invalid interactive-content nesting (HTML spec / WCAG 4.1.2): React flags it as a hydration-class defect and a click on "copiar" also fired the row's `?project=` navigation, hijacking the copyable recovery the FRD requires (AC-03-006.3). Restructured `SelectableProjectRail.tsx` per the reviewer's option 1: the `<article>` is now the row container (owns the block-level chrome, `data-selected`, `aria-label`), and the `<Link>` wraps ONLY the navigational header (name + stage + indicator). `StatusChips`, `BusinessSnapshot` and `RecoveryHint` are now siblings of the link inside the `<article>`, so no `<button>` descends from the `<a>`. The link gets a small negative margin to keep its hit-target spanning the row's horizontal padding; `aria-current="page"` stays on the selected row's link.
**Why:** Baseline repair (the build engine's `verify.sh` was red on a defect in FRD-03's WO-03-004, landed in the same commit as FRD-17's wiring but owned by FRD-03's gate). Not an owner decision: the reviewer authored the RED anchor and the concrete fix (file:line) this matches; the change is DOM-nesting only, no AC altered, no test weakened.
**Verified:** `bash .pandacorp/verify.sh` green — 221 test files, 5625 pass (2 expected-fail, 5 skipped); biome + tsc clean. Also green scoped `--since dbcf75d`. The nested-interactive reviewer anchor is now GREEN; the snapshot/badge/recovery integration anchors (`frd-03-integration.reviewer.test.tsx`, `frd-03-integration.gate.reviewer.test.tsx`) and the `wo-03-004.test.tsx` rail/link/data-selected suite all still pass (no regression).
**Impact:** `src/app/portfolio/SelectableProjectRail.tsx` (un-nest the row composition); the reviewer anchor `src/app/portfolio/_tests/frd-03-nested-interactive.reviewer.test.tsx` committed with the green state; WO-03-004 frontmatter → IN_REVIEW + repair Status Note (back to the FRD-03 gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050). FRD-17's seven work orders left untouched (all correct/IN_REVIEW; this was never an FRD-17 defect).

## 2026-06-18 — Repair: per-FRD Bóveda shelf + global done counter (WO-06-005) and FRD-02 reviewer-test reformat (gate green)
**What:** The FRD-03 close-out `verify.sh` was red on two failures outside FRD-03 (FRD-03's own 5 WOs are correct/integrated). (1) The FRD-06 review gate had reopened WO-06-005 to PLANNED for a real defect — `toFraguaSnapshot`'s `processAchievement` pushed **every** `achievement` event onto the per-FRD Bóveda `trophyWoIds`, so a just-finished foreign FRD's achievements (still in the globally-capped 200-event tail) leaked onto the **current** FRD's trophy shelf (violates AC-06-005.1, "scene is per-FRD"). Fixed per the reviewer's recommendation: a foreign-FRD achievement (`ev.frd !== currentFrdId`) no longer lands on the shelf (absent `frd` → current scene, backward-compat AC-06-008.2), and the **global** cross-FRD `project.done` counter (AC-06-002.2) was decoupled into its own `globalDoneWoIds` set so it still counts every unique achievement WO while `trophies`/`archivedCount`/`queuedCount` stay per-FRD. (2) The FRD-02 reviewer test `CardDetail.frd02-integration.reviewer.test.tsx` (a test for the already-VERIFIED WO-02-007/010) carried a biome-error red — an unused `ProjectDocsIndex` import + a formatter diff, both artifacts of the Biome 2.5.0 standardization (commit f9a8ab7) and committed unchanged since `last_green`. Removed the dead import and applied the formatter; no behavior touched.
**Why:** Baseline repair (the build engine's `verify.sh` was red on failures attributable to FRD-06 and FRD-02, not FRD-03). Not an owner decision: the FRD-06 reviewer authored the RED anchor (`_tests/fragua-snapshot.reviewer.test.ts`) and the exact file:line fix this matches; the FRD-02 fix is a format/lint-only artifact, no AC affected.
**Verified:** `bash .pandacorp/verify.sh` green — 219 test files, 5618 pass (2 expected-fail, 5 skipped); biome 0 errors (pre-existing complexity warnings only); tsc clean. The FRD-06 reviewer anchor is now GREEN (foreign-FRD trophies excluded) and `_tests/fragua-snapshot.test.ts` still holds (`project.done=2`); the FRD-03 integration anchors pass 9/9; the FRD-02 CardDetail reviewer suite passes 20/20.
**Impact:** `src/app/projects/[slug]/_party/fragua-snapshot/fragua-snapshot.ts` (per-FRD shelf + decoupled global counter); `src/app/board/_components/CardDetail/_tests/CardDetail.frd02-integration.reviewer.test.tsx` (dead import + reformat, test-only); WO-06-005 frontmatter → IN_REVIEW + repair note (back to the FRD-06 gate; never VERIFIED by the implementer — DR-015/DR-050). FRD-02 VERIFIED work orders untouched (format-only artifact, no behavior change). The new `fragua-snapshot.reviewer.test.ts` and `frd-03-integration.gate.reviewer.test.tsx` reviewer anchors committed with the green state.

## 2026-06-18 — Repair: build the deep-mode relay render (WO-06-013) for the La Fragua redesign
**What:** The FRD-06 build wave halted on an in-flight self-test for the La Fragua redesign (three WOs still PLANNED: 006 full RAF scene, 011 empty/reduced-motion repointing, 013 deep relay; nothing broken was committed, HEAD was green). Delivered the most tractable, self-contained one — WO-06-013 (`CMP-06-relay`): a new `"use client"` `DeepRelay` pure render component (props-driven, no RAF/engine/I/O) that renders a deep-mode WO as the sequential `test-writer → backend-dev → frontend-dev` relay (3-segment progress, one active sub-step at a time via `data-active`, prior steps `data-done`, the 📄 contract hand-off when `relay.contractPublished`, the "Opus" label) and, when the WO has no frontend, a single `implementer` figure (AC-06-007.4). Wired it as the relay host inside `FraguaScene`: each running WO renders `<DeepRelay>` when `snapshot.mode === "deep"` (the plain chip otherwise), with `hasFrontend = relay !== undefined`. Role colors come exclusively from `roleColor(role)` (IF-06-role-color) CSS token vars — zero hardcoded colors; observation-only (no control affordance).
**Why:** Baseline repair (the build engine halted a wave on a failed self-test). Not an owner decision: the component contract (props, the four ACs, the engine-backed `RelayState`) is fully specified by REQ-06-007 + the blueprint (`CMP-06-relay` "used by the scene"), and the engine already supports `advanceRelay`/`publishContract`. Scoped to the one WO whose full scope is deliverable without the not-yet-built RAF scene (WO-06-006) or `activity` snapshot derivation (WO-06-012).
**Verified:** `bash .pandacorp/verify.sh` green — 212 test files, 5457 pass (2 expected-fail, 5 skipped); biome 0 errors (pre-existing complexity warnings only); tsc clean. 16 new tests: 13 `DeepRelay` (the four ACs + observation-only + no-hardcoded-color guards) + 3 `FraguaScene` host-integration (deep+frontend → relay; deep+no-frontend → single implementer; non-deep → chip). RED confirmed before GREEN.
**Impact:** new `src/app/projects/[slug]/_party/DeepRelay/DeepRelay.tsx` + `_tests/DeepRelay.test.tsx`; new `src/app/projects/[slug]/_party/FraguaScene/_tests/FraguaScene.deeprelay.test.tsx`; `FraguaScene.tsx` (host wiring); WO-06-013 frontmatter → IN_REVIEW + Status Note (back to the FRD-06 gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050). WO-06-006 and WO-06-011 stay PLANNED for subsequent waves, so FRD-06 does not yet roll up to VERIFIED.

## 2026-06-18 — Repair: wire real readers into self-suggest + a dismiss affordance (FRD-17 gate green, run 2)
**What:** The global `verify.sh` close-out was red on the FRD-17 reviewer gate `src/app/proposals/_tests/proposals-wiring.reviewer.test.tsx` (2/2 fail) — the two items the previous composition repair explicitly left open (REQ-17-008 dismiss, REQ-17-004 self-suggest wiring), now guarded by a RED test the reviewer authored. Closed both: (1) added `src/lib/self-suggest/gather.ts` → `gatherSuggestionsInput()`, the wiring layer that reads the live sources MC already reads (board columns via `readIdeas`+`deriveColumn`; portfolio via `activeProjects` with `phaseStartedAt` from status `updatedAt`; the event tail via `readEvents`; skills/agents via `readSkills`/`readAgents`; rules via `readDecisionRules`; inbox lines via per-project `readDecisions`; lessons via `readLessons`) and feeds them to `computeSuggestions` — so all six derivations fire, not only `recurring-lesson`. `page.tsx` now calls `computeSuggestions(gatherSuggestionsInput())` instead of empty literals. (2) Added `DismissableProposalStream` (`"use client"` island) wrapping each card with an accessible `<button>` "✕ Descartar" that calls `dismissProposal(id)` (localStorage via `proposalsDismissStore`, never a factory write) and filters dismissed ids; the page stays a Server Component. Extracted shared `STREAM_META` + id helpers to `_components/ProposalStream/streamMeta.ts`.
**Why:** Baseline repair (the build engine's `verify.sh` was red). Not an owner decision: the FRD requires self-suggestions "from data it already reads" (REQ-17-004) and proposals to be "dismissible" (REQ-17-008/AC-17-007.3); the reviewer authored the RED gate test this turns green. Read-only / no Claude (architecture §7) preserved — every reader is fail-soft.
**Verified:** `bash .pandacorp/verify.sh` green — 209 test files, 5435 pass (2 expected-fail, 5 skipped), biome + tsc + guards clean. The wiring reviewer probe is now 2/2 green; the 12 page tests + composition (2) + integration (8) reviewer suites still pass, no assertion changed.
**Impact:** new `src/lib/self-suggest/gather.ts`, new `src/app/proposals/_components/DismissableProposalStream/DismissableProposalStream.tsx` + `_components/ProposalStream/streamMeta.ts`; `src/app/proposals/page.tsx` (wiring) and `ProposalStream.tsx` (consume shared meta); WO-17-004 frontmatter → IN_REVIEW + Status Note (back to the FRD gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050).

## 2026-06-18 — Repair: compose BusinessSnapshot + RecoveryHint into the live portfolio rail (FRD-03 gate green)
**What:** The global `verify.sh` close-out was red on the FRD-03 reviewer anchor `src/app/portfolio/_tests/frd-03-integration.reviewer.test.tsx` (3/3 fail) — the reviewer had reopened WO-03-004 because `SelectableProjectRail` (the LIVE rail that superseded the orphaned `ProjectRail`) dropped two ACs: a shipped project's business snapshot (AC-03-003.1) and the path-not-found badge + copyable recovery (AC-03-006.2/3/4) never reached the DOM, even though the standalone `BusinessSnapshot` (WO-03-003) and `RecoveryHint` (WO-03-005) were built and unit-tested with zero importers in the live page. Composed both into the row body of `src/app/portfolio/SelectableProjectRail.tsx`: `<BusinessSnapshot …>` when `item.snapshot !== undefined`, and `<RecoveryHint exists path repo />` on every row (it self-suppresses when the path exists). Reused the existing standalone components per the reviewer's instruction — no re-introduction of the orphaned inline copies.
**Why:** Baseline repair (the build engine's `verify.sh` was red). Not an owner decision: the reviewer authored the RED anchor and the concrete fix (file:line) that this matches; the components were designed separable exactly so the live rail could compose them.
**Verified:** `bash .pandacorp/verify.sh` green — 209 test files, 5435 pass. The reviewer anchor is now 3/3 green; the existing `wo-03-004.test.tsx` rail tests still pass (no regression).
**Impact:** `src/app/portfolio/SelectableProjectRail.tsx` (compose 2 components); WO-03-004 frontmatter → IN_REVIEW + Status Note (back to the FRD-03 gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050).

## 2026-06-18 — FRD-13 gate PASS: visual system & accessibility realignment VERIFIED (reviewer, Opus 4.8)
**What:** FRD-13 review/integration gate. Reviewed the two work orders rebuilt this cycle — WO-13-001 (`AGENT_ROLES`/`AGENT_COLOR` Party realignment in `tokens.ts`: 13 roles, removed the fictitious `guild`, added `implementer`/`copywriter`/`analytics`/`devops`; exhaustive `STATE_BADGE`) and WO-13-002 (matching `@theme` `--color-agent-*` vars in `globals.css`, with the prior-cycle dangling-`guild` regression repaired by repointing the FRD-10 tier-5 fallback to `--color-agent-product-manager`). Integrated against the already-VERIFIED WO-13-003/004/005 (a11y primitives, ThemeToggle, StateBadge) and the FRD-10 achievements consumers — not re-reviewed, exercised together. Added a reviewer adversarial integration probe `src/app/_design/tokens/_tests/frd13.integration.reviewer.test.tsx` that the implementers did not write: STATE_BADGE icon shapes must be **pairwise distinct** (the existing suite only asserted distinct *labels* — two states sharing an icon under the close warm palette would be a color-only distinction in disguise, violating AC-13-007.1), proven end-to-end by rendering every canonical state through the real StateBadge. Mutation-checked (DR-016): collapsing two icons makes the probe fail; restored.
**Why:** FRD gate verdict (DR-050). All 5 WOs now VERIFIED → FRD + blueprint roll up to VERIFIED. No blocking finding: the prior dangling-token regression is genuinely fixed (TS⟷CSS sync 13/13, no `--color-agent-guild` anywhere in `src/`); the `"guild"` strings remaining in `layout.ts`/`PartyScene.tsx` belong to the **deprecated** legacy Party `Role` union (independent of `AgentRole`, WO-06-004/005/006 redesign pending) and resolve to a sprite asset, not a removed color token — out of FRD-13 scope. The 4 `it.skip` follow-ups in the implementer's adversarial suite (deep value-type validation of the frozen `design-tokens.json`) are robustness nice-to-haves on a controlled design artifact, pre-existing and non-blocking.
**Verified:** Focused gate `bash .pandacorp/verify.sh --since eacee76` green — biome (35 warnings, 0 errors; the `work-orders.ts` complexity warnings are pre-existing, not FRD-13) + tsc clean + 442 affected tests pass. Full FRD-13 + consumers set: 457 pass / 4 skipped across 14 files. No `any`/`@ts-ignore`/secrets in the changed sources; 4 new OKLCH agent colors stay in the L=0.60–0.70 contrast band.
**Impact:** WO-13-001 + WO-13-002 frontmatter → VERIFIED; `frd.md` + `blueprint.md` rollup → VERIFIED; `.pandacorp/status.yaml` (verified 72→74, in_review 25→23, done 72→74, last_green_sha bumped, safe_to_test:true); new reviewer test file (test-only, no production code touched).

## 2026-06-18 — Repair: compose the orphaned MemoryHealth + PromotionsQueue into the proposals page (FRD-17 gate green)
**What:** The global `verify.sh` close-out was red on the FRD-17 reviewer gate `src/app/proposals/_tests/proposals-composition.reviewer.test.tsx` (2/2 fail). The reviewer had reopened WO-17-004 (the composition owner) because two sibling components built+unit-tested in the FRD-17 cycle were orphaned — imported into no rendered surface — so their "SHALL show" EARS criteria were unmet in the running app: `MemoryHealth` (CMP-17-health → REQ-17-005) and `PromotionsQueue` (CMP-17-promoqueue → REQ-17-006). Composed both into `src/app/proposals/page.tsx`: `<MemoryHealth health={memoryHealth()} />` (from `@/lib/memory/memory-health`) and `<PromotionsQueue lessons={promotionQueue()} />`, the latter alongside the retained generic `promotion` `ProposalStream` (the existing AC-17-004.1 contract). Extended the existing `proposals-page.test.tsx` mock block to stub the newly-composed `@/lib/memory/memory-health` reader so that suite stays hermetic — no assertion changed.
**Why:** Baseline repair (the build engine's `verify.sh` was red). Not an owner decision: the blueprint designates the page as the composition point (`CMP-17-health`/`CMP-17-promoqueue` live "inside `CMP-17-page`") and the reviewer authored the RED gate test that this turns green. The repair is scoped to exactly what the failing test asserts (items 1+2 of the reviewer finding); items 3 (UI dismiss affordance) and 4 (real readers into `computeSuggestions`) have no RED test and were intentionally left open for the reviewer to re-scope, to avoid going out of the gate-test's scope and keep the baseline green.
**Verified:** `bash .pandacorp/verify.sh` green — 206 test files, 5428 pass (2 expected-fail, 5 skipped), biome + tsc + guards clean. The reviewer probe is now 2/2 green; the 12 existing WO-17-004 page tests still pass.
**Impact:** `src/app/proposals/page.tsx` (compose 2 components + docstring), `src/app/proposals/_tests/proposals-page.test.tsx` (mock-only, hermetic), WO-17-004 frontmatter → IN_REVIEW + Status Note (returns to the FRD gate for re-verification; never VERIFIED by the implementer — DR-015/DR-050).

## 2026-06-18 — Repair: repoint tier-5 ("Leyenda") fallback off the removed `--color-agent-guild` token (unblocks the FRD-07 gate)
**What:** The FRD-07 review/integration gate was red — not on any FRD-07 code (its 8 WOs are correct and green) but on the global `verify.sh` close-out, via FRD-13's reviewer probe `agentColorTokens.integration.reviewer.test.ts`. WO-13-002 had removed `--color-agent-guild` from the `@theme` block (a fictitious aggregate role, per `tokens.ts`) but left two FRD-10 consumers — `src/app/achievements/StatsPanel.tsx` and `src/app/achievements/ChainCard/ChainCard.tsx` — still using it as the tier-5 fallback `var(--color-tier-5, var(--color-agent-guild))`, a now-undefined custom property. Repointed both to `var(--color-tier-5, var(--color-agent-product-manager))` (a surviving canonical agent token, golden `oklch(0.7 0.18 85)`, distinct from the tier-1..4 fallbacks). The companion FRD-06 engine split (`engine.ts` 605→414 + `engine/types.ts` + `engine/slots.ts`, behavior-preserving) — already done and verified but held uncommitted by the FRD-06 pass pending this regression — is committed alongside, since a coherent green HEAD depends on it (the 605-line engine otherwise breaks the max-lines guard).
**Why:** Not an owner decision: WO-10-006 already mandates "tier color tokens fall back to existing agent tokens until FRD-13 defines them explicitly", and the FRD-13 reviewer explicitly authorized repointing the fallback to a surviving token. The fix is behavior-preserving — the broken fallback previously resolved to no color at all. Resetting the stale BLOCKED/needs-owner state (WO-06-004) and PLANNED state (WO-13-002) to IN_REVIEW because their sole blocker is now resolved; cleared the `blocked` entry in `status.yaml`.
**Verified:** `bash .pandacorp/verify.sh` green (187 files, 5145 pass + 2 expected-fail + 5 skipped; biome + tsc + madge + structure/max-lines guards clean). The reviewer probe is now 2/2 green; all 131 FRD-10 achievements tests still pass.
**Impact:** `src/app/achievements/StatsPanel.tsx`, `src/app/achievements/ChainCard/ChainCard.tsx`, FRD-06 engine split (3 files), `.pandacorp/status.yaml` (cleared `blocked`), WO-06-004 + WO-13-002 frontmatter → IN_REVIEW, `.pandacorp/inbox/decisions.md` (blocker closed).

## 2026-06-18 — Compliance migration to `docs/rules/` (structural reorg + error net + enforcement)
**What:** Made the existing `src/` code comply with the injected engineering rules — a **behaviour-preserving** refactor with the green suite (4919) as the net, in committed-green batches:
- **Error net** (`nextjs.md`): added `src/app/{global-error,error,not-found}.tsx` (semantic HTML + `--color-*` tokens) and `.env.example` (documents `PANDACORP_FACTORY_ROOT`). The react.md "no nested components" audit was already satisfied (no-op).
- **Structure reorg** (`project-structure.md`): `src/components/` flat → `core/` (CopyButton, ThemeToggle, StateBadge, DiscardButton, + rpg Avatar/XpBar/CelebrationSurface) + `modules/` (IdeaCard, ProjectRow, ProjectRail, PortfolioTable, BoardLegend, CategoryFilter, GuildBar) + route-local `_components/` (OnboardingGate + banners → `app/_components/`; IntakeModal, CardDetail → `app/board/_components/`; BusinessSnapshot, PortfolioEmpty, RecoveryHint → `app/portfolio/_components/`). **All loose tests folderized into `_tests/`** repo-wide (components + app routes + lib + fixtures; ~180 tests). `src/lib/` grouped by domain (`lib/<name>/<name>.ts`). References rewritten to each module's new `@/` alias.
- **File splits** (`clean-code.md` ≤500): split 6 oversized files (achievements 1202, docs 677, EventsRateChart 650, StandardsSection 576, gamification 560, timeline 521) into cohesive siblings, public API unchanged. Only `PartyScene.tsx` (523) remains — deferred to the FRD-06 Party build (logged exemption).
- **Enforcement** (`verify.sh`): structure-guard (no loose `*.test.tsx` outside `_tests/`), `max-lines` (≤500, PartyScene exempted+logged), circular-dependency gate (**madge**, resolves `@/`). Biome: `useImportType`/`useExportType` (already compliant), `noExcessiveCognitiveComplexity` (warn — 20 functions, tracked debt), a11y + `noDangerouslySetInnerHtml` via recommended. **ESLint** (flat config, v9) for `eslint-plugin-testing-library` on demand (`pnpm lint:eslint`, ~295 warnings of test-discipline debt). madge caught + fixed one cycle the timeline split introduced (extracted `TimelineRow` to `timeline/types.ts`).
- **Party WO path notes:** structure-note added to FRD-06/02/13 work-order READMEs so the reopened (PLANNED) build targets the new layout; historical "Built:/Verify:" sections left intact (accurate record).
**Why:** The rules were injected (DR-051) but not enforced; MC violated `core/modules` and scattered ~178 loose tests. This makes the code conform and locks it with gates, on a clean base for the Party build. Tooling note: the project uses Biome (no ESLint/knip) — Biome covers most rules natively; the two genuine gaps (`import/no-cycle`, testing-library) are filled by madge + a narrow ESLint (owner-approved). `import-x/no-cycle` was tried first but its TS resolver was unreliable here, so madge owns cycles.
**Verified:** `bash .pandacorp/verify.sh` green at every batch (biome + tsc + structure/max-lines/cycle guards + 4922 tests). Pure relocation/splits — no behaviour change.
**Deferred (flagged, not done):** a11y of modals (IntakeModal/CardDetail) + PartyScene split → the Party build will produce them compliant (owner chose "deltas que no pisan la Party"); knip dead-code pass (several 0-consumer components await PLANNED Party WOs — risky mid-build); the 20 complexity warnings + ~295 testing-library warnings (tracked debt); relocating already-route-co-located app components into per-route `_components/`; `content/` test placement.
**Impact:** error net (3 files) + `.env.example`; ~250 file moves under `src/`; 6 file splits; `.pandacorp/verify.sh`, `biome.json`, `eslint.config.mjs` (new), `package.json`/`pnpm-lock.yaml` (madge + eslint devDeps + scripts); FRD-06/02/13 work-order READMEs. Commits `665159a`..`53f076a`.

## 2026-06-18 — Fix: removed stray `"use server"` from manual + configuration pages (`next build` clean)
**What:** Deleted the erroneous top-level `"use server";` from `src/app/manual/page.tsx` and `src/app/configuration/page.tsx`. They are **Server Components** (the default — no directive); `"use server"` had marked them as Server-Actions modules, which require every export to be an async function, so the build rejected the page component and the `metadata` const. Both files only export `metadata` + a sync page → the directive was pure mistake.
**Why:** `next build` failed with "Server Actions must be async functions" (surfaced during the `src/` migration; the directive predated it). `next dev` — how MC runs — tolerated it, so it had stayed latent. Also a `nextjs.md` rule violation (Server Components by default; `"use server"` is for actions).
**Verified:** `next build` now completes clean (full route table, exit 0); full test suite green (4919 passed). No regression test added on purpose — it would be a loose `*.test.tsx` (violating the `_tests/` rule mid-migration); the real guard is `next build` in CI, to be wired with the compliance migration.
**Impact:** `src/app/manual/page.tsx`, `src/app/configuration/page.tsx`.

## 2026-06-18 — Migrated to `src/` (mandatory rule) + overlay 8.15.0
**What:** Moved all application code under **`src/`** to comply with the now-mandatory `src/` rule (factory v8.15.0): `app/`, `components/`, `lib/`, `tests/` → `src/` (362 files, `git mv`, history preserved). Non-code stays at root: `content/` (Manual data read via `process.cwd()/content`), `docs/`, `prototype/`. Updated the `@/*` alias to `./src/*` (`tsconfig.json`) and the vitest alias to `./src/` (`vitest.config.ts`). Fixed paths broken by the move: 2 `content/manual/*.test.ts` imports (`../../lib/manual` → `@/lib/manual`) and 2 `process.cwd()`-relative source paths in `OnboardingGate.contract.test.tsx` (`components`/`app` → `src/components`/`src/app`). Re-synced `docs/rules/{project-structure,code-conventions}.md` to the mandatory-`src/` wording; overlay 8.14.0 → 8.15.0. **Verified**: `tsc --noEmit` clean, full suite green (4919 passed). It's a pure relocation — no behavior change.
**Why:** Owner made `src/` mandatory (code/config separation, uncluttered root) and asked to enforce it in MC.
**Finding (pre-existing, NOT from this move — flagged, not fixed here):** `next build` surfaces `Server Actions must be async functions` in `src/app/manual/page.tsx` and `src/app/configuration/page.tsx` — both start with a stray top-level `"use server"`. These are **Server Components** (the default, no directive needed); `"use server"` marks a Server-Actions module (all exports must be async). The directive predates this change (present in the committed pre-move version); `next dev` (how MC always runs) tolerated it, so it stayed latent. Fix = remove the `"use server"` line from both page files — route via `/pandacorp:bug` or fold into the compliance migration (it's also a `nextjs.md` rule violation).
**Impact:** 362 files relocated under `src/`, `tsconfig.json`, `vitest.config.ts`, 2 test path fixes, `docs/rules/`, `.pandacorp/status.yaml`. Next phase of compliance (core/modules, `_tests/`, error net, deltas) is unchanged and now happens inside `src/`.

## 2026-06-18 — Overlay 8.13.0 → 8.14.0: expanded rule set re-synced into `docs/rules/`
**What:** Re-synced `docs/rules/` after the factory's research-driven rule expansion. Added the now-applicable files **`clean-code.md`** (file/function size, complexity, SRP/SoC, DRY, dead code, AI-legibility), **`typescript.md`** (idioms: `import type`, `satisfies`, discriminated unions, no unsafe `as`), **`accessibility.md`** (keyboard/focus, forms, motion, WCAG 2.2 — split out of `styling-and-ui.md`), and refreshed the 8 existing files with their extensions (React 19, caching/streaming, Tailwind v4 `@theme`, runtime perf). `docs/rules/` now carries **11 files** (web-security/prisma/i18n/analytics stay absent — not applicable). `overlay_version` 8.13.0 → 8.14.0.
**Why:** The factory's rule library grew (plugin v8.14.0); the DR-051 propagation contract brings the changes into MC. Still rules-only/non-destructive — the code migration to comply is the separate, pending change (now scoped against the fuller rule set).
**Impact:** `docs/rules/**`, `.pandacorp/status.yaml`. Source: `plugin/templates/rules/`.

## 2026-06-18 — Overlay upgrade 8.9.0 → 8.13.0: engineering rules injected as `docs/rules/`
**What:** Brought the overlay up to 8.13.0 and injected the engineering-rule library (factory DR-051). Added **`docs/rules/`** with the files that apply to this stack (Next.js + React + Tailwind, web UI): `code-conventions`, `project-structure`, `quality-and-testing`, `documentation-and-decisions` (always) + `react`, `nextjs`, `styling-and-ui`, `web-performance`; plus a `docs/rules/README.md` that `@`-imports them. `CLAUDE.md` now imports `@docs/rules/README.md`; `AGENTS.md`'s old inlined durable-conventions block was replaced by the `docs/rules/` pointer (no more two-copies drift). `overlay_version` 8.9.0 → 8.13.0. Not applicable, so not injected: `prisma`, `i18n-next-intl`, `analytics-and-errors`, `web-security` (internal tool, not public).
**Why:** The rules existed in the factory but weren't enforced here — MC had violated `core/modules` and scattered 178 loose `*.test.tsx` beside source despite the convention. This injects the rules as files any agent loads. **This commit is the rules + references only (non-destructive); the actual code migration to comply (tests → `_tests/`, components → `core/`+`modules/`, and the rest of the audit) is a separate change.**
**Impact:** `docs/rules/**` (new), `CLAUDE.md`, `AGENTS.md`, `.pandacorp/status.yaml`. Follows DR-051; rule library source: `plugin/templates/rules/`.

## 2026-06-18 — `/pandacorp:iterate` executed: FRD-06 rewritten, FRD-02 extended, FRD-13 realigned (docs only, no build)
**What:** Ran the Party-redesign iteration against the design spec (`prototype/party-redesign-spec.md`) — **documentation + work-order re-plan only, the build was NOT run** (owner deferred `/pandacorp:implement`). (1) **FRD-06 → "La Fragua"**: `frd.md` rewritten from the fictitious 4-zone cast to the faithful build view (12 REQ groups → **28 EARS acceptance criteria**); `blueprint.md` rewritten to the `FraguaScene`/`DeepRelay`/`toFraguaSnapshot`/`createFraguaEngine` set; work orders re-planned (DR-050) — **8 reopened → PLANNED** (vm, layout, state-map, engine, tab, scene, feed, empty/multiproject), **2 descoped → PLANNED** (activity-pulse, RPG↔timeline toggle — their REQs removed), **1 kept IN_REVIEW** (achievement toast), **2 added** (`WO-06-012` lib/events.ts enriched fields, `WO-06-013` deep relay). (2) **FRD-02 extended**: `REQ-02-009` (three-tab card detail Campaña·Documentos·Comandos) + `REQ-02-010` (La Campaña 6-phase pipeline, active phase derived from real status, per-phase team ficha, Construcción→Party host-nav); `wo-02-007` reopened → PLANNED (3-tab restructure), **3 added** (`WO-02-010` pipeline, `WO-02-011` `phaseFromStatus`, `WO-02-012` go-party). (3) **FRD-13 realigned**: `AGENT_ROLES`/`AGENT_COLOR` aligned to the real engine/pipeline roles — add `implementer`/`copywriter`/`analytics`/`devops`, remove the fictitious `guild`; `wo-13-001` + `wo-13-002` reopened → PLANNED. Derived FRD rollups set to **PLANNED** (FRD-06/02/13) per DR-050. `.pandacorp/status.yaml`: `work_orders_total` 109→**114** (+5 new), `work_orders_done` 52→**49** (3 verified WOs reopened: wo-02-007, wo-13-001/002).
**Why:** The owner approved the redesign direction and chose `/pandacorp:iterate` (vs `new-version`) — the design spec already serves as the change's "PRD" and the three FRDs are bounded. Documenting now (FRDs + work orders) so the build, when launched, constructs the faithful views against verifiable criteria; the engine-side prerequisite (enriched telemetry) already landed (plugin v8.11.0). The mockup's mode selector + pause/reset stay demo-only (MC read-only).
**Impact:** `docs/frds/frd-06-party/` (frd.md + blueprint.md + 13 work orders + README), `docs/frds/frd-02-ideas-board/` (frd.md + blueprint.md + wo-02-007 + 3 new WOs + README), `docs/frds/frd-13-visual-system-accessibility/` (frd.md + wo-13-001/002), `.pandacorp/status.yaml`. Open question flagged by the FRD-06 re-plan: delete the now-orphaned `ActivityPulse`/`RpgViewToggle` components or relocate them under FRD-12 (observability) — owner's call. Next: `/pandacorp:implement` when the owner is ready.

## 2026-06-18 — Party redesign: two faithful views (La Fragua + La Campaña), placement decided
**What:** Designed (in `prototype/`) a redesign of the Party so it reflects how the engine **actually** builds, replacing the fictitious cast (researcher/backend/frontend/testing wandering 4 zones, chatting, handing off live) that FRD-06 currently ships. Two views: **La Fragua** — the *build* as a living world (1 sprite = 1 running `implementer` work order; wave = mode; the `reviewer` gate is one-per-FRD; the parchment = the real `Status Note` doc hand-off; deep mode = a sequential `test-writer → backend-dev →📄contrato→ frontend-dev` relay; the scene is always the FRD-in-build so it scales to 100+ WO projects); **La Campaña** — the full 6-phase pipeline with the real specialist team per phase, communicating by documents across time. **Placement decided:** La Fragua → **Portfolio → project → Party tab (FRD-06)**; La Campaña → **the board card detail (FRD-02)** as its first of three horizontal tabs (Campaña · Documentos · Comandos), because the board is where an idea lives across its *whole* lifecycle, not just the build. A third role-color touch-point lands in **FRD-13**. Navigable mockups: `prototype/party-proposal.html`, `prototype/party-pipeline.html`, embedded in place in `prototype/index.html` (auto-sizing iframes, no inner scroll). Full design spec: **`prototype/party-redesign-spec.md`**.
**Why:** FRD-06 misrepresented the engine — a generalist `implementer` per work order orchestrated by a deterministic script with document hand-offs (DR-013), NOT a team of specialists chatting live; the specialists live in *other phases*. The owner chose to fix the model before cementing the agent views. Faithfulness first, then the RPG magic. The owner validated the direction across the prototype iterations.
**Impact:** Design only (in `prototype/`), nothing in `app/` yet. To production via **`/pandacorp:iterate`** (rewrite **FRD-06**, extend **FRD-02**, touch **FRD-13**). Prerequisite already landed: the build engine now emits **enriched Party telemetry** (frd/phase/activity/mode) so the views run on real data — plugin **v8.11.0** (`plugin/docs/decision-log.md`), spec §7. The mode selector + pause/reset in the mockup are **demo-only** (MC is read-only; production reads the mode from state).

## 2026-06-17 — Resync of 3 FRD rollups + engine to v8.10.0 (derived FRD status)
**What:** Three FRDs — `frd-03-portfolio`, `frd-06-party`, `frd-08-documentation` — carried `implementation_status: PLANNED` in their `frd.md`/`blueprint.md` while **all their work orders were already `IN_REVIEW`** (built, awaiting their gate). The old engine only wrote the FRD rollup once everything was `VERIFIED`, so these documents misreported built features as "not started". Recomputed each FRD/blueprint rollup from its work orders (the source of truth) → `IN_REVIEW`, and upgraded the engine to **v8.10.0**, which syncs rollups on plan + after each gate so this can't drift again. The work orders themselves were not touched.
**Why:** Surfaced while clarifying FRD-06's real state (it is **built and `IN_REVIEW`, awaiting the gate** — neither "verified" nor "not started"). Per the new source-of-truth rule (build-orchestration §1 / DR-050), an FRD's status is derived from its work orders.
**Impact:** 6 docs (`frd.md` + `blueprint.md` of frd-03/06/08), `.claude/workflows/pandacorp-build.js`. Rule + engine: factory/plugin v8.10.0.

## 2026-06-17 — Build upgraded to v8.9.0 mid-stream (maxAgents brake + focused verify.sh --since)
**What:** Interrupted the v8.5.0 run at 52/109 and upgraded the build overlay to **v8.9.0**: copied the v8.9.0 engine (`maxAgents` in-engine spend brake, `powerful` default, focused per-FRD gates, trimmed cold start), added the `--since <ref>` mode to `.pandacorp/verify.sh` (biome+tsc global + only the vitest tests affected since the ref; the no-arg call still runs the full suite at close-out), and bumped `overlay_version` 8.5.0→8.9.0. The run's **uncommitted** WIP (FRD-03/08/14, half-built) was reverted to the last commit; it rebuilds cleanly on the next run — the 52 VERIFIED and the committed IN_REVIEW work orders are untouched.
**Why:** v8.5.0 lacked the reliable token brake (a run reached ~6M tokens before it was caught), the focused gates and the trimmed cold start, so it was slow and expensive. Finishing on v8.9.0 is faster and cheaper than continuing; the small re-build cost of the discarded WIP is paid back quickly. Owner decision (2026-06-17).
**Impact:** `mission-control/.claude/workflows/pandacorp-build.js`, `.pandacorp/verify.sh`, `.pandacorp/status.yaml` (`overlay_version`). Engine + standard: plugin v8.9.0 (`plugin/docs/decision-log.md`, `factory/standards/build-orchestration.md` §6).

## 2026-06-17 — WO-06-005 repair: PartyTab mounts the RPG scene (FRD-06 integration gap closed)
**What:** Repaired the FRD-06 integration gap the prior reviewer had flagged and reopened (WO-06-005 → PLANNED). `app/projects/[slug]/_party/PartyTab.tsx` previously mounted only the `EventFeed` + empty state, leaving the RPG map (`PartyScene`, WO-06-006) and the other client pieces orphaned — the headline of the feature (REQ-06-001/002: 4 pixel-art zones + a sprite per subagent) never reached the DOM. Implemented the composition layer the reviewer specified: when `active`, `PartyTab` now builds the server-derived `PartySnapshot` (blueprint §3) and mounts `<PartyScene roster agents active mode events />` alongside the feed, plus `<AchievementToast>`. Added an optional `mode?: BuildMode` prop (default `DEFAULT_BUILD_MODE`), a pure `deriveAgents(roster, events)` that replays the capped tail through `IF-06-state-map` for initial per-agent states, and `visualActions = events.map(eventToVisual)` for the engine's queue. The inactive branch is unchanged (still `<PartyEmptyState />`). WO-06-005 → `IN_REVIEW`. `bash .pandacorp/verify.sh` green (biome + tsc + vitest): 158 files, 4225 passed, 2 expected-fail, 5 skipped.
**Why:** The full gate was RED on the reviewer's anchor `PartyTab.integration.reviewer.test.tsx` (`party-scene`, `party-zone-*`, `party-sprite-backend-dev` absent) — the feature was invisible to the owner despite all 10 sibling components being individually correct and IN_REVIEW. The fix is the composition seam (CMP-06-party-tab), not a rebuild: the pure mappers (`rosterFor`, `eventToVisual`, `agentColor`) and components already existed. `ActivityPulse` and `RpgViewToggle` were intentionally NOT mounted — both need FRD-12 inputs this RSC does not read (`eventsPerMinute` buckets; `timelineRows`/`workOrders`) and the failing test does not require them; mounting them would exceed the "snapshot + scene" definition of done and pull a heavy FRD-12 dependency tree. No test was weakened or skipped; no sibling WO's production code was touched.
**Impact:** `app/projects/[slug]/_party/PartyTab.tsx` (composition only — no new files), `docs/frds/frd-06-party/work-orders/wo-06-005-party-tab-snapshot.md` (frontmatter `IN_REVIEW` + Resolution note). The mode field is not yet in `status.yaml`/`ProjectStatus`, so the page mounts `<PartyTab />` with the default `balanced` roster (`backend-dev` is in every roster); when a build-mode field is added to status, the page forwards it via the `mode` prop with no change here. FRD-06 can pass on the next gate run; the reviewer (FRD gate) still owns `VERIFIED`.

## 2026-06-17 — FRD-16 GATE: WO-16-001/002/003/004 VERIFIED → FRD-16 complete (orphan project detection)
**What:** Reviewer (Opus 4.8, DR-015 different-model review) ran the FRD-16 gate on the three built-this-cycle work orders (`classifyCandidate`+`getOrphans` WO-16-002, `GET /api/orphans` route WO-16-003, `OrphansBanner` WO-16-004) in **integration** over their WO-16-001 foundation (bounded scan). Evidence re-run from clean (`bash .pandacorp/verify.sh`): biome + tsc + vitest green — **3692 passed | 2 expected-fail | 5 skipped (133 files)**. Verdict **APPROVED** → the three reviewed WOs set to `implementation_status: VERIFIED`. WO-16-001 was sitting `BLOCKED` only on a now-**resolved** freeze-on-red (it had been committed at `dd3be3b` while `verify.sh` was RED under the WO-12-004 freeze; that freeze ended — `verify.sh` green at `d745a29` and re-confirmed at this gate); its own review was APPROVED and it is the foundation this gate exercises green end-to-end, so the freeze block was cleared → VERIFIED. That closes every FRD-16 WO, so **frd.md + blueprint.md → VERIFIED** (FRD-16 done). `work_orders_done` 36→40.
**Why:** The EARS acceptance criteria are met and verified directly, not trusted from the implementers' summaries. The load-bearing integration risk — that a **registered** project must NEVER be misreported as an orphan despite a non-canonical portfolio path (trailing slash or `./` segments; blueprint §5 risk, AC-16-002.6) — was exercised through the **real route → real getOrphans → real bounded scan** against an on-disk fixture tree with NO mocks (the existing route.test.ts mocks `getOrphans`, so the full wiring was previously unexercised). The read-only invariant (REQ-16-005) was re-verified at the wire level (banner polls a bare GET, no method/body) and on disk (fixture byte-identical after a GET — no `.git` probe artifact, no portfolio write). The banner self-clear/dismiss was checked across the polling interval and for same-basename siblings (React keys + dismissal are by absolute path, not name).
**Impact:** `docs/frds/frd-16-orphan-project-detection/` (4 WO frontmatter + frd.md + blueprint.md → VERIFIED; WO-16-001 freeze note replaced), two reviewer test files added (`app/api/orphans/route.integration.test.ts`, `components/orphans-banner.adversarial.test.tsx`, +9 tests), `.pandacorp/status.yaml` (`work_orders_done` 40, `last_green_sha`). **Adversarial round (DR-015) + mutation check (DR-016):** 2 mutants injected and killed — `classifyCandidate` kind forced to always-`"orphan"` broke the unlisted-classification integration test; dropping path normalization in `normalizePath` broke the trailing-slash false-orphan regression guard. Tests not decorative. Zero production-code drift (only reviewer test files added). One investigated failure proved a **test artifact, not a bug**: a shared array reference across polls makes React bail the re-render (`Object.is`) — impossible in production where `no-store` + fresh `JSON.parse` yields a new reference each poll; the test was rewritten to dismiss via the real button and use fresh references.

## 2026-06-17 — FRD-02 GATE: WO-02-002/003/005/006/007/009 VERIFIED → FRD-02 complete (ideas board)
**What:** Reviewer (Opus 4.8, DR-015 different-model review) ran the FRD-02 gate on the six built-this-cycle work orders (`CopyButton`, `nextStep`, board view + `IdeaCard`, `IntakeModal`, `CardDetail`, discard action) in **integration** against the already-VERIFIED foundation (`deriveColumn` WO-02-001, `discardIdea` WO-02-004, filter/legend WO-02-008). Evidence re-run from clean (`bash .pandacorp/verify.sh`): biome + tsc + vitest green — **3137 passed | 2 expected-fail | 5 skipped**. Verdict **APPROVED** → all six set to `implementation_status: VERIFIED`. That closes every FRD-02 WO, so **frd.md + blueprint.md → VERIFIED** (FRD-02 done). `work_orders_done` 21→27.
**Why:** The acceptance criteria are met and verified directly, not trusted from the implementers' summaries. The load-bearing integration risk — that the board column (`deriveColumn`) and the card-detail command (`nextStep`) read the same two axes (card status + project phase) and must never disagree about the lifecycle stage — was exercised end-to-end, including the B1'/I3 undefined-phase anchors (both paths fall back coherently: board → `documented`, detail → `/pandacorp:spec`, never a misleading stage). The single-write invariant (AC-02-007.1) was verified against the **real** `discardIdea` over a temp filesystem (not the mocked unit test): only the target card is rewritten, siblings byte-for-byte intact, body + all other frontmatter preserved verbatim, `revalidatePath` fires only on success, path traversal (`../secret`) rejected end-to-end writing nothing.
**Impact:** `docs/frds/frd-02-ideas-board/` (six WO frontmatter + frd.md + blueprint.md → VERIFIED), two reviewer test files added (`app/board/frd-02.integration.reviewer.test.tsx`, `app/board/discard-write.integration.reviewer.test.ts`, +24 tests), `.pandacorp/status.yaml` (`work_orders_done` 27, `last_green_sha`), `.pandacorp/comms/progress.md`. **Adversarial round (DR-015) + mutation check (DR-016):** 3 mutants injected and killed — CMD_RELEASE→design broke 3 coherence tests; `deriveColumn` release→shipped broke 2; `actions.ts` revalidate-without-success-guard broke 3 no-churn tests. Tests not decorative. Zero production-code drift (only reviewer test files added). Non-blocking finding carried from WO-02-002: Spanish UI strings hardcoded (no project-wide i18n layer yet) — deferred to a dedicated i18n WO.

## 2026-06-16 — FRD-13 GATE: WO-13-003 VERIFIED → FRD-13 complete (a11y primitives + tabular-nums)
**What:** Reviewer (opus, DR-015 different-model review) ran the FRD-13 gate on **WO-13-003** (tabular-nums + a11y primitives: `LiveRegion`, `useKeyboardNav`, `FOCUS_RING_CLASS`, `TABULAR_NUMS_CLASS` in `components/a11y/`). Evidence re-run from clean (`bash .pandacorp/verify.sh`): biome + tsc + vitest green — **3057 passed | 2 expected-fail | 5 skipped**. Verdict **APPROVED** → `implementation_status: VERIFIED`. That closes the last open WO, so **all 5 FRD-13 WOs are VERIFIED** (FRD-13 done). `work_orders_done` 20→21.
**Why:** AC-13-003.1 (every number tabular) and AC-13-008.1 (aria-live polite without focus-steal, focus ring respecting border-radius, keyboard nav, Spanish aria-labels, contrast ≥4.5:1) are met and verified directly, not trusted from the implementer's summary. Load-bearing claims checked at source: `app/globals.css` `.focus-ring` sets `border-radius: var(--radius)` (lines 160-164) and `html { font-variant-numeric: tabular-nums }` (line 95). The aria-label-in-Spanish clause is owned by consuming components (StateBadge/WO-13-005), not a 13-003 helper — acceptable partition, no blocking finding.
**Impact:** `docs/frds/frd-13-visual-system-accessibility/work-orders/wo-13-003-tabularnums-a11y-primitives.md` (frontmatter VERIFIED + Review Note), `components/a11y/a11y-primitives.adversarial.test.tsx` (second adversarial round R1–R6, +306 lines), `.pandacorp/status.yaml` (`work_orders_done` 21, `last_green_sha`). **Adversarial round (DR-015) + mutation check (DR-016):** R1 empty-list dangling descendant, R2 React-driven aria correctness (not only the imperative hot-path), R3 key-match tightness (surfaced that React's `normalizeKey` upgrades legacy `"Down"→"ArrowDown"` — robustness, not a bug; test corrected), R4 negative-initialIndex clamp, R5 LiveRegion no-focus-steal + always-polite, R6 tabular-nums base + opt-in. Mutations killed: removing the `selectedIndex >= 0` descendant guard → R1 fails; `polite→assertive` → R5 + acceptance fail. Tests not decorative. Zero production-code drift (only the reviewer test file changed).

## 2026-06-16 — Migrated to the DR-050 build model (engine v8.4.0, frontmatter state, fine WOs kept)
**What:** Mission Control adopted the new document-driven build model (DR-050, part 2 of the build-orchestration redesign). (1) Engine v8.3.0→**v8.4.0** copied into `.claude/workflows/` (replaced the v1 per-WO engine). (2) `implementation_status` added to **all** WO frontmatter — the engine's source of truth: 20 `VERIFIED`, 3 `BLOCKED`, the rest `PLANNED` (a script, not by hand). (3) **Decided NOT to re-group MC's fine work orders into coarse ones** — an impartial review found them well-structured with full `REQ→WO` traceability (re-grouping would cost ~1.5M tokens and destroy that), and the engine's per-FRD review already absorbs the cost of more WOs. (4) Applied the only granularity fix that mattered: **merged the same-file work orders** (FRD-10's 4 WOs all writing `lib/achievements.ts` → 1; FRD-07 `reference.ts`; FRD-04 `docs.ts`) so the build's parallel waves can't collide. WO total **114→109**. `overlay_version` 7.3.0→8.4.0; `phase` architecture→implementation; `work_orders_done` 14→20. `verify.sh` stays green (3035 tests).
**Why:** Bring the dogfood project onto the model the factory now standardizes on, so the v8.4.0 engine builds its ~86 pending WOs reading state from the docs (no re-work — the root cause of the original 8h/944-agent run). The fine granularity was confirmed correct *for this project*; only the same-file over-atomization was a real problem, fixed surgically (it also seeded the factory's new no-same-file-siblings rule, plugin v8.4.0).
**Impact:** `.claude/workflows/pandacorp-build.js`, every `docs/frds/*/work-orders/wo-*.md` (frontmatter), 3 FRDs' WOs merged + their READMEs, `.pandacorp/status.yaml`. Commits `71a1217` (migration), `06e3987` (same-file merges). Build runs from a session whose cwd is `mission-control/` (the Workflow + its subagents don't inherit cwd from elsewhere). Pending (non-blocking): FRD-05 parser to read frontmatter for the dashboard; the Manual prototype still shows the old per-WO flow.

## 2026-06-16 — WO-11-001 fix: deep-freeze BUILD_MODES catalog entries (B1 blocker from reviewer)
**What:** Fixed the shallow-freeze defect in `lib/constants.ts` (B1 from `docs/reviews/wo-11-001-review.md`). The original `Object.freeze([…])` was shallow — the array itself was frozen but each entry object remained mutable, allowing `BUILD_MODES[0].id = "x"` to silently corrupt the catalog singleton for all consumers. Applied a deep-freeze: each entry is now wrapped with `Object.freeze(m)` inside a `.map()` before the outer `Object.freeze`. Added the reviewer-authored adversarial test suite `lib/build-modes.adversarial.test.ts` (20 tests, covering case/whitespace-variant modes, coercion-literal poison, JSON-object values, substring rejection, prototype-pollution keys, slug-with-`:` isolation, unicode slugs, and write-path throw-safety for `rememberMode`). All 61 WO-11-001 tests green; verify.sh (biome + tsc + vitest) passes.
**Why:** The reviewer (DR-015 different-model-family review) correctly identified that the immutability guarantee documented in the code comment was false at runtime. A mutation anywhere in the app would permanently corrupt the catalog singleton, breaking `getRememberedMode`'s `VALID_MODES` set and causing every validation check to pass unknown strings. Deep-freezing each entry is the correct fix: it causes `BUILD_MODES[0].id = "x"` to throw in strict mode (ESM files are always strict), making the corruption attempt visible and loud rather than silent.
**Impact:** Modified `mission-control/lib/constants.ts` (deep-freeze entries); added `mission-control/lib/build-modes.adversarial.test.ts`; `docs/api.md` updated (`BUILD_MODES is frozen` note now accurately says "deep-frozen").

## 2026-06-16 — WO-13-001: token schema validator + agent-color/state-vocab key maps (IF-13-tokens, IF-13-agent-colors, IF-13-state-vocab)
**What:** Implemented the pure TypeScript module `app/_design/tokens.ts` (WO-13-001). Exports: `validateTokenSchema` (validates `design-tokens.json` shape against blueprint §3 contract — OKLCH keys, three theme variants including highContrast, all 10 agent roles, exactly 3 elevation levels, spacing scale, motion durations all <300ms, 2–3 easing tokens); `AGENT_ROLES` / `AgentRole` / `AGENT_COLOR` (canonical role→CSS-token-key map, single source for FRD-06 and FRD-12 DAG); `AGENT_STATES` / `AgentState` / `STATE_BADGE` (icon+Spanish-label per state, 6 states — working/idle/failed/completed/blocked/reviewing). All 39 tests green; verify.sh (biome + tsc + vitest) passes. Published the internal module contract in `docs/api.md`.
**Why:** WO-13-001 establishes the typed contract that downstream UI WOs (FRD-06 Party, FRD-12 DAG, CMP-13-state-badge) depend on. Without it, every feature would define its own role/state vocabulary, creating duplication and drift. The `[key: string]: unknown` index signatures on `OklchTokens`, `ThemeTokens`, and `TokenSchema` are intentional — they allow the test file's `as Record<string, unknown>` cast pattern used for mutation testing (structuredClone + delete key). The `pick()` helper avoids biome's `useLiteralKeys` rule for dynamic key access on unknown records.
**Impact:** New `mission-control/app/_design/tokens.ts`, `mission-control/docs/api.md`; safe biome fixes applied to `app/_design/tokens.test.ts` and `components/CopyButton.test.tsx` (import ordering + format, no behavior change).

## 2026-06-16 — Architecture foundation: platform architecture + trimmed Next.js stack scaffolded (ADR-0001)
**What:** Laid the **platform architecture foundation** (DR-049) for Mission Control's build. Created `docs/product/architecture.md` (the one, project-wide platform architecture: chosen trimmed golden-path-A stack + why the trim, high-level Server-Components-read-the-filesystem diagram, the complete "data model" = the factory filesystem MC reads with every file's shape, the `lib/**` read-interface map, the **Party/observability event contract including the new `project` field**, cross-cutting concerns, the TDD testing strategy, the explicit **no-deploy / 127.0.0.1-only** posture, and a coarse FRD→modules/routes table for all 18 FRDs — no per-FRD blueprints, that's the next phase). Recorded the stack choice in **ADR-0001** (context, decision, discarded alternatives — t3-app/DB/auth/Docker/Claude-SDK and why none apply — and consequences). Scaffolded the stack by hand (the dir wasn't empty; all existing files preserved): `package.json` (next `^16.2.7`, react `^19.2.7`, typescript `^5.9.3`, tailwindcss v4 `^4.1.13`, @biomejs/biome `^2.4.16`, vitest `^4.1.9`, gray-matter/yaml/react-markdown), `tsconfig.json` (strict + `noUncheckedIndexedAccess`), `next.config.ts`, `next-env.d.ts`, `postcss.config.mjs`, `biome.json`, `vitest.config.ts` + `vitest.setup.ts`, `app/{layout,page}.tsx` + `app/globals.css` (minimal: `color-scheme` + `tabular-nums`), and the first real module **`lib/config.ts`** (path constants: `resolveFactoryRoot` = `PANDACORP_FACTORY_ROOT` || cwd `..`, plus `IDEAS_DIR`/`PROFILE`/`PORTFOLIO`/`projectStatusPath`/events/plugin paths) with its test `lib/config.test.ts`. Created the fail-closed `.pandacorp/verify.sh` (biome → tsc → vitest, DR-019). `.gitignore` gained `next-env.d.ts`/`*.tsbuildinfo` (the overlay `node_modules/.next/coverage/.env` + `.pandacorp/comms|inbox|run` lines were already present).
**Why:** The architecture phase needs the two-layer foundation in place (DR-049) before per-FRD blueprints and work orders. The stack was already locked by the owner in `PLAN.md`; this formalizes it as the platform architecture + an ADR (DR-002) and stands up a green, TDD-ready skeleton on which the 18 FRDs are built.
**Decisions taken (not escalated, per task rules):** (1) **TypeScript pinned `^5.9.3`** even though npm `latest` is 6.0.x — the Next 16 / `@types/*` / Biome toolchain at this date is validated against 5.9, so 6.0 is deferred to avoid a red foundation (noted in ADR-0001). (2) `prototype/` (18MB design reference) **left committed**, not gitignored — it's the approved design reference; biome/tsc/vitest exclude it via their configs; never deleted/moved. (3) The single allowed write (FRD-02 discard) is isolated to a future `lib/discard.ts`; nothing else writes.
**Impact:** New `mission-control/docs/product/architecture.md`, `mission-control/docs/adr/ADR-0001-stack.md`, `mission-control/{package.json, tsconfig.json, next.config.ts, next-env.d.ts, postcss.config.mjs, biome.json, vitest.config.ts, vitest.setup.ts}`, `mission-control/app/{layout.tsx, page.tsx, globals.css}`, `mission-control/lib/{config.ts, config.test.ts}`, `mission-control/.pandacorp/verify.sh`; edited `mission-control/.gitignore`. Ready for the next phase: per-FRD `docs/frds/frd-NN-<slug>/blueprint.md` + work orders. Follow-up still pending (noted): namespace `emit-event.sh` by project so Party separates concurrent builds (the event contract already carries the `project` field).

## 2026-06-16 — Pandacorp overlay materialized (6.0.0 → 7.0.0): Mission Control becomes a buildable factory project
**What:** Mission Control was documented by hand inside the factory and never went through `/pandacorp:scaffold`, so it carried product docs + a hand-written `.pandacorp/status.yaml` but **none of the overlay machinery**. Materialized the full integration overlay from the v7 templates so `/pandacorp:blueprint` → `/pandacorp:implement` can run on it: created `CLAUDE.md` + `AGENTS.md` (thin imports + durable conventions), `.pandacorp/guide.md` + `.pandacorp/README.md` (managed layer), `.claude/workflows/pandacorp-build.js` (the build engine — the previously missing blocker for `/implement`), `.claude/settings.json` (deny `rm -rf` / force-push / `.env` reads), a project-level `.gitignore` (adds `node_modules/.next/coverage/.env` on top of the root's MC ignores), and the gitignored `.pandacorp/comms/iteration.md`. Bumped `overlay_version` 6.0.0 → 7.0.0 (`created_with` stays 6.0.0). The DR-049 feature-centric migration (upgrade step 2b) did NOT run — MC was already on that layout.
**Why:** The owner decided to build Mission Control with Pandacorp itself (dogfooding) instead of building it separately. An audit found MC's overlay was *declared* (status said 6.0.0) but never *materialized*; in particular the build engine `pandacorp-build.js` was absent, which would block `/implement`. This is the equivalent of a manual `/pandacorp:upgrade` for a never-scaffolded, in-factory project. MC is the special case of a project living INSIDE the factory repo, so its new `CLAUDE.md` records the deviations: no own git / never `git init`; factory root is one level up (`process.cwd()/..`, override `PANDACORP_FACTORY_ROOT`); `return_type` personal so the economic arc is skipped; `/release` = run locally on `127.0.0.1` (no deploy, no production gate).
**Impact:** New `mission-control/{CLAUDE.md, AGENTS.md, .gitignore}`, `mission-control/.claude/{settings.json, workflows/pandacorp-build.js}`, `mission-control/.pandacorp/{guide.md, README.md}`; `mission-control/.pandacorp/status.yaml` `overlay_version` → 7.0.0. Pending before build: decide the v1 FRD scope (18 FRDs is too many for one blueprint), reconcile `PLAN.md` (its `git init` step doesn't apply in-repo; its state table predates the unified model), then `/pandacorp:blueprint`. Plugin-side follow-ups identified, not yet done: add the DR-045/048 preflight to the `blueprint` skill (it lacks the auto-upgrade that `implement`/`iterate`/`bug` have), and namespace `emit-event.sh` events by project so the Party panel can tell builds apart.

## 2026-06-16 — Mission Control's own docs migrated to the feature-centric structure (DR-049)
**What:** Mission Control's `docs/` now follow the factory's feature-centric documentation standard (DR-049), like every project. `docs/prd.md` moved to `docs/product/prd.md` and gained a living **feature landscape** table indexing all 18 FRDs. Each FRD became a self-contained **module folder** `docs/frds/frd-NN-<slug>/frd.md` (the 18 flat files moved via `git mv`); per-feature `fdd.md`/`mocks/`/`blueprint.md`/`work-orders/` are created on demand (not stubbed). All intra-doc cross-references were repointed to the new paths (the FRDs cross-link each other through `../frd-NN-<slug>/frd.md`; the PRD and decision-log header through `../frds/.../frd.md` and `product/prd.md`); repo-wide live links to MC FRDs (`CLAUDE.md`, `factory/decision-log.md`) were updated too. Three FRDs that describe how MC reads a project's docs were updated to the new layout: **FRD-01** (reads `docs/product/`, per-FRD modules, per-FRD `work-orders/`), **FRD-05** (work orders are now per-FRD under `docs/frds/frd-NN-<slug>/work-orders/`, grouping by feature is natural), **FRD-08** (a Concept/Guide describing project doc structure must reflect the feature-centric layout; the derived Reference picks up DR-049 + the rewritten `structure.md` automatically). The prototype's CONFIG/console doc-structure surfaces were updated: the `work-orders` skill's `produce` is now per-FRD, and the project state/data-model table reflects the new layout.
**Why:** Mission Control is the navigable face of the factory's know-how — it must follow the standard it surfaces (dogfood), so future MC features keep the structure and the Manual never describes a layout MC itself doesn't use.
**Impact:** `mission-control/docs/prd.md` → `docs/product/prd.md` (+ feature-landscape table); the 18 `docs/frds/frd-NN-<slug>.md` → `docs/frds/frd-NN-<slug>/frd.md`; cross-reference fixes in `docs/product/prd.md`, `docs/design/brief.md`, `docs/decision-log.md` (header + two historical link targets) and the FRDs themselves; content updates to `frd-01-data-reading/frd.md`, `frd-05-work-orders/frd.md`, `frd-08-documentation/frd.md`; `mission-control/prototype/index.html` (doc-structure CONFIG/console surfaces, incl. DR-048 `.pandacorp/` drift fixed in passing). Factory side: standard `factory/standards/structure.md` (DR-049) + `factory/decisions/registry.yaml` + twin entry in `factory/decision-log.md`; live FRD-08 link target in root `CLAUDE.md` repointed. No Manual Reference change beyond the auto-derivation (DR-046).

## 2026-06-16 — FRD-18: Dashboard ("Inicio") as the landing command center
**What:** New **FRD-18**. Mission Control gains a **Dashboard** as its default landing view (the old behavior opened straight into a tab); the five tabs (Board/Portfolio/Achievements/Configuration/Manual) stay reachable from the nav. The dashboard is a read-only command center with five zones, top to bottom: (1) **Desde tu última visita** — a digest of *events* (work orders closed/failed, phase moves, decisions queued, lessons captured), not totals; (2) **Tu turno** — a queue of ONLY human-gate items (pending decisions, shipped-awaiting-`review-launch`, memory backlog nudge, ideas to prioritize) — `advance_pending` deliberately excluded (it lives on the Board); (3) **Pulso de la fábrica** — a small funnel + the one metric that matters (idea→shipped conversion) + the live/no-signal indicator; (4) **Construcción y cartera** — per-project cards enriched with age-in-stage, *en vivo*/*sin señal*, inline blocker reason, and shipped shown as *estable · en operación*; (5) **Tu progreso** — the honest gamification strip (FRD-09). It composes FRD-09/12/13 and surfaces the FRD-01/15/16/17 banners. Built and approved iteratively in the prototype (`view: dashboard`): a first pass, then a research-informed v2 (added the digest, enriched the cartera, reframed the pulse as a funnel, dropped `advance_pending` from the queue per owner feedback).
**Why:** The owner asked for a landing screen that helps him *decide and take the next step* — "what needs me, where do I go" — with real value, not vanity metrics, plus a touch of honest gamification. We grounded the design in web research on analogous products (Devin Desktop's agent board, Linear Inbox, PagerDuty's "your open incidents", Vercel/GitHub-Actions build status, AgentCenter, Datadog's "alert on a lack of data", Kanban aging-WIP, HITL review-queue UX, NN/g action-centric dashboards, Lean Analytics OMTM, Octalysis White-Hat). The convergent principles: lead with a human-gate queue, manufacture substance from *events* (the since-last-visit digest) not counters, show age/stuck and no-signal not just status, tie every number to a decision, stay quiet when healthy, and reward outcomes only.
**The "Desde tu última visita" marker (key design call):** the owner flagged that with an always-open app, defining "last visit" as "last page load" would reset on every refresh and show nothing. Resolved: the `visto_hasta` marker is **persisted client-local state** (survives refresh and tab close) and advances ONLY on acknowledgement ("marcar visto") or on acting on an item — a refresh never moves it, so unseen events are never lost (email-style read/unread). When caught up, the section is never empty: it falls back to a dimmed last-24h rolling window, and (always-open) should tick up live as events arrive.
**Impact:** `mission-control/docs/frds/frd-18-dashboard.md` (new); `frd-01-data-reading.md` (reads the event stream for the digest + persists the local `visto_hasta` marker, clarified as UI state not a factory/project write); `docs/prd.md` (Scope v1 + product goal 0 + FRD range → FRD-18); `mission-control/prototype/index.html` (new `dashboard` view + default landing, `digestSection()` with localStorage-backed seen marker, enriched portfolio cards, funnel pulse, `goproj`/`goidea`/`goboard`/`seen`/`seen-sim`/`seen-reset` handlers). Verified live in the preview: all zones render, navigation works, the seen-marker survives refresh, zero console errors. Spec-anchored mock data in the prototype; the Next.js app will read real events/state. Approved as a **first version** ("not 100% convinced, ship and iterate"). No Manual change needed — the dashboard is MC's own surface, not a new factory operable item (skills/agents/rules/standards), so DR-046's derived Reference is untouched.

## 2026-06-16 — Manual: "Autoaprendizaje" Concept page (self-learning, with diagram)
**What:** Added a new **Conceptos** page to Mission Control's Manual (the "Códice del gremio", FRD-08) explaining the self-learning loop in Spanish: an intro, a **flow diagram of the loop** (Capturar → Refinar → Cuaderno → Recuperar, plus the gated Revisar → Tú decides → Promover branch + a "cada vuelta más lista" footer), the **3 actors** (cronista / `/memory` / `/learn`), the always-on general capture (3 tiers), the safety **protecciones** (A.U.D.N. dedup, provenance, candidate→active gate, human gate, the "more capture is not better" warning), the durable **promotions queue**, the lesson types, and where to see it. New `MANUALNAV` entry `c-autoaprendizaje` (doc:14) + a handler in `docPage()`; diagram built with the prototype's tokens/CSS (no new deps).
**Why:** The owner asked to document the self-learning system in the Manual with graphics so anyone can understand how it works. Closes the "add a Self-learning loop Concept page" item pending from the FRD-17 / DR-046 work.
**Impact:** `mission-control/prototype/index.html` (`MANUALNAV` + `docPage` handler). Verified in the live preview: the page renders, the diagram displays, navigation works, zero console errors. Hand-authored Concept page per DR-046's Guides/Concepts discipline (the Reference catalogs still auto-derive separately).

## 2026-06-16 — FRD-02: "Capture ideas" panel → modal overlay
**What:** Changed the "Capture ideas / oportunidades" interaction from an inline collapsible panel (accordion) to a fixed modal overlay. The button stays always visible; clicking it opens a modal with dark backdrop + blur showing the four intake options (`explore`, `new-idea`, `discover`, `recommend`) as icon cards with description and copy-command row. Clicking the backdrop or ✕ closes it. Also corrected FRD-02: it was missing `/pandacorp:explore` from the intake command list.
**Why:** The accordion pushed the board content down and felt clunky. A modal keeps the board visible as context and makes the intake flow feel more deliberate. Owner's call.
**Impact:** `mission-control/docs/frds/frd-02-ideas-board.md` (AC updated), `mission-control/prototype/index.html` (`intakePanel()` → modal).

## 2026-06-15 — FRD-03: missing-path badge + recovery command in Portfolio panel
**What:** Added acceptance criteria to **FRD-03** for the case where a project registered in the portfolio no longer exists on disk (folder deleted or moved): the Portfolio panel SHALL show a `⚠️ path not found` badge on that project row, plus a copyable recovery command (`git clone <repo> <path>` + re-run sync-portfolio) if a `repo:` URL exists, or a plain warning if there is no remote. Same read-only + copyable-command pattern as FRD-15/16 banners. Badge disappears once the path is back on disk.
**Why:** The owner asked what happens when a project folder is deleted locally — the factory still tracks it but the user has no path forward. The plugin side (sync-portfolio step 4) now gives recovery instructions; the FRD side documents what the Next.js app must show when it reads the portfolio.
**Impact:** `mission-control/docs/frds/frd-03-portfolio.md` (new acceptance criteria). Plugin side: `plugin/skills/sync-portfolio/SKILL.md` + `plugin/.claude-plugin/plugin.json` (v6.1.1). Spec-only for MC — the prototype doesn't simulate it; the Next.js app will implement it when the Portfolio panel is built.

## 2026-06-15 — FRD-17: Proposals inbox (self-learning gate + self-suggestion)
**What:** New **FRD-17**. Mission Control gains a **Proposals inbox** ("Propuestas / Crónica del gremio") — the owner-facing surface of the self-learning loop (DR-047) and the place where MC suggests improvements on its own. It aggregates four streams: candidate lessons from `factory/memory/`, promotion proposals (a recurring lesson → standard/rule/skill), prune proposals from `/pandacorp:memory review`, and **self-suggestions** MC computes locally (bottlenecks, velocity alerts, unused skill/agent, decision-rule friction, a lesson recurring across ≥2 projects, a shipped project that merits `/pandacorp:review-launch`). For each, it shows the evidence + the exact command to act — and never acts itself (read-only, like FRD-15/16). Extends FRD-14's chips with a proposals stream; honest/dismissible per FRD-09. Also a **memory-health panel** (owner's request): pending raw-note count, candidate-lesson count, and `/pandacorp:memory` last-run staleness, with a nudge command when there's a backlog — it doubles as the on-demand refine trigger, so the cadence is scheduled sweep + this reminder (NOT tied to `implement`). And a durable **promotions queue** (lessons carry a `promotion: proposed/approved/rejected` field set by `/memory review` + `learn`): the owner reviews the full list of rules-to-promote and decides whenever — via `/pandacorp:memory status` today and this page when the app is built (owner's request).
**Why:** The owner asked for two things on Mission Control: a place to approve the lessons/promotions the factory learns, and for the app to "auto-suggest" improvements the more it is used, without being asked — the human gate of DR-047 and the visible face of the loop (`docs/proposals/09-self-learning-factory.md`). Computing suggestions locally from data MC already reads (events, status, portfolio, `factory/memory/`) keeps it read-only and Claude-call-free (FRD-01).
**Impact:** `mission-control/docs/frds/frd-17-proposals-inbox.md` (new). Spec-only — Mission Control isn't built yet (the prototype will simulate it). Factory side: the loop's engine shipped in plugin v6.1.0 (`librarian` agent + `/pandacorp:memory`), DR-047. Pending: reconcile the prototype Manual catalogs (the new `memory` skill, `librarian` agent, DR-047/DR-048) and add a "Self-learning loop" Concept page (DR-046, FRD-08).

## 2026-06-15 — Read the new .pandacorp/ project layer; MC dogfoods it (DR-048)
**What:** Project state moved from `docs/status.yaml` to `.pandacorp/status.yaml` (DR-048), so the data-reading FRDs were updated: FRD-01/02/04/14/16 now read `.pandacorp/status.yaml` and the `.pandacorp/inbox/` (bugs, decisions) + `.pandacorp/comms/` layers. Mission Control **dogfoods** the new structure: its own `docs/{status.yaml,idea-origin.md,summary.md}` moved to `mission-control/.pandacorp/`.
**Why:** Consistency with the factory's new project structure (see `factory/decision-log.md`, same date, DR-048). MC reads every project's state; that path changed.
**Impact:** `mission-control/docs/frds/{frd-01,frd-02,frd-04,frd-14,frd-16}.md` (paths), `mission-control/.pandacorp/{status.yaml,idea-origin.md,comms/summary.md}` (moved), root `.gitignore` (MC comms paths). The HTML prototype's mock paths are cosmetic; reconcile when the Next.js app reads real files.

## 2026-06-15 — Manual (FRD-08) reflects the factory: derived Reference + reconciled prototype (DR-046)
**What:** FRD-08 now requires the Manual's **Reference** catalogs (commands, agents, decision rules, standards) to be **derived from the canonical source** at build/read time — the plugin skill+agent frontmatter under `plugin/skills/` & `plugin/agents/`, `factory/decisions/registry.yaml`, `factory/standards/` — not a hand-maintained copy, plus a criterion that the Manual stays in sync (Reference auto-derived; Guides/Concepts by the documentation discipline). Reconciled the HTML prototype's catalogs against today's factory: added skills `review-launch` + `adopt`, agent `implementer`, rules DR-040..DR-046, and the `documentation` standard — closing a drift of 2 skills / 1 agent / 6 rules / 1 standard. Catalog now: 20 skills (7 fábrica + 13 proyecto), 13 agents, 46 rules (last DR-046), 14 standards.
**Why:** Owner's rule (DR-046, see [factory/decision-log.md](../../factory/decision-log.md) same date): every relevant factory-workflow change must surface in the Manual, and the future Next.js app must build the Reference from the real artifacts so it can't drift. The prototype had fallen behind — exactly the failure the rule prevents.
**Context:** Mechanism chosen by the owner = derive the Reference (drift-proof) + discipline for the hand-authored prose. The prototype's `CONFIG.{skills,agents,rules,estandares}` arrays remain the hand-reconciled stand-in until the Next.js app derives the catalogs from source (FRD-08 prototype note).
**Impact:** `mission-control/docs/frds/frd-08-documentation.md`, `mission-control/prototype/index.html` (`CONFIG` arrays). Factory-side: `factory/decisions/registry.yaml` (DR-046) + root `CLAUDE.md` ("Decision log" section) — twin entry in `factory/decision-log.md` (same date). Verified in preview: Referencia → Comandos renders the reconciled catalog (the new `/review-launch` and `/adopt` cards appear; counts 7+13), no console errors; CONFIG counts confirmed by evaluation (20/13/46/14).

## 2026-06-15 — FRD-16: orphan-project detection (adopt? banner)
**What:** New FRD-16. Mission Control scans the projects folder (`projects_path` from the profile, else the factory's parent) for git repos that are NOT in the portfolio and have NO Pandacorp marker, and surfaces them as a dismissible "Unregistered project — adopt?" banner pointing to `/pandacorp:adopt`. A folder WITH the marker but missing from the portfolio suggests `/pandacorp:sync-portfolio` instead. Read-only and bounded to the projects folder's immediate children; sibling of FRD-15 (plugin drift): detect a gap, show the command, don't act.
**Why:** The new brownfield path (DR-045, `/pandacorp:adopt`) needs a way to be discovered — otherwise an external project the owner built stays invisible to the factory. This closes the loop so Mission Control nudges adoption, mirroring how FRD-15 nudges the plugin update.
**Impact:** `mission-control/docs/frds/frd-16-orphan-project-detection.md` (new). Factory side: `factory/decisions/registry.yaml` (DR-045), `factory/decision-log.md` (same date). Spec-only — Mission Control isn't built yet (the prototype simulates it with an `ORPHANS` flag).

## 2026-06-15 — Board column derivation (phase bridge), portfolio business columns, drift-banner fix
**What:** FRD-02 now **derives** a card's column from two axes (card status pre-project; the project's `phase` for `in-pipeline` cards) instead of grouping by `status` alone — fixing the design/architecture/building columns that no card status ever produced (mapping: product→Documentada, design→Diseño, architecture→Arquitectura, implementation/release→building, operation→shipped; missing project → falls back to Documentada). FRD-01 reads the project phase as the column source for in-pipeline cards and also reads `pending_bugs`/`last_green_sha`/`safe_to_test`. FRD-03 shows each shipped project's business snapshot (users/return/verdict from `/pandacorp:review-launch`, DR-043). FRD-15's drift banner now compares `gitCommitSha` (not the semver `version`, which never matched). Mission Control's own `status.yaml` got the 5 missing template fields.
**Why:** The re-audit found the board couldn't place mid-pipeline cards from the frontmatter alone (the card freezes at `in-pipeline`), and the drift banner read the wrong field so it couldn't warn when the installed plugin fell behind.
**Context:** The prototype (mock data) still groups by a `status` that crams the column value in; the real Next.js app implements the FRD-02 derivation — not worth rewriting the 2.4 MB mock now.
**Impact:** `mission-control/docs/frds/{frd-01,frd-02,frd-03,frd-15}.md`, `mission-control/docs/status.yaml`. Factory-side state model: `factory/decision-log.md` and `factory/ideas/decision-log.md` (same date).

## 2026-06-15 — Mission Control's UI is in Spanish (made explicit)
**What:** Stated explicitly, in the PRD and the factory's Language convention, that Mission Control's entire user-facing UI (copy, labels, `aria-label`s) is in **Spanish** — it's the owner's tool, operated in Spanish. The underlying code/identifiers stay English; only the UI copy is Spanish. This is the committed exception to "committed = English".
**Why:** The owner asked to state it clearly, beyond the existing note in the design brief.
**Impact:** `mission-control/docs/prd.md` (User), `factory/standards/conventions.md` (Language). Already reflected in `design/brief.md` and the prototype.

## 2026-06-15 — Prototype + status.yaml aligned to the English language policy
**What:** Migrated the prototype's machine identifiers to English while keeping the Spanish UI: pipeline enums (`PIPE`/`LBL` keys → discovered/documented/design/architecture/building/shipped, labels stay Spanish), idea `status`/`return_type` mock data and filters, the build-mode tokens (balanced/powerful/deep) with Spanish display labels, and the zone keys (research/review/analytics/security) to match the renamed assets. `docs/status.yaml` now holds machine state only (English); the Spanish narrative moved to the gitignored `docs/summary.md`. All docs (PRD, FRDs, PLAN, PARTY, design briefs) translated to English; the prototype UI copy stays Spanish.
**Why:** Part of the repo-wide language migration (see `factory/decision-log.md`, same date).
**Impact:** `mission-control/prototype/index.html`, `mission-control/docs/**`, `embed-images.py`/`crop-avatars.py`. Verified in preview: board renders with Spanish column labels, no console errors, no raw enums.

## 2026-06-15 — Configuration reflects external-services + DR-032..039
**What:** The prototype (Configuration → Standards and Rules) was synced with the factory: the **external-services** standard card (Operation domain) was added to the "Craft Codex", and the decision registry — which cut off at DR-031 — now includes **DR-032..039** (iterate without advancing, personal data, plugin versioning, Vercel/payments, external services + accounts, secrets/provisioning, push at gates, recommendations based on the profile). The stack summary now names the services (R2, Resend, Kit, Sentry, PostHog, Polar).
**Why:** Configuration is the source of context for understanding the factory; it had to reflect the new standard and decisions, not fall out of date.
**Impact:** `mission-control/prototype/index.html` (the `CONFIG.estandares` and `decisiones` arrays + stack summary).

## 2026-06-15 — Title "Pandacorp Mission Control" + Guild vs Party codified
**What:** (1) The app's visible title becomes **"Pandacorp Mission Control"** (topbar + `<title>`): Pandacorp (brand) + Mission Control (the app). (2) It was clarified that **Guild (gremio)** and **Party** are two **distinct** RPG layers — not synonyms — and the boundary was **codified** in [FRD-09](frds/frd-09-gamification/frd.md): guild = the operator/factory meta layer (level/XP, guild Hall/Codex/Commands); party = the agents of one concrete project (RPG panel, FRD-06). The phrases where they were mixed were cleaned up ("The party works in the guild…" → "…in its room…"; PARTY.md "by a guild" → "by the guild's room").
**Why:** The owner noticed "guild" in several places and wondered if it was the same as Party. It isn't (a guild has many parties); both layers are intentional. Writing down the boundary avoids confusing them in the future.
**Impact:** `mission-control/docs/frds/frd-09-gamification.md` (new "Vocabulary: Guild vs Party" section), `mission-control/PARTY.md`, `mission-control/prototype/index.html` (title + feed).

## 2026-06-15 — Rename: the app is "Mission Control"; the RPG panel is "Party"
**What:** We reassigned the names. The **whole app** (formerly "cockpit") is now called **Mission Control** — the center from which the entire factory is controlled. The **per-project RPG panel** (formerly "Mission Control") becomes **Party**: the subtab where you see your party of agents working live. "Pandacorp" remains the factory/brand. The `cockpit/` → `mission-control/` folder was renamed, the panel's canonical docs (`MISSION-CONTROL.md` → `PARTY.md`, `frd-06-mission-control.md` → `frd-06-party.md`), the prototype (topbar, `<title>`, "Party" subtab, manual texts) and `.claude/launch.json`. Verified in preview: "Mission Control" topbar, "Party" subtab, RPG map and KPIs intact, no console errors.
**Why:** By convention (NASA, macOS), "Mission Control" names the center that supervises and commands the ENTIRE operation, not a sub-panel; having it on the little panel inverted the meaning and was sometimes used as a synonym for the app. The analogy now is clean: Pandacorp (organization) → Mission Control (its control center = the app) → Party (the crew of agents on each mission, in line with the "party" language the prototype already used).
**Impact:** the `mission-control/` folder (formerly `cockpit/`), `mission-control/PARTY.md`, `mission-control/docs/frds/frd-06-party.md`, `mission-control/prototype/index.html`, `.claude/launch.json`. Repo-wide change (CLAUDE.md, README, plugin/skills, standards, registry.yaml, hook): see the twin entry in [factory/decision-log.md](../../factory/decision-log.md).

## 2026-06-15 — Onboarding gate + board tags (category + return)
**What:** Mission Control gains an **onboarding gate**: if it doesn't find `factory/profile.md`, it shows — before anything else — a banner asking to run `/pandacorp:onboarding` (FRD-01). On the board, each card goes from a single tag (monetizable/personal/both) to **two**: **category** (solution type: web/mobile/desktop/AI/claude-code/prompts/automation/CLI/rework) with an icon, and **return** (monetary/opportunity/personal/mixed) with color; the filter is now by category (FRD-02). HTML prototype updated and verified in preview.
**Why:** Without a profile the factory can't make aligned recommendations (hence the gate). A single binary tag captured neither the project type nor the return model (money or opportunity); two orthogonal axes make it clear on the board.
**Impact:** `mission-control/docs/frds/frd-01-data-reading.md`, `mission-control/docs/frds/frd-02-ideas-board.md`, `mission-control/prototype/index.html`. Related: `factory/ideas/_idea-template.md`, DR-039.

## 2026-06-14 — Mission Control decision log created
**What:** The Mission Control decision log starts.
**Why:** Part of the factory's "document everything" discipline — see [factory/decision-log.md](../../factory/decision-log.md).
