# Decision Log — Factory

## 2026-12-04 — Supply synthetic owner state to the factory CI contract gate

The [factory engine workflow](../.github/workflows/factory-engine-tests.yml) seeds its clean runner with an [empty v2 ledger fixture](../.github/fixtures/gamification-ledger.json). The derived-drift check requires a ledger in a primary checkout, and the real ledger is gitignored under DR-033. The workflow refuses to overwrite an existing ledger and runs both contract checks with their ordinary validation.

The [recursive-delete convention](standards/conventions.md#rule--clean-up-after-yourself-conv-21) protects the active temporary root and its ancestors, excludes aliases of the home directory from the `TMPDIR` allowance and locates Claude scratch directories under the physical system `/tmp`. The hook checks those boundaries before granting path allowances. [Plugin decision log](../plugin/docs/decision-log.md)

## 2026-12-01 — Extend the extension visual recipe contract (BL-0348)

[DR-056](decisions/registry.yaml#L321) records query overrides and reviewed async prototype actions for Stack B Workers + MV3. The owner chose to maintain this capability in the canonical factory template so projects can adopt it through the shared overlay. [BL-0348](backlog/BL-0348-stack-b-visual-harness-cannot-render-query-style-prototype-routes.md) · [Plugin decision log](../plugin/docs/decision-log.md)

## 2026-11-30 — Stack B gains a canonical Workers + MV3 extension variant (BL-0339)

`factory/standards/stack.md` golden path B now names `plugin/templates/stack-b-workers-extension/`: a pnpm workspace with a Cloudflare Workers + Hono + D1/Drizzle API, a WXT + Preact Chrome MV3 extension and shared contracts, with a canonical, canary-proven gate harness (DR-059/DR-079). Built on first use for panda-libre per DR-105; the Node + Postgres `stack-b-hono` path stays provisional. Details in `plugin/docs/decision-log.md`. Plugin 11.2.0, overlay 9.11.0.

## 2026-11-26 — Harden every project against the shared free quotas (DR-166)

Owner-approved policy. On 2026-11-24 funko-tracker alone had used 1,810 of the account's 2,000 included GitHub Actions minutes. The account has $0 budgets, so at 100 % every workflow in every private repository (CI, crons, alerts, workflow deploys) stops until the monthly reset. In the same week its Neon project reached the CRIT egress band (~85 % of the 5 GB/month Free transfer). Routine development against Neon dev and ~21 MB per Vercel build were the drivers. The factory had no rule against either: the Stack A guide and the architecture skill asked for lint, typecheck, tests and E2E in CI on every PR/push, and development defaulted to the Neon dev branch.

[DR-166](decisions/registry.yaml) codifies seven universal rules and three threshold rules. The new [infra.md](standards/infra.md) section holds INFRA-11..16. CI on push/PR runs only fast static checks and heavy suites run on demand (U1–U4). Crons stay at the lowest cadence (U5). Development is local-first, with Neon dev only through an explicit command (U6). One account-wide Actions alert runs from this public repository (U7). Threshold rules cover manual deploys (T1), the per-project egress alert (T2) and the caching pattern (T3, LESSON-0728). [Observability](standards/observability.md) OBS-4 now reviews Neon egress and Actions minutes monthly.

Supersessions, completed in the same change: DR-140 / INFRA-1's "development uses the Neon dev branch" (infra.md, external-services.md, stack.md, Stack A/B/C guides, the external-services rule, the architecture template, environment delivery, the devops agent). DR-138 / INFRA-7 keeps push-to-main as the default but now allows the T1 owner-dispatched deploy of `origin/main`; `block-dangerous.sh` blocks an agent-run dispatch without `PANDACORP_OWNER_RELEASE_OK=1`. The CI framing in quality.md, performance.md, the web-security rule, the Stack A guide and architecture step 8 now matches U1–U4.

New projects get `plugin/templates/stack-a-nextjs/.github/workflows/ci.yml` at architecture. Upgrade never seeds, overwrites or commits a project's workflow; it reports a missing `ci.yml` or deviations through `check-ci-quota.mjs` as suggestions. The alert is `.github/workflows/actions-usage-alert.yml` with `plugin/scripts/actions-usage-alert.mjs`. It stays inert until the owner creates the `GH_BILLING_TOKEN` secret (steps in INFRA-14). Plugin 11.1.0, overlay 9.10.0.

## 2026-11-21 — Accept legitimate repeated parameterized titles by construction

The coordinator amended the identity contract after the second real Mission Control gate rejection. The [registry](decisions/registry.yaml) and [build orchestration](standards/build-orchestration.md) now require a shared full-name constructor plus deterministic declaration ordinals, rather than rejecting repeated names or a leaf whose ancestors supply the identity. NUL/undefined/truly empty identities still fail. Literal suffix titles cannot collide with generated ordinals. Reviewed exclusions/baselines use the same exact suffixed ids. A real 5547-test report, including multiline names, duplicate titles and an empty leaf, is replayed through inventory, class proof, policy and baseline before close-out.

## 2026-11-21 — Preserve multiline reporter identities without weakening validation

The real Mission Control queue gate found four valid multiline parameterized test names. [Build orchestration](standards/build-orchestration.md) now defines the shared reversible encoding and explicit format markers across policy, exclusion matching, budget baselines and the flaky ledger. Marked ids are validated rather than re-escaped; legacy raw data and signatures remain readable without mutation. Literal backslash+n remains distinct from a newline, and NUL/empty/undefined still fail. Managed Mission Control copies/status are updated under the coordinator's explicit authorization; no test names, owner evidence or queue policy are weakened.

## 2026-11-21 — Keep original test-runner failure identity after phase-3 policy checks

The [build orchestration contract](standards/build-orchestration.md) now makes the existing exit-code precedence explicit. Phase-3 policy evaluation must not replace an already-red test runner's exit with 1; policy-only failures still use 1. The database-clean regression keeps its original expected 9 and now checks both runners and full/scoped gates. This is a production template correction, not a changed acceptance contract.

## 2026-11-21 — Keep the scoped no-related-tests contract alongside exclusion policy

The [build orchestration contract](standards/build-orchestration.md) now states the narrow zero-test exception already intended by --passWithNoTests. Exclusion policy must not turn a valid scoped iteration red. The gate explicitly authorizes only green partial --files/--tests Vitest runs; coherent empty reporters and runner proof are mandatory. Full certification continues to reject zero inventory. The regression covers both empty and populated exclusion lists and keeps red/full/incoherent cases negative.

## 2026-11-21 — Pin owner trust outside evaluated branches and repair gate migration

Independent review found branch-local keys and mode 0600 did not separate an agent from signing authority. The coordinator selected committed factory-main trust plus a macOS login Keychain human-presence prompt, with same-user/runtime/ACL compromise documented as residual risk. The [registry](decisions/registry.yaml), [build orchestration](standards/build-orchestration.md), quality and managed instructions now require that design. Reporter inventory validation precedes exclusions/timing sums; legitimate declared skips remain valid. A legacy budget captures green-full timings before a reviewed schemaVersion 1 commit. Owner bootstrap is documented only; no owner key, project copy, commit or Keychain item is created here.

## 2026-11-21 — Amend DR-158/159 for proposal 43 decisions 5B and 6C

DR-165 phase 3 implements only the owner-selected scope: signed owner-only exclusions for internal Mission Control and a budget on summed added-test time. Browser gates remain blocking. The [registry](decisions/registry.yaml), [build orchestration](standards/build-orchestration.md) and [quality](standards/quality.md) now define exact reporter identities, reviewed trust anchors, <=14-day expiry, nightly full observations without certification and reviewed green-full baseline refreshes. Default proposal is 30 s each: max(30 s, 2% stage) for all supplied Mission Control/funko timings. Signature/TTY evidence is explicitly limited by shared key/review privileges. Plugin 10.19.0, overlay 9.9.0; no project overlay is edited.

## 2026-11-21 - Reject invalid Git-directory provenance before bootstrap renewal

[Build orchestration](standards/build-orchestration.md) now makes the complete manifest trust
boundary explicit, including the real Git directory. Both bootstrap ownership and retention
checks align with cleanup; a rejected proof cannot become deletion authority through rebootstrap.
The standalone overlay remains self-contained, without a new factory-module dependency.
[Plugin history](../plugin/docs/decision-log.md) records the two-mode regression and narrow fix.

## 2026-11-21 - Bind private-port cleanup to exact bootstrap provenance

[Build orchestration](standards/build-orchestration.md) documents the narrow generated-port
exception needed after integrating proposal 43 phases 1/2. The new ignored port is reclaimable only
when external bootstrap identity and content hash still match; inventory and removal use the same
predicate. Other protected state, missing proof and owner edits retain the worktree. Port-only
preparation preserves valid sibling evidence without blessing changed/unproven ports.
[Plugin history](../plugin/docs/decision-log.md) explains the deliberate legacy test updates and
the unchanged required-record, hidden-edit and cleanup safety protections.

## 2026-11-21 - Prepare legacy private ports before certification

[Build orchestration](standards/build-orchestration.md) now requires the queue to materialize a
legacy worktree's private port before its start fingerprint. Bootstrap's narrow port-only mode
skips unrelated preparation, retains existing valid ports and leaves unchanged bytes/mtime alone.
The port remains fingerprinted, preserving fail-closed handling of real input changes. Independent
review's exit-21 regression is reproduced and covered through real queue/verify/stamp execution;
[plugin history](../plugin/docs/decision-log.md) records the implementation and synthetic tests.

## 2026-11-21 - Amend DR-158 for reviewed per-worker browser fixtures

[DR-158](decisions/registry.yaml), [quality](standards/quality.md) and
[build orchestration](standards/build-orchestration.md) now permit isolated fixture writers to run
alongside read-only projects, each worker owning a fresh root/server from one build. Visual and
canonical writers remain serial. Mission Control admits only proposal 43 wave 1; wave 2 waits for
three green runs. Bootstrap private ports move to ignored state, lane precedence is restored and
the queue explicitly retains committed-origin identity. [Manual](../mission-control/src/app/manual/manualPages.tsx)
and [reviewed inventory](../mission-control/docs/reviews/e2e-platform-inventory.md) reflect the new
operable surface; [plugin history](../plugin/docs/decision-log.md) records its machinery/tests.

## 2026-11-21 - Reconcile full-corpus fixtures with the phase-1 contract

[Build orchestration](standards/build-orchestration.md) explicitly requires the stamp helper
alongside the real queue, including integration fixtures. The E2E setup omitted it and
therefore repeatedly entered G3 repair on exit 11. Installer tests also expected release
order alone to bypass proof, which phase 1 deliberately removed under DR-165/DR-153.
[Plugin history](../plugin/docs/decision-log.md) records the corrected fixtures and stronger
negative/audit assertions. Plugin **10.18.3**, overlay unchanged **9.7.2**; policy and
production guards remain unchanged.

## 2026-11-21 - Preserve attended publication across project path aliases

[The CLI contract](../plugin/docs/build-engine-cli.md) now defines same-project receipt
identity by physical path, so a successful foreground publication is adopted when CLI and
Git use different symlink aliases. Distinct project receipts remain invalid. DR-165 tracks
plugin **10.18.2** / overlay **9.7.2**; explicit per-landing order is unchanged.
Upgrade regressions additionally prove the existing helper inventory, nested allowlist and
executable repair for all five gate scripts, including equal-content upgrades.

## 2026-11-21 - Close phase-1 independent review under DR-165

[Build orchestration](standards/build-orchestration.md), [BUILD-13](standards/build-engine.md)
and the [CLI](../plugin/docs/build-engine-cli.md) enforce attended production publication:
orders obtained at work start never enter detached jobs; the foreground queue publishes and
fenced land adopts the exact successful receipt. Active pre-push proof needs original process
identity and attempt-owned lock evidence. Exit 21 preserves certification, runtime reports no
longer block legacy main, and upgrade conformance includes executable mode before gates.
[Plugin history](../plugin/docs/decision-log.md) records the five RED/GREEN regressions in
**10.18.1** / overlay **9.7.1**. DR-138 explicit per-landing authorization remains unchanged.


## 2026-11-21 - Ship proposal 43 phase 1 under DR-165

[Build orchestration](standards/build-orchestration.md) and the [registry](decisions/registry.yaml)
now activate DR-141 queue-owned batch evidence, DR-146 required record/current completion
states, and DR-153 exact-commit pre-push proof. Commit → queue is the landing recipe;
plain verify is diagnosis, and launched projects ask for the explicit landing order at work start.
The [plugin history](../plugin/docs/decision-log.md) records **10.18.0** / overlay **9.7.0**,
JSON test outcomes, flaky suspects without exclusions, diagnosis and load classification.
The Manual reflects the same state vocabulary. Project copies are untouched; Mission Control
must commit its declared run outputs before this overlay is applied. Phases 2/3 remain pending.

Launched pre-push hooks now require proof for the exact pushed commit: a queue-log ff event for that sha from a live unfinished attempt or one that ended 0/13; otherwise the owner bypass PANDACORP_OWNER_UNGATED_PUSH=1, logged with commit, time and reason. A transferred stamp checked in the main checkout (memo proof 2) did NOT match in tests (own node_modules metadata, e2e/.env* inputs and Git's hook PATH/GIT_EXEC_PATH differ), so proof 2 is diagnosis only.


## 2026-11-21 - Retain phase 0.5 admission and retry guarantees across contention

[Build orchestration](standards/build-orchestration.md) clarifies that inherited-slot validation
uses the admission deadline and retains environment exit 16 through the queue. Per-SHA bootstrap
consumption and exhaustion survive intermediate land outcomes in state and journal; only a new
repair commit renews the budget. [Plugin history](../plugin/docs/decision-log.md) records the
two regression fixes in **10.17.0** / overlay **9.6.2** under DR-165.

## 2026-11-20 - Repair phase 0.5 after independent review (DR-165)

[Build orchestration](standards/build-orchestration.md) now specifies crash-safe FIFO publication,
a shared initialized-directory mutex around every host-slot mutation, target-versus-installed
lock identity rather than rebase-only detection, durable per-code-tip retry exhaustion, and a
bounded confirmation read after push timeout. [Plugin history](../plugin/docs/decision-log.md)
records five red-to-green regressions and the journal/schema bridge. Version **10.17.0** /
overlay **9.6.1** preserve existing production and baseline gates; changes are template-first.

## 2026-11-20 - Ship proposal 43 phase 0.5 under DR-165

[Build orchestration](standards/build-orchestration.md) and the
[registry](decisions/registry.yaml) enact DR-096's owned FIFO lock, dependency-only post-rebase
preparation, exits 16/17, immutable landing/push SHA and locked direct-main writers.
DR-146 gains explainable stamp groups/controls/base, one inherited host slot with closed
admission, and declared run-output cleanup/exclusion including empty fixture directories.
Full-scope missing visual baselines are now red (DR-056/080); light/since keep feature-gate
blessing with provenance. The [plugin log](../plugin/docs/decision-log.md) records the machinery
and regression coverage at plugin **10.17.0** / overlay **9.6.0**. This removes the measured
ownership/environment/certification hazards without altering DR-138. Phase 1's required
record, status and pre-push changes remain pending; Mission Control adoption is separate.

## 2026-11-20 - Spend both subscriptions evenly (DR-162 amended)

[DR-162](decisions/registry.yaml) and [BUILD-11](standards/build-engine.md) now rank fitting
capacity cells by spend pace toward each window's reset instead of "healthy > unknown > high with
preference as tie-break", which let the preferred account take nearly all work below 85% while the
other subscription expired unused. The owner delegated the design and asked that the standalone
orchestrate skill stay fully independent of the factory: both carry the same algorithm as separate
copies. Implementation and tests live in the [plugin log](../plugin/docs/decision-log.md).

## 2026-11-20 - Correct phase 0 evidence and the phase 0.5 baseline

The independent review of [proposal 43](../docs/proposals/43-done-means-queue-green.md)
found signal exits reported as success, stale report provenance, mutable overlapping episodes
and incomplete event validation. The [plugin log](../plugin/docs/decision-log.md) records
the fixes and regression coverage. [DR-165](decisions/registry.yaml) now records the owner's
explicit override: the n=22 transcript baseline plus accumulated queue events is sufficient;
phase 0.5 does not wait a week. The memo's section 12 records that override without rewriting
its original section 8 rollout table.

## 2026-11-20 - Adopt proposal 43 and ship measurement only (DR-165)

[DR-165](decisions/registry.yaml) records the owner's 2026-11-20 decisions
1A, 2A, 3A, 4A, 5B and 6C, their declared policy amendments and phased rollout.
Only phase 0 ships: a shared project queue log, immutable per-attempt gate reports
and Q/R done-to-main metrics. [The plugin log](../plugin/docs/decision-log.md)
links implementation and regression coverage. Existing gates and DR-138 remain unchanged;
the owner explicitly allows phase 0.5 without a waiting period, using the transcript
baseline (n=22 since 13 Nov, `docs/proposals/43-evidence/out/v3counts.py`) plus the new queue log.

## 2026-11-17 - Bound exclusions and independently review oracle repairs

[BUILD-16](standards/build-engine.md) clarifies the second independent rescue review:
repairs require their own assertion-equivalence review before integration/landing,
exclusion conflicts have a finite recovery and non-landable completion-with-gaps fallback,
and repeated fault identity excludes changing diagnostics while counting interleaved repeats.
The implementation and regression evidence live in the [plugin log](../plugin/docs/decision-log.md).

## 2026-11-17 - Close rescue review gaps

[BUILD-16](standards/build-engine.md) now requires product-diff exclusion before landing
survivors, bounded global rescue and worker reads, compatible fenced legacy reports,
authorization cleanup and a G3 closure for standalone oracle repair. Independent R1 probes
P1-P7 are permanent regression tests; temporary path ownership also tracks interpolated uses.

## 2026-11-17 - Adopt the approved supervised rescue rule (DR-164)

[Registry DR-164](decisions/registry.yaml) and [BUILD-16](standards/build-engine.md) replace
technical stops with one supervised rescue per unit. Failed rescue preserves progress,
continues independent work and finishes with explicit gaps. Independent review, green
verify, protected oracles and the four actual human gates remain mandatory. The owner's
instruction authorizes this policy and the corresponding plugin implementation.

## 2026-11-17 — Causal build recovery preserves work and independent oracles

[Build engine](standards/build-engine.md) now documents independent protected-test repair, exact-commit gate
re-ingestion, closure waiting, causal doubt identity, launcher-owned report credentials and physical SWC caches.
These repair the funko-tracker incident without changing capacity policy or builder authority. Details and tests:
[plugin decision](../plugin/docs/decision-log.md#2026-11-17--finish-causal-recovery-after-disputes-and-human-gates).

## 2026-11-16 — Clarify chained scope repair and protected dispute boundaries (BL-0329)

[BUILD-15](standards/build-engine.md) and CLI §3.14c now explain literal Next paths, one selected WO in a
multi-WO unit, and ordinary-artifact integration before a mixed protected dispute. The protected oracle/hash
boundary remains enforced after a doubt decision. This repairs BL-0327's implementation without adding a
policy default. Plugin 10.13.8; source project and factory Git metadata remain untouched.

## 2026-11-16 — Define owner-approved blocked scope repair (BL-0327)

[BUILD-15](standards/build-engine.md) now distinguishes artifact ownership gaps from missing infrastructure.
An owner-approved architect docs repair may add concrete artifacts/dependencies to its blocked claimed WO;
the engine validates and integrates it before re-admitting the same preserved execution. Protected hashes take
the existing dispute path. This fixes a missing implementation path within existing scope/owner/fencing policy,
without changing defaults or adding a registry decision. Plugin 10.13.6, CLI §3.14c and build-v2 scope fixtures
carry the behavior and exact incident commands. The original incident project remains read-only.

## 2026-11-16 — Post-launch loop sweep (`pandacorp-review-launch`): funko-tracker's portfolio phase was stale

Routine `pandacorp-review-launch` found `factory/portfolio.md`'s Funko Tracker row still showing
`Fase: product` (last synced 2026-10-12) while the project's own `.pandacorp/status.yaml`
(source of truth, rule 5) says `phase: release` since before 2026-10-26. Ran its first
`/pandacorp:review-launch` pass anyway (precondition met via status.yaml): telemetry exists
(PostHog Cloud US project 718854, cookieless) but no PostHog MCP is connected this session, and
no recorded date of the kill-signal-triggering "public launch to @pandadcollector's audience" was
found (only continuous production deploys at `https://funko.pandatrack.app`) — verdict `hold`,
too early / no data, recorded in the portfolio's Veredicto cell. personal-page-v2 got its routine
re-check (`hold`, unchanged, still no PostHog MCP). Mission Control stays out of scope (internal
tool). Why this matters: the Fase column drift means `/pandacorp:sync-portfolio` hasn't run
against funko-tracker in weeks — flagged in the portfolio cell for the owner, not fixed here
(that column belongs to sync-portfolio, not review-launch).

## 2026-11-15 — Preserve risk and complexity floors in lightweight design recovery (P9 N2)

Independent review showed that queued UI recovery dropped risk metadata and could select Sol high
for critical work. Repairs now inherit the maximum unit/WO zone and complexity and combined risk
rules. Legacy queued repairs are raised before allocation; lower-floor active repairs cannot be
reused as the higher-floor prerequisite. Canonical: [BUILD-10](standards/build-engine.md),
planner/units.mjs and the CLI contract. Permanent visual-source tests verify effective Astra high
routing, unit/WO precedence and legacy recovery. Plugin PATCH 10.13.3.

## 2026-11-15 — Preserve binary visual identity and repair queued UI prerequisites (P9-2)

Independent re-verification found that UTF-8 comparison could accept a changed binary mock and
that already queued UI builders could lose their source without designer recovery. The handoff
now compares raw Git blob identities. Admission planning also repairs queued build/patch visual
prerequisites, journals the dependency before dispatch and leaves independent work eligible.
Canonical: [BUILD-8](standards/build-engine.md) and the plugin runtime/CLI contract. Permanent
visual-source regressions cover colliding UTF-8 BMPs, queued builds/patches and journal replay.

## 2026-11-14 — Correct incremental visual-source hand-off and independence (P9 H1–H4)

Independent review reproduced missing standalone deltas, divergent planner/brief evidence, FRD-only
UI escaping design and card-wide visual dependencies holding backend. Clarified DR-163 without a new
owner decision: the conversation commits standalone documentation before a run, whose start pins and
validates that source; design does not commit. PM then architect plan WOs before per-UI designer
prerequisites. Explicit WO UI overrides current FRD UI, then artifacts; card UI is never unit UI.
One checked resolver feeds planner and brief. Canonical: [BUILD-8](standards/build-engine.md),
[design](standards/design.md), [documentation](standards/documentation.md), registry DR-163 and guide.
Plugin PATCH 10.13.1; overlay 9.4.1. Permanent P9 probes cover the four regressions and source checkout bounds.

## 2026-11-14 — Conversation routing and incremental design (DR-163)

The owner chose refined option B: the conversation routes independent skills and honors an explicit
request to work directly without Pandacorp. Existing agreed design is implemented faithfully; delegated
small UI work receives a reversible agent-owned lightweight delta; changes without UI build directly.
Full design gates remain for initial design and major redesigns. Updated constitution principle 5,
[design standard](standards/design.md), BUILD-8, documentation rules and [registry](decisions/registry.yaml).
The run prepares documentation through PM, optional designer and architect specialists, with a bounded
report-compatible WO reopening contract. Project guide/rules propagate via overlay 9.4.0; plugin 10.13.0.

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
share the author projection, including historical nullable effort. Canonical policy: [BUILD-10](standards/build-engine.md),
[capacity contract](../plugin/docs/capacity.md), work-order template and architecture/work-orders skills. The Manual guide
reflects the same flow. Priors add Sonnet high and top-xhigh cells; plugin minor version 10.12.0.

## 2026-11-14 — DR-162 clarification: stale bounds and health before preference

Clarified [BUILD-11](standards/build-engine.md) and existing [DR-162](decisions/registry.yaml): valid
future-reset old observations remain known as `stale`, with +5 pp margin (+10 pp after 24h). New work
orders healthy > unknown > high >=85% > exhausted before role preference; both high use lower adjusted
worst-window usage. This fixes the live Claude 95% / stale Codex 39% misallocation. Renewal still needs
a fresh post-reset observation; risk floors, pins, overrides and reserves retain their safeguards.

## 2026-11-14 — Capacity policy references and native relay boundaries

Crash recovery adopts a gated continuation runner under a recoverable mutex; capacity-parked reviews wake; native executions retain their capable coordinator atomically at transfer; audits require real reports and critical risk. Updated [capacity documentation](../../plugin/docs/capacity.md), CLI/role instructions, BUILD-10/11/14 references and the Manual to remove executable threshold, probe and N7 rules. Generator --check is read-only. No production/model qualification is implied.

## 2026-11-14 — Capacity review: restore safeguards and complete DR-162 supersession

Restored probes/tests-first/hash/worker/session safeguards from bc923770 while retaining only DR-162 routing. Updated BUILD-12/14, constants, verification and registry DR-151/152/153/161; quota is never an owner question or a reason to migrate current work. Canonical: [build-engine.md](standards/build-engine.md), [registry.yaml](decisions/registry.yaml).

## 2026-11-14 — DR-162 phase 3: automatic continuation and option B

Extended DR-162 and BUILD-11/12: retain the exact suspended execution; use fresh reset observations and one fenced wake generation; record reversible technical assumptions with reversal instructions. Canonical: [build-engine.md](standards/build-engine.md), [registry.yaml](decisions/registry.yaml). Protected operation gates and model risk floors remain. Fake-provider verification does not qualify real provider resets.

## 2026-11-14 — Never-stop account capacity (DR-162)

The owner replaced threshold/conserve vetoes with per-task shared capacity fallback. BUILD-10/11 now preserve risk floors and fresh-context review, and DR-152 points to DR-162. Account state and pause resumeAt are shared/persisted; automatic wake and reservations remain later phases. Canonical: standards/build-engine.md, decisions/registry.yaml and ../plugin/docs/capacity.md.

## 2026-11-13 — DR-161 covers out-of-quota reviews (BL-0321)

**What:** below 15 % left includes a company at or above 90 %: reviews stay in the author's company with another model,
never park, never a deferred cross-company re-review. Also fixed: review-reopen patches never reached G2 again.

**Why:** the owner's option A says "less than 15 % left"; the first implementation stopped at 90 %. Canonical: DR-161,
[build-engine.md](standards/build-engine.md) BUILD-10.

## 2026-11-13 — Quota conserve below 15 % left (DR-161)

**What:** a company with less than 15 % of its quota left is not used for cross-company reviews, deferred re-reviews or
the audit; reviews stay in the author's company with a different model, landing never waits for them.

**Why:** owner decision, option A of the decision card ("si, vamos por la opcion A"). Canonical:
[build-engine.md](standards/build-engine.md) BUILD-10/11; registry DR-161; BL-0320.

## 2026-11-13 — Docs-only G3 reds and owned G2 leftovers (BL-0316)

**What:** BUILD-15 adds the docs-only G3 rule (retry once, then env-infra hand-back, no patch) and DR-157's predicate
accepts generated ignored files only in a proven-owned detached G2 snapshot.

**Why:** owner-approved engine fixes after funko-tracker run `br-2026-11-13-02`. Canonical:
[build-engine.md](standards/build-engine.md) BUILD-15.

## 2026-11-13 — PostHog organization per app under the shared login (DR-160)

**What:** DR-160 supersedes the PostHog restriction in DR-036/134: one app-named organization per app under the existing shared login, free/no card, one project, region chosen at creation, app-specific keys and recorded native IDs. Other providers retain the account-proliferation prohibition. The catalog records official limits/sources checked 2026-11-13. Independent review also aligned the EXT-1 rule-registry row and architecture decision-round defaults with the PostHog exception while retaining the prohibition for other providers.

**Why:** owner-stated decision treats each app as a separate company. The owner consciously accepts Terms §2.1(d) risk; any PostHog notice/email/alert triggers reevaluation. Fallback needs owner approval: one organization, card and $0 billing limits, one project/app (6 on pay-as-you-go; Boost USD 250/month unlimited). No automatic migration or paid activation. Canonical: [DR-160](decisions/registry.yaml), [catalog](services/catalog.yaml), [standard](standards/external-services.md). Plugin 10.4.0, overlay 9.3.0.

## 2026-11-13 — The coordinator lifts env-infra hand-backs; docs units may amend DESIGN.md (BL-0312/0314)

**What:** BUILD-15 gains env-infra re-admission: after fixing the environment the coordinator runs
`unblock` (or `start --resume --unblock` for an ended run) and the unit resumes at the same attempt with its
preserved work; every other hand-back cause stays the owner's. The BUILD docs allowlist adds root `DESIGN.md`.
DR-151 notes the rule.

**Why:** owner-approved option B after funko-tracker run `br-2026-11-13-01` lost a finished docs unit to a
sandbox that could not reach the test Postgres. Canonical: [build-engine.md](standards/build-engine.md) BUILD-15,
[DR-151](decisions/registry.yaml).

## 2026-11-13 — Keep gate speed durable as suites grow (DUR, DR-159)

**What:** Stack A warns with unclassified parallel/serial and mobile spec paths,
without weakening serial/both-platform fallback. Explicit serial reasons and reviewer
checks accompany test changes. A shared managed Vitest helper supplies Node/explicit-DOM
projects, DOM-only setup, validated worker override and unchanged isolation/seed/order;
project configs remain owned by projects. Full reports optionally warn against reviewed
stage budgets, never auto-raising baselines. Plugin **10.2.0**, overlay **9.2.0**.

**Why:** safe defaults concealed inventory decay and project-local Vitest optimizations
had no upgrade path. Real-runner tests also prevent inherited include/globalSetup array
merges from duplicating tests/setup; the managed helper participates in stamp inputs.
Canonical: [quality](standards/quality.md), [orchestration](standards/build-orchestration.md), [Stack A recipe](../plugin/templates/stack-a-nextjs/STACK.md), and [DR-159](decisions/registry.yaml).

## 2026-11-13 — Run every diagnostic browser phase after failures (VB)

**What:** Stack A combined `--no-bail` uses one global worker and no success dependencies,
so a red safe project cannot suppress serial desktop/mobile. Certification keeps its three-worker
safe tier, ordered dependencies and maxFailures=1. One build/start/invocation and red exit remain.
Plugin **10.1.2**, overlay **9.1.2**; Mission Control's installed config matches the template.

**Why:** the actual Playwright scheduler skips dependents after a failed project even when
maxFailures=0: the observed diagnostic run passed 461 / failed 4 and omitted 425. A real-scheduler
regression reproduces that failure and verifies continuation after parallel and desktop failure,
serial isolation and certificate fail-fast without starting browsers/servers. Chained teardown
projects form an ordering cycle in the installed scheduler, so diagnostics deliberately trade
speed for complete isolated evidence. Canonical: [quality](standards/quality.md),
[orchestration](standards/build-orchestration.md), [DR-158](decisions/registry.yaml).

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

Canonical: [DR-158](decisions/registry.yaml), [quality](standards/quality.md).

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

Canonical: [DR-158](decisions/registry.yaml), [quality](standards/quality.md), [orchestration](standards/build-orchestration.md).

**Why:** owner-selected research option B preserves final coverage while removing redundant
work and avoidable failures. Browser time savings are hypotheses until an unrestricted
benchmark measures the same tree/fixtures/host; retries and baseline updates are not acceptance.

## 2026-11-12 — Day 1: one CLI, canonical instructions, adaptive resources and safe teardown (DR-150/154..157)

**What:** [registry.yaml](decisions/registry.yaml) makes plugin **10.0.0** / overlay **9.0.0** effective now.
[DR-150](decisions/registry.yaml) points all product builds to implement and the shared CLI; [DR-154](decisions/registry.yaml)
records deletion/recovery via tag `archive/engine-dynamic-workflows-v9.157.0` at `1477e9a5`, no archive folder,
reactivation script or BREAKPOINTS. The previous public change door is removed; the queue remains a durable card
format and Mission Control reader, never an automatic drain. Capture is a draft plus `card check`. The factory backlog
workflow stays separate. [Plugin release record](../plugin/docs/decision-log.md) consolidates the complete PLAN-E2 worker
handoffs, including DOC/DFIX/FIX2, their canonical changes and regression-test references.

**Why:** owner decision 10 requests Day 1 before the first real implement; decisions 3/11 reject fixed conservative
concurrency in favor of measured adaptation; the new disk requirement makes immediate safe reclamation part of build
completion. Decisions 4/12 require attempts to count only build/patch and repair only the red checks. Decisions 7/9
permit nested Mission Control builds and delegate the single-instruction-source choice. These amend the earlier
opt-in staging and archive plan; they do not alter production, spending, external communication or owner-data gates.

- **DR-155 / DEC-13 (AG/AGFIX, E04):** [AGENTS.md](../AGENTS.md) is the single instruction source, including
  Claude Code details; CLAUDE.md is the one-line import shim. Explicit read lists work in runtimes without import
  expansion. Upgrade migrates project text losslessly, preserves Markdown/literals, refuses unreconciled local
  instructions and keeps gate scope active for shim-only projects. [Portability Maintenance](standards/agent-portability.md)
  owns the one-source map and generated mirrors/manifests/registrations.
- **DR-156 / DEC-15/18 (ADM):** [BUILD-9](standards/build-engine.md) replaces DEC-1 pause/veto with steps
  1/2/3/5/8, default 5, critical/malformed signal step 1, measured down/up thresholds and sustained evidence before 8.
  Heavy jobs retain RAM/host-slot checks; quota, disk and human gates still stop unsafe work. Bounded samples and
  one host-local performance journal record per run guide later starts; machine identity/specifications belong only
  in the gitignored Spanish personal profile. No absolute machine data is committed as policy.
- **DR-157 / DR-145 / CONV-21 (DSWEEP/2, DBOOT, DENG/2, DFIX, FIX2):** [BUILD-5](standards/build-orchestration.md)
  and [BUILD-15](standards/build-engine.md) distinguish durable evidence/branch refs from disposable checkout copies.
  Reclaim eligible copies at landing/retry/close, never protected parent state, dirty/hidden owner edits, locked,
  deployed or in-use checkouts. Unknown worker termination evidence retains its copy. Shared ownership proves
  run/branch/exact path and detached G2 pin ancestry. gc/archive reserve the lease mutex through moves; terminal
  cleanup reserves through post-release writes and revalidates run/epoch. waiting_gate/suspended runs remain protected.
  Identity-bound bootstrap hashes justify only known hidden differences; owner edits invalidate provenance.
  New worktrees must leave 15 GiB after 1.5 GiB reserve; shell bootstrap floor is 15360 + 1500 MiB.
  Exit 4 / G2 76 is wait/disk, not a patch/code failure. Sparse docs is build/patch/tests only with full fallback;
  dependencies use shared-store clones and offline/frozen-first installation, never symlinks. G3 releases the heavy
  slot before clearing generated output on green/red. Cleanup never deletes branches or non-worktree run evidence.
- **N16 / decision 12 (PATCH/2/3):** [DR-073 and BUILD-15](standards/build-engine.md) replace reopen_count,
  revert/rebuild and model-budget ladders. Only build/attributed patch executions charge WOs. Selective G2/G3
  evidence is fenced, healthy WOs remain settled and re-review covers the patch diff. Unattributed patches have
  a separate three-execution budget, bounded allowlist and no healthy WO reopening/charge. Fallback blockers,
  bullet-path parsing, nullable-FRD reviews and G3 phase handling are reconciled.
- **N17 / DEC-14/16:** [DR-103](decisions/registry.yaml) now distinguishes standalone factory backlog filing from
  an untracked nested/factory-root engine-failure draft surfaced in summary.need_from_owner. Tracked questions and
  answers are mirrored to untracked decisions.pending.md, visible to main-checkout readers without a tracked write.
- **Decision 6 / FIX-MUTEX3:** [DR-150/153](decisions/registry.yaml) retains the no-mixed-plugin-versions rule as
  documentation only. Lock liveness uses PID plus process start time; live holders are never reclaimed by age.
  Owner-record hash tombs replace inode-only tombs; legacy ownerless locks alone retain age/inode fallback.
- **NOTA-1 / decision 8 (E05/E04b):** [DR-152](decisions/registry.yaml) and the commented risk-paths example keep
  project-specific floor additions subject to owner confirmation on upgrade; r1 cannot be lowered, R4–R10 stay retired.
- **E07/E08/DOC/HOOKTEST:** standards, constitution sections 14/23, runtime portability, CLI documentation and
  verification guidance reflect the same executor. The [rule registry](standards/rule-registry.md) names current
  enforcement/tests, strict-whitelist deletes and provenance-based cleanup. Hook fixtures no longer depend on real
  TMPDIR. Deterministic [retirement checking](../plugin/scripts/check-engine-retirement.mjs) replaces basename greps,
  retaining raw matches and validating narrow fixture/manifest exceptions rather than hiding live references.
- **MCD and all MC handoffs:** [Day 1 contract](../mission-control/docs/product/build-engine-v2.md), PRD/architecture
  and FRD-02/03/04/05/06/08/11/12/18/21/24 replace power modes with build/resume/FRD-or-card commands. The shared
  reader/panel distinguishes fresh lease/run/admission progress from landed state, shows parked questions/local
  drafts, branch visibility and host performance history, and separates monotonic telemetry from state changes.
  The full authored Manual and derived catalogs reflect CLI operation/current roster and retain the card reader.
  Guide corrections follow FRD-08 AC-08-021 and FRD-02 AC-02-017. This satisfies the operable-surface cascade of DR-046.

**Supersession map:** DR-013/020/069/142 lose their former vehicle/queue-entry authority;
DR-014/070/123/124/125/126/132 lose fixed modes, projected caps and old scheduling options;
DR-015/016/060/065/072/073/086/097/106/107/108/117/118/122 take BUILD-7..15 review, failure and write boundaries.
DR-023/031/050/056/057/063/066/067/068/113/133 align pin publication, document truth,
fidelity/readiness, phase-aware Stop enforcement, liveness and runtime continuation.
DR-007/034/040/044/085/103/145/147 align cleanup authorization, metadata source, landing, public routing,
nested drafts and card reconciliation. Historical research and earlier contracts remain in the dated logs and the
pre-retirement registry at `1477e9a5`; no active default orders the deleted vehicle. Frontmatter remains atomic truth,
production authorization remains DR-138 and only merge-queue reaches main.

**Verification boundary:** the generated projections and deterministic gates must pass before landing. Fixture tests
and a read-only dashboard do not prove live relay survival, sleep, notifications or the first-minute owner interaction.
Project upgrades U1/U2/U3 and the first real implement remain rollout steps after merge; no real profile, home,
production checkout or project overlay is changed by this integration. CI keeps current suites, checks retirement
against the pinned pre-Day-1 tree and preserves its raw evidence.

## 2026-11-12 — Clean up after yourself (CONV-21) and a delete gate that tells named paths from broad ones

**What:** new rule [CONV-21](standards/conventions.md): when a task closes the agent removes the git worktrees and the scratch/research/temp files it created, without asking the owner to run commands (never another session's live or locked worktree, uncommitted work or the protected state layer). `block-dangerous.sh` gets a NARROW allow exception, fail-closed (an independent review rejected a first parser rewrite: here-strings, comment apostrophes and wrappers hid commands from every gate): all gates read the raw command text as before; only a `cat > FILE <<'WORD'` heredoc with nothing after its terminator, or a command made solely of simple `rm` invocations with literal operands (optionally after `cd /abs`), is lifted out of the delete rules, and a clean parse of a broad literal (`/tmp`, `/Users`, a system path) is blocked outright; anything unparsed keeps the old blocking behaviour. Operative copies in `AGENTS.md.tpl` and root `AGENTS.md`; rule-registry row; plugin 9.157.0 (unreleased, no new bump).
**Why:** owner request 2026-11-12 (owner-stated): the gate blocked `rm -rf "$S/exp1" "$S/exp2"` and `cd <scratchpad> && rm -rf exp1 exp2` (the old rule grepped the WHOLE command text for any `-r` flag plus any bare `/`, `~` or `..` token) and a heredoc that only mentioned `rm -rf` and a `memory` path (the protected-state rule took operands from every later line of the command), forcing the owner to run cleanup commands by hand.

## 2026-11-12 — Decision card v2: one-paragraph context, lettered options, named recommendation (CONV-20, DR-148 addendum)

**What:** [CONV-20](standards/conventions.md) amended in place ([DR-148](decisions/registry.yaml) addendum, no new rule):
**Contexto** is ONE punctual paragraph for a reader who knows nothing (the completeness requirements stay), the
alternatives become options lettered **A., B., C., D.** (each punctual with gain and risk/cost, and each allowed its own
context), and the recommendation reads **Recomendada: [letter]** with why and what would change it. The rule gains a
short canonical example card and a formatting clause; multi-decision rules (summary list, one card each, urgency order)
are unchanged. Operative copies updated: `AGENTS.md.tpl`, project `guide.md.tpl`, decisions-inbox template (field
names Mission Control and `decide` read are kept), `decide`, architecture `decision-round.md`, `learn`, `worktrees`, root
`AGENTS.md`, rule-registry and standards README rows. Plugin 9.156.0, overlay 8.123.0.
**Why:** owner request 2026-11-12 (owner-stated): the first version produced long, unbounded blocks; he wants every
decision, in the factory and in every project, with a punctual novice-level paragraph, lettered options he can answer
with one letter, the recommendation named, and good formatting. Supersedes the "Alternativas / Recomendación" wording of
the 2026-11-10 entry. The constitution and root `CLAUDE.md` carry no CONV-20 text, so they need no change.

## 2026-11-11 — Build engine v2, revision 2: one path to `main`, no heartbeat, honest quota and guard wording (DR-150..DR-153)

**What:** two independent reviews of the first documents found blockers; the binding rulings are applied to the registry,
the rule rows and the standard. (1) **One path to `main` (D1, D2):** a v2 run never writes a tracked file in the main
checkout of any project; WO transitions, docs, `track.jsonl` and decision-log entries are CLI commits on `lane/<run_id>/integration`, and
`land` adds one landing metadata commit (WO `VERIFIED`, `last_green_sha`) before merge-queue judges the tree with G3.
Consequence, accepted: Mission Control sees a run through the lease and events, and WO columns and `phase` change on `main` only
at landing. (2) **No heartbeat process (D3):** the lease ttl is 1800 s and every coordinator command renews it; lease silence
is `drive` trigger (c). (3) **Risk zone (D8):** r1 is exactly the product floor P1-P5 and is the only Astra zone; other floor
signals get sol high. (4) **Quota (D9, D11):** N7 applies only out of quota; an unreachable company never triggers a Claude
same-model review (opus authors wait, sonnet and haiku keep a different-model fallback); a `usage_limit` counts as 100 %.
(5) **`drive` (D10):** armed whenever Codex login is OK regardless of Codex quota, which is re-read at takeover; a Claude limit
hands off with the lease kept while the standby is alive (else the run pauses at `paused-quota`). (6) **Pre-push (D29):** an untracked hook, installed by `start --run` in a launched project before
its first v2 run and by upgrade in every project from 10.0.0; the release variable is a flag, not a secret. (7) **The old engine
(N1):** frozen from 9.157.0 (its own suites leave CI at 9.157.0, which corrects the earlier claim that it "stays as it is"),
archived at 10.0.0 with a tag and BREAKPOINTS, restored only on "vuelve al viejo", deleted only on "bórralo". The registry
lists the 13 deferred features F1-F13 ([build-engine.md](standards/build-engine.md) section Deferred).
**Why:** the first documents promised things the design could not deliver (a heartbeat in a stateless CLI, a N7 review on an
unreachable reviewer, commits on `main` of launched projects, a pre-push guard whose installer would have needed a tracked file on `main`). Each ruling picks
the version that is computable and truthful at 9.157.0. Event vocabulary: the 8 new names plus `wo.commit` (the legacy name
`report` emits); `build_usable` is dropped.

**Merge note (2026-11-12):** the engine's release number moved from 9.155.0 to 9.157.0 when `main` took 9.156.0 (CONV-20 v2); the overlay is 8.124.0 (the engine's `pre-push` and `merge-queue.sh` template changes on top of main's 8.123.0). Every "9.157.0" in the registry and the standards means the release that ships the engine.

## 2026-11-11 — Build engine v2: one entry, a runtime-neutral CLI, autonomy, one cross-company reviewer, `drive` (DR-150..DR-153)

**What:** four decisions in [registry.yaml](decisions/registry.yaml) and nine rules BUILD-7..BUILD-15 in the new
[build-engine.md](standards/build-engine.md) (rows in [rule-registry](standards/rule-registry.md), index row in
[README](standards/README.md)); interfaces in [build-engine-cli.md](../plugin/docs/build-engine-cli.md) and
`plugin/runtime/build/schemas/`; routing data in `plugin/runtime/model-tiers.json` v2. Every DR is scoped by version,
so each is true at 9.157.0 while the default engine is still v1.
- **DR-150** from 9.157.0 the v2 engine is opt-in with the keyword `implement v2`; the default engine (Dynamic Workflows)
  stays the default but is **frozen**: usable as it is, never fixed, its own suites and the Check 5 fragment
  regeneration and Check 8 leave CI. From 10.0.0 `/pandacorp:implement` is the single entry and v2 the only engine
  (supersedes DR-069, DR-013 and DR-142 at that point). Scope is detected in 7 rows and fixed in a cited card; the change
  queue stays a file format and the engine never drains it; a v2 run never writes a tracked file in the main checkout and
  merge-queue is the only path to `main`. At 10.0.0 the old engine is archived with a git tag and a BREAKPOINTS list, restored
  only on "vuelve al viejo" and deleted only on "bórralo".
- **DR-151** questions are asked once in the first-minute message; later doubts go sources, one cross-company consult,
  a tie-break consult (caps 3 and 8), decided only inside Dentro and never on anything irreversible or a human gate;
  otherwise the unit parks and independent work continues.
- **DR-152** exactly one reviewer, from the other company, one layer above the author; astra high only for the r1 zone
  (product floor P1-P5); N7, the only same-model review, applies only when the other company is out of quota, and an
  unreachable company never triggers a Claude same-model review; quota stops at 90 % and hands off at 95 %.
- **DR-153** the `drive` relay continues a run with Codex only when Claude is out; an untracked pre-push hook keeps any
  worker from pushing to the default branch of a launched project (installed by `start --run` before the first v2 run in a
  launched project, by upgrade in every project from 10.0.0).
- **Amendments (all scoped to v2-engine runs):** DR-015 (N7 by quota only), DR-016 (mutation only at G4 on floor modules),
  DR-073 (difficulty no longer routes the builder), DR-097 (VERIFIED only in the landing metadata commit, written by the CLI).
  Rows BUILD-7..BUILD-15 are `manual` until their `test-build-v2-*` suites exist; they flip to `wired` when each is green.
- Two release points: 9.157.0 adds the CLI and the docs (v1 default but frozen, `/pandacorp:change` unchanged); 10.0.0
  retires the Dynamic Workflows engine and `/pandacorp:change`.

**Why:** the owner decided N1, N2 and N4-N7 on 2026-11-11 (N3 was left to the designer; the DR notes say which is which): the old
engine is switched off when the new one exists, the owner says "impleméntalo" and leaves for 2-3 hours, one cross-company
reviewer. The default engine spent its time in fixed costs (relays, an opus planner, double gates) and needed the owner at the keyboard. Design decisions that were **not**
owner-decided and are marked so in the registry: the two release points and the freeze, the archive and its tag, one path
to `main`, the admission constants, the Astra scope (the designer's reading of N2 and N6). **Context:** red-team AA1 found
that a Codex worker with full access could push to `main` of a launched project (hence the pre-push hook); AA2 limited astra
to the r1 zone. Human gates, G3 before `main` and the CLI's irreversibility veto are what make the single reviewer and the
autonomy safe. Not verified until the first real use: the long-running `drive` relay, detached-process survival, sleep and
notifications.

## 2026-11-11 — Every Neon project declares NEON_PROJECT_ID (EXT-8, DR-149)

**What:** [EXT-8](standards/external-services.md) / [DR-149](decisions/registry.yaml): a project using Neon declares
`NEON_PROJECT_ID` (empty with its own comment in the local-only block of `.env.example`, real value in `.env.local`,
never production) and every `neonctl` call passes `--project-id`. The versioned ID stays in
`.pandacorp/accounts/services.yaml` (`services.neon.shared.project_id`). Operative form in
`plugin/templates/rules/external-services.md`; architecture `environment-delivery.md` names it; `doc-lint.sh` reports
a Neon project without it (advisory). Plugin 9.154.0, overlay 8.122.0. Promotes [LESSON-0668](memory/LESSON-0668-neonctl-org-picker-breaks-json-parsing-caller.md).
**Why:** owner request. In funko-tracker, neonctl opened its interactive organization picker on a multi-org account
and blocked the ingest/backup scripts. **Context:** red-team of where the value lives: putting the real (non-secret)
ID in `.env.example` breaks its placeholder-only contract and duplicates the services.yaml record; a new services.yaml
field would also duplicate it. Chosen: dotenv binding + the existing services.yaml record as the single tracked copy.
The check is advisory because it lands on projects already in flight.

## 2026-11-10 — Every decision put to the owner is a card in the chat (CONV-20, DR-148)

**What:** [CONV-20](standards/conventions.md) / [DR-148](decisions/registry.yaml): a decision reaches the owner as
chat text (an artifact, doc, widget or picker may duplicate it, never replace it) with three parts: Contexto written
for a reader who knows nothing, Alternativas (what is done, gain, risk or cost) and ONE Recomendacion with why and
what would change it. Several at once: a one-line-per-decision summary, then one self-contained card each, by
urgency. Registered as a MUST (manual enforcement) in [rule-registry](standards/rule-registry.md); CONV-11 gains the
exception to "concise by default". Plugin 9.153.0, overlay 8.121.0.
**Why:** owner order. Decisions had been presented as short prompts, links or tool pickers that assumed context the
owner does not have. Supersedes the decision-round line "the chat message is the summary table plus the link, never
the whole brief" and `decide`'s full-prose-inside-the-picker step. Safe as a MUST from day one: it is conversation
behaviour, so no gate or in-flight build can break on it.

## 2026-11-10 — The change queue always equals reality, whatever the door (DR-147, BL-0307)

**What:** [BL-0307](backlog/BL-0307-change-queue-stale-cards.md) / [DR-147](decisions/registry.yaml) /
[build-orchestration](standards/build-orchestration.md) "Every landing door closes its card": commit trailers
(`Change:`, `Supersedes-Change:`) and WO `source_change` link work to its card; the overlay reconciler
`.pandacorp/change-reconcile.mjs` archives on those links and only flags weaker evidence; merge-queue, the build
drain/close-out, sync, change --now, decide and upgrade run or honour it; Mission Control lists flagged cards
apart. Overlay 8.120.0, plugin 9.152.0.
**Why:** funko-tracker showed 9 cards "Listos para construir"; 8 had shipped (directly, or as launch-plan WOs)
or been superseded. Only the engine's own drain ever closed a card, and nothing tied the other doors' work back
to it. The owner's rule: the list must show only real pending work, however the work is done. Weak evidence never
closes a card: measured on funko, the "FRD contract moved" signal would also have hidden 3 pending cards.

## 2026-11-10 — Gate verdicts never depend on output size (BL-0306, DR-146 addendum)

**What:** [BL-0306](backlog/BL-0306-pipefail-early-exit-readers.md): gate scripts under pipefail no
longer pipe a byte-unbounded producer into an early-exiting reader; overlay 8.119.1.
**Why:** the funko-tracker upgrade canary reported a discovered Playwright spec as missing whenever the
listing exceeded the 64 KB pipe buffer: a nondeterministic gate verdict, the class the owner removes.

## 2026-11-10 — Light Stop gate; never re-run the full gate on a certified tree (DR-146)

**What:** [BUILD-6](standards/rule-registry.md) / [DR-146](decisions/registry.yaml): the Stop hook
runs `verify.sh --light` plus this session's own tests; the full gate stays at the merge queue and the
engine close-out; a full `verify.sh` green on a clean tree is stamped by tree hash and lets the queue
(and the hook) skip only a byte-identical, clean, same-gate tree under 12 h old; vitest runs shuffled
with a printed, replayable seed. Canonical text: [build-orchestration.md](standards/build-orchestration.md)
and [quality.md](standards/quality.md); project rule `quality-and-testing.md` and guide via overlay 8.119.0.

**Why:** funko-tracker evidence (1206 Stop gates, 8 green, 15.6 h; a frozen HEAD-keyed
`last-green.json` that only a full green inside the hook's 300 s timeout could advance; ~15 min
queue re-runs on unchanged trees) showed the gate's cost, not the tests, driving the timeouts the
owner saw as flakiness. No gate is weakened: every doubt runs the full gate, DR-138 and DR-099 are unchanged.
Review follow-up: the light gate announces on `main` that the full gate has not run (direct work
needs a full `verify.sh` or the queue before push); dirty paths and Codex patches feed its test list;
the DR-141 "one full gate" counts the certifying full run. Known limits are recorded in DR-146.

## 2026-11-05 — Reclaim implementation resources after merge (DR-145, BL-0304)

**What:** [BUILD-5](standards/build-orchestration.md#session-resource-teardown-build-5-dr-145)
preauthorizes permanent teardown of registered own merged/clean worktrees and allocated session
temporary artifacts. The canonical CLI rechecks ancestry, status, identity, ignored files, process
inventory and locks. Other sessions, owner state, deployments, live builds and unknown resources
remain protected. Shared git writes belong to the capable coordinator, never sandbox workers.

**Why:** owner-reported 17 GB worktrees plus ~3.5 GB temporary residue exposed missing universal
close-out invocation, unsafe force-removal advice, sandbox git writes and tool timeout handling.
The shell wrapper runs teardown in finally; tool-driven skill calls remain an explicit close-out
obligation. [Audit and read-only inventory](../docs/research/worktree-cleanup-2026-11-05.md).
No real resource was deleted; no commit or runtime privilege change. Overlay rollout is deferred
to safe-point upgrades. Exact cleanup CLI permission is preauthorized without weakening deny rules.

## 2026-11-03 — Behavior on owned fixtures (DR-144)

**What:** [quality.md](standards/quality.md) and [DR-144](decisions/registry.yaml) prohibit curated-data pins, production volume guards and change-detector tests; real-file structural reader checks remain required. Catalog and injected rules updated.

**Why:** owner-stated funko-tracker Bleach incident: 12 tests / 3 guards blocked a production merge >1h; deleting 14 change-detector tests saved only 0–5 s. Improve signal, not speed.

## 2026-10-31 — Full e2e passes run on a production build (DR-143 review)

**What:** [DR-143](decisions/registry.yaml) now lets a project serve the full pass from one production build through `e2e/prod-server.mjs`, with a page-error sweep of every surface.
**Why:** one `next dev` was the bottleneck. On funko-tracker the pass fell from about 470 s to 275-305 s, build included, and went from flaky to 9 of 9 green. Only dev-only React diagnostics are lost; the sweep keeps hydration failures visible on every route.

## 2026-10-31 — Serial by default, parallel only with evidence (DR-143)

**What:** [DR-143](decisions/registry.yaml) lets a project opt specs into a parallel e2e tier through `e2e/parallel-safe.json`, backed by per-test write evidence. [build-orchestration.md](standards/build-orchestration.md) keeps visual specs on one worker.
**Why:** full passes are slow, but a global worker bump is unsafe: specs share one fixture user and a naive 3-worker run failed on it. The tier saves about 12% on funko-tracker, so it stays opt-in. A larger gain needs a production-build e2e server, which is not yet proven.

## 2026-10-29 — `/pandacorp:implement codex`: Codex as a subordinate worker of the Claude engine (DR-142)

**What:** [DR-142](decisions/registry.yaml) adds an opt-in tag that sends every non-mechanical worker of the Claude build engine to the owner's Codex subscription through a sealed relay (plugin 9.145.0). The engine, its lease and every gate decision stay in Claude; without the tag nothing changes.
**Why:** owner request: use the spare Codex quota so the Claude subscription lasts longer, quality first. It is a narrow exception to DR-133/PORT-5's "runtimes never call one another": Codex answers as a worker and never orchestrates.

## 2026-10-29 — Codex tier table moves to the GPT-6 family (BL-0287)

**What:** [PORT-2](standards/agent-portability.md) Codex column: MECH `gpt-6-luna` (low), STANDARD `gpt-6.1-sol` (low), JUDGE `gpt-6.1-sol` (high); AGENTS.md rule 11 prose and Mission Control's runtime diagram aligned. Plugin 9.144.1.
**Why:** Codex now rejects `gpt-5.5` for ChatGPT-login accounts (verified live), the second retirement after BL-0113. The new levels are the cheapest that reached top quality in the owner's Codex calibration; STANDARD drops from medium to low because Sol low already saturated every task measured.

## 2026-10-27 — Batch integration of finished verified branches (DR-141)

**What:** [BUILD-4](standards/build-orchestration.md) replaces the per-source full integration-gate default in DR-096 when several finished independently verified branches are waiting: one integration branch from current main, all selected changes merged, one full queue gate; on red, scoped repair of the owning defect and one combined retry. A singleton still lands alone. DR-141 in the [registry](decisions/registry.yaml), catalog row and standards index; [quality](standards/quality.md) cross-reference. Production order/token, branch verification, per-FRD gates and the backlog engine's cheap catalog checks are preserved.
**Why:** Explicit owner order: repeated full gates for accumulated finished work multiply latency. Manual squash merges preserve conflict resolutions through the unchanged queue's plain rebase; retain source branches and SHA mapping rather than pretending squash proves ancestry. Review-only landing evidence checklist plus a real-queue rehearsal; no new multi-branch CLI. Propagation: always-injected quality rule + project guide, overlay 8.114.0. Manual: new batch-integration guide. No sibling project is changed.
**Verification:** `check-standards.sh` exit 0 (178 rules, 32 files); `test-batch-integration.sh` exit 0 (combined gate once, conflict resolution survives an actual rebase, red blocks main, scoped retry, source tips retained); `test-merge-queue-release-gate.sh` 12/12; `check-derived-drift.sh` exit 0; Bash syntax and `git diff --check` clean. Independent review re-ran the gates. Repository `.git` is read-only in this session: no commit/activation performed. `claude plugin validate` is unavailable under the runtime policy.

## 2026-10-24 — DB tests only on native local Postgres, zero residue; Docker not required (DR-140)

**What:** New MUST rules INFRA-9 (DB-backed tests run only against a native Homebrew PostgreSQL on loopback `base+2`; never Docker, never Neon) and INFRA-10 (zero residue: drop per-run DBs, roll back, sweep stale `<slug>_test_*`, post-run `db:test:check-clean` fails the gate) in [infra.md](standards/infra.md); INFRA-1 rewritten (Docker Compose form superseded); rows in [rule-registry.md](standards/rule-registry.md); pointers in [quality.md](standards/quality.md) and [external-services.md](standards/external-services.md); DR-140 in the registry. App development uses the Neon dev branch. LESSON-0429/0441/0446 deprecated.
**Why:** owner-stated 2026-10-24: two macOS users run in parallel and the work user must run Docker Desktop, which cannot run for both, so the personal user must not depend on Docker; cloud DBs are wrong for tests (per-worker create/drop, quota, pollution). Triggered by funko-tracker's red local `verify.sh`; that project migrates in its own session and is not touched here.
**Verification:** `check-standards.sh`; supersession sweep of `docker` across `factory/`, `plugin/` (remaining hits are deploy Dockerfiles and the Playwright image, unrelated). The zero-residue check is a per-project script; no factory canary exists yet.

## 2026-10-24 — Require gh CLI for every agent GitHub interaction (CONV-19)

**What:** Owner-approved convention in [conventions.md](standards/conventions.md): MUST use `gh` with existing owner keyring authentication for PRs, issues, CI/Actions, API calls and releases; never GitHub MCP or alternate service-access paths. Registered as review-only/manual in [rule-registry.md](standards/rule-registry.md) and indexed in the standards README. The named reviewer checklist audits executed calls; the catalog gate does not prove runtime compliance. All existing operation-level owner gates remain intact.
**Why:** Owner report on 2026-10-24: GitHub MCP failed with an invalid token while `gh` worked. This records the owner's evidence, not a fresh credential test. Supersedes the capability research's GitHub MCP recommendation and clarifies proposal API paths as `gh api` and backlog alternatives as gh-only for agents; dated decision-log history and research source links remain historical references. The always-injected rule and compatible overlay 8.112.0 propagate on normal upgrade; no product projects or credentials were changed. Manual guide: [services and accounts](../plugin/docs/services-and-accounts.md).
**Verification:** `bash factory/standards/check-standards.sh` exits 0; supersession sweep covers `factory/`, `plugin/`, `docs/`. No authenticated GitHub operation is needed for this documentation change.

## 2026-10-23 — `main` is the only production branch; deploys only through GitHub; URLs always English

**What:** Two owner decisions. **DR-138:** `main` is the only production branch in every project (never a `production`/`prod` branch); everything is local until `/pandacorp:release`; at release the Vercel project is created and connected to GitHub with Production Branch `main`, and every deployment comes from a GitHub push (never the CLI); after launch nothing reaches GitHub `main` without the owner's explicit order. New rules INFRA-7/INFRA-8 in [infra](standards/infra.md), [constitution](constitution.md) §11, [external-services](standards/external-services.md), [stack](standards/stack.md); DR-003/DR-004 notes in the [registry](decisions/registry.yaml). **DR-139:** every URL is English whatever the app's language (routes, App Router folders, API paths, query keys, slugs; the locale prefix is the only localized part). New rule CONV-18 in [conventions](standards/conventions.md) and [seo-i18n](standards/seo-i18n.md). Both rows added to the [rule registry](standards/rule-registry.md).
**Why:** funko-tracker created a fast-forward `production` branch to keep the DR-004 gate and shipped Spanish URLs; the owner wants neither, ever. The gate now lives where production actually changes (a push to GitHub `main`) and is enforced by `block-dangerous.sh` and `merge-queue.sh` (plugin 9.142.0 / overlay 8.111.0). funko-tracker and every other existing project are untouched; they pick up the rules on their next upgrade, and their own branch/URL setups change only through their own change requests.

## 2026-10-20 — Namespace every project-owned skill

**What / why:** Owner decision: project skills expose `<project-slug>:<skill-slug>`; incremental ingestion is `ingest-delta`. Added [CONV-17](standards/conventions.md), DR-137 and the rule registry entry; [the injectable rule](../plugin/templates/rules/code-conventions.md) and overlay 8.110.0 carry it into projects. Standalone Claude skills use namespaced frontmatter with bare folder slugs; plugin loaders supply their own prefix. The binary checker is called by doc-lint before its no-docs exit; plugin/other-runtime resolution is checked at authoring review. Existing project skill migration goes through that project's change flow; compatible upgrades warn on pre-8.110.0 or unknown birth versions and never rename skills. Newly created projects enforce the naming gate, and authoring review always runs the scoped strict check for new/renamed skills in every project. This avoids cross-project command collisions while retaining persisted extractor compatibility and historical evidence.

## 2026-10-20 — Restore navigation identity standard catalog coverage (BL-0264)

**What:** Replace YAML-only metadata in [navigation-identities](standards/navigation-identities.md) with the catalog preamble, retain its full producer/read/durability contract and commands, and name the existing lifecycle and adversarial CLI suites under `How it is verified`. Register NAV-ID-1/2 as test-backed and NAV-ID-3 durability as review-only in [the rule registry](standards/rule-registry.md). This is a catalog repair; no identity runtime, product, private state, plugin version or overlay changes.
**Why:** The standard previously failed all three catalog checks. `bash factory/standards/check-standards.sh` now exits 0 (32 standards); an isolated malformed-standard fixture still exits 1 with all three expected failures. The original contract body is preserved byte-for-byte. Runtime identity suites are named from existing test sources, not rerun or claimed as newly certified. Backlog validation still reports only the pre-existing, out-of-scope BL-0220 `p3` severity.

## 2026-10-20 — Explain locally executed migration credentials by database target

**What:** Architecture delivery comments distinguish execution from the owner's Mac from the development/production database being changed. Migration entries sit below the final local/operator-only separator in `.env.local`/`.env.example`; `.env.production` retains a labelled production-target operator block. Name the actual migration CLI and explain that the value is read locally rather than uploaded to Vercel/Modal runtime. Updated the standard, operative rule, template, gate and Manual guide; EXT-7 is clarified without another rule.
**Why:** Local execution does not make the production database connection unnecessary. Avoid moving it to development, deleting a consumed credential, or treating it like Python/browser tooling. No migration variables without a real approved consumer; no migration execution, credential changes or new files in this factory change. Plugin 9.138.1 / overlay 8.108.1.

## 2026-10-20 — Standardize three environment files across project architecture

The owner-approved three-file convention replaces the separate production-local/worker/migration/tooling files. Updated [external-services](standards/external-services.md), the operative rule and EXT-7 registry, architecture/installer/template and downstream guidance. Service/destination sections retain distinct privileges via explicit selectors/exports, with local-only entries last in guide/dev and absent from production. Port/Compose/readme/worktree instructions no longer create a fourth `.env`. Legacy private-file consolidation is scoped, value-preserving and never triggered by an upgrade alone. Plugin 9.138.0 / overlay 8.108.0; existing provider identities/resources and product scopes unchanged.

## 2026-10-20 — Refine the Neon recipe after the first provisioning trial

The [provider catalog](services/catalog.yaml) now distinguishes Neon API/CLI bootstrap roles from SQL-created restricted application roles, with current official role/access sources. Direct/unpooled describes a connection route, not an administrator privilege requirement. Provider-issued management credentials remain separate from runtime credentials. The Funko trial is private operational evidence, not public proof that every recipe or application is ready.

## 2026-10-20 — Architecture delivers private environment values, not only a map

**What:** Extend DR-134 preparation: preflight inventories only; after final decisions/consumer contract, architecture step 9b3 fills every obtainable authorized provider value and generated app secret. Protected `.env.local` and explicit `.env.production.local` web handoff preserve existing values, separate dev/prod and web/worker/migration/CI, and record exact pending steps in a value-free private report. Concrete planned consumers remain distinct from installed/runtime-verified ones. The approved shared per-app Google OAuth client is the explicit environment exception.
**Why:** The owner asked for usable environment preparation, including application-generated secrets, rather than a names/origins list or an unsupported production-ready claim. Expand existing standard, operative rule, architecture/installer/gates/template, implement/release readiness and Manual guide. No cloud calls, actual environment files, generic secret writer or Mission Control app changes are part of this factory change. Manual independent delivery checklist remains explicit; catalog validation does not certify secret files. Plugin 9.137.0 / overlay 8.107.0.

## 2026-10-20 — Approved service reuse and honest preparation (DR-134)

Adopt the consolidated owner-approved services proposal: public provider recipes, private account metadata and project associations; exact resource slugs, default PandaTrack subdomains and provider-specific dev/prod boundaries. Replace automatic Kit/Sentry, PostHog organization-per-app fee avoidance, universal pandacorp prefix, single R2 bucket and Resend domain-per-app. Architecture reads reuse data, resolves optional scope and prepares variable origins/destinations with honest pending evidence; API/CLI documentation is not tested access. Preserve existing resources, secrets outside repositories and all external-action gates. Modal supersedes Railway/Cloud Run for Funko export compute only. Catalog and malformed-input verifier ship together; Manual guide is `plugin/docs/services-and-accounts.md`. Plugin 9.136.0, overlay 8.106.0.

## 2026-10-20 — DR-133: full native authority for Codex and Claude Code

The owner explicitly superseded DR-120: both runtimes may execute every Pandacorp skill and edit every application, including canonical plans and build state. Updated PORT-5, constitution, registry, overlay AGENTS, implement/architecture guidance, capability policy and Manual. Full authorization is separate from the optional automated launcher's targeted foreground evidence; no unattended certification or new engine is claimed. Existing safety gates, independent review, atomic ownership and one-writer safe-point handoff remain. Plugin 9.135.0 / overlay 8.105.0.

## 2026-10-19 — MVP database recovery uses native provider capabilities

**What:** [DR-012](decisions/registry.yaml) and architecture's recovery round now exclude custom external database backups in MVP/v1. Verify the selected provider plan and recovery window and declare limitations; resolve conflicting requirements before planning. Custom external backup work waits until product validation. Product exports/media storage and factory personal-state backups are separate and unchanged.
**Why:** Owner request to keep first versions focused on validating user value, without speculative backup jobs and infrastructure. The operative skill/manual changes ship in plugin 9.134.0 and the resilience rule in overlay 8.104.0; existing project removals still require their own scoped change.

## 2026-10-19 — Optional architecture capabilities require explicit owner scope

**What:** [DR-026/131](decisions/registry.yaml) now require separate explicit PostHog, Sentry, internationalization and SEO choices before planning; silence cannot enable them. [Observability](standards/observability.md), [stack](standards/stack.md), [SEO/i18n](standards/seo-i18n.md), [jobs](standards/background-jobs.md) and the rule registry reflect the approved current-version scope. Centralized launch-locale strings, structured logs and independent access control remain baseline. Operative skill/template/agent changes ship in plugin 9.133.0; rule propagation uses overlay 8.103.0. Existing projects' decisions are not retroactively changed.
**Why:** Owner request: avoid implementing optional services/features that were intended for later. Sentry's unconditional day-one rule and default approval for the four choices are superseded, not duplicated. The catalog check's pre-existing navigation standard mismatch is tracked separately in BL-0264.

## 2026-10-18 — The fast lane schedules per work order and never deadlocks on a floor FRD (DR-132)

**What:** New registry rule [DR-132](decisions/registry.yaml) (amends DR-124 (4) and DR-125): readiness per work order in both fast-lane schedulers; the C3 floor wait is waived for a dependent the floor FRD cannot finish without, and that dependent's FRD is held to the floor rule (USABLE only when VERIFIED), derived from the work-order state; a deferral that can never resolve stops with `stopReason: deadlock` and a needs-owner record; a clean half-built tree with no `last_green_sha` skips the judge baseline (carry-over). Canonical: [build-orchestration.md §5d](standards/build-orchestration.md). Items: BL-0251, BL-0252 (done), BL-0253, BL-0254, BL-0255 (open).
**Why:** funko-tracker's first build deferred every FRD with no stop signal (a floor FRD inside an FRD-level cycle); the owner chose to fix the engine in the factory before relaunching the project. Plugin 9.132.0, overlay 8.102.0.

## 2026-10-17 — The architecture phase asks the owner first, plans once and gates once (DR-131)

**What:** New registry rule [DR-131](decisions/registry.yaml) (extends DR-002): architecture runs an input-readiness preflight (DR-130 checks), then ONE owner decision round with a Spanish brief (context, alternatives, recommendation, live-verified facts, prior art; mandatory triggers incl. media store/link/proxy and ingestion + admin UI) before any document, then a fixed planning pipeline (one cross-FRD map, parallel authors, one ledger, one reconciler, three parallel gates, one fix pass, deterministic re-verification, scripted flip) and Pareto pacing. Wired in [the architecture skill](../plugin/skills/architecture/SKILL.md) and its references/scripts; plugin v9.130.0, overlay 8.101.0. Closes BL-0244/BL-0245; files BL-0247..BL-0250. Memo: [architecture-skill-v2](../docs/proposals/architecture-skill-v2.md).
**Why:** funko-tracker's architecture phase (two days, ~90 commits) was dominated by two owner reversals of choices made silently inside a one-shot stack approval, a design gap found mid-phase and improvised cross-FRD coordination; the owner asked for decisions up front with alternatives so the docs are written once.

## 2026-10-17 — Persistent URL identity is private, immutable lifecycle metadata

Added [the navigation identity producer contract](standards/navigation-identities.md): one atomic CLI owns the owner-private catalog, separate idea/project IDs, explicit handoff bridges, references that survive rename/move, permanently reserved public aliases and fail-loud reads. The catalog and the in-factory Mission Control reference join the private vault overlay and additive backup manifest; exact ignore rules keep another owner's project ID out of fresh framework clones. This keeps mutable names and filesystem locations out of permanent public identity without writing project build state.

## 2026-10-17 — An FDD specifies only UI the frozen prototype captures (DR-130)

**What:** New registry rule [DR-130](decisions/registry.yaml) and rule [DES-8](standards/rule-registry.md); [design.md](standards/design.md) §8 rewrites DR-064 Group B: UI an FRD wants and the prototype lacks is drawn as a configured, captured state or taken out of the FRD by the owner, never "flagged as a gap", and the FDD cites a captured state on every screen/state row, names only drawn UI and yields to the prototype on visuals. Enforced by `check-fdd-coverage.mjs` inside the design gate and again, with `--plan`, in the architecture readiness gate (plugin v9.128.0, BL-0239).
**Why:** funko-tracker's design gate said READY while its FRD-06/07 FDDs specified an operator console the prototype never drew, which made DR-129's blocking fidelity gate unpassable for those FRDs. The owner ruled that FDD, prototype and blueprint must be fully synchronized and that this must never happen again.

## 2026-10-16 — Finish source publication without mixing personal discovery drafts

**What:** Completed the owner's commit/push close-out on main. The framework ignore rule now covers the entire personal discovery-draft subtree (except its versioned README), including nested archives, reference images and probe/results; those files are preserved through the private vault overlay. The existing [infra boundary](standards/infra.md) remains unchanged: framework source belongs in panda-corp; personal state belongs in the vault.
**Why:** The old Markdown-only, one-level pattern left archived personal notes and attached/probe files visible as untracked framework source. Finishing all commits must preserve both sets without placing owner drafts into the shared repository. No personal data is deleted or moved, and no project build state changes.

## 2026-10-16 — Publish and refresh the shared logical model with every schema change (DATA-7)

**What:** Extended [data-modeling](standards/data-modeling.md) with DATA-7 and an [always-injected rule](../plugin/templates/rules/logical-data-model.md), independent of Prisma or any stack. Architecture publishes `docs/product/data-model.json`; the schema-changing agent updates it in the same work order/change and commit, with all affected entities, fields/types, optionality, keys, mappings and both endpoint cardinalities. The independent reviewer compares the artifact with canonical definitions before closure. Manual edits through sync, fixes, post-launch changes and explicit no-database models are included.
**Why:** The owner explicitly requires the model in Mission Control's Architecture tab to stay current whenever a project's model changes. A diagram that silently falls behind the schema defeats its purpose. One artifact feeds Diagram/Esquema and board/portfolio; no duplicate presentation schema or live-production data access is introduced.
**Propagation and evidence:** The rule ships with `applies_when: always`, the rule catalog and compatible overlay bump. Architecture/iteration/sync/reviewer instructions and architecture templates enforce creation, same-change ownership and correctness review; Mission Control's Architecture guide reflects the policy. Existing projects receive it on their next safe upgrade/skill preflight; no bulk rewrite or fabricated backfill. Contract examples are exercised through the actual Mission Control validator. Semantic correspondence remains an explicitly manual correctness gate, not a claimed universal exporter/CI proof. Catalog entry: DATA-7.

## 2026-10-16 — The design freeze is bounded and its fidelity target is layered and measured (DR-129)

**What:** Added [DR-129](decisions/registry.yaml), which extends DR-128, and [standards/design.md §5d to §5f](standards/design.md). §5d is the layered fidelity target (L1 type and colour exact, L2 geometry ±1 px, L3 ≤0.5% per viewport-height slice at YIQ 0.1, L4 full listed coverage) plus the capture conditions. §5e is the prototype contract from round 1, checked by a preflight after every round. §5f is the freeze's stop rule: a parallel staged plan, one independent audit, blockers only, a 60 to 100 min target and a 2 h hard limit, with the leftovers in `.pandacorp/comms/visual-punch-list.md`. **Gate mode:** the build's fidelity gate blocks by default on a measured L1-L4 mismatch, and an infrastructure failure is always RED. This amends DR-072 for measured mismatches only; judged nits stay advisory. DR-072's and DR-106's notes point here, and [build-orchestration.md §9](standards/build-orchestration.md) and [quality.md](standards/quality.md) were scoped to match. In [rule-registry.md](standards/rule-registry.md), DES-4..7 were added: DES-5..7 are `wired` and DES-4 stays `manual` until the build itself invokes the comparator.
**Why:** funko-tracker's freeze took about a day and PandaSaga's took 17 rounds; the audits never converged. A single headline percentage was rejected: 95% of pixels lets a missing card pass. The owner chose blocking because a deterministic comparator is not the noisy judge DR-072 protected against.
**Scope:** Wired in plugin v9.127.0 (the design skill, the `scripts/fidelity/` toolkit, `preflight-round.mjs`, `check-design-gate.mjs`, the templates, `designer`/`reviewer` and the engine's FRD-gate prompt; overlay 8.100.0). The detail is in [plugin/docs/decision-log.md](../plugin/docs/decision-log.md) v9.127.0. Append-only history (older decision-log entries, proposals) was left as written.

## 2026-10-15 — The design freeze is a complete, measurable hand-off (DR-128)

**What:** Added [DR-128](decisions/registry.yaml) and [standards/design.md §5c](standards/design.md): a design phase ends with web fonts chosen by the owner, a Codex-generated and hand-refined logo with SVG variants, the prototype in `docs/design/prototype/` on every path, tokens regenerated from its CSS, shards with every state, measured component styles, a component catalogue, exact SVG exports, a fidelity checklist and a mechanical gate (`check-design-gate.mjs`).
**Why:** The owner has repeatedly seen implementations drift from approved designs. PandaSaga's freeze showed why: system font stacks, no logo files and nothing measurable to compare against.
**Scope:** Wired in the design skill, its references, scripts and templates (plugin v9.123.0). Human gates: the font choice and the logo choice.

## 2026-10-12 — Board titles retain both a commercial name and a purpose (DR-127)

**What:** Added [DR-127](decisions/registry.yaml) and updated the shared [idea template](ideas/_idea-template.md) to require `Commercial name — short general-purpose description` on capture and rename. The owner-facing description remains Spanish; approved brands and card identifiers are preserved. Applied the correction to the existing PandaSaga card and recorded the preference in the personal profile. Mission Control's capture guide reflects the rule.
**Why:** The owner explicitly wants to recognize what an idea does months later without opening it. The earlier brand-only rename lost that context. A generic short-title placeholder is superseded; historical decision logs and other cards are not bulk rewritten.
**Verification:** Parse the decision registry, check unique IDs and the card's two-part title, validate the capture guide syntax, and confirm the live board serves the updated title. Semantic clarity remains a capture/rename checklist, not a claimed automated branding judgment.
**Scope:** Factory-internal authoring policy. Existing capture skills consume this shared template and the registry. No new skill, plugin code, project overlay or build state is changed.

## 2026-10-11 — Claude Design sunset: DR-058/DR-109 superseded-pending, standards/design.md §1c legacy (BL-0229, proposal 42)

**What:** `factory/standards/design.md` §1c got a LEGACY banner. Its canvas mechanics are only for finishing an in-flight project before 2026-12-14; the content rules still bind. DR-058 and DR-109 are noted superseded-pending. No replacing DR is written yet. BL-0058 is closed as obsolete and BL-0117 is reopened as the Artifact review-loop spike. Before this, all six non-empty canvas items (PandaCast, PersonalPage v2, Pandacorp Cockpit, PandaWatch DS + project, CotizaPDF DS) were exported and committed into their repos under `claude-design-archive/`. Pandacorp Cockpit was removed as the org default design system.
**Why:** standalone `claude.ai/design` closes 2026-12-14 (https://support.claude.com/en/articles/17440474). A new DR waits for evidence (the BL-0117 spike plus one real UI project), per the red team in `docs/proposals/42-absorb-claude-design-to-artifacts.md`.

## 2026-10-10 — pandacorp-memory-review sweep: completed an abandoned personal-page-v2 harvest (BL-0089 pattern recurrence)

**What:** the daily `pandacorp-memory-review` scheduled sweep found `factory/backlog/`/`factory/memory/`
in a dirty, uncommitted state from a 2026-10-07 `/pandacorp:memory harvest personal-page-v2` run: the new
BL-0224/BL-0225 and LESSON-0279/LESSON-0280 files, plus 7 corroboration updates to existing LESSON files,
were all written to disk and internally consistent with the project's 9 live inbox notes, but
`personal-page-v2/.pandacorp/run/lessons.md` was never drained and nothing was ever committed — step 6 of
`plugin/skills/memory/SKILL.md`'s harvest mode (the mandatory commit) was skipped. Verified every one of
the 9 notes mapped cleanly to the produced files (cross-checked diffs against the notes' content) before
acting, then drained the project's `lessons.md` with a matching summary block and committed the factory-side
files as `42db8a12`. The sweep then ran normally: factory inbox (2 notes, both folded into existing BL-0061/
BL-0087 as corroborations, `7f415486`) and mission-control (7 notes → 2 new lessons, 2 new BL items, 3
corroborations, `1ccce755`); review/prune pass found nothing to change; `/fewer-permission-prompts` found
nothing new crossing the 3-occurrence bar for this repo.

**Why:** this is the exact failure mode the skill's own step 6 names and cites as precedent — "the
2026-08-11 abandoned-harvest incident, BL-0089" — recurring on a different project about two months later,
this time as an EXECUTION skip (the commit instruction already existed and was skipped/interrupted) rather
than BL-0089's original MISSING-instruction gap. Filed **BL-0228** for a structural backstop (a Stop-hook
check for uncommitted `factory/memory`/`factory/backlog` output, analogous to the existing
`verify-before-stop.sh`/`capture-lessons-reminder.sh`) so the next recurrence gets caught by the SAME
session instead of depending on a later sweep's manual `git status` read — whatever interrupted that
2026-10-07 session (a crash, a context cutoff, a manual Ctrl-C) left real, correct work sitting
uncommitted for 3 days.

## 2026-09-07 — `/pandacorp:review-launch` sweep over `release`-phase portfolio (DR-043, scheduled run)

**What:** Same two `Fase: release` projects per the portfolio, re-verified live rather than trusted from the
2026-08-31 note (CONV-13). **Mission Control** — launchd service alive under a new PID (41498, was 20228 —
service restarted at some point, not a concern on its own), HTTP 200 on `:1987`; last commit touching
`mission-control/` is 2026-09-03, a normal 4-day gap. **Correction, same sweep:** `mission-control/.pandacorp/status.yaml`
(the source of truth, rule 5) actually reads `phase: implementation`, not `release` — the portfolio row was
stale. This is the SAME divergence a 2026-09-04 memory note already caught and left unresolved
(`factory/memory/_inbox.md`); it's now corroborated a second time three days later, so `/pandacorp:sync-portfolio`
is worth checking for why it isn't picking this up. Corrected `factory/portfolio.md`'s Fase column to
`implementation` and marked the Veredicto column out of review-launch's scope (no market hypothesis applies
either way — `return_type: personal` — but a project not actually in `release` shouldn't carry a
release-phase verdict at all). Context for the owner: 106/106 work orders VERIFIED, `safe_to_test: true` —
this reads as ready for a phase-advance confirmation, not as an abandoned or broken project.
**PersonalPage v2** — re-fetched `toshiominei.com` live via browser: still the pre-rebuild site (jQuery-era
project list — "GEOSERVICE", "SOUTHERN COPPER", "SCOTI CHATBOT"), `/en/projects` still 404s, no cutover
commit in `git log`. Same operational blocker as 2026-07-28 and 2026-08-31, six weeks running now. **What
did move:** the build itself — `status.yaml` recorded its first fully green gate since 2026-07-01 on
2026-09-06 (713 unit + 150 e2e), an A5.1 truthfulness pass fixed six overstated claims in `/about` and the
case studies, and `NEXT_PUBLIC_POSTHOG_KEY` is now populated in `.env.local` (was empty on 2026-08-31).
Telemetry is still unreadable from this session regardless — the only PostHog org reachable stays "JobLeap
AI" ([[posthog-mcp-scoped-to-jobleap.md]]). The project now looks code-complete-adjacent; the DNS/Vercel
cutover is the one remaining step, and it's an external-production human gate, not something review-launch
or the build engine can do on its own.

**Why:** DR-043's post-launch loop, run unattended as the weekly scheduled routine. Measures and records
only — never kills/archives (owner gate). Re-verifying live (not trusting the prior note) is what caught
that the build had progressed even though the market-facing blocker hadn't moved — a nuance a stale read
would have missed either direction (silently declaring "no change" or missing the progress).

**Impact:** `factory/portfolio.md` rows for both projects refreshed (evidence + date; verdicts unchanged —
Mission Control no aplica, PersonalPage v2 hold). `personal-page-v2/docs/decision-log.md` also got a
matching entry (project-local canonical doc for this finding). No code, no deploy, no PostHog config
touched.

## 2026-09-03 — BL-0111: Fable prompt-surface recalibration sprint merged (proposal 36)

**What:** closes BL-0111 (R-02's recalibration half, proposal 33 §12.2). One pre-authorized Fable 5.1
agent re-ran the DR-114 audit-then-recalibrate method over the whole prompt surface (14
`plugin/agents/*.md` + 26 `plugin/skills/*/SKILL.md`) on `sprint/fable-prompts` (contract
`docs/proposals/36-fable-prompt-recalibration-sprint.md`), producing 9 hunks across 7 files
(`designer.md`, `reviewer.md`, `absorb/design/discover/implement/learn`'s `SKILL.md`) — all `dedup`
except one `prosthesis`, zero `generation-wording` (no literal model-version references found in
scope). An independent Opus 5 red-team pass (fresh context, §5.5/§8.2) returned **9 ACCEPT · 0
REJECT**; a mechanical normative-survival sweep found zero DR/BL/LESSON references lost and
unchanged capital-emphasis counts (`NEVER` 4→4, `MUST` 4→4); frontmatter byte-identical on all 14
agents. All 11 §6 success criteria PASS (full table: proposal 36 §10.6). Version bumped
`plugin/runtime/plugin-metadata.json` 9.102.4 → **9.102.5 (PATCH)**, not §5.8's suggested MINOR
(form-only, no new capability or behaviour change; the red team reviewed the divergence and declined
to overrule — see the v9.102.5 entry in `plugin/docs/decision-log.md`). Both manifests → 9.102.5;
`designer.toml`/`reviewer.toml` regenerated body-only.

**Why:** `prompting-conventions.md`'s own stated trigger (a model-generation change) recurred with the
Claude 5 defaults; proposal 33 §12.2 pre-authorized exactly this one Fable sprint under the $50 cost
ceiling (§4) and its two-step gate (scope note first, owner go at launch). The audit's own finding
stands: the surface's residual defect is form (in-file rule repeats, war-story parentheticals), not
model-specific scaffolding.

**Impact:** `plugin/agents/{designer,reviewer}.md`, `plugin/skills/{absorb,design,discover,implement,
learn}/SKILL.md`, `.codex/agents/{designer,reviewer}.toml`, `plugin/runtime/plugin-metadata.json` +
both manifests → 9.102.5. Spend `[ESTIMATED, NOT MEASURED — CONV-13]`: ≈$7.7 (≤$12 with margin), well
under the $50 cap — no live token metering exists (proposal 33 R-12). `factory/backlog/BL-0111-*.md`
→ `done`. Full sprint log, per-file table and red-team verdict matrix:
`docs/proposals/36-fable-prompt-recalibration-sprint.md` §10.

## 2026-09-03 — BL-0069: CI vehicle for the factory's own engine test corpus is GitHub Actions

**What:** closes BL-0069 (the factory's dozen `plugin/scripts/test-*.mjs` suites — the only proof
for load-bearing engine behavior like DR-117 recovery classes, DR-118 gate-worktree lifecycle,
DR-060 serialization, R10/R11 runtime-switch contracts — were previously run only when an agent
remembered to invoke them by hand; LESSON-0151 names this rot pattern). The Fix plan's step 4
required this item to record its own vehicle choice rather than assume one: **GitHub Actions**,
not a local scheduled routine. Reasoning: `github.com/MineiToshio/panda-corp` is a **public** repo
(verified live via `gh repo view --json visibility` this session) — GitHub Actions minutes are free
for public repos, so the cost concern the item raised as the alternative's rationale (avoiding
Actions spend) does not apply. GitHub Actions also gives a genuinely push-independent trigger
(`on.schedule`) plus a native, owner-visible status check on every commit, which a local routine
would have to reinvent.

**What shipped:** `.github/workflows/factory-engine-tests.yml` — triggers on push to `main` touching
`plugin/**`, a daily cron (`17 6 * * *`, to catch environment/date drift even without a push) and
`workflow_dispatch`. It runs `plugin/scripts/run-engine-tests.sh` (new), which globs every
`plugin/scripts/test-*.mjs`, runs each with `node`, and fails loud (non-zero exit, naming every
failed suite) if any one of them does — including refusing to report success if the directory is
empty (DR-078: no silent green). Proven by `plugin/scripts/test-run-engine-tests.sh`: synthetic
all-passing/one-broken/empty fixtures for the aggregation logic, plus a run against the REAL corpus
(structural proof: workflow YAML parses and wires push+schedule+the runner; a real Actions trigger
cannot be exercised from a local script).

**Notable finding while proving this against the real corpus:** `test-codex-executor.mjs` is
currently RED (2/51 assertions failing) — a hardcoded rollout fixture timestamp
(`1784730769` = 2026-07-22T14:32:49Z) has lapsed relative to today (2026-09-03), so the dispatcher's
plausibility check now rejects it. This is a live instance of exactly the rot LESSON-0151 describes
and exactly what this new CI trigger exists to surface — filed as **BL-0122** (fix deferred there,
out of scope for BL-0069 itself, which only wires the trigger for what already exists).

**Why:** DR-103 routes a factory-tooling change through `factory/backlog/`; the vehicle choice is
an infra/CI decision affecting how the factory verifies itself, hence recorded here per the item's
own "Done when" (decision log records the choice) rather than left implicit in the commit.

## 2026-09-03 — BL-0051: a derogated blessed reviewer test is RE-BLESSED by the independent reviewer, not escalated to the owner

**What:** `factory/standards/build-orchestration.md`'s recovery-ladder section is amended: the
`deadlocked-contract` rung no longer shares `architectural`'s "early block needs-owner" routing. A blessed test
asserting a contract a `dependsOn` sibling WO intentionally derogates is now BROKEN in-run — the engine hands the
diagnosed blessed TEST file(s) to the independent `repairGateTest` reviewer as a **RE-BLESS** (prove the
derogation is declared in the FRD's work orders, then rewrite the assertions to the new contract without
weakening coverage), and only falls back to the `needs-owner` block when the reviewer UPHOLDS the test or the
independent verification can't confirm the re-bless. The standard now states the fail-closed conditions and that
`seam.files` for this class must be the blessed test path(s).

**Why:** the ladder documented a class the engine could recognize but not resolve. On Mission Control's FRD-23
SSOT split (run `wf_3215e43e-5c1`, 2026-07-07) a *correct* build ended `blockedReasons: {frd-23: "error"}` after
11 agents, and a human had to hand-edit a blessed reviewer test — exactly the DR-080-sensitive action the
automation exists to own. DR-080 is not relaxed by this: the edit was always the reviewer's to make; the change
routes it to that role instead of to the owner's inbox. The prevention half (a plan must never put the re-bless
behind a `dependsOn` edge on the derogating WO) lives in the `architecture`/`iterate` planning skills — see
`plugin/docs/decision-log.md` v9.102.0 for the full change.

**Impact:** `factory/standards/build-orchestration.md` · `factory/backlog/BL-0051-*` (→ `status: done`) ·
`factory/memory/LESSON-0002` + `LESSON-0104` (back-linked; LESSON-0104's manual unblock is now the historical
branch, and a harvest line is queued in the gitignored `factory/memory/_inbox.md` for the librarian to
merge/promote). No constitution or `registry.yaml` change — this refines an existing DR-117 rung rather than
adding a new decision rule. Plugin/engine side: v9.102.0, OVERLAY_VERSION 8.81.0 (sequential after BL-0112's
8.80.0).

## 2026-09-03 — BL-0112: PERF-3 flipped `aspirational` → `wired` — the mechanism already existed, the registry hadn't caught up

**What:** closes BL-0112 (proposal 31 T1.1). `factory/standards/rule-registry.md` marked **PERF-3** (no
waterfalls/dedup/barrel imports in hot paths) `SHOULD | review-only | aspirational` — the sole surviving
aspirational row across 157 rules. Investigated before building anything new: Biome's `noBarrelFile` +
`noReExportAll` (`performance` domain) were **already** set to `error` in the canonical
`plugin/templates/stack-a-nextjs/biome.json` (added 2026-06-19, commit `6d1e3790`, v8.22.0) and already run
fail-closed by `verify.sh`'s `pnpm biome check . --error-on-warnings`. `plugin/templates/rules/
web-performance.md` even already documented this in prose ("mechanically banned by Biome noBarrelFile/
noReExportAll in the canonical biome.json"). So the barrel-import half of PERF-3 was already wired — the
registry row was simply stale documentation debt, not a missing mechanism.

**Verified live (not assumed, CONV-13):** sandboxed the canonical `biome.json` in a throwaway git repo and ran
`npx @biomejs/biome@2.5.1 check . --error-on-warnings` against two fixtures — RED: a seeded barrel file
(`export * from "./button"`) + a hot-path import from it (`@/components`) → exit 1, both
`lint/performance/noBarrelFile` and `lint/performance/noReExportAll` fired. GREEN: the same import rewritten
against the concrete file (`@/components/button`, no barrel) → exit 0, silent. Both the "fires on a seeded
violation" and "stays silent on a legitimate one" halves of the item's Tests section are proven.

**What shipped:** a permanent regression canary — `plugin/templates/stack-a-nextjs/canary.sh` step 1b seeds the
same barrel-file fixture under `src/__canary__/__barrel__/` and asserts `biome check --error-on-warnings`
rejects it (DR-079: a canary that only proves "still RED", never "stays GREEN", by design — the GREEN half is
proven by every clean build already). Registry row flipped: PERF-3 now `wired`, naming the real checker
(`noBarrelFile`+`noReExportAll` in `verify.sh`, canary-proven). Burn-down prose updated: **0 aspirational rows**
(MUST and SHOULD) for the first time. `OVERLAY_VERSION` 8.79.0 → 8.80.0 (new canary check, compatible) and
plugin `9.101.0` → `9.101.1` (PATCH — a gate-strengthening fix, no new skill/agent capability, per plugin/docs/
decision-log.md).

**Out of scope (per the item):** did not introduce a new `MUST` (learn's own rule: new MUSTs start as SHOULD/
warning) and did not attempt to mechanically check the waterfall/dedup/dynamic-import thirds of PERF-3 (runtime
data-fetching shape, not a static import-graph fact — stays review-only; the row is `wired` because a real
checker now backs at least one of its named failure modes, the same bar every other `wired` row clears).

## 2026-09-03 — BL-0117: Artifacts publish path for design mockups investigated and rejected — local server stays

**What:** Proposal 33 R-62 flagged that Anthropic's Artifacts feature has zero uses in the factory while design
mockups are served locally (`.claude/launch.json` → `python3 -m http.server` on :4000/:4180) — filed as BL-0117
with the fix plan "publish one mockup set as an Artifact from the `design` skill's flow, keeping the local server
as fallback." Investigated directly rather than assumed: (1) no agent in `plugin/agents/*.md` — including
`designer.md`, the agent that owns the `design` skill's mockup generation — lists an `Artifact`-creation tool in
its `tools:` frontmatter, and this session's own tool grant has none either; (2) no MCP config or cached
`docs/en/artifacts` reference exists anywhere in the repo describing a programmatic publish call; (3) Artifacts,
per Anthropic's own docs, render and publish **inside an interactive claude.ai/Claude Desktop chat** — the owner
clicks "Publish" on content Claude just generated in that conversation. There is no tool surface for an
autonomous skill (running headless via Claude Code's `Read`/`Write`/`Edit`/`Bash`/`WebSearch`/`WebFetch`) to
create or publish one on its own, unlike even `DesignSync` (DR-058), which at least exposes `list_files`/`get_file`
for polling — Artifacts expose nothing at all to any agent here.

**Verdict:** same shape as the DR-058 `DesignSync` precedent (owner-driven surface, agent cannot pilot it) but
with no partial automation available at all — the "design skill's flow" framing in the fix plan is not
achievable as written. This is the Tests section's documented alternate branch ("a 'no, the local server is fine'
verdict closes the item as tried-and-rejected"), reached here by technical infeasibility rather than a taste
call: the local `python3 -m http.server` review surface (`.claude/launch.json`) **stays**, and `plugin/skills/design/SKILL.md`
is not changed. If Anthropic ships a tool-callable Artifacts publish API reachable from a headless Claude Code
session, this verdict should be revisited.

**Why:** DR-103 routes a factory-tooling defect/change through `factory/backlog/`; BL-0117 is closed
`done` per its own "Done when" bullet 2 (decision-log records why the local server stays) — no code or skill
prose touched, `Out of scope` (Mission Control itself, the Claude Design canvas flow) respected.

## 2026-09-03 — Memory promotion sitting: 12 lessons promoted to standards, 1 held (proposal 33 §12.4)

**What:** the owner's §12.4 decision (option i) was to clear the `promotion: proposed` queue in ONE `/pandacorp:learn`
sitting instead of draining it organically. Thirteen lessons were queued (range 2026-06-30 → 2026-08-25, oldest 9 weeks).
Twelve promoted, one held. Seven new registry rows, one widened rule; `check-standards.sh` recount 150 → 157.

| Lesson | Target | Rule |
|---|---|---|
| LESSON-0113 | `document-consistency.md` §"Promise without mechanism" | **DOCC-5** (MUST) |
| LESSON-0005 · LESSON-0009 · LESSON-0103 | `conventions.md` §"Verified traps" | **CONV-14** (SHOULD) |
| LESSON-0069 | `conventions.md` CONV-13, scope widened | **CONV-13** (MUST) |
| LESSON-0123 | `conventions.md` §"User-facing copy voice" | **CONV-15** (SHOULD) |
| LESSON-0090 | `infra.md` (new gitignored state) | **INFRA-5** (MUST) |
| LESSON-0105 · LESSON-0109 | `infra.md` §"Safety gates match TEXT" | **INFRA-6** (MUST) |
| LESSON-0078 | `build-orchestration.md` §5 gate hygiene | **BUILD-2** (MUST) |
| LESSON-0040 | `build-orchestration.md` §5 gate hygiene | **BUILD-3** (MUST) |
| LESSON-0119 | `plugin/docs/routines.md` §"Prerequisite: unattended permissions" | doc rule; closes **BL-0054** |
| LESSON-0096 | **HELD** — `blocked-by: BL-0099` | stays `promotion: proposed` |

**Why LESSON-0096 was not promoted.** Proposal 33 R-71: the lesson calls a `ScheduleWakeup` outside `/loop` "a misuse",
while `plugin/skills/implement/SKILL.md:70,77` MANDATES exactly that as the build supervisor's ~2-minute lease-renewal
timer, and the platform docs do not forbid it. The lesson is `agent-inferred` at `confidence: medium`; promoting it as
written would codify a rule the factory's largest skill violates by design. BL-0099 resolves it on one supervised build.
A `blocked-by` note now lives in the lesson body, splitting the undisputed half (never spawn a bridge agent to wait for a
background completion notification) from the disputed half (the `/loop`-only scoping claim).

**Why LESSON-0113's promotion is deliberately narrow (R-36).** The audit counted ~12 instances of "promise without
mechanism" and the existing loop had already DETECTED six (BL-0055/0063/0069/0088/0089/0090); what failed was closing
them, which no new MUST-check fixes. So DOCC-5 is a forward obligation on the author of a trigger claim (name the
installed call site as `path:line`, ship the wiring, or cite a tracked `BL-*`, in the same change) and explicitly NOT a
mandate to re-audit or re-file already-tracked items. It reaches the genuinely untracked instances (R-43, R-47/R-48,
R-12, R-72) by binding the next edit that touches them.

**Propagation (DR-051).** CONV-14 and CONV-15 are project-facing: one bullet block each in
`plugin/templates/rules/code-conventions.md` (`applies_when: always`); CONV-13's widened scope propagated to
`plugin/templates/shared/AGENTS.md.tpl` and to `AGENTS.md` rule 12. `OVERLAY_VERSION` 8.78.0 → 8.79.0 so `upgrade`
carries them into existing projects. DOCC-5, INFRA-5/6 and BUILD-2/3 ship NO rule-library entry, stated as a decision:
`build-orchestration.md` is explicitly factory-internal/not-injected, the two infra rules govern the factory's own
hooks/state layer, and `document-consistency.md` has never had an operative rule file.

**Known compliance gap, not fixed here.** CONV-15 bans the em dash in product copy; Mission Control's own Manual copy is
full of them. Retroactively rewriting it is out of scope for a promotion sitting and would be a large, purely cosmetic
diff. New copy written from today complies; the existing corpus is left as-is deliberately rather than silently.

**Lesson bookkeeping (BL-0088 contract).** Each promoted lesson carries `promotion: approved` + `status: active` + the
target in `links:`; the seven that were `candidate` got their `INDEX.md` line. `validate-memory.sh` 0 (177 lessons, 33
active), `check-standards.sh` 0 (157 rules → 33 wired · 123 manual · 1 aspirational SHOULD · 0 aspirational MUST).

**Docs touched:** `factory/standards/{conventions,document-consistency,infra,build-orchestration,rule-registry}.md`,
`AGENTS.md`, `plugin/docs/routines.md`, `plugin/templates/rules/code-conventions.md`,
`plugin/templates/shared/AGENTS.md.tpl`, `plugin/templates/OVERLAY_VERSION`, the 13 lesson files + `INDEX.md`,
`factory/backlog/BL-0054-*` (closed), Mission Control's `estandares-y-reglas` Manual page (DR-046, both the `.md` and
the TSX component that actually renders it).

## 2026-09-03 — PORT-2 names the sonnet+effort:high hybrid as a documented STANDARD variant (proposal 33 R-06/R-07, plugin v9.98.11)

**What:** `factory/standards/agent-portability.md` PORT-2's tier table lists only MECH/STANDARD/JUDGE, but
`analytics`/`devops`/`librarian`/`security-auditor` (`plugin/agents/*.md` frontmatter, verified live) all pin
`model: sonnet` + `effort: high` — a de-facto 4th tier that was load-bearing (per
`generate-codex-agents.mjs:106-123`'s comment, it is why the silent downgrade incident of 2026-07-04 hit
exactly those four agents) but unnamed in the canonical vocabulary. Added one paragraph under the PORT-2
table naming it explicitly as a **documented variant of STANDARD, not a promoted tier** — the vocabulary
stays MECH/STANDARD/JUDGE — reserved for agents that run once per project phase, contrasted with the five
plain-`sonnet` STANDARD workers (`backend-dev`/`frontend-dev`/`implementer`/`researcher`/`test-writer`) that
run many times per work order/FRD, where raising the default effort would compound cost. Closes proposal 33
R-06 (`docs/proposals/33-model-era-audit.md` §6/§14.2).

**R-07 (the "minimal/low" vs `model-tiers.json`'s "low" wording drift) was found already fixed** by
`BL-0113` (commit `00c8c095`, same day) when re-locating the audit's `agent-portability.md:44` citation —
the line had moved to `:47` after DR-120's edits and already reads `gpt-5.6-luna (effort low)`, matching
`plugin/runtime/model-tiers.json`. No further action needed; recorded here only so the audit's row is not
left looking unaddressed.

**Manual (DR-046) checked, not changed:** `mission-control/src/lib/manual/*` and
`content/manual/concepts/{estandares-y-reglas,multi-runtime}.md` were grepped for a restated
MECH/STANDARD/JUDGE mapping — neither hand-authored page duplicates the per-runtime table (one names the
three tiers generically, the other points at the standard as the source of truth), so neither goes stale
from this addition; no edit was needed.

**Why now:** Wave 0 of proposal 33 (owner-approved 2026-09-02, §14.2 step 4 names this exact `learn` run,
filed as "no decision needed, zero risk").

## 2026-09-03 — Codex MECH tier re-mapped off a retired model id (BL-0113)

**What:** `factory/standards/agent-portability.md`'s tier table (PORT-2/rule 11) pinned Codex's MECH tier to
`gpt-5.4-mini`, retired from Codex 2026-08-31. Re-mapped to `gpt-5.6-luna` per the verified replacement
table at https://learn.chatgpt.com/docs/models (accessed 2026-09-02): *"replace `gpt-5.4` with
`gpt-5.6-terra` and `gpt-5.4-mini` with `gpt-5.6-luna`"*. Also corrected the effort wording ("minimal/low"
→ "low", matching what `generate-codex-agents.mjs` actually emits — closes proposal 33's R-07). `AGENTS.md`
rule 11's inline Codex mapping and Mission Control's `RuntimeComparison.tsx` Manual row updated in the same
change so no copy of the table is left stale (closes the sweep's finding N3, open since 2026-07-05 per
`docs/proposals/30-factory-contradiction-sweep.md:108`).

**Left unchanged, deliberately:** `STANDARD`/`JUDGE` stay on `gpt-5.5`, even though it is now cost-inverted
against `gpt-5.6-sol`/`gpt-5.6-terra` — the card (`factory/backlog/BL-0113-*.md`) scopes this fix to the
*retired* id only; re-tiering the other two is a separate, undecided call, left explicit rather than
silently folded in.

**Checked, not fixed:** whether Codex offers alias ids (so a tier could point at a rolling alias the way
the Claude half does via `model-tiers.json`'s `haiku`/`sonnet`/`opus` aliases) — `[UNVERIFIED, single
source]`, learn.chatgpt.com/docs/models shows only dated ids, no alias mechanism. Full detail:
`plugin/docs/decision-log.md` v9.98.1. Does not reopen or extend DR-120 (Codex build-write remains frozen);
this is maintenance of already-generated, drift-gated machinery so a read/review dispatch does not
hard-fail on a dead id.

## 2026-09-02 — The standards catalog gate goes green and gets a trigger (BL-0055)

**What:** `bash factory/standards/check-standards.sh` exits **0** again. Two standards had shipped without
their rows in `factory/standards/rule-registry.md` — `document-consistency.md` (DR-116) and
`single-source-of-truth.md` (DR-115) — which held the catalog gate RED on a clean tree since 2026-07-09.
Nine rows added, each derived from the standard's own *How it is verified* section and registered
**honestly as `manual`** (none is `wired`; the enforcement is a NAMED step, not a script):
`DOCC-1..4` (fresh-set verifier at the spec/architecture phase gates · supersession-completeness at
`learn` 5b and `change`/`iterate` · bounded candidate-set detection · the advisory
`pandacorp-consistency-sweep`) and `SSOT-1..5` (one writer per fact · derive-on-read through one resolver ·
the honest-cache conditions · enforcement-by-construction when a stale copy is retired · the doc-lint
`status.yaml` schema-drift flag). The counts paragraph was recounted live (`awk` over the rule rows,
header/separator excluded): **146 rules → 31 wired · 114 manual · 1 aspirational SHOULD · 0 aspirational
MUST** — the pre-existing header had already drifted from the live table (137, not the stated 138) before
this change; the hardcoded-count defect itself and its automated recount stay with BL-0091.

**The decision (the item offered two options):** the checker gets its trigger from **the routine + the
skill**, not from a Stop hook. `check-standards.sh` now runs (a) as step 0 of the weekly
`pandacorp-consistency-sweep` routine — where a FAIL is filed as a `BL-*` like any other confirmed
contradiction, never edited away — and (b) at `learn` step 5c, whenever a change touched
`factory/standards/`, reporting its exit code. A Stop hook would fire on every turn of every session to
catch a class of defect that can only be *introduced* by a standards edit; the two named triggers sit
exactly where that edit happens and cost nothing the rest of the time. The triggers are documented in the
script's own header, so the next reader learns who runs it from the file itself.

**Why it mattered:** a red gate nobody can go green on stops being read — and this one had no caller at
all (`grep -rn check-standards` found none), so the omission it exists to catch landed and sat for eight
weeks, and every later `/pandacorp:learn` had to reason about whether it caused the pre-existing red.
Promise-without-mechanism one level up: the *checker* of the catalog had no trigger. Proof: RED before
(exit 1, the two FAILs), GREEN after (exit 0, 31 files), and a canary — a throwaway `zz-canary.md` with a
valid preamble and no registry row still REDs the gate, so it detects the next omission.

**Docs touched:** `factory/standards/rule-registry.md` (rows, preamble, counts),
`factory/standards/check-standards.sh` (Run-by header), `plugin/docs/routines.md` (sweep step 0),
`plugin/skills/learn/SKILL.md` (step 5c), `factory/backlog/BL-0055-*` (closed) and a pointer in BL-0091,
whose Fix-plan step 1 this satisfies. Out of scope, unchanged: re-auditing the other rows'
enforcement status (docs/proposals/24).

**Side finding, recorded not fixed (out of this item's Fix plan):** `single-source-of-truth.md` is also
absent from the `factory/standards/README.md` category index (`document-consistency.md` is there) — the same
shipped-without-registering omission, in the one place `check-standards.sh` does not look. No id was claimed
for it here to avoid racing a `BL-*` number with the parallel dispatcher; it needs one line in the
Engineering/Data row and, ideally, an index check in the same script.
## 2026-09-02 — Codex runtime freeze (DR-120): every non-Claude runtime is read/review-only again

**What:** the owner took `docs/proposals/33-model-era-audit.md` §12.1 **option (B)**. Codex's build-write
capability is **frozen**: Codex, Cursor, OpenCode and any other non-Claude runtime may read project build
state, review it and report on it, and may write none of it. Three consequences, all recorded rather than
implied:

1. **PORT-5's `EXPERIMENTAL/attended_foreground/targeted-only` profile is WITHDRAWN.** Promoted 2026-07-15
   by BL-0081, it authorized one FRD or one ready change, foreground, `<=7200` cumulative seconds, zero
   automatic restarts, ending in `implementation`. It is gone — not narrowed, withdrawn.
2. **R10 (installed cross-runtime switch) and R11 (`LIVE_OVERNIGHT`) are SUSPENDED, not failed.** Their
   procedures stay in the standard verbatim, alongside the governed sequential contract and the executor
   playbook, explicitly marked as specification rather than permission, so a reopen restarts from a written
   contract instead of a redesign. No run is scheduled; no work may be scoped against them.
3. **Proposal 32 §13.1's permanent dual-runtime change protocol survives only for what is still generated
   and still drift-gated** — the two plugin manifests, the `.codex/agents/*.toml` mirrors, the
   `.agents/skills` symlink and `check-derived-drift.sh`. No new Codex-side capability work until the
   trigger fires.

**Reopen trigger, verbatim** (proposal 32's independent review): *"Codex ships wake-capable local
scheduling."* Nothing else lifts the freeze, and lifting it is the owner's call, not an agent's.

**Why:** the evidence balance, re-read for this decision. The only rationale ever recorded for
dual-runtime was cross-check (`docs/proposals/25:5`); a repo-wide grep for vendor-lock-in, resilience or
cost rationales returns zero matches, so those were never argued or sized. The only demonstrated benefit
was a single review that was self-referential — `LESSON-0067`, produced inside the very portability layer
Codex was part of. The certified profile ran **zero production builds in the 49 days** it was available,
while §13.1's protocol was paid on every factory change. The only recorded harm came from *write* access
and its root cause is still **UNKNOWN** (BL-0035). Continuing (option A) meant a repeated three-hour-plus,
owner-supervised, real-spend R11 run; dropping entirely (option C) would have made `LESSON-0067`'s
cross-check structurally impossible and required superseding DR-113. Freezing is the reversible middle: it
stops the spend now and keeps the design retrievable, with a falsifiable condition for resuming.

**This explicitly reopens proposal 32 §15 decision #4** — *"Unattended Codex `implement` approved as
mandatory. It is designed into the durable executor and certified by R11."* That decision is superseded:
unattended Codex `implement` is not mandatory, is not certified, and is not being pursued. It was taken on
2026-07-11 on the expectation that R11 would be run; 49 days of zero real usage is the new evidence that
was not available then. Reopening it again requires re-taking that decision and re-recording DR-120.

**Impact — the policy, not just the prose.** `factory/decisions/registry.yaml` gains **DR-120**
(`requiere_humano: true`). `factory/standards/agent-portability.md`: the PORT-1 matrix row and its reading
note, the PORT-5 permission-boundary section (rewritten), the R10/R11 headings, the governed sequential
contract and executor playbook (banner-marked SUSPENDED), the Claude-only table, "How it is verified" and
"Why". `factory/standards/rule-registry.md` PORT-5 row · `factory/standards/build-orchestration.md:489` ·
`AGENTS.md:98` · `plugin/skills/implement/SKILL.md` (frontmatter description, runtime-selection block,
targeted-build note, unattended SOP, BL-0074 note) · `plugin/templates/shared/AGENTS.md.tpl:31` ·
`plugin/docs/runtime-executors.md` (the promoted-surface section banner-marked SUSPENDED) ·
`plugin/scripts/verify-before-stop.sh:33` (a stale "until the later R6/R7 promotion" comment).
**DR-113 was amended in the same change, not left to contradict DR-120:** its `default` used to state
the narrow Codex write authority as policy, which would have been two authoritative registry entries
disagreeing about the same fact (exactly DR-116's failure class). Its write clause now reads
*"CODEX BUILD AUTHORITY IS ZERO — SUPERSEDED BY DR-120"* and points there; DR-113 keeps the read side
(one AGENTS.md, one skill set, one set of standards, generated mirrors, neutral tiers, strict runtime
locality), which the freeze does not touch.

The machine-readable half matters more than the prose: `plugin/runtime/skill-runtime-policy.json`
(`implement.codex.status: EXPERIMENTAL → FALLBACK`), `plugin/runtime/skill-capabilities.json` and
`plugin/runtime/capability-ownership.json` (`codex_product_executor.certification: EXPERIMENTAL → FROZEN`,
with the historical canary evidence retained as the record a reopen would resume from). **The freeze is
therefore self-enforcing today:** `plugin/scripts/launch-codex-implement.sh:16` already exits 3 when the
policy is not `EXPERIMENTAL`, and `plugin/runtime/codex/supervisor.mjs:31` already throws
*"attended_foreground is not enabled by canonical policy"* — no new machinery was written, the existing
fail-closed checks simply now deny. `plugin/scripts/check-skill-capabilities.mjs` was inverted to assert
the frozen state, so a silent re-promotion fails the gate instead of passing it.

**Codex backlog triage (each decided on its own evidence, none deleted).** `BL-0030` **raised p1 → p0 and
kept live** — it is the *mechanism* of the freeze, not a casualty: `plugin/runtime/enforcement-policy.json`
still says `sandbox_mode: "workspace-write"`, so read-only is prose against configuration, and that is the
same configuration that preceded BL-0035. `BL-0032` kept live as a guardrail (stopping Codex from
auto-invoking mutating internal engine skills matters more under read/review-only, not less). `BL-0031`
annotated `blocked-by: DR-120` for its build-profile half, with its guardrail half folded into BL-0030.
`BL-0113` (the retired `gpt-5.4-mini` MECH pin) **stays open and is not blocked**: the agent TOML mirrors
are still generated and drift-gated, and a read/review dispatch to a retired id hard-fails exactly like a
build dispatch would — its body now carries the verified replacement mapping. `BL-0044`, `BL-0051`,
`BL-0052`, `BL-0069`, `BL-0074` and `BL-0082` were checked and left untouched: they mention Codex or R10/R11
but none of them exists to serve Codex write capability. **The backlog schema has only
`open | doing | done`** — there is no `wontfix`/`frozen`/`superseded` state and no tag field, so a frozen
item stays `open` with an explicit `blocked-by` banner in its body rather than being falsely closed.

**Closed by this change:** `BL-0094` (`CLAUDE.md:15` contradicting `AGENTS.md:98`) — closed with its
preferred fix rather than the minimal one: `CLAUDE.md` no longer restates the runtime build boundary at
all, it points at AGENTS.md §Runtime portability, so the restatement cannot drift again because it no
longer exists. `BL-0084` (Mission Control's Manual asserting Codex is read-only) — the page was stale in
the *other* direction and is now correct for the current policy, along with three sibling surfaces the card
never named. DR-116's supersession-completeness sweep was run and is recorded below under Verification.

## 2026-09-02 — Proposal 33 §12: the six remaining owner decisions (Fable, MC share, memory funnel, live validation, routine permissions, model tiers)

**What:** the owner resolved the rest of `docs/proposals/33-model-era-audit.md` §12 in the same sitting as
the Codex freeze. Each below is the decision plus what it does and does not authorize.

**§12.2 Fable — (i) + (ii).** The opt-in-only policy is **unchanged**: Fable is never auto-selected
(CONV-12/DR-111 stand as written). On top of that the owner **pre-authorized exactly one** Fable sprint, for
**BL-0111**'s R-02 prompt-surface recalibration against the Claude 5 generation. Two conditions bind before
any spend: a `docs/proposals/` note recording scope, expected cost (+$13.20 in call-units over the same
sprint on Opus 5) and success criteria must exist first — exactly as proposal 26/DR-114 did — and the owner
gives an explicit go at launch time. Recorded by **extending DR-111's `nota`** rather than filing a second
model-tier DR: a single-use pre-authorization is not a recurring rule with a default, and duplicating the
tier policy into a second entry is the drift class DR-115 exists to prevent.

**§12.3 Mission Control's effort share — (i) accept, conditioned.** 900 of 1,172 commits (76.8%) go to a
tool with `return_type: personal` and no market hypothesis — and it is also the only UI the owner uses
daily, and its gamification is documented owner taste, so the memory evidence contradicts cutting it. The
ratio is accepted **on the condition that the mirror function is funded first**, because the mirror function
is what justifies the ratio and it has visibly drifted. Those two fixes are **R-47** (the `blueprint` slug
orphaning the Manual's architecture page) and **R-48** (the skill-dir ↔ flow drift test). Neither is a
factory backlog item and neither has a `BL-*` id: per AGENTS.md's routing rule and proposal 33 §14.1 ground
rule 2, a Mission Control change goes to that project's own `.pandacorp/inbox/changes/` queue via
`/pandacorp:change`. They are cited here as the condition, not filed here. No registry rule — this is a
budget posture, not a recurring decision with a default.

**§12.4 Memory funnel — (i).** Fix the three bugs in order **BL-0090 → BL-0088 → BL-0089**, then clear all
13 `promotion: proposed` lessons in one `learn` sitting, in the order **LESSON-0113 first**, then — after
**BL-0099** resolves the `ScheduleWakeup` contradiction — **LESSON-0096**, then the remaining eleven.
Nothing was promoted in this change: promotion is `/pandacorp:learn` plus the owner (DR-047), and this
sitting only records the decision and its sequence.

**§12.5 Live validation of DR-117/DR-118 — (ii) then (i).** `gateConverge` is a ~140-line, five-branch state
machine with no engine tests and no CI, and its only post-ship refinements came from the Codex canary track
— which the freeze has just ended. So: **one supervised real `powerful` build first**, carrying four
canaries simultaneously — **BL-0096** (cost/token telemetry), **BL-0102** (`/goal` falsification),
**BL-0110** (DR-100 granularity measurement) and **BL-0099** (the ~2-minute heartbeat re-firing outside
`/loop` with no duplicate spawns) — and **then** BL-0063's mock-worker harness as the durable fix. The
dependency was written into BL-0099 and BL-0102 as an explicit `## Depends on` section so neither
commissions its own build. The build itself is real spend and stays an owner gate (DR-005).

**§12.6 Routine permission posture — (ii), and explicitly not (iii).** New registry rule **DR-121**: set each
recurring Desktop task's per-task permission configuration to **`dontAsk`** and keep the allowlist current
via `fewer-permission-prompts`, refreshing the allowlist **before** flipping the posture. `dontAsk` makes
the allowlist the entire permission surface, which turns the recorded failure — a routine silently stalling
on an approval nobody is there to give (BL-0054, BL-0085, LESSON-0119, three instances) — into a loud
denial. `auto` was rejected on the merits: it is a per-action classifier that widens approval with nobody
present, on a machine whose one permanent data loss still has root cause UNKNOWN. `--permission-prompts
none` stays `[UNVERIFIED]` — it is not on the headless docs page and must not be treated as a mechanism.
Implementation is **BL-0103**, not done here.

**§12.7 Model tiers — four verdicts.** *Copywriter:* **blind A/B before any change** — the reason to move it
off `opus` is tier coherence, not the $1–2.30 per project, and DR-114 rule 5 makes a frontmatter pin
governance-gated so it can never be an agent's silent edit. No `BL-*` card covers this; it lives in this
entry until someone runs the A/B. *Haiku 4.5:* **monitor only** — retirement is not sooner than 2026-10-15
(platform.claude.com/docs/en/models/overview, accessed 2026-09-02) and only the **alias** is pinned, so
there is nothing to migrate; pinning a dated id would re-introduce exactly the staleness BL-0113
demonstrates on the Codex side. *DR-015 intra-family diversity:* **unchanged** — no repo evidence measures
the 4→5 intra-family gap either way, and the alternative depended on routing the judge to a non-Claude
family, which the Codex freeze has just removed from the table. *Test-writer escalation asymmetry
(BL-0115):* **decided — the asymmetry is INTENTIONAL**, on DR-015 builder/verifier diversity: when the
implementer escalates to opus, holding the test author at the worker model is what keeps builder and
verifier on different models precisely on the hard work orders where that independence pays. Recorded as a
comment at the engine dispatch site and **BL-0115 closed**.

**Why (all six):** the audit's own framing — for §12.7's fourth item, *"the current silence is the actual
defect"* — generalizes. Each of these had drifted into an unwritten default that nobody could cite. Writing
them down costs one entry; leaving them undecided kept accruing the tax the audit measured.

**Impact:** `factory/decisions/registry.yaml` — new **DR-121**, DR-111's `nota` extended (no duplicate
entry). `factory/backlog/`: BL-0115 closed `done`; BL-0099 and BL-0102 gained `## Depends on`. Engine
comment in `plugin/templates/shared/.claude/engines/pandacorp-build.js` at the `test-writer` dispatch.
Nothing else was implemented — BL-0103, BL-0111, BL-0088/0089/0090, BL-0063 and the supervised build remain
open work with their sequences now recorded.

## 2026-08-31 — `/pandacorp:review-launch` sweep over `release`-phase portfolio (DR-043, scheduled run)

**What:** Scanned `factory/portfolio.md` for `Fase: release` projects (PandaCast stays `product`, out of
scope). Two qualified, both re-verified with live evidence (CONV-13), not trusted from the prior
2026-08-03 note. **Mission Control** — `com.pandacorp.mission-control` launchd service has a live PID
(20228) and answers HTTP 200 on `:1987`; verdict unchanged, **no aplica** (`return_type: personal`, no
market hypothesis). Corrected an over-assertion from the prior sweep: the "commits llegan a diario" claim
no longer holds live — last factory commit is 2026-08-25, a 6-day gap as of this check — noted honestly,
not treated as an abandonment signal on its own. **PersonalPage v2** — re-fetched `toshiominei.com` live:
still serves the pre-rebuild Pages Router site (old font/CSS fingerprints, `/en/projects` still 404), the
same DNS/Vercel cutover gap found 2026-07-28, over a month with no cutover commit in `personal-page-v2`'s
git log. `NEXT_PUBLIC_POSTHOG_KEY` still empty; PostHog provenance check still fails (only "JobLeap AI" org
reachable) — no real numbers read. **New this sweep:** the PRD's 60-day reach kill-signal window nominally
expires ~2026-08-30 — today is 2026-08-31, past that date — but the window is defined from a "shared
launch" (posted to LinkedIn + dev communities) that never happened, since the site was never actually cut
over. Formally applying the reach-kill verdict against a precondition that was never met would be
fabricating a reading off a non-event; verdict stays **hold** on the operational blocker, not a kill-signal
determination. Flagged for the owner in the summary below rather than silently letting the date lapse.

**Why:** DR-043's post-launch loop, run unattended as a scheduled `/loop` job. It only measures and
records — it never kills/archives (owner gate). CONV-13 requires re-verifying live rather than trusting
the prior note's wording, which is what surfaced the Mission Control commit-cadence correction.

**Impact:** `factory/portfolio.md` rows for both projects refreshed (evidence + date; verdicts unchanged).
No code, no deploy, no PostHog config touched — those remain the owner's action.

## 2026-08-03 — `/pandacorp:review-launch` sweep over `release`-phase portfolio (DR-043, scheduled run)

**What:** Scanned `factory/portfolio.md` for `Fase: release` projects (PandaCast stays `product`, out of
scope). Two qualified, both re-verified with live evidence (CONV-13), not trusted from the prior
2026-07-28 note: **Mission Control** — `com.pandacorp.mission-control` launchd service has a live PID
(28958) and answers HTTP 200 on `:1987`; factory commit cadence continues daily through today — verdict
unchanged, **no aplica** (`return_type: personal`, no market hypothesis to instrument, usage signal is
positive). **PersonalPage v2** — re-fetched `toshiominei.com` live: still serves the pre-rebuild Pages
Router site (old font/CSS fingerprints, `/en/projects` still 404, `/en/blog` still the old post) — the
same DNS/Vercel cutover gap found 2026-07-28, unchanged after 6 days with no cutover commit in
`personal-page-v2`'s git log. `NEXT_PUBLIC_POSTHOG_KEY` still empty; the only PostHog org reachable from
this session is still "JobLeap AI" (Redirector) — provenance check (review-launch step 2b) fails, so no
numbers were read, only the documented queries left for the owner. Verdict unchanged: **hold**, blocked
by the same operational (not market) issue. The 60-day reach kill-signal window (0 contacts AND <100
visitors, due ~2026-08-30) keeps running against a site the public can't actually see.

**Why:** DR-043's post-launch loop, run unattended as a scheduled `/loop` job. It only measures and
records — it never kills/archives (owner gate).

**Impact:** `factory/portfolio.md` rows for both projects refreshed (evidence + date only, verdicts
unchanged). No code, no deploy, no PostHog config touched — those remain the owner's action.

## 2026-07-24 — Memory review/prune sweep (Phase 4, post-harvest)

**What:** Ran the review pass over `factory/memory/` following the 2026-07-24 harvest (which added
LESSON-0181/0182 and updated LESSON-0174 with a 3rd corroborating instance; not redone here). Confirmed
prune-freeze verdict live via `validate-memory.sh`: **INACTIVE** (`applied_in` union = 3 distinct
projects: mission-control, panda-corp, personal-page-v2), same as the 2026-07-21 sweep. Audited all 169
lessons (14 active / 155 candidate) for deprecate/reconcile/merge/drop/promote candidates: **no
deprecations** — even with the freeze inactive, no candidate is both never-retrieved AND genuinely stale
(most 0-citation candidates are narrow-trigger domain knowledge from the last ~3.5 weeks whose trigger
simply hasn't matched yet, not proven useless); **no reconciliations** (no contradicting evidence found
across the 5 `library-verdict` lessons or elsewhere); **no merges** (the obvious clusters — preview-tooling,
design-canvas, worktree-isolation, agent-verification — already have synthesis hubs from prior sweeps:
LESSON-0047, LESSON-0141, LESSON-0125, LESSON-0069); **no new reflection-pattern lesson** — considered the
LESSON-0175/0176/0177 Agent-tool cluster (steerability, cost lever, failure/resume) but rejected a synthesis
as premature (same single session/project, already adequately linked, no emergent insight beyond a list) and
instead added the missing cross-links (0177 <-> 0175/0176) as a minor safe curation edit. Promotion queue
unchanged at 11 lessons with `promotion: proposed` (LESSON-0005, 0040, 0069, 0078, 0090, 0096, 0105, 0109,
0113, 0119, 0123) — all already carry an adequately specific target + rationale, none needed refinement.
`INDEX.md` already matched the active set (14 lines); no delta edit needed.

**Why:** DR-047's Phase 4 prune/review loop, run on demand. Conservative-by-design per the loop-v2 anti-
poisoning stance: an inactive freeze lifts the *mechanism* for non-retrieval deprecation, it doesn't lower
the bar for what counts as "genuinely stale" — a young, fast-growing store (oldest lesson ~3.5 weeks) still
needs real time for narrow-trigger candidates to get a chance at retrieval before non-citation is read as
uselessness.

**Impact:** `factory/memory/LESSON-0175/0176/0177-*.md` (`links:` cross-references added only). No
`status`/`promotion` changes, no deprecations, no file deletions. `factory/memory/INDEX.md` unchanged
(verified in sync). Validator re-run clean post-edit: 169 lessons, schema-valid.

## 2026-07-20 — `/pandacorp:review-launch` sweep over `release`-phase portfolio (DR-043, scheduled run)

**What:** Scanned `factory/portfolio.md` for `Fase: release` projects (PandaCast stays `product`, out of
scope). Two qualified, both re-verified with live evidence rather than trusted from the prior 2026-07-13
note (CONV-13): **Mission Control** — confirmed the `com.pandacorp.mission-control` launchd service has a
live PID and commit cadence on the factory ran daily through 2026-07-16 (a 3-4 day gap since, not treated
as abandonment); verdict unchanged, **no aplica** (`return_type: personal`, no market hypothesis to
instrument). **PersonalPage v2** — re-checked `.env.local` (`NEXT_PUBLIC_POSTHOG_KEY` still empty) and the
PostHog MCP connection (`organizations-list` still returns only "JobLeap AI" / project "Redirector" — the
project's own PostHog account is not reachable from this session); verdict unchanged, **hold — sin datos**.
Now day 19 of the 60-day reach kill-signal window (build closed 2026-07-01, closes 2026-08-30); still
before the 30-day metrics checkpoint (2026-07-31), so no meaningful re-check is possible yet either way.

**Why:** DR-043's post-launch loop, run as a scheduled `/loop` job — closing it honestly (`sin datos` with
the reason, re-verified each run rather than carried forward from memory) per CONV-13 and the "read real or
honest empty" rule.

**Impact:** `factory/portfolio.md` (Veredicto/Última sync rows for both projects, dates only — no verdict
change). No kill/archive action taken (owner's decision, DR-043).

## 2026-07-15 — Three conversational/investigative process gaps become committed standards

A gap analysis of the owner's senior-engineering process against the codified catalog (full-registry
inventory + adversarial verification of every evidence citation) found the factory dense on build-time
verification but thin on the conversational/investigative layer. With the owner's gate passed
("ok, implementa todo"), three standards land (all `manual` with NAMED steps, registry 132→138 rules):

- **CONV-13 — owner-facing claims: evidence before assertion** (`conventions.md` + AGENTS.md rule 12 +
  the project overlay's AGENTS.md.tpl). The owner-stated hard rule of 2026-06-20 ("verify-before-telling")
  lived only in gitignored personal assistant memory — named in this log and DR-068's nota, but binding
  no subagent and no non-Claude runtime. Now committed: no fact asserted without an in-session tool
  observation; recorded state and subagent reports are re-verified; the unverified is labeled.
- **QUAL-14 — owner-attended live attempts: red-team the failure matrix first** (`quality.md`). Promoted
  from the owner-stated 2026-07-12 inbox note plus the R10 installed-certification series (repeated
  NO-GO canaries, each exposing a preventable failure class) and LESSON-0152 (a mock speaks the parser's
  dialect by construction; `promotion: approved`, back-linked).
- **DEBUG-1..4 — debugging/incident SOP** (new `debugging.md`, injectable `rules/debugging.md`,
  `applies_when: always`). Generalizes the BL-0035 precedent (timeline, suspect enumeration incl. a
  parallel runtime, the "attributable rather than mysterious" close) plus LESSON-0040 and the
  2026-07-13/15 misattribution incidents (sandbox curl read as "service down"; frozen-app auto-decline
  read as an owner refusal). DR-093 prevents collisions but codified no investigative method; DR-117's
  ladder is build-engine-only.

Killed at the gate (anti-smoke): premise-vs-presentation check (evidence consumed by discover v2),
"do nothing" option / reversal-evidence verdicts / numeric break-scenario mechanics (no incident
evidence; CONV-11 covers the spirit). Propagation per DR-051: rules library (`quality-and-testing.md`
extended, `debugging.md` new) + overlay 8.77.0 + plugin 9.97.0; Manual concept page updated in the same
change. Note: `check-standards.sh` still FAILs on two PRE-EXISTING missing registry representations
(document-consistency.md, single-source-of-truth.md) — already tracked as BL-0055, untouched here.

## 2026-07-15 — Codex may build one attended target experimentally

BL-0081 closes after the installed Codex-only canary completed one exact FRD with independent review,
deterministic and mutation gates, a clean implementation safe point and released ownership. PORT-5 now
permits only `EXPERIMENTAL/attended_foreground/targeted-only`: one FRD or ready change, foreground,
<=7200 cumulative seconds and zero auto-restarts. Every broader Codex build remains denied; Claude's
Dynamic Workflow is unchanged. Plugin 9.95.11 carries the promotion.
The propagated project instruction changes in overlay 8.76.5 so upgraded projects receive the same
narrow permission boundary; DR-113 and PORT-5 remain the policy sources.

## 2026-07-15 — PROMPT-8: runtime-synthesized dispatch prompts are self-contained on-camera briefs (LESSON-0147 promoted)

**What:** `factory/standards/prompting-conventions.md` gains **PROMPT-8** (SHOULD, manual): the dispatch prompts that engines/skills synthesize at runtime for ephemeral subagents (the build engine's builder/reviewer/patch briefs) are a third governed prompt surface — they must be self-contained on-camera briefs (role+boundary first, owned files named, run/verify commands embedded, explicit output contract, the DR-108 context pack inlined verbatim), never pointer specs ("read the work order and do what it says"), because they render live on La Fragua and seed the retry/diagnosis loop, and an ephemeral worker is stateless. The engine's `woCtx()` injector is the reference implementation — this codifies existing practice (DR-108 predates it); no engine code changed. Owner-approved in conversation (HIGH-RISK gate satisfied); promoted from **LESSON-0147** (ringer external-repo mining, 2026-07-10 entry below), now `promotion: approved` + back-linked (DR-047 lineage).

**Propagation (DR-116 sweep complete):** scope statement extended in the standard (its line 5 was the only place asserting the narrower two-surface scope); `rule-registry.md` row + counts (131→132, manual 99→100); `factory/standards/README.md` index row (also fixed the pre-existing omission of prompting-conventions.md from the index); DR-114 `default:` in `registry.yaml` extended to PROMPT-1..8 with clause (8); Mission Control Manual updated in the same change (DR-046): `estandares-y-reglas` `.md` + `manualPages.tsx` counts/range. Factory-internal standard — **no rule-library change, no OVERLAY bump** (explicit decision, not an omission). Severity SHOULD not MUST: no deterministic verifier ships (enforcement is edit-time self-check + reviewer of engine changes), and the registry holds at 0 aspirational MUSTs. Pre-existing `check-standards.sh` FAILs (document-consistency/single-source-of-truth registry rows) are BL-0055, untouched here.

## 2026-07-14 — Codex build candidate is attended, targeted and canary-gated

BL-0081 implements one narrow Codex profile instead of coupling useful local execution to Dynamic
Workflow parity: one exact FRD or ready change, foreground, at most 7200 cumulative seconds, zero
automatic restarts, independent JUDGE + deterministic verification + mutation gate, and a terminal
safe point that remains in `implementation`. Policy stays `FALLBACK` until its installed Codex-only
canary is green; only then may it become `EXPERIMENTAL`. Claude keeps its Dynamic Workflow. Global,
hardening/release, unattended/overnight and cross-runtime capabilities remain separate future gates.

## 2026-07-14 — One terminal transition has one timestamp

BL-0080 makes the Codex executor's terminal checkpoint atomic in time: `terminal_at` and `updated_at`
come from one captured instant. The unattended evidence gate also proves that executor completion,
lease release, supervisor termination and certification-receipt revocation cannot predate or
contradict that checkpoint. Overnight proof counts only completed green JUDGE results and a complete
receipt bound to its marker and owner authorization. Plugin 9.95.8 ships the fix without changing the
project overlay or Claude Dynamic Workflows.

## 2026-07-14 — Active build identity is projected only from the fenced lease

BL-0079 closes the R10-J handoff failure: the lease now owns active phase/run/runtime/epoch/start-time
projection, including the release phase, and all commit-bearing safe-point paths re-derive it. Baseline
repair cannot restore controller-owned `status.yaml`; duplicate projected keys are canonicalized.
R10 Stage 2 additionally requires Stage-1 evidence and the shared resolver to prove the exact cold
continuation before one-shot authorization is consumed. Plugin 9.95.7 / overlay 8.76.4.

## 2026-07-13 — FALLBACK writes require an explicit one-shot certification authority

BL-0077 makes capability policy executable at the Codex launcher boundary: an omitted authorization
no longer becomes normal build permission. PORT-5 now owns two separate evidence exceptions—R10
Stage 2 and R11 `LIVE_OVERNIGHT`—with distinct markers and receipts, exact disposable fixture/HEAD,
runtime hashes, scope and limits, consumption before lease and terminal revocation. Plugin 9.95.6
adds the R11 path without promoting Codex or changing Claude Dynamic Workflows.

## 2026-07-13 — The whole approved FRD is one indivisible gate oracle

BL-0078 closes the loophole where numbered acceptance criteria could pass while another normative FRD
section failed. Every gate now inventories requirements, ACs, invariants, edges, limits, errors and
exclusions; records contract-to-test traceability; and requires adversarial boundary evidence for each
applicable edge/limit class. No reviewer waiver can narrow approved spec text. Plugin 9.95.5 / overlay
8.76.3 enforce the same rule in the Claude and Codex runtime-local executors.

## 2026-07-13 — Targeted build authority ends at its scoped gates

BL-0076 makes the scope boundary runtime-independent. A targeted FRD/change build may implement and
verify only its target, then must quiesce and keep `phase: implementation`; becoming the last global
pending work does not implicitly authorize project-wide hardening/fixes or release. Only a bare
whole-project build owns DR-085 close-out. Plugin 9.95.4 / overlay 8.76.2 enforce this in both the
Claude Dynamic Workflow and Codex executor.

## 2026-07-12 — BL-0074 is non-blocking Claude-platform hardening

BL-0074 is reclassified from a P0 R10/R11 blocker to P2 non-blocking hardening while remaining
`doing` with its stronger Done-when intact. PORT-5 now states the stable architecture explicitly:
Claude Dynamic Workflows and the Codex executor are different runtime-local controllers; they exchange
only committed canonical state at a cold safe point. Dynamic Workflows has no host filesystem/process
seam, so eliminating every model-agent trust boundary is not a truthful certification criterion. The
actual promotion gates remain installed R10 plus R11 `LIVE_OVERNIGHT`; this grants no Codex writes.

## 2026-07-12 — Every safe point requires fenced stop evidence

BL-0073 extends DR-068's deterministic owner-stop rule from the pre-loop check to every recurring
wave boundary. Stop-file truth comes only from the absolute `stateCli inspect-stop` Node receipt;
missing, failed or malformed evidence aborts rather than becoming `stop:false`. Queue and decision
processing remain independent. Plugin 9.95.1 / overlay 8.76.1 ship the correction without changing
Codex promotion status.

## 2026-07-12 — Installed workflows receive governed writers as explicit capabilities

BL-0071 removes an ambient-environment dependency from Claude's native controller. The installed
launcher now validates and passes the absolute state-writer path; the engine fails before spawning
when that capability is absent/relative and quotes it in every governed command. Plugin 9.94.2 and
overlay 8.75.1 ship the compatible correction. R10 remains NO-GO pending a fresh installed retry.

Decisions about operating the factory: constitution, standards, flow, and conventions. Most recent on top. See index and format in [DECISION-LOG.md](../DECISION-LOG.md).

## 2026-07-12 — Certification can write only with a consumed one-shot permit

BL-0072 resolves PORT-5's evidence deadlock without relaxing normal projects. Only a pinned,
standalone R10 fixture may receive one exact foreground Stage 2 authorization. Its nonce is consumed
before ownership and terminally revoked; failure never authorizes a retry. Plugin 9.95.0 / overlay
8.76.0 carry the mechanism; general Codex writes remain blocked pending R10 and R11.

## 2026-07-12 — Stop is deterministic and shutdown has no product capability

BL-0068 closes the R10-C false-stop/rogue-close incident. Owner-stop truth now comes from a fenced
Node `lstat` receipt, never mutable shell aliases. Every pre-loop close is a single governed CLI
operation that refuses non-status drift or staging, commits only `.pandacorp/status.yaml`, and emits
an allowed-path receipt before finalizing the lease. The runner is mechanical/devops, not a product
implementer. Plugin 9.94.0 and overlay 8.75.0 ship the correction without promoting R10.

## 2026-07-11 — Installed R10 fixture B proves foreground ownership, not promotion

The second installed Claude→Codex→Claude canary proved that Codex Desktop can own the official
foreground launcher for its complete process lifetime and continue the same logical run under a new
lease epoch. It remains NO-GO: Claude's functionally green Stage 1 published a non-ancestor
`last_green_sha`, while Codex's independent review ended uncertain on provider `usage_limit` after a
green implementation. Codex correctly avoided a blind retry, quiesced and released ownership.
BL-0066 and BL-0067 fix the exposed engine contracts in plugin 9.93.0 / overlay 8.74.0. A fresh
fixture C and R11 overnight proof remain mandatory; no runtime permission changes.

## 2026-07-11 — A green snapshot is an ancestor, never a self-hashing commit

BL-0066 makes the safe point an explicit two-commit protocol: A contains the complete independently
verified snapshot and metadata-only B publishes `last_green_sha: A` after deterministic existence and
ancestry checks. This removes the former amend instruction, which necessarily changed the commit hash
and orphaned the recorded SHA. `safe_to_test` now means the named snapshot is proven reachable, while
the baseline fast path recognizes only that snapshot or its direct status-only pointer child. DR-023,
build orchestration, infra and runtime portability now share this contract. Plugin 9.93.0 and compatible
overlay 8.74.0 close the defect without promoting R10/R11.

## 2026-07-11 — Gate-worktree crash residue is evidence, not disposable state

DR-118 now distinguishes safe reuse from uncertain residue. A gate checkout is reusable only when Git
registers the exact path and it is clean; dirty, orphaned, unregistered, locked or ambiguous state is
preserved and the build falls back to its synchronous gate. Baseline and probe never delete, reset,
prune, recreate or force-remove the protected `.pandacorp/run/gate-worktree` path. BL-0067 ships this
contract in plugin 9.93.0 and overlay 8.74.0.

## 2026-07-11 — Installed R10 remains fail-closed after a safe partial run

The first real installed Claude→Codex→Claude canary proved Claude Stage 1 and Codex's fencing under
uncertainty, but not the end-to-end switch. Claude verified FRD-A and released epoch 2; Codex reserved
FRD-B work at epoch 3 before its detached worker was reaped; epoch 4 recovery refused to duplicate the
ambiguous dispatch, stopped `needs-owner` and released cleanly. The original fixture is preserved as
NO-GO. BL-0065/plugin 9.92.6 fixes the foreground-lifetime cause, and a fresh fixture B retry is
pending. Plugin 9.92.7 records the evidence without changing the overlay or promoting Codex writes.

**Later evidence:** fixture B proved foreground lifetime but remained NO-GO; see the newer entry
above. Plugin 9.93.0 / overlay 8.74.0 contain BL-0066 and BL-0067, and fixture C is now pending.

## 2026-07-11 — Ephemeral runtime shells own unattended process lifetime in foreground

Codex's launcher now distinguishes durable shells (`background`) from ephemeral desktop-agent shells
(`foreground`). The latter keeps a foreground controller alive and propagates termination through the
supervisor and sleep inhibitor instead of treating `nohup` as a durable process manager. Plugin 9.92.6
closes BL-0065 without changing the overlay or weakening the R10/R11 promotion boundary.

## 2026-07-11 — Provider diagnostics are classified, redacted and non-retriable

Codex unattended execution now records only a bounded provider-failure class and mechanical
exit/timeout facts. It never persists raw child output and never converts a classified failure into a
retry. The two real overnight attempts remain NO-GO evidence—one process-lifecycle failure and one
provider `usage_limit` after a green Alpha implementation—so Codex build-write promotion remains
blocked until a later real three-hour/two-FRD run completes. Plugin 9.92.5 carries the compatible
observability fix; the project overlay is unchanged.

## 2026-07-11 — Targeted Claude builds have one fenced launcher path

The build-orchestration standard now binds targeted FRD/change scope and supervised ceilings to
validated launcher flags. The launcher, rather than the skill or owner, serializes the exact
Workflow args. This removes a contradiction discovered while preparing Proposal 32's installed R10
canary: the skill required an exact printed call but the old launcher could print only a bare build.
Plugin 9.92.4 carries the compatible fix; the project overlay is unchanged.

## 2026-07-11 — Proposal 32 records implemented rings without granting premature Codex build writes

**What:** reconciled Proposal 32's narrative status with the implemented repository: R0–R9 are
implemented and source/offline green; R10 is fixture/source green but its installed
Claude→Codex→Claude canary is pending; R11 accelerated and current-head short-live evidence are green
but `LIVE_OVERNIGHT` is pending. The proposal's old “ready for implementation / do not implement”
gate was retired and its source graph now points to the actual canonical files.

**Why:** a completed implementation plan that still denied its own authorization or advertised an
obsolete R2/R3/R6 promotion threshold was a dangerous second truth. Certification remains
fail-closed: Codex `implement` stays `FALLBACK` and read/review-only until installed R10 and overnight
R11 are both green. Claude and its two recurring routines remain unchanged.

**Impact:** `docs/proposals/32-native-dual-runtime/README.md`; no runtime permission, plugin version,
overlay, backlog state or product build state changed.

## 2026-07-11 — Plugin 9.92.1 carries automatic cold-continuation resolution

The R10 logical-run resolver/preflight behavior landed as plugin PATCH 9.92.1 with generated Claude
and Codex manifests; the managed project overlay is unchanged.

## 2026-07-11 — CONV-11: name concrete referents, never a vague "the current tool"

**What:** added a bullet to the interaction-style rule (CONV-11, `factory/standards/conventions.md`):
owner-facing replies must NAME the exact product/app/extension/library/endpoint/competitor referenced
(e.g. `Improve Crunchyroll`, not "the current extension"), glossing it in one line if the owner
hasn't met it in this conversation. An abstract reference is not context.

**Why:** the owner flagged (2026-07-11, in a `/discover` run) that "la extensión actual promete…" told
him nothing — he could not tell which extension was meant. This is a recurring clarity failure worth
binding all agents, not just this run. Also recorded in `factory/profile.md` (DR-053).

**Impact:** standards catalog auto-derives (no hand-copy); no narrative concept page enumerates
CONV-11's bullets, so no Manual page edit. Operative form propagates via `rules/code-conventions.md`
per DR-051. No new rule ID (refinement of the existing CONV-11).

## 2026-07-11 — Cold continuation preserves one logical build-run identity

**What:** PORT-5 and the neutral state contract now define `build_run_id`/`run_id` as the logical
governed build-run identity. Both runtime launchers consume one resolver that automatically reuses it
only at a released cross-runtime implementation safe point; the R10 fixture proves both directions
without owner-supplied IDs plus cumulative dispatch, spend and health facts.

**Why:** generating a runtime-specific ID at each boundary reset the durable ledger and made the old
fixture incapable of proving the required safety brakes. Process/session identity remains local;
same-runtime next passes, release state and explicit `new` intent start a new run.

**Impact:** R10 fixture evidence rises to 17 checks, including automatic resolution in both
directions, replay and overspend after both switches; the focused resolver/preflight corpus is 10/10.
Installed-runtime R10 and R11 remain binding, so current Codex build-write permission does not change.

## 2026-07-11 — R9 closes the event-derived truth exception with canonical oracles

**What:** Mission Control's existing personal gamification ledger is now the sole durable accounting
store for cross-runtime XP/achievement facts. Runtime streams remain additive telemetry; only facts
corroborated by canonical project files enter the monotonic ledger, through one atomic writer.

**Why:** transport IDs and semantic aliases solve replay presentation, not provenance. This preserves
one source of truth while allowing Claude and Codex to emit independent local telemetry.

**Impact:** Proposal 32 R9 is green; Mission Control FRD/ADR/Manual and the runtime capability/source
graphs point to the ledger and its single writer. Plugin metadata patch 9.90.1 records the corrected
capability graph; no managed overlay changed.

## 2026-07-11 — R11 separates accelerated, short-live and overnight evidence

**What:** the Codex-local build path now has a fail-closed unattended preflight, independently
controllable supervisor, PID-bound sleep inhibitor, bounded restart breaker, durable receipt and an
evidence collector that rejects mixed/corrupt runs. The accelerated failure corpus and current-head
114-second real provider canary are green; the required several-hours overnight canary remains pending.

**Why:** mocks prove mechanics and a short real call proves provider transport, but neither proves
walk-away endurance. Keeping `OFFLINE_ACCELERATED`, `LIVE_SHORT` and `LIVE_OVERNIGHT` distinct prevents
a convenient test from silently promoting build-write permission. A real canary also caught a prompt
heading that disagreed with the deterministic gate, demonstrating why live evidence remains separate.

**Verdict:** the former R7 provider-path blocker and current-head R11 short-live gate are closed. Run
`codex-20260711T183105Z-28552` finished in 114 seconds with two dispatches/four durable units, heartbeat
within `TTL/3`, terminal supervisor evidence and fenced release; the disposable fixture was removed.
Codex `implement` remains `FALLBACK` and read/review-only under PORT-5 until installed R10 switching
and `LIVE_OVERNIGHT` R11 are green. Existing Claude memory-review and review-launch schedules are
unchanged and not duplicated.

## 2026-07-11 — R10 is fixture-proven but not live-certified

**What:** Proposal 32's bidirectional cold switch now has a reproducible disposable harness using the real fenced state APIs. The operative standard, root instructions, project overlay and capability catalog record `FIXTURE_PROVEN_LIVE_PENDING`; Codex build writes remain disabled until the installed Claude→Codex→Claude canary and R11 unattended canary pass.

**Why:** runtime portability must distinguish canonical-state equivalence from installed executor behaviour. A Codex session cannot launch or certify a Claude Dynamic Workflow, so presenting the fixture as live parity would violate the fail-closed evidence rule.

## 2026-07-11 — R8 closes the offline product ready-queue contract without promoting Codex builds

**What:** the shared fenced writer and Codex-local controller now implement the product project's
DR-069 ready change-queue lifecycle: proposal-only planning, deterministic FRD/WO DAG validation and
application, durable apply/archive recovery, exact integration-commit evidence, affected-FRD
verification and move-only archival to `done/`. Bare versus targeted scope remains explicit. The path
boundary was red-teamed and now rejects symlink roots/cards/done directories, FRD/work-order parents,
mutation targets and existing/foreign archive targets.

**Why:** queue parity cannot be claimed if a model can route a canonical mutation through a symlink,
if replay trusts a tampered target, or if any commit touching an affected FRD can masquerade as the
integration commit. Crash recovery also has to commit partially applied canonical paths rather than
fall back to an unrelated HEAD.

**Verdict/evidence:** R8's product ready-queue slice is offline green (`test-build-state.mjs` 21/21;
`test-codex-executor.mjs` 23/23), so `R8-ready-change-drain` is removed from the promotion blockers.
Codex build writes remain closed because the real R7 model smoke and R11 unattended canary are
independent outstanding gates. Factory backlog drain-all remains Claude-owned after its separate
26/26 spike; its red-validator rollback aborts rather than overwriting a concurrent owner edit. Codex
retains only the single-item recipe.

**Post-review hardening:** the first archive fix covered the normal `building` path but left two crash
recovery paths able to rename without repeating current-content evidence. One centralized validator
now guards normal archive, `status: done` re-entry and transaction replay; delete, mutation and foreign
target canaries after `archive-card` all fail closed. This correction is part of plugin v9.89.0 and
still requires independent review.

**Impact:** current truth in `plugin/docs/runtime-executors.md`, shared build-state contract and
runtime capability/source graphs; plugin implementation history in v9.88.0. Proposal 32 records the
ring evidence. No Mission Control files are part of this bounded R8 slice.

## 2026-07-11 — R7 evidence keeps Codex build writes closed; atomic lease terminal protocol becomes two-phase

**What:** updated PORT-5 from its now-satisfied R2/R3/first-R6 prerequisite wording to the current R7
verdict. Codex `implement` remains read/review-only and `FALLBACK`: the offline executor corpus is
green, but the real low-budget smoke was usage-BLOCKED, ready change draining belongs to R8 and
unattended certification remains R11. The same boundary is carried by root `AGENTS.md` and the project
overlay template. DR-050 §11 now names the neutral atomic lease—not `running`/heartbeat—as ownership.
Certified Claude and Codex terminal paths use `quiesce → commit running:false → finalize-release`, so
the lease continues fencing writers across the git commit boundary.

**Why:** the old reevaluation text would have granted permission as soon as R2/R3/R6 passed even
though R7's real runtime evidence and queue parity do not exist. Separately, removing the lease before
committing its status projection creates a writer-free window in which another runtime can enter while
the previous controller still changes git. Evidence gates must narrow permission on UNKNOWN/BLOCKED,
never infer it from a green mock.

**Impact:** `factory/standards/{agent-portability,build-orchestration}.md` · root/project `AGENTS.md`
carriers. Plugin implementation/evidence is recorded in `plugin/docs/decision-log.md` v9.87.0.

## 2026-07-11 — R0 retracts unsafe cross-runtime build permission and clarifies constitution §14

**What:** applied the owner-approved Proposal 32 R0 safety hotfix across every current carrier. `factory/standards/agent-portability.md` PORT-5 now states the actual interim permission boundary: the legacy `running` + heartbeat mechanism is TTL liveness, not atomic cross-runtime mutual exclusion; until R2 (atomic lease), R3 (Codex enforcement) and the first R6 governed-transition slice are certified, Codex/non-Claude runtimes are read/review-only on project build state. Runtime switching is cold and safe-point-only — the active executor completes its gate/commit, stops and releases ownership before a later runtime reconstructs files; no mid-run takeover, simultaneous build, cross-runtime messaging or delegation. `AGENTS.md`, the Claude-only layer in `CLAUDE.md`, DR-113, the PORT-5 rule-registry row, the project `AGENTS.md.tpl`, the standards index, the build-harness wording and Mission Control Manual/FRD-08 now say the same thing. Proposal 25 is preserved as history with an explicit operational-supersession notice. Overlay `8.70.0` → `8.70.1` propagates the corrected project instruction.

**Constitution clarification:** §14 continues to require Claude's Dynamic Workflow as the Claude orchestration decision-maker. It now explicitly permits shared deterministic, versioned, test-covered transition CLIs/schemas/contracts invoked under that workflow's instruction; those seams do not replace the executor. Execution is strict-local: Claude dispatches only Claude agents/models and a future Codex executor only Codex agents/models. The work-order loop is resumable within its executor; cross-runtime continuation requires a cold safe-point handoff.

**Why:** the prior PORT-5 language inferred too much from durable file state. A live Dynamic Workflow also owns in-memory scheduling, commit serialization, review work, budgets and health brakes, while current lock acquisition is read-then-write and unfenced. Therefore files make later reconstruction possible but do not prove live takeover safety or atomic exclusion. This documentation-first hotfix removes the unsafe permission before any executor work begins; reevaluation is evidence-gated, not inferred from product capability claims.

**Impact:** documentation/policy only — no executor, script, hook, manifest, runtime config or product state changed. Canonical current truth: constitution §14 + `factory/standards/agent-portability.md` PORT-5 + DR-113. Mission Control mirrors the operator-facing explanation and its FRD-08 contract; see its decision log for the product-side write.

## 2026-07-10 — External-repo mining: ringer (NateBJones-Projects) harvested — 6 lessons + 2 backlog items, 9 findings discarded with cause

**What:** a delegated mining run over `github.com/NateBJones-Projects/ringer` (a Python stdlib orchestrator that fans tasks out to cheap headless agent CLIs and trusts only executed shell checks — exit 0 — as PASS): 5 recon subagents (STANDARD tier) mapped the repo by axis, 3 adversarial judges (JUDGE tier) evaluated 16 candidate findings against the factory's existing machinery, a writer materialized the survivors. Kept: **6 memory-inbox lines** (harness≠model taxonomy in telemetry; runtime-dispatched subagent prompts must be self-contained "on-camera" briefs, not pointer specs; synthesis steps must not introduce evidence absent from their inputs; advisory nudge-hook discipline — fire once per session, never block, honor overrides; process-group kill on timed-out gates; own verification tooling must be under continuous execution — the factory has no CI today) and **2 backlog items**: **BL-0063** (p1 — mock-worker harness giving `pandacorp-build.js` an offline, deterministic, zero-token e2e seam, modeled on ringer's `engines/mock_worker.py`; the engine's recovery ladder is untestable today) and **BL-0064** (p2, owner-gated — advisory fire-once nudge toward `/sync` after inline hand-edits). One `learn` proposal left for the owner: extend `prompting-conventions.md` scope (a PROMPT-8) to cover runtime-synthesized dispatch prompts, currently ungoverned.

**Why discards matter:** 9 findings were rejected with recorded cause so they are not re-evaluated — executed-check-per-task, manifest lint, crash honesty, check-writing craft, steering profiles, model-notes journal (all already covered, mostly more strongly: DR-019/072/100 §3b/050 §11, MEM-1); evidence-based model routing and the cheap-CLI cost arbitrage (inverted economics under a flat-rate subscription — importing a per-token worker fleet would ADD cost; revisit only if the factory moves to per-token billing or needs parallelism beyond one session); zero-LLM dashboards (already the EMIT/TRACK + DR-087 doctrine).

**Impact:** `factory/memory/_inbox.md` (+6), `factory/backlog/BL-0063*`, `BL-0064*`. No standard, skill, registry or product code changed — harvest only (DR-103/DR-047).

## 2026-07-10 — Proposal 32 frames native dual-runtime operation as a gated SSOT architecture review

**What:** Added `docs/proposals/32-native-dual-runtime/` as the decision package for the next portability iteration: a complete Codex audit, adversarial red-team corrections, current baseline evidence, a one-source/one-writer target, an atomic-lease prerequisite, a ringed implementation plan, and a read-only Claude Code review handoff. The proposal is explicitly `PROPOSED`; it changes no current runtime contract. The two deployed recurring jobs remain Claude-owned and are not proposed for duplication in Codex.

**Why:** Proposal 25 established a useful portable floor but its 2026 capability assumptions are now incomplete, while the new goal is stronger: use each runtime's native advantages without splitting truth or regressing Claude. Red-team review rejected treating Goal mode, a shared executable core, the existing lock, arbitrary-point resume, or Codex parallel worktrees as proven. Independent Claude Code review is therefore a required gate before implementation.

**Impact:** `docs/proposals/32-native-dual-runtime/README.md` and `claude-code-review-handoff.md`. No constitution, standard, registry, skill, agent, hook, engine, manifest, backlog status, runtime configuration, or product code changed.

**Reconciliation addendum (same day):** Claude Code completed the independent review with overall verdict `MODIFY`; Codex reverified and accepted every P0–P3 finding and every claim correction against the live repository. Proposal 32 is now `RECONCILED PROPOSAL`: its one-writer seam is deterministic transition CLIs invoked by Claude subagents through generated prompt fragments (not a service callable from the workflow body); R0 first proposes the owner-gated retraction of unsafe current PORT-5 lock/resume claims; R2 adds an atomic owner-token lease, certified Stop ownership, renewal cadence and durable health/spend floors; R6 removes prompt-prose writers slice by slice; R9 fixes event-derived achievement/XP duplication. The report remains dated evidence; §18 of the proposal records the complete disposition. Five owner decisions remain. Still no implementation or current-policy change.

**Owner-scope addendum (2026-07-11):** “dual runtime” was clarified as sequential interchangeability, not Claude↔Codex collaboration: exactly one runtime owns a project at a time; a later session in another runtime resumes only after a clean safe-point stop and lease release; no messaging, live steering, shared transcript or simultaneous build is required. Proposal R10 now certifies cold switches instead of takeovers. Three former owner choices are resolved by this scope: R5 NO-GO is an acceptable technical fallback, Claude owns unattended operation for V1, and Codex hook re-trust is an activation gate rather than an architecture choice. Two owner decisions remain (R0 hotfix, constitution §14 clarification). The future implementation contract also requires the principal Codex agent to orchestrate/architect/integrate/review while tier-sized subagents perform every implementation slice and independent subagents verify them.

**Maintenance addendum (same day):** the owner also made dual-runtime compatibility permanent for future factory evolution, not a one-time migration. Proposal §6.2.1 introduces neutral delegation tiers (`MECH`/`STANDARD`/`JUDGE`/owner-only max) and treats Haiku/Sonnet/Opus or Codex model names as authoring aliases resolved through one runtime mapping; shared skills/agents never store vendor model names unless an explicit runtime-only override is intended. Proposal §13.1 adds a same-change dual-runtime close-out protocol for every future skill, agent, hook, manifest, template, orchestration and Mission Control change. A change authored in one tool is incomplete until the other projection passes or declares an explicit tested fallback.

**Architecture-approval addendum (2026-07-11):** the owner approved the R0 safety hotfix and constitution §14 clarification, and made two runtime guarantees explicit. First, execution is strictly local to the tool that launched it: Claude Dynamic Workflows dispatch only Claude agents/models; the Pandacorp Codex executor dispatches only Codex agents/models; neither runtime messages or delegates to the other. Second, Codex `implement` must support manually launched unattended/overnight operation before parity is claimed. Official OpenAI documentation confirms programmable Codex building blocks (TypeScript SDK, App Server, and non-interactive CLI), but no identical Claude `Workflow()` DSL; Proposal 32 therefore plans a separate durable Codex adapter over the same canonical contracts and transition CLIs. A fourth red team made R11 mandatory, moved durability into R4/R7, and added fenced lease epochs, durable dispatch reconciliation, supervisor/sleep/approval handling, and an overnight canary. The two existing recurring jobs remain Claude-only. All architecture decisions are now resolved; implementation still awaits explicit authorization.

## 2026-07-10 — `/pandacorp:adopt` derives the phase from doc-quality gates, not code maturity (DR-119)

**What:** adopt no longer reads a brownfield project's phase off code maturity and stamps it. Code evidence now yields only a **candidate ceiling** (an upper bound); the **actual phase is DERIVED** by running the SAME doc-quality batteries the phase skills run, bottom-up to that ceiling, ONCE per adoption (new **Step 6b**). The **product** battery (a JUDGE-tier fresh agent, opus) reuses spec Step 7c's fresh-set contradiction verifier (DR-116) + no surviving `[NEEDS CLARIFICATION]` (DR-100) + DR-095 agent-critical-fields presence; the **design** battery first runs design Step 5's verification (axe-core + Playwright at 375/1280 → `a11y-report.md` + `prototype/screenshots/`), then design Step 9's deliverable-presence check (MECH) + the design.md §1c anti-omission completeness read (JUDGE-tier). The first failing battery caps the phase at that boundary's predecessor and populates a per-phase gap report. Pre-existing and reconstructed docs run the identical oracle (constitution §24). Step 2 recast to the ceiling language; Step 6 gained the **fix-vs-route** rule (a gap the code embodies → reverse-document harder THIS run per DR-054; a gap needing a forward decision → hand to the capped phase's skill, never fabricate); Step 9 became **phase-aware**: a derived manual phase writes `phase` + `advance_pending: true` and STOPS (DR-032), a live app KEEPS `phase: release` (an observable deploy — never downgrade the board) and files each failed-battery gap as a `/change` card, routing to `/pandacorp:design` + `/pandacorp:review-launch`. New report sections `## Estado derivado` / `## Huecos por fase` / `## Siguiente paso`. Registry rule **DR-119** (`requiere_humano: true` — the derived-phase confirmation stays the owner's).

**Why:** the Mission Control adoption stamped a phase over reconstructed docs whose quality was never independently checked — bad reconstructed docs went undetected, the phase was over-stamped, a downstream build consumed them and ~2 days of build work were lost. Root cause: the phase was read off CODE MATURITY and stamped, with no independent doc-quality oracle at the adoption boundary. Reading the phase from the same gates the phase skills already trust closes that gap without inventing a new oracle.

**Red-team cuts:** the **architecture battery was killed as mechanically impossible** — adopt produces no work orders or Build Plan for architecture's readiness/grounding/consistency gates to run on, so architecture-layer readiness is DEFERRED to `/pandacorp:architecture`; the gate-derived phase tops out at `design`, and `architecture` is only a *routing* ceiling reached by code evidence with clean product+design batteries. A **constitution edit was deferred** to the owner. Two owner-defaults taken: a not-live project caps at `architecture` as a routing ceiling (never a build-ready claim — adopt emits no work orders, so `/implement`'s preflight routes back to `/architecture`); and the battery runs ONCE per adoption while `doc-lint.sh` stays advisory-only for adopted projects (`created_via: adopt`, DR-077).

**Docs touched:** `plugin/skills/adopt/SKILL.md` (Steps 2, 6, 6b, 9), `factory/decisions/registry.yaml` (DR-119), Mission Control's `g-adoptar` Manual page (`.md` + the `manualPages.tsx` component, LESSON-0028). Plugin-side close-out (**v9.85.0**, MINOR): see `plugin/docs/decision-log.md` (same date).

**Addendum (same day) — single-hop handoff offer added to Step 9.** Owner-approved: once the owner explicitly confirms the derived phase, adopt OFFERS (never auto-launches) to run the corresponding next skill in the same conversation — the manual phase's own skill, or for a derived `release`, `/pandacorp:design` and/or `/pandacorp:review-launch`. Owner's explicit "sí" is required to hand off; ONE hop only (the launched skill never chains into the phase after its own, DR-032); never targets `/pandacorp:implement` directly. Mirrors the `/change`→`new-version` milestone handoff pattern. `plugin/skills/adopt/SKILL.md` Step 9 only, part of the same uncommitted v9.85.0 batch — no version bump.

## 2026-07-09 — LESSON-0001 promoted: `memory-harvesting.md`, the anchor gate on the factory's memory (MEM-1/MEM-2)

**What:** the reject-at-harvest half of the self-learning loop's anti-poisoning invariant is now a standard with a fail-closed verifier. New factory-internal standard `factory/standards/memory-harvesting.md` (not injected into projects → no rule-library change, no `OVERLAY_VERSION` bump): **MEM-1** (MUST, wired) — a lesson's `source:` must name a checkable locator (a date, an id `WO-`/`FRD-`/`LESSON-`/`BL-`/`DR-`/`ADR-`, a build-run id, a file, a commit sha, a URL); anchorless prose is discarded at harvest, never stored as a low-confidence candidate. **MEM-2** (MUST, manual) — the store grows by verified experience, never by introspection; a reflection/synthesis lesson may cite only evidence-anchored `LESSON-NNNN` ids, so the anchor chain terminates in the world. `plugin/scripts/validate-memory.sh` enforces MEM-1 (exit 1); registry rows added to `factory/standards/rule-registry.md`; `factory/memory/README.md` points at the standard rather than restating it (SSOT, DR-115). Owner-approved (HIGH-RISK tier, DR-047): a MUST standard is always the owner's call; the owner also chose the standalone file over folding it into `build-orchestration.md`.

**Why:** DR-047's eval-gate already required cross-corroboration before a lesson goes `active` — but that only guards *promotion*, not *entry*. If anchorless prose can enter as a candidate, corroboration merely launders it: a second agent reads the reflection, agrees, and it graduates. Rejecting at the door is the only place the chain can be cut. ExpeL (arXiv:2308.10144) measured that stacking reflections on harvested pairs is actively *disadvantageous*; EDV measures that ~10% erroneous memories degrade agents. Three independent projects (mission-control, personal-page-v2, panda-corp) cited LESSON-0001 without violating it — DR-047's recurrence signal — and the auto-escalator queued it at `promotion: proposed`. Promotion closes the gap between *"the librarian is told to do this"* and *"the factory verifies it was done"*. Honest limit, recorded: the regex proves the *shape* of an anchor, not that the anchor is real; the `librarian`'s DEFAULT-REJECT remains the semantic reader, the gate is its deterministic backstop.

**Receipts:** the gate went red on its first run against the live store — LESSON-0076's `source:` described a real incident (a cheap-tier subagent misreporting the next proposal id) with no locator; anchored in the same change. LESSON-0001 back-linked (`promotion: approved`, `links: [… MEM-1, MEM-2]`). Docs touched: the standard, `factory/standards/README.md`, `rule-registry.md`, `factory/memory/README.md`, Mission Control's `autoaprendizaje` Manual page (`.md` + the `manualPages.tsx` component, LESSON-0028). **Side finding, routed not fixed:** `check-standards.sh` was already RED before this change — `document-consistency.md` and `single-source-of-truth.md` never got their registry rows, and the checker has no trigger that would have caught it → filed as **BL-0055** (DR-103), not force-fixed here.

## 2026-07-07 — `/pandacorp:implement` pipeline: full audit + overhaul (DR-117, DR-118)

**What:** an end-to-end audit of the build pipeline through **7 red-team lenses** (recovery/convergence, gate economics, observability/liveness, lifecycle honesty, night contract, fidelity, engine invocation) confirmed a set of net findings and shipped them as packages **A–G** (engine code committed on `main`, `53c9c81d..ac755ba7`; docs/version close-out this date). The two durable decisions codified as registry rules:
- **DR-117 — progressive-learning recovery.** The FRD gate's reject path now DIAGNOSES before reverting and biases to the cheapest safe fix (point-fix over rebuild), blocks EARLY needs-owner on a diagnosed doomed spec instead of grinding `MAX_REOPENS`, and LEARNS across attempts via a committed, role-signed `.pandacorp/build-journal.jsonl` (priorAttempts as hypotheses; gold distilled to the DR-047 inbox at close-out). Full rollback is the exception, reserved for a confirmed `architectural` verdict or a repeated non-separable point fault.
- **DR-118 — concurrent gates in a pinned worktree.** Per-FRD gates run as background promises against a persistent detached worktree pinned at the FRD's enqueue SHA (quiet-tree via snapshot), so review overlaps building; a single serialized apply step is the only main-tree writer (VERIFIED/`last_green_sha`), REJECT quiesces and runs the ladder on main, and the honest trust limits (serial reviews; apply trusts the worktree green, backstopped by later gates + the close-out full suite) are stated in the standard.

The remaining packages hardened observability/events (B), engine robustness + lifecycle honesty (D — `ensureStopped` on every exit, crash `try/catch`, deterministic hardening freshness, baseline two-step, orphaned-`building` reset, foundation gate-null cap), the night contract (E — new `preflight-implement.sh`/`launch-implement.sh`, liveness = `max(supervisor_heartbeat, last_event_at)`), fidelity/personas (F), and the offline harness (G — `test-pandacorp-build.mjs` at 54 scenarios).

**Why:** the pipeline could burn the reopen budget on specs only the owner could fix (no cross-attempt memory), discard ~correct work on every code-fail, and stall the whole build behind each synchronous per-FRD gate — the two dominant convergence + wall-clock sinks. The fix is engineering-of-the-recovery-path + engineering-of-the-gate-topology, not "lower quality": the hard caps (`MAX_REOPENS`, close-out full suite, human gates) are untouched.

**Standards touched:** `factory/standards/build-orchestration.md` (§5 serial-first gate, new §5a concurrent gates, §6 recovery ladder + build journal, new §10c engine invocation mechanics, §11 liveness = max(heartbeat, last_event_at)) + `factory/standards/agent-portability.md`. **Registry:** `factory/decisions/registry.yaml` (DR-117, DR-118). Plugin-side detail + version bump (**v9.82.0**, `OVERLAY_VERSION` **8.70.0**, Codex mirrors regenerated for the changed personas): see `plugin/docs/decision-log.md` (same date). DR-046: internal build machinery — the standards/skills Reference auto-derives; the Manual narrative sync is handled Mission-Control-side in its own change.

## 2026-07-07 — `pandacorp-memory-review` scheduled sweep (loop v2, DR-047)

**What:** fired a full sweep (24 real pending notes ≥ the 20-note threshold; both mission-control and personal-page-v2 were also harvest-orphans — their `last_harvest` predated later commits/builds). Harvested factory's own `_inbox.md` (0 real notes at trigger time, then 5 more that landed mid-sweep from parallel activity — drained in a second pass), `mission-control/.pandacorp/run/lessons.md` (15 notes) and `personal-page-v2/.pandacorp/run/lessons.md` (9 notes), applying DR-103 routing throughout. Store grew from 94 to 107 lessons (`LESSON-0097..0113`, all `candidate`); one synthesis `pattern` (`LESSON-0109`: a semantics-blind safety gate false-positives on textual resemblance, not real effect — groups LESSON-0092/0075/0105); one new backlog item (`BL-0053`: read-model writer tests were destroying the real materialized stats cache); zero deprecations (prune freeze already lifted — 3 distinct projects in `applied_in` — but nothing qualified for pruning). Review pass marked 3 new `promotion: proposed` (LESSON-0040, LESSON-0078, LESSON-0105 — see `factory/memory/` for target/rationale on each), joining LESSON-0001 and LESSON-0005 already queued — 5 total awaiting `/pandacorp:learn` + owner approval. Stamped `last_harvest` on both projects' `status.yaml`.

**Why:** the loop's early-fire trigger (≥20 pending notes OR ≥7 days OR a harvest-orphan release-phase project) exists so notes don't sit stale past a project's build window, losing context.

**Impact:** `factory/memory/LESSON-0097..0113` (new) + several existing lessons updated with corroborating instances (`LESSON-0004, 0015, 0040, 0078, 0090, 0093, 0105`); `factory/backlog/BL-0053` (new); `BL-0047`/`BL-0049` corroborated (no new items); `mission-control/.pandacorp/status.yaml` + personal-page-v2's (gitignored, own repo) `last_harvest` stamped; `factory/memory/_last-sweep` updated.

## 2026-07-06 — `/pandacorp:review-launch` sweep over `release`-phase portfolio (DR-043, scheduled run)

**What:** Scanned `factory/portfolio.md` for `Fase: release` projects. Two qualified: Mission Control and PersonalPage v2 (the latter's portfolio row was stale — it still read `product` while `.pandacorp/status.yaml` already said `phase: release`; corrected the row to match, per the "one source of truth" rule — `status.yaml` is the project's real state, the portfolio row is just a pointer). PandaCast stayed `product`, out of scope. Verdicts recorded in the portfolio's business columns:
- **Mission Control:** no aplica kill/hold/double-down — `return_type: personal`, no market value hypothesis, nothing to instrument (already self-documented in `mission-control/docs/analytics/events.md` "Verification 2026-07-05"). Success is the operator's own daily use, not a measured event.
- **PersonalPage v2:** **hold — sin datos**, not because instrumentation is missing (the event plan is wired, 9/10 events confirmed) but because (a) only 5 days elapsed since the build closed (2026-07-01) against a 60-day kill-signal window (`docs/product/prd.md`), and (b) `NEXT_PUBLIC_POSTHOG_KEY` is empty in `.env.local` and the project's PostHog account isn't the one reachable from this session (only `JobLeap AI` org visible) — so no live event count could be confirmed either way. Re-check recommended around 2026-08-30 (the 60-day reach kill-signal) and no earlier than 2026-07-31 (the 30-day metrics target).

**Why:** DR-043's post-launch loop — closing it honestly (`sin datos` with the reason) rather than fabricating a verdict, per the "read real or honest empty" rule.

**Impact:** `factory/portfolio.md` (Fase/Usuarios/Retorno/Veredicto rows for both projects).

## 2026-07-06 — stack.md golden-path A now names shadcn/ui explicitly (docs/proposals/30)

**What:** `factory/constitution.md` §16 was reframed (commit `e08c868b`) to defer the component-base authority to `factory/standards/stack.md`, but stack.md's golden-path A line still only said "Tailwind CSS + custom components" — it never named shadcn/ui, so the constitution's reference pointed at a doc that didn't carry the claim. Every other site (`plugin/templates/stack-a-nextjs/STACK.md`, `plugin/agents/frontend-dev.md`, `plugin/agents/designer.md`, `plugin/templates/docs/design-system-template.md`, `plugin/skills/design/SKILL.md`) already named shadcn/ui as the accessible base. Corrected stack.md line 11 to "Tailwind CSS + shadcn/ui as the accessible component base (restyled per project's design tokens); custom components (`core`/`modules`)".

**Why:** completeness-critic round 2 of the 2026-07-05 contradiction sweep (docs/proposals/30, Cos1/C6 residual) found this survivor — the RFC had planned this exact edit and it wasn't done in the original sweep commit. Prose-only, no behavior change.

## 2026-07-06 — Constitution §12 auth clause: closed N2 survivor (docs/proposals/30)

**What:** `factory/constitution.md` §12 still read "Never homemade auth: Better Auth / Supabase Auth" — two co-equal defaults — missed by the earlier sweep commit (which only touched §6/§16). Corrected to "Better Auth is the golden path (a different provider is a blueprint ADR)", matching `factory/standards/auth.md` and the Supabase-rejected stack decision.

**Why:** completeness-critic follow-up on the 2026-07-05 sweep (docs/proposals/30 §2.5/§3, item N2) found this survivor. See `plugin/docs/decision-log.md` v9.75.0 (same date) for the full gap-fix round this belongs to.

## 2026-07-05 — Factory-wide contradiction sweep: standards + AGENTS.md reconciliation (docs/proposals/30)

**What:** the "authoritative rule contradicted by an un-updated sibling doc" root pattern (the same bug that made the build engine build two changes for one, fixed in plugin v9.72.1) was swept factory-wide by a 6-reviewer audit (proposal `docs/proposals/30-factory-contradiction-sweep.md`). Factory-side reconciliations, all mechanical (no behavior change):
- **B5** — `build-orchestration.md` DR-074 responsive-gate line said "both the per-FRD gate and close-out"; corrected to the full-run/close-out only scope the engine actually implements (per-FRD `--since` runs smoke+shell only), cross-referencing DR-106.
- **B6** — `infra.md` listed `pending_changes` among the fields the gate writes into `status.yaml`; removed — it is derived live from `.pandacorp/inbox/changes/`, never stored (single-source-of-truth.md / DR-115).
- **B7** — `agent-portability.md` per-FRD gate step wrote a bare `progress` field into `status.yaml`; renamed to "per-status work-order counts + `last_green_sha`" matching the engine's actual naming (bare `progress` is a dead field with no writer per DR-115).
- **C9** — `privacy.md` said "managed DB (Neon/Supabase)"; corrected to Neon-only (Supabase evaluated and rejected, per external-services.md / the stack golden path).
- **BK1** — `infra.md` stale "`run/*.sh` machinery has no backup" claim corrected — `backup-pandacorp-state.sh` has covered `run/*.sh` + `run/lessons.md` since v9.72.0 (guidance to reconstruct-not-delete the dir preserved).
- **Cos1** — `README.md` "golden paths A/B/C/D" → A/B/C and `api-design.md` "stacks B/C/D" → B/C (D was folded into C per stack.md). The Manual concept `stacks-golden-paths.md` already stated 3 paths — no edit needed.

**Why:** each divergence was an authoritative contract silently contradicted by a sibling that lagged a prior decision (DR-106, DR-115, the stack merge). Aligning them removes the ambiguity that breaks autonomy and trust in the rules.

**Docs touched:** `factory/standards/{build-orchestration.md, infra.md, agent-portability.md, privacy.md, README.md, api-design.md}`; `AGENTS.md` rule 11 (Codex tier mapping "gpt-5.5-high" → "gpt-5.5 (high effort)", matching its cited authority agent-portability.md's PORT-2 table where STANDARD and JUDGE share model id `gpt-5.5`, differentiated only by effort — finding N3); `plugin/templates/rules/code-conventions.md` (C1, logged plugin-side).

## 2026-07-05 — Document consistency becomes a supersession-completeness gate (DR-116, new standard)

**What:** new standard `factory/standards/document-consistency.md` + registry DR-116 codify the preventive half of the contradiction sweep. Two cases: an *accidental* contradiction must be CAUGHT; an *intentional* supersession must NEVER block the change but must PROPAGATE completely. Mechanisms: a FRESH-SET blocking verifier (generator != verifier) that blocks phase close on a hard internal contradiction (spec: PRD+FRDs; architecture: blueprint+WOs — analogous to the readiness/grounding gates); a SUPERSESSION-COMPLETENESS check for corpus edits (the author declares the superseded claim; a verifier confirms no doc still asserts the old claim + the two-writes record — blocking only INCOMPLETE PROPAGATION, never the rule change); a bounded semantic detection mechanism (seed with the declared list → derive the owning-doc set via the AGENTS.md canonical-doc table + standards registry → grep old-claim key terms for candidates → a subagent reads only candidates); and an advisory periodic sweep filing confirmed contradictions as `BL-*` items (DR-103). Human-gate posture (DR-116): advisory sweep = no gate; fresh-set hard contradiction = blocks phase close (fail-closed); incomplete supersession = reported back, never vetoed.

**Why:** the trigger bug + 21 audited accidental contradictions all shared one root — a rule superseded in one doc, its old statement left standing elsewhere (e.g. DR-115 deleted `pending_changes` but left `infra.md` asserting it). A completeness gate makes the second, stale assertion a caught defect instead of a latent contradiction.

**Docs touched:** `factory/standards/document-consistency.md` (new), `factory/standards/{README.md, documentation.md}`, `factory/decisions/registry.yaml` (DR-116); skill wiring logged plugin-side.

## 2026-07-05 — Constitution §6 amended: human gates are TWO tiers, not one (contradiction remediation C7)

**What:** Reformulated constitution.md principle 6 from a single flat list of gates applied "only as hard deny-rules, never conversational" into two explicit tiers. Tier (a) HARD-DENY (irreversible/money/trust): production release, spending money, external comms, data deletion, access changes (registry DR-004/005/007/008/025 + data-deletion class of DR-011) — enforced as deny-rules in .claude/settings.json + hooks, never merely conversational. Tier (b) LIGHTWEIGHT approval points (reversible owner choices resolved in conversation): idea selection, design choice, and other requiere_humano: true judgments (stack DR-002, phase advance DR-032, launch market DR-041, kill/double-down DR-043, design fidelity DR-054/058/064, reverse-sync DR-081) that live as owner decisions inside the relevant skill and need not be hard deny-rules. Recorded the supersession in registry DR-002's nota (the canonical tier-(b) example).

**Why:** The old flat §6 list contradicted ~10 registry DRs carrying requiere_humano: true that have always lived as in-conversation approvals in skills (never as deny-rules) — the same "authoritative rule contradicted by an un-updated sibling" root pattern under factory-wide remediation. The old list also mislabeled idea selection and design choice as hard gates when the registry (DR-011 propose-only, DR-002 "lightweight gate") always treated them as reversible. Hard gates stay non-negotiable; only the missing distinction was added. Owner-authorized.

**Docs touched:** factory/constitution.md §6; factory/decisions/registry.yaml (DR-002 nota).
**Manual follow-up:** mission-control/content/manual/concepts/los-gates-humanos.md should reflect the two-tier distinction (check manualPages.tsx TSX rendering per LESSON-0028).

## 2026-07-05 — Constitution §16 amended: component/design strategy is per-project, not a shadcn mandate (contradiction remediation C6)

**What:** Amended constitution.md principle 16 (Reinforced UX/UI). Removed the hard-coded "on top of shadcn/ui as the accessible component base" clause and replaced it with the current per-project truth: bespoke visual identity per project (DR-098, no factory house style), design system generated per project via the EXPLORE path (Claude Design when available, hand-authored HTML fallback — DR-058; ADOPT-VISUAL extracts an approved visual faithfully — DR-054), built on design tokens, with accessibility (WCAG AA both themes, labelled/reachable controls, axe-core before the human gate) as a first-class requirement. shadcn is now framed as the standard component base of golden-path A in factory/standards/stack.md that the architect may adapt per project.

**Why:** The constitution's shadcn mandate contradicted the shipped design rules (design.md, stack.md, DR-058/098) which govern per-project, bespoke design-system generation on top of (not mandating) the golden-path component base. Aligned the highest-authority document to the rules already in force. Accessibility requirement preserved. Owner-authorized. (Per the C6 verifier note, this is an alignment/omission fix, not a claim that shadcn is wrong — it remains golden-path A's base.)

**Docs touched:** factory/constitution.md §16.

## 2026-07-05 — pandacorp-vault: the factory's out-of-repo state gets one discoverable home

**What:** the factory's personal, machine-local state that must not live inside the `panda-corp/` repo — previously scattered as loose HOME dirs (`~/.pandacorp-personal.git`, `~/.pandacorp-backups`) the owner didn't even know existed — is consolidated into **`/Users/Shared/Proyectos/pandacorp-vault/`**, a sibling of `panda-corp/` holding `personal.git/` (the overlay that versions the factory's gitignored personal files) + `backups/` (the daily state backups), with a `README.md` signpost. Secrets/keys deliberately do NOT move here — the SOPS age key stays in `~/.config/pandacorp/`. Documented in `factory/standards/infra.md` (new "pandacorp-vault" paragraph in the roots section) and surfaced to agents in `AGENTS.md` (PROTECTED STATE PATHS bullet); `backup-pandacorp-state.sh` auto-detects the vault (plugin v9.72.2).

**Why:** the owner asked to stop the scattering ("no sabía que existían estas carpetas") and wanted one designated, documented place, next to the code, so browsing `Proyectos/` reveals `pandacorp-vault` beside `panda-corp` and relates them. This *refines* rather than breaks the "Proyectos/ = source only" rule (DR-089/DR-090): that rule exists to stop tooling mistaking a **runnable** server (a deployment) for source — it applies to things that *run*. The vault runs nothing (static git + backups), so it lives with the code for discoverability, while the runnable `local-deployments/` stays out. Secrets stay in `~/.config/` because `/Users/Shared/` is a multi-user-readable location on macOS — wrong for a private key — and it is where the tools (SOPS/age, per XDG) look by default.

**Offsite + automation (same day):** the overlay now has a **private remote** (`github.com/MineiToshio/pandacorp-vault`, HTTPS — the owner's SSH default key isn't active; sibling repos already use HTTPS), and a SessionStart hook (`plugin/scripts/vault-overlay-sync.sh`, plugin v9.73.0) **auto-commits+pushes** the personal files every session (re-adds the personal globs so new idea cards are picked up; best-effort, commits locally when offline). `onboarding` step 6 sets the vault up on a fresh machine. `infra.md` gained the **new-machine restore drill** (toolchain → factory repo → vault overlay checkout → sibling projects + backup restore → deps/deploy/secrets). REMAINING follow-up: an **offsite copy of `backups/`** (cloud) — until then a per-project `.pandacorp/` owner-state (inbox/comms) survives an accidental sweep (it's in the local backup) but NOT total machine loss.

## 2026-07-05 — Deploy-port convention (base+9) + Mission Control's always-on deploy repaired on 1987

**What:** DR-089 (local always-on deploy) refined on three points, plus Mission Control's deploy brought back to life. (1) **The deploy port is now `base+9`** (the last port of a project's 10-block), **not `base+0`** as DR-089 said — `+0` is the dev/preview app port, so serving the always-on deploy there collides with the dev server. (2) **Mission Control overrides its deploy port to `1987`** (owner's request — the flagship project's special number), recorded as `deploy_overrides` in `factory/ports.yaml`. (3) Documented the **launchd PATH gotcha**: a user-agent starts with a bare `PATH` (no Homebrew `pnpm`, no fnm node), so `serve.sh` must export a real `PATH` or die on loop with `exit 127`.

**Why:** the owner went to see the favicon (previous change) on the live app and it wasn't there. Investigation found the official always-on deploy (`/Users/Shared/local-deployments/panda-corp`) was 76 commits / 3 days stale AND **down**: its launchd service `com.pandacorp.mission-control` had been failing 150× with `exit 127` because its entry machinery — the whole `.pandacorp/run/` dir holding `serve.sh` + `deploy-local.sh` — had been **swept** (gitignored, never committed, absent from all backups: the BL-0035 protected-path data-loss class). What answered on `:3000` was an orphan dev process, not the deploy. Root causes fixed: machinery reconstructed, PATH gotcha captured, and the `base+0` collision (a latent DR-089 bug) removed by moving deploy to `base+9`.

**Impact:** `factory/standards/infra.md` DR-089 section (deploy=base+9, PATH gotcha, machinery-loss warning, MC 1987 override); `factory/ports.yaml` (offsets comment + new `deploy_overrides: {panda-corp: 1987}`); reconstructed `mission-control/.pandacorp/run/serve.sh` + `deploy-local.sh` (gitignored runtime). Favicon (commit 76b5113) now live at `http://127.0.0.1:1987`, service `running` under launchd. Standards Reference in MC's Manual auto-derives from infra.md (no hand-page touched — this is a fine-grained operational rule, not a flow/gate/concept). Follow-up worth a `BL-*`: the deploy machinery has no backup and can be swept again (the incident that caused this) — consider committing a template of `serve.sh`/`deploy-local.sh` or backing up `.pandacorp/run/` scripts.

## 2026-07-05 — DR-115: single source of truth elevated to factory law (constitution §25 + dedicated standard)

**What:** the owner's SSOT mission (docs/proposals/29, commit 97c13fd carries the full divergence inventory). "One writer per fact; readers derive, never duplicate" is now a first-class principle: **constitution §25**, the new umbrella standard **`factory/standards/single-source-of-truth.md`** (derive-on-read default; honest-cache conditions — single named writer, safe-point re-derivation, documented replica, never read by display surfaces; forbidden patterns — second derivations, increment-maintained counters, dead-field mappings, source-lying docs; enforcement-by-construction doctrine), and **DR-115** in the registry federating the existing instances (DR-092 UI resolvers, DR-050 §1 WO-atomic truth, DR-087 dependsOn, DR-066 liveness crossing, DR-078 fail-loud reads). DR-092 stays as the UI instance, its nota pointing up.

**Why:** the principle existed only as scattered instances and was neither consistently applied nor enforced — Mission Control showed up to three different work-order counts for the same project (live wo-*.md files vs the stale status.yaml replica vs the track.jsonl reconstruction), XP fed on the stale cache, and a pending-bugs badge read a field nothing writes. Per-surface gates can't catch this class (constitution §24: green that only proves self-consistency), so the law + review lens + by-construction removal are the durable fix.

**Impact:** constitution §25; `factory/standards/single-source-of-truth.md` (new); registry DR-115 + DR-092 nota; plugin enforcement layers + template changes in plugin v9.71.0 (see plugin/docs/decision-log.md 2026-07-05); Mission Control fixes + its decision log in the same change. Manual concept page updated (DR-046).

## 2026-07-05 — Sprint II: cierre en el límite A+B; C/D/E diferidos a sesión dedicada

**Qué:** el Sprint II (proposals/27) se cerró tras aterrizar y verificar completamente los workstreams A y B (A verificación adversarial + guards; B1 hardening del motor; B2 recalibración de prompts; addendum D1; B3 cierre de planes). WS-C (dry-run E2E en vivo hasta `implement`), WS-D y WS-E (stretch) NO se iniciaron.

**Por qué:** el brief prioriza explícitamente "fewer workstreams fully done and merged over all five touched shallowly" y "stop at a clean workstream boundary" al agotar ventana. La aceptación de WS-C es "the pipeline was actually executed to implement" — una ejecución multi-hora, multi-agente, que crea un repo hermano real; no es completable limpiamente en el presupuesto restante de esta sesión, y arrancarla y abandonarla a mitad de pipeline sería precisamente el estado medio-construido que el brief prohíbe. Saltar C para hacer D/E violaría el orden A→B→C→D→E ("land completely in order"). Por eso se paró en el límite limpio A+B, con todo verificado y merged. WS-C/D/E quedan recomendados para una sesión dedicada (C especialmente es una corrida de pipeline larga, mejor en su propia ventana).

**Impacto:** 6 commits en main (577f14a WS-A · e32211b WS-B1 · b0c6750 WS-B2 · 3ba30b6 addendum · 3e3894e WS-B3 · + este cierre). Plugin 9.68.0→9.70.1. Estado verde: engine 15/15, guards 54/10/13/8, drift gate rc=0, plugin validate ✓, validadores backlog+memory OK. BL nuevos: BL-0043/0044/0045 (guards diferidos), BL-0046 (estado `building` + strand D1). Nada requiere decisión del owner salvo elegir cuándo correr C/D/E.

## 2026-07-05 — Sprint II WS-B3: proposals 21/22/25 re-verificadas cerradas (sin residuo ejecutable)

**Qué:** verificación independiente de que las tres "planes pendientes" están válidamente cerradas, escaneando cada proposal contra sus PROPIOS criterios de aceptación (no solo el header que WS4 ya reconcilió). Resultado: **21** (/discover v2) SHIPPED v9.42.0 — su único residuo es la vista teaser+captura-de-reacción en MC, marcada EXPLÍCITAMENTE como opcional ("optional later: FRD-02 follow-up"), no parte de la aceptación → cerrada. **22** (skill design) SHIPPED v9.43.0 fases A-D; la fase E (validación) exige por diseño un proyecto UI real con corrida dual Opus+Sonnet (criterio: una corrida Sonnet completa el tracker con cero intervenciones "where-is-my-page") — no ejecutable desde el repo de la fábrica → cerrada excepto E, que sigue diferida con razón (WS-C podría dar un primer punto de dato pero no cierra su criterio dual). **25** (multi-runtime) IMPLEMENTED & VALIDATED (2 rondas Codex); su V2 vive como BL-0030/0031/0032 → cerrada.

**Por qué:** el brief pide ejecutar por criterios de aceptación O marcar closed-without-build con razón — nunca forzar. Ninguna de las tres tiene residuo ejecutable factory-side; construir el extra opcional de 21 (feature de producto de MC) violaría el criterio de selección del brief (Opus lo hace igual de bien). Esto confirma independientemente la reconciliación de WS4 (Sprint I) y añade el escaneo de aceptación que aquélla no documentó explícitamente.

**Impacto:** ningún cambio de código (cierre-sin-construir, correcto). Registro de cierre aquí; los residuos siguen en sus homes (opcional-FRD-02 de 21 en la cola de features de MC; fase E de 22 en el próximo proyecto UI; V2 de 25 en BL-0030/0031/0032).

## 2026-07-05 — Sprint II WS-B2: recalibración de prompts COMPLETADA (agentes restantes + skills, DR-114)

**Qué:** se terminó la recalibración DR-114 que el Sprint I empezó. Los 10 agentes restantes + los skills no tocados se auditaron independientemente contra `prompting-conventions.md` y se recalibraron SOLO donde la forma peleaba con Opus 4.8/Sonnet (auditar-luego-recalibrar, no churn). Cuatro sub-agentes Fable en paralelo hicieron la cirugía; un pase PROMPT-6 de contexto fresco verificó que TODO elemento normativo sobrevivió (0 hallazgos, frontmatter byte-idéntico). **Cambiados:** implementer, frontend-dev, backend-dev, researcher (agentes) + iterate, scaffold (skills) + nit "3 lenses"→"4 lenses" en implement/SKILL.md. **Intactos con evidencia por-regla** (la afirmación "ya conformaban" del Sprint I se probó adversarialmente y se sostuvo): test-writer, security-auditor, librarian, analytics, devops, copywriter + 8 skills. Detalle plugin en su decision-log v9.70.0.

**Por qué:** deja TODA la superficie de prompts (14 agentes + 25 skills) calibrada para los modelos en uso, con la gobernanza never-degrade congelada y verificada independientemente. Resultado valioso de no-churn: el juicio rápido del Sprint I ("ya conformaban") fue mayormente correcto (6 conformaban de verdad), y la auditoría encontró+arregló dos issues latentes reales que se le pasaron — un bloque DR-057 drifteado entre dos agentes de build (PROMPT-7) y una contradicción grep-first/INDEX-first en el memory-retrieve (PROMPT-3). El pase paralelo respetó la lección A1: el árbol principal quedó limpio (cero strays), verificado antes de regen+commit.

**Impacto:** 4 agentes + 3 skills + 4 TOMLs Codex regenerados; plugin v9.70.0 (ambos manifests). DR-046: recalibración de forma — ningún flujo/gate/concepto cambió, sin edición del Manual (el Reference auto-deriva).

## 2026-07-05 — Sprint II WS-B1: hardening profundo del motor de build (D1/D2/D3 + minucias)

**Qué:** arreglados los 3 defectos latentes que el oráculo de WS-A destapó en `pandacorp-build.js`, cada uno con un escenario CONTRAFÁCTUAL (la suite crece 11→14, todo verde). **D1** (DR-069 §7/PORT-5): el ledger de archivado de changes era estado EN-SESIÓN (`integratedChanges`), así que una change cuyos FRDs verificaban en una corrida POSTERIOR nunca se archivaba y se re-drenaba → ahora `processChange` estampa `status: building` + `affected_frds` en el archivo de la change, y el barrido de close-out es disk-driven (escanea `building` con todos sus `affected_frds` VERIFIED → `done/`), funcionando cross-run; el estado vive en ficheros. **D2**: la anchura de ola se capaba por conteo CRUDO de WOs, pero cada WO gasta `COST(model)+1` agentes (~4 opus) → una ola opus sobrepasaba el techo ~4× a mitad de ola; ahora `pickDisjointWave` recibe un presupuesto de coste (`woWaveCost`) y admite WOs solo mientras el coste proyectado cabe (siempre ≥1 por progreso). **D3**: un WO con dep BLOCKED se construía igual (fail-open, porque un WO bloqueado no está en `doneIds` ni en la cola) → set `blockedIds`, ahora falla cerrado y el FRD bloquea `needs-owner`. Minucias en el mismo commit: D4 (`notify-end` ahora incrementa `agentSpawned` — DR-070 contador honesto), D5 (el log all-done ya no afirma "verified + hardened" con close-out `done:false`), D6 (comentario stale fail-OPEN corregido a fail-SAFE). Escenario 8 nuevo ejerce la rama de hardening-FALLIDO (por donde entró el incidente real de BL-0012), antes sin probar.

**Por qué:** WS-A verificó los caminos testeados del motor como CORRECTOS pero con sesgo de cobertura al lado happy/single-FRD; el oráculo destapó estos tres defectos reales, ahora todos con test que los prueba. El contrato de resume cross-runtime se PRESERVA y refuerza (D1 saca estado de la sesión a ficheros). Se atacaron aquí, no como BL, porque el brief los designa alimentando WS-B1 en el mismo sprint.

**Impacto:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js` + `plugin/scripts/test-pandacorp-build.mjs` (11→14) + `factory/standards/build-orchestration.md` §10b; plugin v9.69.0 (ambos manifests), OVERLAY_VERSION 8.66.0 (cambió el template del motor). DR-046: mecánica interna del motor — los flujos/gates/conceptos owner-facing NO cambian (los fixes hacen que la implementación cumpla los contratos ya documentados DR-069 §7 / maxAgents / deps), así que ningún página narrativa del Manual cambió; el Reference de estándares auto-deriva. Detalle honesto: D1 (cross-run) se prueba estructuralmente en la suite y necesita un build multi-corrida en vivo para fidelidad plena.

## 2026-07-05 — Sprint II WS-A: verificación adversarial del Sprint I con oráculo independiente

**Qué:** cinco verificadores de contexto fresco auditaron los cuatro commits del Sprint I (`c5fb93b`/`f203d77`/`bad3329`/`a793738`) como oráculo independiente — NO re-corriendo los tests verdes (eso solo prueba auto-consistencia). Reporte completo en `docs/proposals/28-sprint-I-adversarial-verification.md`. Veredicto: **el trabajo aterrizado del Sprint I es sólido** — los 11 escenarios de caracterización de WS2 fijan comportamiento CORRECTO (no "meramente actual") contra oráculo externo (build-orchestration.md, DR-060/069/072/073/086, BLs cerrados, constitución §24), ninguno bendice un bug abierto; la recalibración de prompts de WS3 no ablandó NINGUNA línea never-degrade de PROMPT-4 (frontmatter byte-idéntico); y el transplante "árbol equivocado" de WS3 fue completo (mirrors sin drift, suites verdes). Pero el oráculo destapó **3 defectos latentes del motor** (D1 ledger `integratedChanges` en-sesión → viola DR-069 §7/PORT-5; D2 `waveMax` sin cost-weighting → sobrepasa el techo de agentes ~4× en olas opus; D3 un dep BLOCKED se lee como satisfecho → fail-open) + minucias (D4/D5/D6), y **3 bypasses HIGH de los guards de WS1** (F1 `rm -Rf`, F2 `git clean -X`, F12 gate de drift desarmado desde subdir).

**Por qué:** WS-A de-riesga trabajo ya aceptado antes de endurecer el motor en B1 — el meta-riesgo "verde = auto-consistencia, no fidelidad a un oráculo independiente" que persigue a la fábrica. Los tests de caracterización eran verdes pero solo probaban ausencia-de-regresión; la pregunta era si el comportamiento fijado es correcto, y lo es — pero con sesgo de cobertura al lado happy-path/single-FRD (la cola quedó sin probar).

**Impacto (aterrizado en WS-A):** los 3 bypasses HIGH de guard + 3 vectores de data-loss (F3 truncación por redirect, F6 stash drop) ARREGLADOS en `plugin/scripts/{block-dangerous,check-derived-drift,warn-adhoc-write}.sh` con canaries que prueban RED (54/10/13 tras 36/7/10) — plugin v9.68.1, ver plugin decision-log. Hallazgos de guard diferidos → BL-0043/0044/0045. Los **3 defectos del motor (D1/D2/D3) + los gaps de cobertura alimentan WS-B1** (se arreglan ahí con nuevos escenarios, no se archivan como BL porque se atacan en el mismo sprint). Lecciones durables cosechadas a `factory/memory/_inbox.md` (regex de flags case-sensitive; propagar un fix de guard a todos los hermanos; estado en-sesión rompe resume cross-runtime; caracterización-correcta≠cubierta).

## 2026-07-04 — Fable Hardening Sprint II: terminar los parciales + verificación adversarial (brief proposals/27)

**Qué:** segundo brief de handoff `docs/proposals/27-fable-hardening-sprint-II.md` para un segundo run one-shot de Fable dentro de la misma ventana. Cinco workstreams en orden A→E: **A** verificación adversarial del Sprint I con oráculo independiente (foco en los tests de caracterización de WS2, que fijan comportamiento actual y podrían bendecir bugs); **B** terminar los parciales (B1 hardening profundo del motor de build ahora que existe la red de tests, B2 recalibrar los 10 agentes restantes + copywriter + barrido completo de skills contra DR-114, B3 ejecutar proposals 21/22/25); **C** dry-run E2E en vivo sobre una idea desechable en carpeta hermana (correrlo, no solo auditarlo) capturando cada rotura como BL; **D** oráculo de eval independiente para el eval-gate (stretch); **E** paridad Codex/multi-runtime (stretch). Hereda verbatim las reglas de proposals/26 §1-§3 e incorpora dos lecciones del Sprint I (A1 diff de AMBOS árboles tras oleadas de subagentes paralelos — 5/15 editaron el árbol equivocado; A2 no inline de strings peligrosos al testear el gate).

**Por qué:** el owner quiere cerrar TODO lo pendiente mientras Fable es barato (ventana ~2026-07-07), no solo lo de más valor. La verificación adversarial (WS-A) va primero porque de-riesga trabajo ya aceptado del Sprint I: los tests de caracterización son verdes pero solo prueban auto-consistencia, no fidelidad a un oráculo — mismo meta-riesgo que persigue a la fábrica. DR-111 intacto: Fable sigue siendo uso puntual del owner, no cableado en el runtime.

**Impacto:** `docs/proposals/27-fable-hardening-sprint-II.md` (nuevo, brief). Los cambios que produzca Fable se documentarán en sus áreas al aterrizar cada workstream.

## 2026-07-04 — Sprint Fable WS4: los planes pendientes verificados como cerrados o diferidos con razón

**Qué:** cierre del cuarto workstream del sprint (proposals/26): los "planes diseñados y pendientes de ok" resultaron mayoritariamente EJECUTADOS antes del sprint — se reconciliaron sus cabeceras con la realidad y se documentó cada residuo con su razón. (1) Proposal 21 (/discover v2): SHIPPED en v9.42.0 el mismo día que se escribió — cabecera decía "pending owner ok"; corregida. (2) Proposal 22 (skill design): SHIPPED v9.43.0 (DR-109, fases A-D + spike C verificado) salvo la fase E, que por diseño exige el PRÓXIMO proyecto UI real (una corrida Opus + una Sonnet) — no ejecutable desde el repo de la fábrica; cabecera añadida con el criterio de cierre. (3) Proposal 25 (multi-runtime): ya marcada IMPLEMENTED & VALIDATED (DR-113, 2 rondas Codex); su V2 vive como BL-0030/0031/0032 — DIFERIDOS: portar los hooks a Codex exige validación en vivo contra el runtime Codex (paridad matcher/payload no verificada), que es exactamente el plan de pruebas dual-canal del owner. (4) Ítems Fase-X del índice de memoria: la validación a escala del loop de autoaprendizaje sigue abierta con razón (exige ≥3 proyectos distintos en applied_in; hoy máx 2 — el freno de poda sigue congelado, correcto); el "upgrade de proyectos" del catálogo v2 es trabajo DE los proyectos (correr /pandacorp:upgrade en cada uno con overlay < 8.65.0), no de la fábrica — queda para las sesiones de proyecto. (5) El backlog abierto restante (BL-0025..0032, 0034, 0036..0042) es la cola normal de `/pandacorp:implement-backlog` — deliberadamente NO drenada en este sprint (ese drenaje es una rutina propia de la fábrica con su propio modo whole-queue; duplicarla aquí habría quemado ventana en trabajo que Sonnet/Opus hacen igual de bien, contra el criterio de selección del brief).

**Por qué:** el brief exige "cada plan confirmado vigente y luego implementado" — la verificación contra el estado vivo (LESSON-0027) mostró que implementarlos de nuevo era el riesgo, no el valor; el valor durable era matar la deuda de estado (cabeceras mintiendo "pending") y dejar cada residuo con dueño y criterio de cierre explícitos.

**Impacto:** `docs/proposals/21` y `docs/proposals/22` (cabeceras de estado), este log. Sin cambio de plugin (sin bump).

## 2026-07-04 — Sprint Fable WS3: convenciones de prompting como estándar (DR-114) + recalibración verificada de la superficie de prompts

**Qué:** nuevo estándar `factory/standards/prompting-conventions.md` (PROMPT-1..7, filas en `rule-registry.md`, DR-114 en el registro): los prompts de agentes y skills se escriben para los modelos que los consumen a diario (Opus 4.8/Sonnet) — metas/restricciones sobre pasos narrados, énfasis escaso, una-regla-un-hogar con el origen como puntero (DR/BL), lista never-degrade textualmente estable (gates humanos, idioma DR-009, disciplina documental, semántica fail-closed, contratos de estado), frontmatter = política, y verificación independiente de contexto fresco OBLIGATORIA por cada edición de prompt (regla 4 de la constitución aplicada a la cirugía de prompts). Primera aplicación: 4 agentes + 15 skills recalibrados, cada uno verificado por un agente independiente que extrajo cada elemento normativo del texto viejo y comprobó su supervivencia; 10 agentes y 10 skills ya conformaban y NO se tocaron (churn sin beneficio = riesgo). Incidencia del sprint: contaminación entre árboles — 5 subagentes editaron el checkout principal en vez del worktree pese a rutas absolutas explícitas; los diffs se trasplantaron con `git diff | git apply`, el principal quedó limpio y la lección está en el inbox de memoria.

**Por qué:** la auditoría demostró que el defecto real de los prompts no era el estilo prescriptivo que el brief suponía, sino la FORMA (párrafos de mil palabras mezclando regla+razón+excepción+anécdota, con las reglas vinculantes enterradas); y como cada cláusula viene de un DR/incidente pagado, la limpieza ingenua borra reglas en silencio (la trampa de colapso de contexto ACE). El estándar convierte "recalibrar la forma, verificar el contenido, congelar la gobernanza" en ritual repetible.

**Impacto:** plugin v9.67.0 (ver su decision-log), `factory/standards/{prompting-conventions,rule-registry}.md`, `factory/decisions/registry.yaml` (DR-114), `factory/backlog/BL-0042` (preflight derivado, PROMPT-7), Manual de MC (`estandares-y-reglas` .md + TSX).

## 2026-07-04 — Sprint Fable WS1: la auditoría-20 verificada como EJECUTADA + los dos huecos residuales cableados

**Qué:** cuatro verificadores de contexto fresco contrastaron cada hallazgo de la auditoría del proceso (proposals/20, 2026-07-01) contra el código vivo en HEAD (plugin v9.65.0): los 4 P0, los P1-1..15/17..20 y las 6 decisiones del owner están ARREGLADOS con mecanismo verificado y DR registrado (aterrizaron entre el 1 y el 3 de julio, v9.39.0+). Un pase canary adversarial (constitución §24) probó que los mecanismos MUERDEN: matriz de 27 casos sobre `block-dangerous.sh` (verde), self-tests de gates, `check-standards.sh` (26 ficheros conformes). Los dos huecos residuales se cablearon en esta pasada (plugin v9.66.0): el gate de deriva de artefactos derivados (única rebanada mecanizable de P1-16) y el scoping del aviso de aislamiento (BL-0033, cerrado) — incluida la corrección de CLAUDE.md, que prometía una merge queue en la raíz de la fábrica que no existe (el protocolo real: rama de worktree → merge directo a main). El residuo de P1-16 (enforcement del bump de versión al cambiar plugin/) queda en BL-0025 con razón documentada: exige semántica de merge-time que pertenece al flujo de implement-backlog, no a un hook.

**Por qué:** el brief del sprint (proposals/26 §WS1) exige mecanismos aterrizados, no diagnóstico; y la lección LESSON-0027 exige verificar el estado vivo antes de decidir alcance — la verificación evitó re-implementar tres días de trabajo ya hecho.

**Impacto:** plugin v9.66.0 (ver su decision-log), `factory/standards/{agent-portability,rule-registry}.md`, `factory/decisions/registry.yaml` (DR-099), `CLAUDE.md`, `factory/backlog/BL-0033` (done), Manual de MC (2 páginas), `docs/proposals/20` (nota de resolución en cabecera).

## 2026-07-04 — BL-0035 cerrado: incidente del borrado de mission-control/.pandacorp — auditoría + blindaje

**Qué:** investigación forense del borrado (11 ficheros versionados restaurados de git; el contenido gitignored del inbox perdido sin recuperación — sin snapshots APFS). Auditoría genuina: merge-queue/worktree-bootstrap/canary limpios, sin worktrees MC ese día, sin comandos destructivos en los transcripts de sesiones Claude; sospechoso principal NO confirmado: la corrida de verificación de Codex (runtime externo con escritura y CERO hooks — el hueco PORT-6). Blindaje desplegado en 4 frentes: backup automático fuera del repo de toda la capa gitignored (SessionStart, fábrica + plugin, retención 30 días — primer snapshot verificado), `block-dangerous.sh` endurecido (rutas protegidas + `git clean -x`, 11 tests), deny-rules `rm -rf`/force-push en el `.claude/settings.json` del root de la fábrica, y regla "PROTECTED STATE PATHS" en AGENTS.md para runtimes sin hooks.
**Por qué:** el owner exige que no vuelva a pasar y que una pérdida así nunca sea permanente; la capa gitignored no tiene historia git por diseño (DR-033/DR-069), así que el backstop debe vivir fuera del repo.
**Impacto:** `factory/backlog/BL-0035` (cerrado, informe dentro), plugin v9.65.0 (`backup-pandacorp-state.sh`, `block-dangerous.sh`, `hooks.json`), `.claude/settings.json` (fábrica), `AGENTS.md`. Enforcement para runtimes externos pendiente en BL-0030.

## 2026-07-04 — Portabilidad multi-runtime: documentación exhaustiva + la Fragua alimentada desde el build atendido

**Qué:** cierre documental de DR-113 tras la validación cruzada con Codex (2 rondas, veredicto verde): (1) mapa **single-source-of-truth** + guía de modificación cruzada ("si cambias X, haz Y") en `factory/standards/agent-portability.md` §Maintenance — explícito que solo existe UNA copia derivada (los TOML de agentes Codex, generados por script) y el resto es symlink/import/compartido; (2) paso **6b** nuevo en el playbook PORT-5: el build atendido emite `AgentWorking`/`gate` al stream NDJSON de la Fragua (best effort, fire-and-forget) — el stream es un fichero plano, así que cualquier runtime puede alimentarlo; (3) diagrama canónico `docs/assets/multi-runtime-two-doors.svg` referenciado desde el proposal 25 y el estándar; (4) página dedicada del Manual (`multi-runtime.md`, Conceptos) + puntero en AGENTS.md §Runtime portability al mapa SSOT. El diagrama bespoke para el Manual (componente TSX) va por la vía correcta: cola de cambios de Mission Control (`manual-multi-runtime-diagram`).
**Por qué:** el owner pidió que quede claro dónde NO hay duplicación, que los agentes sepan mantener ambos mundos al modificar algo, y que un build atendido desde Codex no sea invisible en la Fragua.
**Impacto:** `factory/standards/agent-portability.md` (PORT-5 §6b + §Maintenance), `docs/assets/multi-runtime-two-doors.svg`, `AGENTS.md`, `docs/proposals/25-multi-runtime-portability.md` (diagrama), Manual (`multi-runtime.md` nueva, `estandares-y-reglas.md` enlazada), cola de MC (`manual-multi-runtime-diagram`).

## 2026-07-04 — Fable Hardening Sprint: aprovechar la ventana de acceso a Fable 5 como mejora one-shot de la fábrica

**Qué:** brief de handoff `docs/proposals/26-fable-hardening-sprint.md` para un uso puntual de Claude Fable 5 (ventana barata hasta ~2026-07-07) como ingeniero senior TEMPORAL que mejora la fábrica y luego se retira. Cuatro workstreams, ordenados por apalancamiento: WS1 auditoría E2E adversarial del proceso + ejecutar los P0 (proposals/20, auditoría 2026-07-01); WS3 recalibrar los prompts de los 14 agentes + skills PARA Opus 4.8/Sonnet (des-prescribir, sin degradar gates/reglas); WS2 hardening del motor de build; WS4 cerrar los planes ya diseñados y pendientes (proposals/21/22/25). Criterio único: solo trabajo que deje **artefacto durable** operado luego por Sonnet/Opus.

**Por qué:** el owner quiere exprimir la ventana de Fable para mejorar arquitectura/procesos de una, NO cablear Fable en el runtime — los `model:` de los agentes siguen en sonnet/opus (DR-111 intacto). Este brief es el opt-in explícito del owner que DR-111 exige ("Fable solo a petición del owner"); es un uso one-shot, no un cambio de tiering. Handoff autocontenido en disco (no en el chat) para que Fable pueda retomar un run largo si la sesión se corta.

**Impacto:** `docs/proposals/26-fable-hardening-sprint.md` (nuevo, brief). Los cambios que produzca Fable se documentarán en sus propios áreas (decision-logs de plugin/MC/fábrica según el workstream) al aterrizar cada uno. Lección en `factory/memory/_inbox.md` (distinción uso-one-shot vs. Fable-nunca-por-defecto-en-runtime).

## 2026-07-04 — Capa de portabilidad multi-runtime: la fábrica operable desde Codex/Cursor/OpenCode (DR-113)

**Qué:** nueva capa de portabilidad que hace la fábrica (y sus proyectos producto) operable desde cualquier runtime compatible con AGENTS.md / Agent Skills — **OpenAI Codex (app + CLI) primero**, luego Cursor y OpenCode — vía un núcleo portable + adaptadores finos por runtime, sin bifurcar el know-how ni degradar la experiencia de Claude Code. Inversión del root: `AGENTS.md` (nuevo) pasa a ser el manual operativo canónico y agnóstico de herramienta; `CLAUDE.md` se adelgaza a un import `@AGENTS.md` + la capa específica de Claude Code (mantenimiento del plugin, notas de Dynamic Workflows/motor de build, comportamiento de hooks, superficie `/pandacorp:*`). Los 25 skills se exponen en `.agents/skills` (symlink al estándar abierto Agent Skills). Se generan agentes de Codex (`.codex/agents/*.toml`) a partir de los `plugin/agents/*.md` canónicos. Nuevo vocabulario neutral de niveles de modelo MECH/STANDARD/JUDGE, mapeado por runtime (generaliza CONV-12/DR-111). Nuevo estándar operativo `factory/standards/agent-portability.md`. Diseño completo en `docs/proposals/25-multi-runtime-portability.md`.

**Por qué:** el propietario quiere operación de doble canal — hablarle a la fábrica desde Claude Code Y desde la app de Codex, cruzando el trabajo de uno con el otro ("que Codex pruebe lo que ha hecho Claude Code y viceversa"). El ecosistema convergió este año en estándares abiertos (AGENTS.md donado a la Agentic AI Foundation, Agent Skills como estándar abierto) que hacen esto viable ahora sin bifurcar el conocimiento de la fábrica. El motor de build en segundo plano y su supervisor siguen siendo exclusivos de Claude Code (Dynamic Workflows/Monitor no tienen equivalente); cualquier otro runtime opera `implement` en modo degradado — el **build loop atendido** (misma máquina de estados por archivos, secuencial, con el owner presente).

**Impacto:** `docs/proposals/25-multi-runtime-portability.md` (diseño), `factory/standards/agent-portability.md` (estándar nuevo), `factory/decisions/registry.yaml` (DR-113). Plugin: ver `plugin/docs/decision-log.md` (misma fecha, v9.64.0/overlay 8.64.0). **Nota:** los cambios de esta capa quedan **sin commitear** en el checkout compartido por instrucción explícita del propietario (probar en la app de Codex antes de comprometer) — una excepción deliberada a DR-096 (aislamiento de working tree), no un olvido.

## 2026-07-03 — Nuevo estándar: README raíz poblado en todo proyecto (DOC-3, DR-112)

**Qué:** todo proyecto generado por Pandacorp debe llegar a un humano (GitHub, un adopt brownfield) con un `README.md` raíz **poblado** — qué hace la app + cómo levantarla — nunca el placeholder de scaffold. Hoy no existía ningún productor: el checklist de `release` ya lo pedía (`plugin/skills/release/SKILL.md`), pero nadie lo escribía. Se resolvió como un estándar de varios puntos de contacto, no un único skill dueño: `scaffold`/`spec` siembran un placeholder (nuevo `templates/shared/README.md.tpl` con marca `PANDACORP-README-PLACEHOLDER`); `spec` (una vez existe el PRD) llena "qué hace" y quita la marca; `architecture` (una vez instalado el stack + `.env.example`/`launch.json`) llena "cómo levantarlo" con los comandos REALES; el hardening de `implement` reverifica que no haya quedado desactualizado (advisory); el checklist de `release` (ya existente) es la confirmación final. Verificador: `.pandacorp/doc-lint.sh` (existencia + ausencia de la marca placeholder una vez existe el PRD — HARD-ELIGIBLE solo en greenfield, patrón BL-0009). Nueva regla DOC-3 en `factory/standards/rule-registry.md` + entrada DR-112 en `factory/decisions/registry.yaml`. Severidad `SHOULD` (no `MUST`) para no romper proyectos ya en vuelo.

**Por qué:** el propietario pidió que todo proyecto generado llegue documentado — un repo sin README es ilegible para un humano o un agente que lo adopte después sin tener que re-derivar la intención desde el código.

**Impacto:** `factory/standards/documentation.md`, `factory/standards/rule-registry.md`, `factory/decisions/registry.yaml` (DR-112). Plugin: ver `plugin/docs/decision-log.md` (misma fecha, v9.63.0/overlay 8.63.0).

## 2026-07-03 — BL-0011: una ruta BLOCKED needs-owner ya no red-lockea el gate whole-project (quarantine, DR-085)

**Qué:** se cerró el ítem de backlog **BL-0011** (fuente LESSON-0021). Los gates whole-project de e2e
(smoke/visual/responsive/shell — DR-055/056/074/075) afirman sobre **todas** las rutas declaradas, y las
invocaciones **whole-project** de `verify.sh` (baseline self-heal al retomar, close-out, notify-end) corren
esa suite completa. El acoplamiento tenía un filo: cuando **una** ruta cuyo work order está legítimamente
`BLOCKED: needs-owner` (una ruta que solo el owner puede desbloquear — un secreto/env var faltante, una cuenta
externa; el caso real: `/contact` de personal-page-v2 fallando en duro sin `NEXT_PUBLIC_WEB3FORMS_KEY`) ponía
en **RED todo** el gate, lo que a su vez bloqueaba FRDs no relacionados y el baseline al retomar — un env var de
un formulario paraba un build por lo demás terminable (runs `wf_9e98acaf-92e`/`wf_978129ab-eca`). El gate por-FRD
`--since` no lo veía (no corre `shell`/`smoke` sobre una ruta hermana), así que el acoplamiento solo mordía en el
gate COMPLETO. **La regla nueva — "un nodo bloqueado se pone en cuarentena, no se acopla":** un nodo
`BLOCKED: needs-owner` es un TODO del owner rastreado, no un defecto de código; el gate whole-project debe
**apartarlo**, nunca fallar todo el conjunto por él. Implementación por **cuarentena fail-closed**: antes de
cualquier `verify.sh` whole-project, el motor deriva del frontmatter de las WO las rutas cuyo WO es
**demostrablemente** `implementation_status: BLOCKED` **y** `blocked_reason: needs-owner`, y las exporta como
`PANDACORP_GATE_SKIP_ROUTES`; las specs e2e leen esa env var (nuevo `e2e/_skip.ts`) y omiten exactamente las
aserciones deterministas de esas rutas. **Fail-closed por construcción:** la env var va **sin setear** en toda
corrida normal y en el gate `--since` (cero cuarentena por defecto), **solo** entra una ruta probada
`needs-owner`, y una ruta que falla por **cualquier otra** razón (regresión real, `error`, `external`) sigue
poniendo el gate en RED; la cuarentena se **loguea en voz alta** en ambos extremos. Así el build termina cada
feature independiente y alcanza un baseline verde testeable mientras el nodo owner-gated espera. **Fuera de
alcance** (respetado): rutas bloqueadas por razones distintas a needs-owner siguen en RED; no hay relajación
general del gate.

**Pruebas:** (1) **cuarentena (integración Playwright con fixture):** RED sin la env var (`/contact` roto
red-lockea el gate) → GREEN con `PANDACORP_GATE_SKIP_ROUTES=/contact` (9 passed, ruta apartada, cada ruta
independiente sigue afirmada); (2) **fail-closed (unit + integración):** solo la ruta listada se salta, una
ruta hermana rota por razón no-owner sigue en RED, cero cuarentena con env vacío, skip logueado; (3) **canary
sanity:** el canary DR-079 de MC pasa 8/8 (spec discovery intacto — el helper no neutralizó ningún gate).
`_skip.ts` + las 4 specs tipan estricto y pasan biome contra el toolchain de MC.

**Impact:** canonical `factory/standards/build-orchestration.md` §6 (regla "blocked node quarantined, not
coupled", referencia DR-085). Motor + templates: `plugin/templates/shared/.claude/workflows/pandacorp-build.js`
(helper `GATE_SKIP` + threading en baseline/close-out/notify-end whole-project — combinado a mano en el merge
con el guard STEP 0 + rutas PROJECT_DIR de BL-0022, ambos cambios independientes en el motor), nuevo
`plugin/templates/stack-a-nextjs/e2e/_skip.ts` (VERBATIM/byte-diffed) + `e2e/{smoke,visual,responsive,shell}.spec.ts`
(consumen `notSkipped`/`isSkipped`). Backlog: `factory/backlog/BL-0011-*.md` → `status: done`. Memoria:
`factory/memory/LESSON-0021-*.md` → `promotion: approved` + back-link. `plugin/templates/OVERLAY_VERSION`
(→**8.62.0** — engine + specs e2e son overlay/propagados, apilado sobre el bump de BL-0022 a 8.61.0 del mismo
día; los proyectos lo toman en el próximo `/pandacorp:upgrade`), `plugin/.claude-plugin/plugin.json`
(**v9.62.0**, MINOR — nueva capacidad de gate compatible, apilado sobre el v9.61.0 del mismo día). **Manual
(DR-046):** la Reference de estándares auto-deriva; es un matiz de comportamiento del gate
(un canal de cuarentena dentro del gate whole-project ya existente), no un flujo/concepto nuevo → sin edición de
narrativa (precedente DR-091/DR-088). Ver `plugin/docs/decision-log.md`. Activación: commit +
`claude plugin update pandacorp@panda-corp` + restart.

## 2026-07-03 — BL-0022: el motor de build deriva la identidad del proyecto de forma EXPLÍCITA, no del cwd (plugin v9.61.0)

**Qué:** el motor de build (`plugin/templates/shared/.claude/workflows/pandacorp-build.js`) ya no identifica el
proyecto implícitamente por el directorio de trabajo. Ahora recibe dos args opcionales — `args.projectDir` (raíz
absoluta del proyecto) y `args.project` (la clave de evento = basename de la carpeta) — que `implement` resuelve al
lanzar (la ruta absoluta donde el preflight encontró `.pandacorp/status.yaml`, y su basename) y pasa a cada
`Workflow({ name: 'pandacorp-build', args })`. El motor sella cada evento (`AgentWorking`/`gate`/`achievement`/
`wo_commit`) con el `project` literal, escribe `track.jsonl` bajo el `projectDir` absoluto, antepone a CADA prompt de
subagente un preámbulo `cd` a `projectDir` (en un solo sitio, re-envolviendo el global `agent`), y su primer paso
(Baseline) **verifica fuerte que `projectDir/.pandacorp/status.yaml` existe** y para en seco si no (nunca planificar
contra el árbol equivocado). Se conserva el fallback `$(basename "$PWD")` + `track.jsonl` relativo para
retrocompat. **Por qué:** incidente en vivo 2026-07-02 — un build de mission-control lanzado desde una conversación
abierta en la RAÍZ DE LA FÁBRICA (mission-control es subcarpeta) hizo que los subagentes del motor heredaran el cwd
de la fábrica: 18+ eventos etiquetados `"panda-corp"` (invisibles a los filtros por-proyecto de Party) y un
`panda-corp/.pandacorp/track.jsonl` fantasma mientras la línea de tiempo del proyecto quedaba congelada; hubo que
parar y relanzar desde la carpeta del proyecto. La identidad era una propiedad ambiental (cwd) en vez de un
parámetro explícito. **Prueba:** harness de simulación (`scratchpad/engine-sim/harness.mjs`) evalúa el motor en un
sandbox `vm` bajo ambos casos — CASO A (args puestos): todo prompt lleva el preámbulo, el guard de baseline chequea
`${projectDir}/.pandacorp/status.yaml`, y EMIT/TRACK/GATE/ACHIEVEMENT/WO_COMMIT llevan el project literal + track
absoluto; CASO B (args ausentes): forma legacy `$(basename "$PWD")` + ruta relativa + preámbulo vacío
(byte-a-byte). Todo verde; compila limpio. La validación de relanzar un build real desde la raíz de la fábrica queda
pendiente (no hay build en vivo en esta sesión) — el harness scriptado es el mecanismo de prueba primario del propio
item. **Impacto:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js`, `plugin/skills/implement/SKILL.md`,
`plugin/templates/OVERLAY_VERSION` (→**8.61.0**, apilado sobre el bump de BL-0009 a 8.60.0 del mismo día ya que ambas
ramas partieron de la misma base), `plugin/.claude-plugin/plugin.json` (**v9.61.0**, MINOR —
capacidad aditiva y retrocompatible, apilado sobre el v9.60.0 del mismo día). Doctrina canónica: `factory/standards/build-orchestration.md` (§2, nota
"Project identity is EXPLICIT"). Item `factory/backlog/BL-0022-engine-project-identity-not-cwd.md` → `status: done`.
Ver `plugin/docs/decision-log.md` para la entrada de área.

## 2026-07-03 — doc-lint fail-closed para greenfield, advisory se mantiene en brownfield (BL-0009, DR-077 enmendado, plugin v9.60.0)

**Qué:** cerrado `factory/backlog/BL-0009`. `doc-lint.sh` (el lint de estructura de docs, DR-077) ahora
separa sus hallazgos en dos subconjuntos: **HARD-ELIGIBLE** (claves de frontmatter faltantes en FRD /
work-order / PRD — determinístico, estructural) y **SOFT** (citas cruzadas REQ→WO sin FRD dueño, una
FRD `ui: true` sin oráculo de diseño DR-091, y el check de reintroducción del vocabulario retirado
`operation` de BL-0008 — heurístico, más propenso a falso positivo). Se agregó un
campo de procedencia nuevo e inmutable en `.pandacorp/status.yaml`: `created_via: scaffold | adopt`
(lo escriben `/pandacorp:scaffold` y `/pandacorp:adopt` al nacer el proyecto; `/pandacorp:upgrade`
JAMÁS lo retro-llena a `scaffold` en un proyecto existente). Con `created_via: scaffold`, un hallazgo
HARD-ELIGIBLE ahora hace que `doc-lint.sh` salga con código distinto de cero — y el `set -e` de
`verify.sh` falla el gate completo. Con `created_via: adopt`, o el campo AUSENTE (overlay viejo,
cualquier ambigüedad de lectura), el script se queda 100% advisory como siempre (exit 0 garantizado
por el trap EXIT) — la ambigüedad nunca se auto-promueve a estricta (mismo patrón que el retro-llenado
`desktop` de `target_platforms`, DR-074). Los hallazgos SOFT quedan advisory siempre, en cualquier
proyecto — son juicios de valor, no estructura verificable. Probado con un par de fixtures
greenfield/brownfield con la MISMA FRD deliberadamente rota (falta `implementation_status`): RED en
greenfield (exit 1), GREEN en brownfield y sin procedencia (exit 0); un fixture greenfield con spine
completo queda GREEN (happy path). **Impacto:** `plugin/templates/shared/.pandacorp/{doc-lint.sh,
status.yaml.tpl}`, `plugin/templates/stack-a-nextjs/verify.sh` (comentario), `plugin/skills/
{scaffold,adopt,upgrade}/SKILL.md`, `factory/standards/quality.md` (lista HARD vs ADVISORY),
`factory/decisions/registry.yaml` (DR-077 enmendado). `plugin/templates/OVERLAY_VERSION` → 8.60.0
(apilado sobre el bump de BL-0008 a 8.59.0 del mismo día, ambas ramas partieron de la misma base).
`plugin/.claude-plugin/plugin.json` v9.60.0 (MINOR), apilado sobre el v9.59.0 del mismo día (más abajo)
porque ambas ramas partieron de la misma base. Ver `plugin/docs/decision-log.md`.

## 2026-07-03 — BL-0003: `/upgrade` ya no puede degradar en silencio un gate-config más nuevo que el template (enmienda DR-076, plugin v9.59.0)

**Qué:** se cerró el ítem de backlog BL-0003 (fuente LESSON-0004). El paso de conformance DR-059 de `/pandacorp:upgrade`
sobrescribe el gate-config canónico (`biome.json`/`knip.json`/`verify.sh`/e2e) VERBATIM desde el template, sobre la
doctrina DR-076 de que "el template nunca va por detrás de un proyecto". Esa doctrina es una SUPOSICIÓN, no un invariante:
un proyecto puede legítimamente ir por delante cuando una herramienta pineada cambia el formato del config antes de que el
template lo alcance (personal-page-v2: biome 2.5.1 necesitaba schema 2.5.1 + `preset:recommended`; el template obsoleto 2.5.0
+ `recommended:true` deprecado lo sobrescribió y RED-LOCKEÓ el baseline bajo `--error-on-warnings`). Dos guardas nuevas,
ambas en `plugin/skills/upgrade/SKILL.md`: (1) un detector de versión ANTES de sobrescribir (`plugin/scripts/detect-gate-config-newer.sh`)
que compara la versión del config del proyecto contra la herramienta instalada (semver del `$schema` de biome vs
`@biomejs/biome` en `package.json`) y clasifica cada archivo `project-newer | template-current | unknown` — en `project-newer`
se BACK-PORTEA la versión del proyecto AL template PRIMERO, así la sobrescritura es un no-op y nunca degrada; (2) un paso 3b
nuevo que, tras conformance + el canary DR-079, corre el gate COMPLETO del proyecto (`verify.sh` baseline, no `--since`) y
FALLA FUERTE — BLOQUEA el upgrade — si el config recién sincronizado red-lockea el gate, sin nunca estampar `overlay_version`
sobre un baseline roto. **Por qué / consistencia:** la sobrescritura sigue siendo INCONDICIONAL y binaria (se preserva la
garantía DR-059; NO se reabre el "diff-and-flag-on-ahead" que el red-team B de DR-076 rechazó) — la comparación de versión solo
redirige el back-port hacia arriba, y la corrida del gate post-sobrescritura es una prueba distinta del canary (canary = los
gates muerden un fixture roto; esto = el proyecto real sigue pasando). Es el backstop "template-never-behind-a-project" que
DR-076 dejó DIFERIDO. **Impacto (docs tocadas):** `factory/decisions/registry.yaml` (enmienda a DR-076), `factory/standards/build-orchestration.md`
(§5), `plugin/skills/upgrade/SKILL.md` (pasos 3/3b + Rules), nuevos `plugin/scripts/detect-gate-config-newer.sh` +
`plugin/scripts/test-detect-gate-config-newer.sh` (8/8 verde), plugin 9.52.1 → 9.59.0 (MINOR — capacidad nueva; sin bump de OVERLAY,
ningún archivo de template cambió, apilado sobre el v9.58.0 del mismo día porque ambas ramas partieron de la misma base). Se marcó
LESSON-0004 `promotion: approved` y se cerró BL-0003 (`status: done`). Ver `plugin/docs/decision-log.md` (2026-07-03).

## 2026-07-03 — BL-0016 cerrado: cableado el disparador del harness canónico para stacks provisionales B/C/D (DR-105, plugin v9.58.0)

**Qué:** se cerró el item de backlog BL-0016 cableando el **disparador** (no construyendo los tres harnesses especulativamente — eso es fuera-de-alcance por DR-105, cada uno se construye EN PRIMER USO). El paso 6 de `plugin/skills/architecture/SKILL.md` ahora lleva una **CANONICAL-HARNESS TRIGGER GATE** que corre ANTES de la copia VERBATIM (DR-059): resuelve el stack elegido y comprueba si existe su `verify.sh` canónico. Stack A lo tiene → sigue el camino VERBATIM sin cambios. Los stacks provisionales B (Hono) / C (FastAPI) no lo tienen (STACK.md solo-prosa con banner PROVISIONAL) → el gate DISPARA: la skill debe construir el harness canónico de ESE stack primero, replicando la forma de stack A (`verify.sh`+`canary.sh` fail-closed, config de lint/tipos, fixtures rotas DR-079, opt-out de gates de navegador DECLARADO como vacuous-pass para stack headless), probarlo con `verify.sh --canary`, o si es demasiado grande para hacerlo inline, DETENERSE y escalar al owner — **nunca** hand-rollear un `verify.sh` en silencio (el modo de fallo pre-auditoría que cerró DR-059). Stack D se maneja como stub-puntero que resuelve a stack C. Se marcó `BL-0016` como `done` y se actualizó la `nota` de DR-105 registrando que el disparador ya está cableado. **Por qué:** era la deuda diferida de la decisión del owner (audit-20, DR-105). Sin esto, el `/pandacorp:architecture` del primer proyecto no-Next intentaría copiar una plantilla inexistente y degradaría en silencio a un gate hand-rolled. Probado con un check scripteado (verify.sh solo en stack A; condición de disparo se cumple en B/C; D reconocido como redirect a C). Solo-skill → MINOR, sin bump de OVERLAY, apilado sobre el v9.57.0 del mismo día (más abajo) porque ambas ramas partieron de la misma base. Impacto (docs canónicos): `plugin/skills/architecture/SKILL.md`, `factory/decisions/registry.yaml` (nota DR-105), `factory/backlog/BL-0016-*.md`, `plugin/.claude-plugin/plugin.json` (v9.58.0), `plugin/docs/decision-log.md`.

## 2026-07-03 — Contrato de escritura de `progress.md`: hitos, no ruido de gate-tools (BL-0014, plugin v9.56.0)

**Qué:** se definió y documentó en `factory/standards/build-orchestration.md` §7 ("The build supervisor") el
**contrato de escritura** de `.pandacorp/comms/progress.md` — el feed de hitos de cara al propietario que
Mission Control renderiza en su pestaña Resumen (`readActivityLog`). El contrato: cada entrada debe ser un
hito (un FRD/WO construido o cambiado, una decisión tomada, un bloqueo que necesita al propietario, una
desviación del plan), **nunca** la salida cruda de una herramienta de gate. Se prohíbe explícitamente el
patrón `**Biome:** limpio. Exit 0.` y equivalentes (`tsc`, `knip`, `madge`, `Vitest`, `Smoke`, `Visual`) — el
resultado de cada gate es evidencia interna del reviewer/motor para decidir PASS/FAIL, no narrativa para el
propietario. El contrato se propagó a `plugin/skills/implement/SKILL.md` ("Real-time documentation") y a
`plugin/agents/reviewer.md` (paso "Verdict per FRD"), y se corrigió una afirmación obsoleta en el Manual de
Mission Control (`content/manual/concepts/estado-y-archivos.md`) que decía que MC no lee `progress.md` —
sí lo lee, vía `readActivityLog`. Probado con un canario de ruido (grep del patrón prohibido: coincide en un
fixture al estilo antiguo — RED — y no coincide en un fixture escrito bajo el nuevo contrato — GREEN) más una
comprobación positiva de hito (referencia a un id de FRD o a una decisión presente). **Fuera de alcance:** el
renderizado/filtrado propio de `readActivityLog` en Mission Control — la corrección es enteramente del lado
del escritor (factory/plugin), no del lector (MC). **Por qué:** el owner detectó (harvest de memoria
2026-07-01) que el feed de actividad de cara al propietario leía como un log de CI (evidencia:
`mission-control/.pandacorp/comms/progress.md:24-30` durante un build real) en vez de una narrativa de avance,
enterrando la señal (decisiones, bloqueos) que el propietario realmente necesita. Plugin v9.56.0 (MINOR, DR-034).
Ver `plugin/docs/decision-log.md`.

## 2026-07-02 — Nueva regla propagada: cálculo de tier de modelo al delegar subagentes (CONV-12, DR-111, plugin v9.52.0)

**Qué:** a pedido del owner, se codificó una regla nueva (CONV-12) en `factory/standards/conventions.md` — junto
a la de idioma (CONV-1) y la de estilo de interacción (CONV-11) — que gobierna cómo el agente principal (en la
fábrica, en Mission Control y en cualquier proyecto construido con Pandacorp) elige el modelo de un subagente
cuando lo delega SIN especificarlo. Hoy, si no se especifica, el subagente hereda el modelo de la conversación
padre (Sonnet/Opus/Fable) — el problema concreto que reportó el owner: sesiones en Opus/Fable que lanzan fan-outs
de investigación tipo deep-research a ese mismo tier caro, agotando el presupuesto de tokens. La regla, en cambio,
exige **calcular el tier por la complejidad de la SUBTAREA**: haiku para trabajo mecánico/sin juicio (un commit,
un rename, un ajuste de texto de una línea), sonnet como piso por defecto (implementación, investigación en
fan-out, la mayoría de la ejecución de subagentes), opus para juicio genuino/alta complejidad (arquitectura,
revisión adversarial, red-team de una propuesta). **Fable queda explícitamente excluido del cálculo automático**
— nunca se elige solo; solo entra si el owner lo pide explícitamente, o si el agente ve un beneficio real y pide
confirmación antes de lanzarlo (corrección del owner durante la planificación). Escala hacia arriba, nunca hacia
abajo, si un tier menor resulta insuficiente (mismo espíritu empírico que el `reopen_count` de DR-073).
**Alcance, acotado dos veces igual que CONV-11:** NO reabre los agentes propios de Pandacorp (`plugin/agents/*.md`,
que ya fijan su `model:` estático en frontmatter) ni el escalado del motor de build (`pickWorkerModel`, DR-073/
DR-108, ya calibrado para las work orders) — cubre exclusivamente la delegación ad-hoc (tipos genéricos del
`Agent` tool, o un `Workflow` escrito fuera del motor de build). Severidad **SHOULD**, enforcement **manual**
(autocheck del agente antes de cada delegación sin modelo + spot-check del owner) — consistente con el catálogo
de cero MUSTs aspiracionales (es un juicio cualitativo, no lintable). Se propagó por el mismo canal DR-051 que
CONV-11: `conventions.md` → resumen en `AGENTS.md.tpl` + `.pandacorp/guide.md.tpl` (regla 11) → `CLAUDE.md` raíz
de la fábrica (regla 11, efecto inmediato en esta sesión). Registrada como `DR-111` en
`factory/decisions/registry.yaml`. **Por qué:** el owner agotaba presupuesto de tokens cuando un deep-research
(u otra delegación ad-hoc) corría todos sus subagentes al mismo tier caro que la conversación padre, sin ningún
cálculo de por medio. MINOR + OVERLAY 8.57.0 → 8.58.0. Ver `plugin/docs/decision-log.md`.

## 2026-07-02 — Nueva regla propagada: estilo de interacción del agente con el owner (CONV-11, DR-110, plugin v9.51.0)

**Qué:** a pedido del owner, se codificó una regla nueva (CONV-11) en `factory/standards/conventions.md` — junto a la regla de idioma (CONV-1) — que gobierna cómo el agente principal le responde al owner en el chat: marcar dónde empieza la respuesta real tras la narración de progreso (`---` + etiqueta en negrita), default conciso/escaneable/alto nivel (técnico solo si se pide o el tema lo exige — seguridad, dinero, pérdida de datos, acciones irreversibles), storytelling sobre jerga, visualizar flujos/algoritmos complejos con un widget/diagrama en vez de prosa, y red-team a propuestas que requieren juicio (nunca *rubber-stamp*) salvo saludos/preguntas simples. Severidad **SHOULD**, enforcement **manual** (no aspiracional — consistente con el catálogo de 0 MUSTs sin mecanismo). Se propagó por el mismo canal que ya usa la regla de idioma (DR-051): `conventions.md` → resumen en `AGENTS.md.tpl` + `.pandacorp/guide.md.tpl` (regla 10) → `CLAUDE.md` raíz de la fábrica (regla 10, efecto inmediato en esta sesión). Registrada como `DR-110` en `factory/decisions/registry.yaml`. **Alcance explícito, acotado dos veces a pedido del owner durante la planificación:** NO toca copy/microcopy de ninguna app (sigue siendo del agente `copywriter` + i18n), y NO toca la comunicación interna orquestador↔subagentes (`Agent`/`Task`), que se queda como esté. **Por qué:** el owner se desenganchaba de las conversaciones porque no distinguía la narración de progreso de la respuesta real, y las respuestas eran muy verbosas/técnicas/condescendientes por defecto con sus propuestas. MINOR + OVERLAY 8.56.0 → 8.57.0. Ver `plugin/docs/decision-log.md`.

## 2026-07-02 — Upgrade completo del catálogo de estándares (proposal 24, plugin v9.50.0)

**Qué:** el owner aprobó el plan completo de `docs/proposals/24-standards-catalog-audit-2026-07-02.md`
(auditoría de 3 agentes: contenido + inyección E2E verificada + research del estado del arte) y las 4
fases quedaron implementadas el mismo día, en orden 1→2→4→3. **(F1) Plantilla + registro:** el
"estándar ejecutable" es ahora formal (preámmbulo `Dominio · Severidad · Enforcement` + Regla + "cómo
se verifica" con el check NOMBRADO — una regla sin mecanismo nombrado no se admite + Por qué), los
17 archivos existentes migrados; nace `factory/standards/rule-registry.md` (~116 reglas con estado
`wired`/`manual`/`aspirational`) y `check-standards.sh` que valida la plantilla, el contrato
standards↔rules (DR-051) y avisa si reaparece un MUST aspiracional. **(F2) Cero MUSTs
aspiracionales:** los 6 detectados (API-1 contrato RFC 9457, STRUCT-2 aislamiento de capa de datos,
SEC-2 CSP, SEC-7 safeFetch, SEC-8 rate limiting, PRIV-3 PII en logs) quedaron cableados como gates
fail-closed con canario (los 3 primeros — incluido el Header-Scan Gate que `web-security.md`
prometía y NUNCA existió en el template) o con checks manuales NOMBRADOS + helpers canónicos (los
demás). Hooks nuevos evaluados y descartados: el Stop-gate + verify.sh ya cubren los invariantes.
**(F4) Inyección afinada:** capa always-loaded podada ~236→169 líneas (presupuesto de contexto —
lo que Biome/tsc ya enforcean sale de la prosa), canario post-upgrade BLOQUEANTE, vigilancia de
drift de overlay en `sync-portfolio`, auditor standards↔rules en el checker. **(F3) Catálogo
ampliado:** 8 estándares nuevos (error-handling, data-modeling, auth, resilience, background-jobs,
dependency-lifecycle, feature-flags, **ai-implementation** — disciplina de código escrito por IA:
comentarios que no narran, sin árboles de docs paralelos, verificar contra la versión instalada,
citar LESSON-NNNN), `patterns.md` profundizado como respaldo canónico React/Next (caching/tags,
forms, Suspense, client-state), 6 reglas inyectables nuevas, y `stack.md` con golden paths B (Hono)
y C (FastAPI, absorbe el viejo D) reales + puntos de partida (CLI, WXT, Astro, agentes IA).
**Por qué:** la auditoría encontró el meta-patrón promesa-sin-mecanismo en la capa de estándares
(~18 MUSTs sin gate), 3 estándares raquíticos, ~18 dominios ausentes y la capa siempre-cargada
sobre el presupuesto que degrada el cumplimiento de los agentes. **Impacto:** `factory/standards/*`
(25 archivos), `plugin/` v9.50.0 / OVERLAY 8.56.0 (detalle en `plugin/docs/decision-log.md`),
Manual de MC actualizado (páginas `estandares-y-reglas` y `stacks-golden-paths`, TSX + md, DR-046).

## 2026-07-02 — Loop de autoaprendizaje v2 IMPLEMENTADO completo (proposal 23, plugin v9.49.0)

**Qué:** el owner aprobó el plan completo de `docs/proposals/23-self-learning-loop-v2.md` y las 4
fases quedaron implementadas el mismo día. (F1) El motor: cosecha OBLIGATORIA al close-out de
`implement` con stamp `last_harvest` en status.yaml; la rutina programada `pandacorp-memory-review`
pasó de semanal a **diaria con umbrales** (trabaja solo con ≥20 notas / ≥7 días / proyecto en release
sin cosechar; silenciosa si no hay nada); hook de Stop `capture-lessons-reminder.sh` (una vez por
sesión: "¿te corrigieron? ¿algo falló y se arregló?" — la corrección es el evento de captura). (F2)
Recuperación medida: `factory/memory/INDEX.md` (1 línea por lección activa con su `trigger:` "úsala
cuando…", ediciones delta), campo `trigger:` requerido por el validador y backfilled en las 22
lecciones; los 7 agentes builder + `guide.md.tpl` leen INDEX primero y CITAN `LESSON-NNNN` en el
artefacto durable; `count-lesson-citations.sh` cuenta las citas y actualiza
`times_applied`/`applied_in` determinísticamente (probado: idempotente). (F3) Validez:
default-reject en el refinado, `candidate → active` exige corroboración de OTRO build (o provenance
owner/CI), lecciones de fracaso por contraste, y la poda por "nunca usada" CONGELADA hasta medir ≥3
proyectos. (F4) La escalera: ≥3 proyectos citando → `promotion: proposed` automático; gate de
`learn` explícitamente tierado (SHOULD+verificador auto con aviso; MUST/DR/skill siempre owner);
pase de reflexión; el cierre de FRD-17 (Propuestas + memory-health) quedó como change en la cola de
Mission Control (`mc-frd17-propuestas-memory-health-loop-v2`).

**Por qué:** dos auditorías consecutivas (2026-06-22 y 2026-07-01) encontraron el loop "prescrito
pero sin cablear" (22 lecciones con `times_applied: 0`, cero jobs, cosecha en prosa); el dolor del
owner era exactamente el motor ausente. Base externa: Letta sleep-time, Mem0, Devin, EDV,
ReasoningBank, ACE, Voyager. **Impacto:** DR-047 reescrito en `factory/decisions/registry.yaml`;
`factory/memory/{README,INDEX,_lesson-template,LESSON-*}`; plugin v9.49.0 (OVERLAY 8.55.3) — detalle
en `plugin/docs/decision-log.md`; Manual `concepts/autoaprendizaje.md` actualizado (DR-046);
proposal 23 → IMPLEMENTED.

## 2026-07-02 — Auditoría del loop de autoaprendizaje (DR-047) + plan v2 propuesto

**Qué:** auditoría exhaustiva del flujo de mejora continua (memory/learn/librarian) pedida por el
owner ("tengo que correr /memory y /learn a mano; ¿cómo lo mejoramos y validamos?"), cruzada con
research externo (Letta sleep-time, Mem0 A.U.D.N., Devin suggested-knowledge, EDV, ReasoningBank,
ACE, Voyager). Diagnóstico medido: la captura funciona (22 lecciones, ruteo DR-103 ok) pero TODO lo
posterior es prosa sin mecanismo — recuperación jamás demostrada (`times_applied: 0` en las 22),
cero jobs programados pese al "SWEEP ACTIVATED" de DR-047, cosecha de close-out documentada pero no
invocada, cola de promoción sin superficie (FRD-17 parcial), poda que condenaría todo el store, y
`validate-backlog.sh` inexistente con colisiones vivas (BL-0010/0011 duplicados). Plan de 4 fases en
`docs/proposals/23-self-learning-loop-v2.md`: (1) motor — cosecha ejecutable al close-out + barrido
programado + captura por corrección via hook; (2) recuperación — INDEX.md inyectado al overlay +
`trigger:` + medición determinista por citas; (3) validez — default-reject, corroboración cruzada,
lecciones de fracaso por contraste; (4) escalera — promoción por uso + cerrar FRD-17 + tier medio
real. Sustrato se mantiene (markdown+git validado por la literatura); el hueco es cableado.

**Por qué:** el dolor del owner es exactamente la mitad ausente del loop (el motor); la literatura
(EDV: 10% de memorias erróneas degrada el rendimiento medible) exige además validación antes de que
la recuperación se cablee en serio. **Impacto:** `docs/proposals/23-self-learning-loop-v2.md`
(PROPOSED, pendiente de ok del owner; nada implementado). Confirma y absorbe proposal 17 P0.2 y
proposal 20 P1-6/P1-7.

## 2026-07-02 — DR-096 recalibrado: el merge NO borra el worktree de la sesión viva (BL-0023)

**Qué:** el invariante de visibilidad de DR-096 cambia: ya no es "worktree sobreviviente = trabajo
sin mergear" sino "worktree con rama SIN mergear o árbol sucio = pendiente; sobreviviente mergeado y
limpio = cascarón de sesión removible". Causa: `merge-queue.sh` borraba el directorio DONDE ESTÁ
PARADA la sesión que lo invocó — el cwd de la sesión quedaba colgando, el siguiente mensaje moría
con "Path … does not exist" y todo proceso en segundo plano se cancelaba con el reinicio forzado
(recurrente, 3× solo el 2026-07-02). El borrado pasa a `ExitWorktree` (el harness, que además
restaura el cwd); fallback: `git worktree remove` desde fuera. `pending-work.sh` lista los
cascarones aparte ("♻ removible") sin contarlos como pendientes.

**Por qué:** el borrado vivía en la capa equivocada — un script jamás puede mover el cwd de la
sesión. **Impacto:** `plugin/templates/shared/.pandacorp/{merge-queue.sh,pending-work.sh,guide.md.tpl}`
(v9.48.0), overlay de Mission Control sincronizado, `factory/standards/build-orchestration.md`,
`factory/decisions/registry.yaml` (DR-096), `factory/backlog/BL-0023` (done).

## 2026-07-02 — Observability standard gains the build telemetry producer map

**Qué:** `factory/standards/observability.md` suma la sección **"The build telemetry pipeline —
producer map"**: la tabla única de los 4 canales de señal del build — `dashboard-events.ndjson`
(liveness/narrativa; emisores EMIT/GATE_EVENT/ACHIEVEMENT/WO_COMMIT + SupervisorTick + hooks),
`track.jsonl` (duraciones reales, DR-086), `status.yaml` (`running` + `supervisor_heartbeat`,
cruce DR-066) y el frontmatter de WOs (LA estructura, DR-050/DR-087/DR-092) — con el contrato de
consumidor en una línea ("estructura del frontmatter, vida de eventos+heartbeat, duraciones del
track, honestidad del cruce"). Contraparte navegable: página nueva del Manual de Mission Control
(`la-fragua.md`) + blueprint §7 del FRD-06 (DR-046, mismo change).

**Por qué:** pedido del owner (2026-07-02): documentar el Party/La Fragua de punta a punta para
que cualquier agente entienda quién escribe cada señal y qué puede leer de dónde, sin
redescubrir el flujo. El conocimiento estaba disperso (motor, FRDs, contexto de sesión); el
estándar es la casa del lado productor. **Impacto:** `factory/standards/observability.md`;
Mission Control `docs/frds/frd-06-party/blueprint.md` + `content/manual/concepts/la-fragua.md` +
su `docs/decision-log.md`.

## 2026-07-01 — Granularity calibrated with real-build numbers: DR-100 gains a floor + concrete ceiling; DR-073 gains the fix-forward mandate

**What:** The owner-approved close of the granularity audit (evidence mined from the
personal-page-v2 and Mission Control builds). `build-orchestration.md` §2 now pins the WO size band
with MEASURED numbers — target ~25–50 min / ~1.5–4k LOC; ceiling ~4k LOC (rejects escalate
superlinearly above it: 3.0 vs 0.8 average rejects); floor ~20 min (the per-FRD gate costs a fixed
~9 min → a tiny feature pays >100% overhead; the PM merges it or it goes to the change queue).
DR-100 amended accordingly + a new readiness-gate assertion: declared `artifacts` must be COMPLETE,
not merely disjoint (under global waves an undeclared output can collide across FRDs). DR-073 gains
the FIX-FORWARD MANDATE: a bounded ≤~30-line fault must exit as findings→patch, never a bare
failure (80% of real first-gate fails had ≤6-min fixes; the revert path cost ~1.5h of a run's 2.2h
rework). The blueprint template's Build Plan now REQUIRES the DAG table; the engine records
`review_end` on every gate exit and `wo_reopen` per revert so the durable timeline stops
under-reporting rework.

**Why:** replace adjectives ("coarse", "small enough") with the empirical sweet spot, and make the
convergence path prefer the cheap fix over the expensive revert — without weakening any gate.

**Impact:** `factory/standards/build-orchestration.md` §2, `factory/decisions/registry.yaml`
(DR-100, DR-073), plugin v9.46.0 (agents, blueprint template, engine — see
`plugin/docs/decision-log.md`), Manual `el-pipeline.md`. Baseline for validation: the ppv2 run's
metrics (first-pass 3/8, rework ~30% of wall-clock).

## 2026-07-01 — Build orchestration: GLOBAL WAVES replace the strictly-sequential FRD-by-FRD loop (BL-0021, DR-050 amended)

**What:** The build standard now schedules each wave from the READY work orders of ALL FRDs
(`dependsOn` satisfied + artifacts disjoint across the wave, DR-060) instead of finishing one feature
before starting the next; the per-FRD review gates queue and run SERIALIZED at wave boundaries so
their whole-project checks always see a quiet tree. The trust boundary (one gate per FRD, quiet-tree
whole-project verification, Option B single commit writer) is unchanged — only the scheduling unit
moved from "feature" to "ready set".

**Why:** Owner-confirmed with evidence (2026-07-01): personal-page-v2's `track.jsonl` shows six
independent 1-WO FRDs building single-file for ~4.5h after the foundation verified, in `powerful`
mode (wave 8) — DR-100 right-sizing produces small FRDs, which had made the intra-FRD wave a no-op.

**Impact:** `factory/standards/build-orchestration.md` (§2 "Global waves"), DR-050 in
`factory/decisions/registry.yaml`, engine rework in the plugin (v9.45.0 — see
`plugin/docs/decision-log.md` for the verification evidence), `factory/backlog/BL-0021` → done,
Manual narrative `construccion-desatendida.md` (Paralelismo — oleadas globales).

## 2026-07-01 — Design-skill audit, phases A+B+D: canvas relay automation + on-disk tracker + canvas journal + closing sweep + engine routing (DR-109)

**What:** The owner audited the design phase after `personal-page-v2` (`docs/proposals/22-design-skill-audit-2026-07-01.md`)
and approved phases A+B+D. New DR-109: the EXPLORE+Claude-Design path is driven by a numbered stateful
algorithm (`plugin/skills/design/references/canvas-procedure.md`) — outbound prompts by the best transport
(claude-in-chrome browser / `pbcopy` clipboard: one Cmd+V per round / manual) with every prompt persisted;
inbound POLLED via `DesignSync list_files` (the agent never asks "¿ya generó?"); an on-disk
`docs/design/canvas/tracker.md` (every `ui:true` screen enumerated up front) checked by the design advance
gate; per-round journaling into `canvas/log.md` + `iteration.md` (DR-032 now explicitly covers external-tool
rounds); a closing bidirectional component-reconciliation sweep; and an engine routing table (Claude Design
default on greenfield EXPLORE / HTML fallback / extract on ADOPT-VISUAL / in-repo on brownfield+post-freeze).
**Why:** on personal-page-v2 the owner was the message bus both directions, screens were skipped until asked
page-by-page, page-level components never entered the system gallery, and `iteration.md` recorded "1 clean
round" over a many-round canvas reality; the DR-058/DR-101 content fixes were already in place but the
MECHANICS (relay, completeness state, journaling, routing) were not — and the old mega-paragraph procedure
was Opus-shaped (Sonnet would drop items; the tracker externalizes the state). **Impact:** registry
(+DR-109), `factory/standards/design.md` §1c/§11/§12/§13, `plugin/skills/design/` (SKILL.md + new
`references/canvas-procedure.md`), MC Manual `el-pipeline`. Plugin v9.43.0; no OVERLAY change. **Phase C spike
VERIFIED same day:** via claude-in-chrome the agent opened the PersonalPage v2 project on claude.ai/design
in the owner's logged-in browser, submitted a test prompt into the canvas chat and read the reply — the
browser transport (relay rung 1) works end-to-end (recorded in DR-109's nota + `standards/design.md` §1c).
Pending: phase E (Opus+Sonnet validation on the next UI project).

## 2026-07-01 — Implement-speed audit, phases 3+4: builder context packs + cheap mechanical tier (DR-108) + Party producer events (closes BL-0002/0019/0020)

**What:** Phase 3 — DR-108: the build planner extracts per-WO context packs (WO file path + verbatim EARS
AC lines) that the engine injects into every builder prompt; the solo builder folds its self-test +
Status Note into one spawn (the FRD gate remains the trust boundary); mechanical steps (per-WO commit,
wave dispatch stamp, safe-point, rollup sync, archive, notify) run on the cheap `MECH` tier (haiku).
Phase 4 — the engine emits the `achievement`/`gate` Party events FRD-06 always expected (BL-0020), stamps
`IN_PROGRESS` at wave dispatch (BL-0002, LESSON-0003 promoted), and the MC-side trophy fallback is queued
in Mission Control's own change queue. **Why:** two same-model spawns per WO + one-line builder scope were
the token sink and the first-attempt-failure cause; the Party "no conecta" was a pure producer gap (0
achievement/gate events in 13MB). **Impact:** registry (+DR-108), `build-orchestration.md` §5+§6,
`quality`/skills/agents untouched beyond phase 1+2, Manual `el-pipeline` synced, backlog BL-0002/0019/0020
closed, LESSON-0003 promoted. Plugin v9.41.0, OVERLAY 8.55.0.

## 2026-07-01 — Implement-speed audit, phases 1+2: scoped e2e gate (DR-106) + reject-cycle convergence budget (DR-107, closes BL-0001/0017/0018)

**What:** The owner audited why the personal-page-v2 build took ~14h45m and ~20% of a Max plan, and approved
a 4-phase improvement plan; phases 1+2 shipped now. **Phase 1 — wall-clock (DR-106):** `verify.sh --since`
(the per-FRD gate) now also scopes the BROWSER layer — only `smoke` + `shell` run (the e2e face of the
DR-072 blocking lenses); `visual` + `responsive` moved to the FULL unscoped run (close-out), and the
intermediate re-verifiers (Visual QA after its fixes, the hardening security stage) run `--since` instead of
a second/third full suite. Evidence: 11 FRD gates each paid the whole `workers:1`-serialized Playwright
suite. **Phase 2 — convergence (DR-107 + BL-0001):** the DR-073 patch gains a SELF-REPAIR budget (a red its
own edits introduced is fixed in place, ≤2 internal cycles — the incident: a 1-line i18n fix was discarded,
and its 1,397-line WO rebuilt, over a trivial TS2345 in the patch's own new test); a failed patch returns a
DISCRIMINATED cause — `gate-test-defective` routes to a new `repairGateTest` (an independent reviewer fixes
the defective TEST, never discarding a correct build — LESSON-0002 `promotion: approved`); the revert
PRESERVES reviewer-authored / Status-Note-referenced test files (`.pandacorp/run/preserved-tests/`); and
reopened WOs get ONE IN-RUN RETRY from the clean base before deferring to the next pass (a deferral re-paid
baseline + full re-plan + sync + safe-points). The satisfiable-adversarial-test convention (viewport rules)
landed in `reviewer.md` + `quality.md`.
**Why:** Both reverts of WO-01-004 were procedurally correct under the old contracts and still wasted
~2-2.5h + a large token share — the contracts, not the agents, were the defect. `reopen_count` stays the
single budget; DR-072's split gate is untouched.
**Impact:** `factory/standards/build-orchestration.md` §5+§6, `factory/standards/quality.md` (DR-015),
`factory/decisions/registry.yaml` (DR-106, DR-107, DR-073 refined-by), `factory/backlog/` (BL-0001 done,
BL-0017/BL-0018 filed+done), `factory/memory/LESSON-0002` (promotion approved), plugin engine + verify.sh
template + `implement` SKILL.md + `reviewer.md`, Manual `concepts/el-pipeline.md` (DR-046 sync). Plugin
v9.39.0→v9.40.0 (MINOR), OVERLAY 8.53.0→8.54.0. Phases 3 (context packs + cheap-model mechanical steps) and
4 (Party events) follow.

## 2026-07-01 — Audit-20 EXECUTED in full: the owner approved 100% and the whole plan shipped (DR-104/DR-105 + 10 DR amendments)

**What:** The owner approved the complete audit-20 plan ("quiero solucionar todo, el 100%") and it was
executed in five groups, all landed on `main`: **G0** backlog id collision fixed (BL-0010b→BL-0014,
BL-0011b→BL-0015) + NEW `validate-backlog.sh` (id-uniqueness, next-free-id) + `/bug` drainable + `/upgrade`
active-build guard + dead card enums; **G1** release gated on hardening EVIDENCE in both engine paths
(closes BL-0012) + the DR-069 drain/decide-unblock/archive triangle cabled IN-ENGINE at every FRD boundary
+ templates born post-DR-069 (closes BL-0007; BL-0004/0005 closed as already-fixed-in-code); **G2** honest
gates — DR-100 by a fresh agent, gate stamps (`readiness_gate`/`grounding_gate`) + a REAL `/implement`
preflight re-check, the DRAFT→ACTIVE flip owned (spec/architecture), mechanical DR-004 prod-deploy gate +
hard-reset SHA allowlist (NEW **DR-104**), independent post-patch verification (DR-073 amend), `difficulty`
into the WO template; **G3** loops closed — PRD/events/research templates gain the DR-035/041/042/043/074
anchors, DR-047 RETRIEVE + `times_applied` wired into all 7 builder agents, weekly scheduled tasks created
(review-launch Mondays, memory review Thursdays), backlog drain ritual; **G4** sweeps + doctrine —
blueprint→architecture / DR-085 / DR-052 / DR-090 / DR-069-vocab sweeps (constitution §23 included),
build-orchestration §8/§9 duplicates renumbered (→§10/§11, cross-refs updated), registry hygiene (DR-011
propose-only discard, DR-020 supersession, DR-082..084 tombstones, DR-092/057 pointers, fencing-token claim
removed, NEW `factory/decisions/README.md` index), rules↔standards re-mirrored + NEW
`factory/standards/accessibility.md` (24px gated floor / 44px design target), coverage gaps (backup/restore,
incident response, cost monitoring, data migrations), stacks B/C/D declared PROVISIONAL (NEW **DR-105**, NEW
BL-0016 for the harness on first use), funnel P2 tail (`score_rationale`, selection verb `/spec`, adopt
ports+telemetry, anonymized example card), 12 orphan worktree manifests removed.
**Why:** The audit's headline — promise-without-mechanism — meant each fix either CABLES the promise
(engine/hook/validator/scheduled task) or corrects the claim. Six owner decisions resolved in the batch:
(1) hard-reset → SHA allowlist; (2) patch → independent verify; (3) pnpm; (4) DR-011 → propose-only;
(5) stacks B/C/D → declared provisional + BL-0016; (6) 24px gated floor / 44px design target.
**Impact:** ~90 files across plugin/factory (commits `1ba9f5c`..`470a861` + the version bump). Plugin
v9.38.2→**v9.39.0** (MINOR), OVERLAY 8.52.1→**8.53.0** (engine + shared templates — projects upgrade on
their next `/pandacorp:upgrade`). Backlog: 5 done / 11 open (validator green, next free BL-0017). Registry:
105 ids (100 real + 3 tombstones + DR-104/105). Detail: `plugin/docs/decision-log.md` (2026-07-01).
**Follow-ups (open, not lost):** the MC Manual hand-authored narrative pages (DR-046) need a sync pass for
the changed flows (hardening-gated release, in-engine drain, gate stamps, /change-only routing) — MC is a
product project, routed via its own change queue; the remaining open BL items (BL-0001/0002/0003/0006/
0008/0009/0010/0011/0013§2/0014/0015/0016) drain via the new ritual.

## 2026-07-01 — Full end-to-end factory process audit (proposal 20)

**What:** Owner-requested audit of the ENTIRE factory process (Mission Control excluded) — funnel
(discover→recommend), spec→design→architecture, the build engine + change flows, release + post-launch +
self-learning, the doctrine layer (constitution/17 standards/100-DR registry/rules/stacks), and the
end-to-end state machine. Six parallel read-only auditors, deduped against proposal 19 + BL-0001..0013 +
the 2026-06-14/22 audits; top claims re-verified directly. Written up as
`docs/proposals/20-factory-process-audit-2026-07-01.md` (plane 2, DR-103).
**Why:** The owner asked for the complete map of weak spots before planning the next improvement round.
Headline: the recurring disease is **promise-without-mechanism** — canonical docs assert enforcement that
no code implements (implement's claimed DR-100/102 preflight re-check doesn't exist; DR-069's drain is
zero-implemented in the engine and `/bug` files an undrainable `status: pending`; a second hardening-free
path to `phase: release` beyond BL-0012; `/upgrade` can rewrite the engine mid-build; the prod-deploy gate
is prose-only vs infra.md's deny-rule claim; review-launch has never run; memory RETRIEVE is wired to 1 of
8 agents). Plus live store breakage: duplicate backlog ids (2×BL-0010, 2×BL-0011) with MC's fail-loud
reader consuming them. Four P0s, ~20 P1s, a long P2 tail, 6 contradictions needing owner decisions, and a
4-phase improvement plan with ~18 candidate BL items — all in the proposal.
**Impact:** NEW `docs/proposals/20-factory-process-audit-2026-07-01.md`. No behavior changed (read-only
audit; one micro-fix: stray tool-call tags removed from the tail of the gitignored `factory/profile.md`).
Actionable findings route to `factory/backlog/` BL items when the owner approves the plan (DR-103).

## 2026-07-01 — validate-memory.sh now enforces LESSON id uniqueness (BL-0013 fixed)

**What:** Added an id-uniqueness gate + a filename-number↔`id` consistency check to
`plugin/scripts/validate-memory.sh`. It now fails (exit 1, listing the colliding files) if two lessons
share an `id`, or if a file's `LESSON-NNNN` filename number disagrees with its frontmatter `id`.
**Why:** The validator checked each file's frontmatter in isolation but not cross-file id uniqueness, so a
mis-numbered `LESSON-0005/0006` pair (created without scanning that the store had grown to 0020 via a
parallel harvest) collided with existing ids and still passed "OK" — the owner caught it, not the tooling.
**Context:** Proven on a deliberate dup-id fixture (INVALID + `duplicate id …`) and a clean pass on the
real store. Tooling script only — no plugin/overlay version bump. Residual (low priority, not blocking,
now that the gate hard-blocks it): BL-0013 §2 — have the `/pandacorp:memory` harvest + `/pandacorp:learn`
flows scan for the next free id at creation time (prevention on top of the gate).
**Impact:** `plugin/scripts/validate-memory.sh`, `factory/backlog/BL-0013-*.md` (closed).

## 2026-06-30 — Three planes separated by durability + a factory backlog; memory is not an action queue (DR-103)
**What:** Drew an explicit line the factory was blurring: **durable knowledge** (retrieved forever) vs **actionable work** (opened → done → closed) vs **narrative proposals** (decided once → archived). New policy **DR-103** and a new store **`factory/backlog/`** — the factory's actionable, closeable work queue for its OWN tooling (plugin, build engine, templates, standards machinery, hooks), the plane-3 home the factory lacked (a project already has one: `.pandacorp/inbox/changes/` via `/change`; the factory never mirrored it for itself). A **routing rule** (would a future agent RETRIEVE this? → `factory/memory/`; must someone DO-and-CLOSE it? → `factory/backlog/`; a research doc decided once? → `docs/proposals/`; BOTH? → split, defect to backlog + generalizable lesson to memory, linked) is now enforced at TWO points: the `librarian`/`/pandacorp:memory` at harvest, AND **`/pandacorp:learn` as the front-door router** (new step 0) — it was the only factory front door but had no route for a plain fix/defect, so an actionable factory-tooling change now files a `BL-*` item instead of being forced into a standard. `CLAUDE.md` gains a "Changing the factory itself — route by plane" table (the scheme, mirror of a project's routing). **Migrated the store:** 3 of 4 existing lessons (L-0002/03/04 — all anti-pattern/`promotion: proposed`) were actually build-engine/upgrade DEFECTS mis-filed as lessons; each was **split** — the actionable fix → `factory/backlog/BL-0001/0002/0003`, the durable anti-pattern rewritten to pure "why" (file-by-file plan removed) and `promotion` reset to `none` (they leave Mission Control's promotions queue — the surface the owner found confusing). L-0001 (a research-derived principle, `promotion: none`) stays pure knowledge. **Bridged proposals:** the audit `docs/proposals/19`'s open FACTORY-TOOLING findings were extracted to `factory/backlog/BL-0004..0009` (the narrative stays as history, with a routing note); its Mission-Control-specific drift findings route to MC's own change queue, not the factory backlog.
**Why:** The owner saw LESSON-0002 in the promotions queue and felt — correctly — that a bug to fix does not belong in a "lessons learned" store; memory should be only durable things-we-learned to apply to a similar future situation. Deep-research (deep-research skill: 23 sources, 25 claims 2/3-adversarially verified, 2 refuted) UNANIMOUSLY confirmed it: durable memory and an actionable queue are two stores with OPPOSITE lifecycles (A-MEM, MemGPT/Letta, ExpeL, the 2026 Memory-for-Agents survey; Google SRE lesson-vs-action-item "each lesson maps to ≥1 AI"; ITIL Known-Error-DB vs Problem Record), and piling one-off/resolved items into a learning store degrades retrieval ("temporal memory contamination"). Follow-up web research (RFC/ADR vs backlog) settled proposals as plane-2 RFCs that FEED the backlog, not merged into it. Store named "backlog" not "inbox" per the owner (the factory has no inbox; `.pandacorp/inbox/` is the project→factory channel).
**Impact:** **NEW** `factory/backlog/` (`README.md` = plane model + routing rule + item schema, `_item-template.md`, `BL-0001..BL-0009`); `factory/decisions/registry.yaml` (DR-103); `factory/memory/README.md` ("What this is NOT" + routing rule); `factory/memory/LESSON-0002/0003/0004-*.md` (split + `promotion: none` + `BL-*` links); `docs/proposals/19-*.md` (routing note); `CLAUDE.md` (backlog in "What's here" + the "Changing the factory itself" routing table); `plugin/agents/librarian.md` + `plugin/skills/memory/SKILL.md` (harvest routing) + `plugin/skills/learn/SKILL.md` (step 0 front-door router) → plugin v9.37.0→**v9.38.0** (MINOR), no OVERLAY change (factory-internal). Validated: `validate-memory.sh` green (4 lessons active). Plugin-side history: `plugin/docs/decision-log.md`. **Follow-ups (flagged, not done here):** the MC Manual "three planes / factory backlog" concept page (DR-046 narrative sync); a Mission Control surface for the factory backlog (needs `/iterate` + gate); and the Mission-Control drift findings from audit-19 routed to MC's `.pandacorp/inbox/changes/`.

## 2026-06-30 — Back-port: stack-a-nextjs biome.json → biome 2.5.1 form (OVERLAY 8.52.0)
**What:** Fixed `plugin/templates/stack-a-nextjs/biome.json` to `"$schema": .../2.5.1/...` + `"preset": "recommended"` (was the stale 2.5.0 schema + deprecated `"recommended": true`). Bumped `OVERLAY_VERSION` 8.51.0→8.52.0 and plugin 9.36.0→9.36.1.
**Why:** During personal-page-v2's overlay upgrade, the DR-059 conformance overwrite reverted the project's correct biome-2.5.1 config to the stale template form; biome 2.5.1 ERRORS on it under `--error-on-warnings`, red-locking the project's whole-project baseline gate on resume (the build blocked with `baseline:error`). DR-076 back-port so `/upgrade` stops shipping the broken form to every Next project. Captured as `factory/memory/LESSON-0004` (+ proposed upgrade-skill hardening: run the gate after conformance; detect project-config-newer-than-template).
**Impact:** `plugin/templates/stack-a-nextjs/biome.json`, `plugin/templates/OVERLAY_VERSION`, `plugin/.claude-plugin/plugin.json`, `factory/memory/LESSON-0004-*.md`. Project unblocked in-tree (personal-page-v2 commit 34934fc, last_green updated). Activation: `claude plugin update pandacorp@panda-corp` + projects' next `/upgrade`.

## 2026-06-30 — Gate canary now covers EVERY fail-closed gate (DR-079 extended)
**What:** On the owner's go-ahead ("cover everything"), extended the DR-079 canary from three checks to all eight fail-closed gates — biome, structure-guard, DR-100, tsc, madge, vitest, knip, and Playwright spec discovery. A full Playwright browser run and the advisory `doc-lint.sh` are intentionally out of scope (rationale in the registry/standard). Coverage is now complete for what's sensible to canary. Implementation + versions in `plugin/docs/decision-log.md` (v9.34.0, OVERLAY 8.51.0); doctrine updated here: `factory/decisions/registry.yaml` (DR-079) and `factory/standards/quality.md` (advisory list + the canary is no longer a backlog item).
**Why:** Conformance proves a gate's config matches the template; only the canary proves the gate still FAILS on bad input. Extending it to every gate closes that meta-gap across the board (constitution principle 24).
**Impact:** `factory/decisions/registry.yaml`, `factory/standards/quality.md`. Validated against Mission Control (8/8 gates RED on broken input) + a negative test (a clean fixture correctly flagged the gate as rotted → not a tautology). The only remaining gate-hardening backlog item is the greenfield-only fail-closed doc-lint.

## 2026-06-30 — Gate canary built (DR-079 amended) — the anti-cheat assertion is no longer vacuous
**What:** Acted on the owner's go-ahead to build the DR-079 gate canary (the P1-6 backlog item). A real harness now ships and is wired into the flow; the standard + registry are updated to match. Details + versions in `plugin/docs/decision-log.md` (v9.33.0, OVERLAY 8.50.0). Canonical doctrine updated here: `factory/decisions/registry.yaml` (DR-079 amended — BUILT) and `factory/standards/quality.md` (the advisory list now says the canary ships as a real harness covering biome / structure-guard / DR-100, with tsc/vitest/knip/Playwright as the documented next additions).
**Why:** Conformance (DR-059/076) proves a gate's config FILE matches the template; it never proved the gate still FAILS on bad input (a rule can be present but disabled, an exit code swallowed). The canary closes that meta-gap (constitution principle 24: "every gate is periodically proven to still go RED on a deliberately broken input").
**Impact:** `factory/decisions/registry.yaml` (DR-079), `factory/standards/quality.md` (advisory gates list). Implementation (the harness + skill wiring + plugin/overlay bumps) is logged in `plugin/docs/decision-log.md`. Validated by running it against Mission Control (3/3 gates rejected broken input). The greenfield-only fail-closed doc-lint remains the one open P1-6 backlog item.

## 2026-06-30 — Owner directives on audit follow-ups: doc-lint proactive, responsive two-tier, write-gate stays a nudge
**What:** Three owner decisions on the factory-flow audit's open items:
- **doc-lint: loud + proactive, still non-blocking (DR-077 amended).** Keep `doc-lint.sh` advisory (never blocks — no red-lock), but surface findings PROMINENTLY and FIX them proactively in the same pass when touching docs, rather than merely reporting. Recorded in `quality.md` (advisory list) + registry DR-077.
- **Responsive Gate: off-target is no longer a full skip (DR-074 amended).** A desktop-only app must still not BREAK on mobile (and a mobile-only app on desktop): the FUNCTIONAL "nothing hidden / everything reachable" subset (clipped-off-canvas + occluded `<main>`) is checked at the off-target width as an ADVISORY report (loud, never blocks); cosmetic imperfection there is accepted as low-priority. Owner principle: "nada se debe romper, debes poder acceder a todas las funcionalidades, aunque se vea feo en la plataforma que no es la objetivo." Recorded in `quality.md` + `design.md` (§ responsive) + registry DR-074.
- **Write-gate stays a NUDGE, not a hard block (point 4 / DR-044/DR-553 confirmed).** The owner confirmed: keep the freedom to make changes through a skill OR directly for now; do NOT hard-block ad-hoc edits. Revisit later — as the workflow matures we may restrict to skills-with-factory, but for now it stays free/circumstantial. No change made (current behavior already matches); recorded so the decision is durable.
**Why:** Owner clarification (2026-06-30) refining audit findings P1-6 (advisory-vs-hard gates), P2-15 (desktop-only responsive) and P1-7 (write-gate enforcement).
**Impact:** `factory/standards/quality.md` (Responsive Gate paragraph + advisory list), `factory/standards/design.md` (responsive §), `factory/decisions/registry.yaml` (DR-074 + DR-077 amendments). Implementation + plugin/overlay bumps logged in `plugin/docs/decision-log.md` (v9.31.0, OVERLAY 8.49.0). The canary fixtures (P1-6 (2)) and a hard write-gate remain explicitly NOT done (the latter by owner decision). MC Manual narrative (estandares-y-reglas / stacks-golden-paths) sync remains the tracked queue item `mc-manual-narrative-sync.md`.

## 2026-06-30 — Factory-flow audit: git-policy reconciliation, explicit hard-vs-advisory gates, `/change` front door
**What:** Resolved the factory-doctrine findings of the factory-flow audit (`docs/proposals/19-factory-flow-audit-2026-06-30.md`):
- **Git policy contradiction resolved (P2-13).** `factory/standards/quality.md` §CI still described PR-based **protected branches** as the model, contradicting constitution §11 + DR-040 (the solo operator commits/pushes to `main` directly; the quality gate is the `reviewer` + `verify.sh`, not human PR review). Rewrote §CI so the **local gate is primary**, direct-main is the default, and **GitHub Actions / PRs / protected branches are an OPTIONAL external-governance layer** (for a remote/team or belt-and-suspenders CI), never a replacement for the local gate.
- **Hard vs advisory gates made explicit (P1-6).** Added a clear list to `quality.md`: HARD/fail-closed = tests, tsc, biome (`--error-on-warnings`), knip, madge, smoke/visual/responsive/shell browser gates, the structure guard, and the DR-100 readiness gate; ADVISORY/report-only = `doc-lint.sh` (DR-077), bless-provenance (DR-080), the reviewer's visual-fidelity NITS punch-list (DR-072); the canary (DR-079) is vacuous-until-fixtures-installed. Documented that doc-lint/canary are advisory **by design** (a hard doc gate would block adopted/partial-spine projects; a canary run before its fixtures exist would red-lock builds) and flagged two backlog hardening items: greenfield-only fail-closed doc-lint, and a real template canary harness + broken fixtures.
- **`/pandacorp:change` surfaced as the front door (P1-11).** `CLAUDE.md`'s operation list now names `/pandacorp:change` as the single owner front door for any change (feature/adjustment/bug, DR-069), with `iterate`/`bug`/`decide` as its engines — it was reachable but under-surfaced.
**Why:** The audit found two incompatible Git operating models in the docs and a scattered/implicit gate-strength story; agents reading the standard need one unambiguous answer. Surfacing `/change` matches the DR-069 simplification.
**Impact:** `factory/standards/quality.md` (§CI rewritten + new HARD-vs-ADVISORY subsection), `CLAUDE.md` (operation list). No code/behavior change. The standards Reference catalog in Mission Control auto-derives; the hand-authored Manual narrative sync (gates/git) is the already-tracked queue item `mc-manual-narrative-sync.md`. P1-7 (a hard write-gate block) deliberately NOT changed — already settled in the registry (a hook can't distinguish a significant change from a micro-edit; the persistent nudge is the chosen enforcement).

## 2026-06-30 — Blocked merge must reach the OWNER, in the conversation (DR-099 refinement)
**What:** Strengthened DR-099's "loud merge hand-back" so a `merge-queue.sh` hand-back (rebase conflict 10 / red gate 11 / busy main 12) is loud on **two** channels, not one: (a) the script fires a desktop notification (it already did, in the template), AND (b) **the agent MUST surface the blocked merge IN THE CONVERSATION immediately** — what's blocked, why, that the work is preserved on its branch, and what's needed — and must NOT go off doing silent workarounds. Made explicit that this is the session's OWN deliverable and is therefore EXEMPT from the conversation-isolation rule (3) that silences *other* sessions' reds. Also fixed a concrete drift: Mission Control's `.pandacorp/merge-queue.sh` was STALE — its `fail()` lacked the desktop-notification the template carries — so even channel (a) was dead; synced it to the template.
**Why:** A Party-liveness change (REQ-06-018) was built green in a worktree but its merge-queue handed back repeatedly (the parallel FRD-10 build left `main` red on its OWN dead exports; then a worktree-e2e env gap couldn't find gitignored `factory/profile.md`). The owner NEVER HEARD — the agent stayed silent (over-applying DR-099's "don't narrate other sessions") and went off doing `:1987`/`:3100` workarounds; the owner only found out by asking and warned the finished work could be **lost** when the conversation ended. Two holes: the stale script (no notification) and a rule that only mandated a desktop notification (easily missed), never an in-chat tell. The owner asked to fix the rule so a blocked merge can never be silent.
**Impact:** `factory/decisions/registry.yaml` (DR-099 default (2) + nota), `factory/standards/build-orchestration.md` §9 (Loud merge hand-back bullet), `plugin/templates/shared/.pandacorp/guide.md.tpl` + `mission-control/.pandacorp/guide.md` (DR-099 paragraph), `plugin/templates/shared/.pandacorp/merge-queue.sh` (comment) + `mission-control/.pandacorp/merge-queue.sh` (synced `fail()` notification), `plugin/.claude-plugin/plugin.json` (v9.28.2). DR catalog in the Manual auto-derives; no narrative-flow change. Activation: commit + `claude plugin update pandacorp@panda-corp`.

## 2026-06-29 — Skill renamed `/pandacorp:blueprint` → `/pandacorp:architecture` (the command reflects the whole architecture phase)
**What:** Renamed the architecture-phase SKILL command from `/pandacorp:blueprint` to `/pandacorp:architecture` — the phase produces the *whole* platform architecture (stack + data model + ADRs + per-FRD blueprints + work orders + the digest), not just "a blueprint", and the command now matches the existing `phase: architecture` and the design→architecture step. **Surgically the COMMAND only** — the per-FRD `blueprint.md` artifact, `blueprint-template.md`, the "Build Plan" section and the `BP-NN` ids are PRESERVED (they are part of the `FRD > FDD > design-tokens > blueprint > work order` source-of-truth hierarchy; renaming them would break every project's docs and the readiness gate). The `pandacorp:architect` AGENT (distinct namespace) is unchanged. `git mv plugin/skills/blueprint → architecture`; updated the H1 and every LIVE command reference across skills (scaffold/spec/design/implement/work-orders), templates (STACK guides, rules/work-orders READMEs), `factory/decisions/registry.yaml` (the live canonical pointer + the DR-032/100/102 command shorthands), the factory `README.md`/`CLAUDE.md`/`standards/infra.md`, the Manual narrative (concepts/el-pipeline, el-plugin, tutorial) and Mission Control's UI + next-step map + the FRD-02 next-step doc. Historical decision-log entries (which name the old command/path as they were) were left intact.
**Why:** Owner ask (2026-06-29): "blueprint" undersells the phase, which is the full architecture. Aligning the command with the phase name removes the mismatch.
**Impact:** `plugin/skills/architecture/` (renamed from `blueprint/`, H1 + new digest-emit step 9c), `factory/decisions/registry.yaml` (live pointer + shorthands), `README.md`, `CLAUDE.md`, `factory/standards/infra.md`, plugin templates (stack-*/STACK.md, docs/work-orders-readme, rules/README), `plugin/scripts/verify-before-stop.sh`; Mission Control (next-step.ts, card.ts, phases.ts, PipelineDiagram, wo-empty, manual narrative + the matching tests). Plugin v9.28.2→**v9.29.0** (MINOR — renamed command). **No OVERLAY change** (no `templates/shared` file referenced the command — only `blueprint.md` the doc, which stays). MC Manual skill catalog auto-derives from the renamed dir. Plugin-side log: `plugin/docs/decision-log.md`. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-29 — Architecture digest artifact: the architecture skill emits `arquitectura-resumen.md` (powers MC's Arquitectura tab)
**What:** The renamed architecture skill now EMITS `.pandacorp/comms/arquitectura-resumen.md` at the end of the phase (gitignored Spanish, owner-facing — same class as `spec-resumen.md` from `/spec`), following a new `plugin/templates/docs/architecture-digest-template.md`. The digest is a high-level, scannable Spanish narrative: a stack table (capa · elección · por qué), a CONDITIONAL data-model section (the "Sin BD — contenido como código" branch for content-as-code projects, or the DB entities), communication/services, and one card per FRD (its blueprint one-liner + its work orders). The implementation-plan DAG, the ADRs and the env vars are NOT duplicated in the digest — Mission Control reads those LIVE from the real artifacts so they never drift.
**Why:** Mirrors the spec digest so the owner sees the architecture natively on the board (DR-046 — the factory's operable surface surfaces in MC). Single-source: narrative in the digest, machine-truth (WOs/ADRs/env) live.
**Impact:** `plugin/skills/architecture/SKILL.md` (step 9c), **NEW** `plugin/templates/docs/architecture-digest-template.md`. Same plugin bump as the rename (v9.29.0). MC consumes it via the new Arquitectura tab (see `mission-control/docs/decision-log.md`). Plugin-side log: `plugin/docs/decision-log.md`.

## 2026-06-29 — Back-port: canonical knip.json recognizes Next 16 `src/proxy.ts` (DR-076/DR-059)
**What:** Added `src/proxy.ts` to the `entry` list of the canonical `plugin/templates/stack-a-nextjs/knip.json` (kept `src/middleware.ts` for Next ≤15 back-compat). Next 16 renamed the middleware file convention to `proxy.ts`; without it as a knip entry, a project's real `src/proxy.ts` isn't traced (a non-fatal "no matches" hint on the stale `middleware.ts` entry + risk of its imports being flagged). Propagated in the SAME change to the live project `personal-page-v2` (its conformance-checked copy now matches the template). Bumped `OVERLAY_VERSION` 8.46.0→8.47.0 so every other Next project picks it up on the next `/pandacorp:upgrade`.
**Why:** DR-076 — a conformance-checked gate file is fixed at the SOURCE (the template), never in-place, else `/upgrade` reverts it and the template stays stale for all projects. Found while grounding `personal-page-v2` to the installed Next 16 stack (the same DR-102 currency class of bug).
**Impact:** `plugin/templates/stack-a-nextjs/knip.json` (+`src/proxy.ts`), `plugin/templates/OVERLAY_VERSION` (8.47.0), `plugin/.claude-plugin/plugin.json` (v9.28.1); project: `personal-page-v2/knip.json` + `.pandacorp/status.yaml` (overlay 8.47.0). No DR change (application of DR-076/DR-059). Activation: commit + `claude plugin update pandacorp@panda-corp`.

## 2026-06-29 — /blueprint gains a repo-grounding validation gate + grounded artifacts (versions/.env.example/AGENTS.md/explicit NFRs) (DR-102)
**What:** Extended `/blueprint` (the architecture phase) with the external-fidelity half DR-100 was missing. Five changes: **(1) a REPO-GROUNDING VALIDATION GATE** (new step 9b, before any doc goes ACTIVE; re-checked by `/implement` preflight) — a fresh reviewer validates every concrete claim in `architecture.md` + blueprints + work orders against the ACTUALLY-INSTALLED scaffold (file paths, framework APIs/config current for the installed major via the AGENTS.md version-matched docs, dep versions installed-or-pinned-in-a-WO, hard guarantees verified against a real `pnpm build`). **(2) Pin dependency versions AT THE INSTALL POINT** (install at the chosen version or write the exact `pnpm add pkg@version` into the foundation WO), never prose-only. **(3) Generate `.env.example`** as a standard blueprint artifact. **(4) Generate/refresh `AGENTS.md`** pointing agents at the framework's version-matched bundled docs (the create-next-app pattern). **(5) NFRs explicit per-WO** in the work-order completeness-20% (security + performance + a11y + reduced-motion).
**Why:** On `personal-page-v2`, immediately after `/blueprint` produced a strong, DR-100-clean plan AND installed the stack green, an adversarial audit still found 4 BLOCKERS — all "context blindness" against the real installed stack (docs said `middleware.ts`, Next 16 renamed it `proxy.ts`; missing `setRequestLocale` made `[locale]` DYNAMIC, breaking the $0/static guarantee; theme-attribute mismatch; dep versions pinned only in prose). Verified deep-research (22 sources, 25 adversarially-verified claims) confirms validating artifacts against the real repo before codegen is the #1 AI-build error-reducer (arXiv:2604.05278), AGENTS.md→version-matched docs measurably cuts outdated-API errors (Next.js /evals), and NFRs are systematically dropped (~14%, arXiv:2511.12884). Honored caveat (SSRN 6515898): spec VOLUME/quality alone does NOT reduce defects — so this GROUNDS the plan, it does not inflate it.
**Impact:** `factory/decisions/registry.yaml` (new DR-102, extends DR-100); `plugin/skills/blueprint/SKILL.md` (step 6: version pins at install + `.env.example` + version-matched `AGENTS.md`; new step 9b repo-grounding gate); `plugin/templates/docs/work-order-template.md` (completeness-20% names explicit NFRs). Plugin v9.27.0→v9.28.0 (MINOR). Factory-internal skill/template guidance (consumed by `/blueprint` + architect/reviewer) — **no rule-library/OVERLAY change** (no per-project rule injected). MC Manual DR/skill catalogs auto-derive; the visible pipeline phases + owner gates are UNCHANGED (9b is an internal architect check within the existing architecture phase, like DR-100's readiness gate), so no narrative-page edit. The 4 blockers were fixed in `personal-page-v2` the same session. Plugin-side log: `plugin/docs/decision-log.md`. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-28 — The design phase's Claude Design path, batch 2: full screen set, weight=importance, real content, per-surface playbooks, per-screen rubric (DR-101)
**What:** Second batch of Claude Design EXPLORE-path learnings from `personal-page-v2`, codified ON TOP of DR-058 §1c (do NOT redo: real connection, exhaustive anti-omission brief, image placeholders, mandatory motion, breakpoints by `target_platforms`, pull-and-review, token authorship). Seven rules. **(1) Two-stage cadence, never stop at the landing:** Stage 1 generates the design *system* (owner approves it), then Stage 2 generates **ALL** the UI-FRD screens — **enumerated by the skill from the FRDs** (`ui:true` → its screen(s)) — one screen at a time with pull-and-review; the owner must never have to ask "where are the other pages?". **(2) Weight = importance (hierarchy/proportion):** the primary action/conversion gets prominent treatment (the shared `cta-band`), never an undersized one-line link (the contact CTA shipped as a tiny link); no context-free hero opening — lead with title+context+at-a-glance (recruiters skim <60s). **(3) ONE shared closing `cta-band`** reused on every page (reinforces DR-062) — a per-page ad-hoc "let's talk" link is both a hierarchy and a cohesion defect. **(4) Real content, never invented** — lists/cards/stack/archive from the owner's REAL sources, balanced lengths; placeholders only where data is genuinely pending and visibly marked. **(5) Explicit prompts** — name the element + the action + what stays ("Delete the ENTIRE element including its text and link; replace with nothing"). **(6) Per-surface playbooks** (case study / Now / blog index / blog post / contact / projects-archive / stack) captured once. **(7) A per-screen review rubric** the agent runs (pulling each real file, not from memory) before the owner gate.
**Why:** Owner ask via `/pandacorp:learn` (batch 2). The skill's canvas guidance was still too loose: only the landing generated until the owner asked page-by-page; the conversion CTA came out as a one-line link; prompts were ambiguous (a vague "remove the note" left stray text); per-surface quality had to be re-researched live. Source lesson: `personal-page-v2` memory `claude-design-skill-improvements` (now `promotion: approved`).
**Impact:** `factory/decisions/registry.yaml` (new DR-101; DR-058 + DR-062 notes extended with a pointer); `factory/standards/design.md` (new §9 hierarchy, §10 real content, §11 two-stage cadence + explicit prompts, §12 per-screen rubric; §7 extended with the shared closing cta-band; §1c checklist extended; wired table renumbered §9→§13 + 2 rows); `plugin/skills/design/SKILL.md` (EXPLORE procedure → two-stage cadence + prompt discipline + hierarchy + real content; DR-058 rule + a new DR-101 rule); **NEW** `plugin/skills/design/references/surface-playbooks.md`. Plugin v9.26.0→v9.27.0 (MINOR). Factory-internal design-phase guidance (consumed by the design skill + designer/reviewer) — like DR-058/DR-062, **no rule-library/OVERLAY change** (it does not inject a per-project rule). MC Manual standards/DR catalogs auto-derive — no hand-copy; the design phase's visible flow + owner visual gate are UNCHANGED (only the internal generation discipline got sharper), so no narrative-page edit. Plugin-side log: `plugin/docs/decision-log.md`. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-28 — Precise blueprints + work orders for an ideal AI build: a readiness gate, a blocking marker, right-sizing, anti-omission (DR-100)
**What:** Hardened the build-side document generation (`/blueprint` + `/work-orders`, plus `/spec` where it fed them) so the docs come out precise — neither more nor less than needed — and the 100%-AI build is ideal. Seven pieces: **(1) Readiness gate** (a BMad `bmad-check-implementation-readiness` analogue): before a blueprint goes `ACTIVE` — and re-checked by `/implement`'s preflight — the architect asserts fail-closed that every `REQ`→component, **every `AC` is covered by exactly one work order**, the data model has no `TBD`, `dependsOn` is acyclic+complete, wave artifacts are disjoint by design, the foundation is complete, each backend WO's `docs/api/<wo>.md` contract is materialized before its consumer, and **no `[NEEDS CLARIFICATION]` survives**. "A blueprint with holes produces ambiguous work orders" becomes a CHECKED gate. **(2) `[NEEDS CLARIFICATION: q]` blocking marker** (Spec Kit): an unresolved, build-changing question blocks (distinct from a resolved `[ASSUMPTION]`); cabled fail-closed in `verify.sh` (a marker in an `ACTIVE` doc is RED). **(3) Right-sizing with a named ceiling:** the coarse-WO policy (DR-050) is the floor; the ceiling is now concrete (too big to review in one sitting / past the model's reliable context zone / mixes >1 concern → split). **(4) Anti-over-specification:** a blueprint/WO that "reads like code" is over-specified — specify at the altitude (contracts/shapes); a canonical example beats enumerating every case. **(5) Completeness 20%** (anti-omission): AI builders ship the ~80% happy path and drop the production 20% (error path per failure mode / validation beyond types / empty-partial states / observability / security) — the FRD names the applicable items, the WO Status-Note enumerates met/unmet AC (surfacing, NOT self-certification — rule 4 intact), the reviewer's correctness lens verifies it (a missing item BLOCKS). **(6) Structured contracts** (input/success/errors/invariants). **(7) EARS calibration** (>~3 preconditions → a table). The factory's design was already validated by the state of practice; this round wires the precision that lived only as prose.
**Why:** Owner ask (voice): make `/blueprint` + `/work-orders` produce consistently precise docs so the AI build is ideal, with freedom to touch `/spec`. Deep-research (28 sources, 125 claims, 24 confirmed via 2/3 adversarial verification, 1 refuted) cross-walked with the internal skill map: the FRD→blueprint→work-orders shape is validated by Kiro/BMad/Spec Kit/EARS — bones correct, the gap was ENFORCEMENT. This is the **build-side counterpart of DR-095** (which fixed the spec/FRD side). One claimed statistic was REFUTED in verification and is not used; the **single-concern-per-task** principle it touched stands on its own (curse-of-instructions + mixing-work-types-is-an-anti-pattern) and is what the work-order ceiling encodes.
**Impact:** `factory/decisions/registry.yaml` (DR-100); `factory/standards/build-orchestration.md` (§2 right-size ceiling + new §3b the readiness gate), `factory/standards/quality.md` (Completeness 20% section). Plugin side: `plugin/skills/{blueprint,work-orders,spec}/SKILL.md`, `plugin/agents/{architect,product-manager,reviewer}.md`, `plugin/templates/docs/{frd,work-order,blueprint}-template.md`, `plugin/templates/stack-a-nextjs/verify.sh`, plugin v9.25.0→v9.26.0 (MINOR). MC Manual skills/agents/DR/standards catalogs auto-derive — no hand-copy; narrative `concepts/el-pipeline.md` updated (the architecture→build flow now names the readiness gate). Plugin-side log: `plugin/docs/decision-log.md`. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-27 — Commit-time silence on foreign WIP (DR-099 mechanism 3, hardened)
**What:** The conversation-isolation rule (DR-099 mechanism 3) now says explicitly what to do at COMMIT time when `git status` shows files this session did not touch (another session's WIP): `git add` ONLY this session's own files (never `git add -A`) and commit — do NOT ask the owner whether to commit, and do NOT mention the other session's files. Committing only your own files is correct, permission-free, and leaves the foreign WIP untouched (DR-093 no-sweep); pausing to narrate or ask is the cross-session noise the rule removes.
**Why:** Owner ask — a PersonalPage V2 session, mid plugin-fix, ran `git status`, saw another session's `TimelineView.tsx` WIP in the shared factory checkout, and STOPPED to narrate it + ask "commit only my 5 files or leave it?". That's the SAME cross-session noise the owner finds stressful, but a DIFFERENT source than the Stop-gate dump fixed earlier today (that was the hook; this is the agent's own commit-time narration). DR-099 said "don't narrate other sessions" but didn't spell out the commit moment, so the agent defaulted to asking. This closes that gap. Note: still a SOFT rule (agent behavior, not hook-enforced) — the durable fix remains worktree isolation, where `git status` only shows the session's own work; and any rule only reaches a session after `claude plugin update` + `/upgrade` + restart.
**Impact:** `factory/decisions/registry.yaml` (DR-099 mechanism 3 extended); `factory/standards/build-orchestration.md` (§9 Conversation isolation bullet); `plugin/templates/shared/.pandacorp/guide.md.tpl` + live `mission-control/.pandacorp/guide.md`; MC Manual `concepts/estandares-y-reglas.md`. Plugin v9.24.0→v9.25.0 (MINOR). Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-27 — The design phase's Claude Design path: real connection + an exhaustive, anti-omission brief (DR-058)
**What:** Hardened the EXPLORE-path Claude Design procedure from real-session experience (`personal-page-v2`). (1) **Connection facts corrected:** the generative engine is the owner-driven web canvas (`claude.ai/design`) — the agent CANNOT pilot it; the agent only has the `DesignSync` TOOL for FILE SYNC. Auth is a one-time `/design-login` (interactive terminal); `/design-sync` is PUSH-ONLY React code (not a generator, not a pull); `/design` may be absent; **never assert command availability from the filesystem** (built-in skills are bundled at runtime — defer to the owner's autocomplete). (2) **The generation brief MUST be exhaustive,** with an **anti-omission completeness checklist** the agent injects and then verifies by **pull-and-review** before the gate: every component (nav/menu, footer, avatar, media frames, case-study card + detail header, post card, social links, podcast block, form fields) + **every state** (success/error/empty/loading/404/…) + **image placeholders** (so layouts render and you see where photos go) + a **mandatory motion layer** (no flat "only link-colour" systems — motion is part of the proof for developer/portfolio products) + **breakpoints by `target_platforms`** (desktop / mobile / responsive→mobile+tablet+desktop). (3) **Token authorship:** on EXPLORE+Claude Design the canvas proposes the palette from the brief's qualitative direction; the agent verifies AA + freezes.
**Why:** Owner ask during `personal-page-v2`'s design phase. The skill's prior DR-058 text assumed a `/design`-style command and agent-driven generation that don't exist; and a thin brief let Claude Design ship only tokens+brand (deferring the whole gallery + screens, with no menu/avatar/cards/social/forms/states) and a visually FLAT first system. Both failures are now structural rules, not lore.
**Impact:** `factory/standards/design.md` (new §1c — connection, procedure, token authorship, the anti-omission checklist); `factory/decisions/registry.yaml` (DR-058 `default` + `nota` corrected/extended); `plugin/skills/design/SKILL.md` (EXPLORE bullet + DR-058 rule rewritten). Plugin v9.23.0→v9.24.0 (MINOR). MC Manual standards/DR/skills catalogs auto-derive — no hand-copy; the design phase's visible flow + owner visual gate are UNCHANGED (only the internal Claude Design mechanism got precise), so no narrative-page edit. Plugin-side log (`plugin/docs/decision-log.md`) pending. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-27 — The Stop gate stays SILENT on a foreign red (DR-099 mechanism 4)
**What:** The Stop gate (`verify-before-stop.sh`) now ATTRIBUTES a red before surfacing it. `warn-adhoc-write.sh` records every edit of a session to `.pandacorp/run/sessions/<session_id>.touched` (gitignored runtime); on a red the gate compares the dirty + blamed files (by basename) against that record. If NONE of the session's edits are implicated, it ALLOWS THE STOP SILENTLY (logs to `run/foreign-red.log` for PULL, emits no stderr) instead of dumping another session's failure into the conversation. FAIL-CLOSED: a red touching any file the session edited (dirty or blamed), or one it cannot attribute (no per-session record), still BLOCKS.
**Why:** Owner ask — in a shared checkout the whole-program gate fails on a PARALLEL session's in-flight WIP, and the Stop hook kept DUMPING that foreign failure into the conversation ("the gate is red because of the other session's FRD-21…"). The owner found that cross-session noise stressful and useless: "if it's not this session's, don't even mention it — only interrupt me if it genuinely needs my decision." DR-099 already SAID handle foreign reds silently, but the hook itself contradicted it. This gives the rule teeth at the gate. The needs-a-decision case (an unresolvable conflict) is still surfaced — by the loud merge hand-back (mechanism 2), not the gate.
**Impact:** `plugin/scripts/verify-before-stop.sh` (attribution + silent allow) + `plugin/scripts/warn-adhoc-write.sh` (per-session touched-files recorder); `factory/decisions/registry.yaml` (DR-099 default extended with mechanism 4 + refinement nota); `factory/standards/build-orchestration.md` (§9 new bullet); `plugin/templates/shared/.pandacorp/guide.md.tpl` + live `mission-control/.pandacorp/guide.md`; MC Manual `concepts/estandares-y-reglas.md`. Tested: 8-case attribution unit harness + end-to-end hook test (foreign→silent, own→block). Plugin v9.22.2→v9.23.0 (MINOR). Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-27 — Each project earns its own visual identity — never a house style (DR-098)
**What:** Design standard reinforced into an explicit rule: there is **no factory-wide default aesthetic**. Every project's look is chosen FOR THAT PROJECT, fit to its **audience / use case / purpose** (the EXPLORE path researches the domain/audience and that constraint drives the directions). **Mission Control's gamified pixel-art / RPG skin is MC's OWN identity, not a template** — never carried into another project by default; reusing one project's look for another is a defect (same class as ignoring an approved visual). Does not override the ADOPT-VISUAL path (an approved visual for the project still wins).
**Why:** Owner ask while re-speccing the personal-portfolio project (`personal-page-v2`): the gamified/RPG/pixel-art aesthetic must stay scoped to Mission Control; this project needs a **professional, trust-inspiring** look for a recruiter audience. The principle was already a parenthetical in `design.md §1`; the owner asked to elevate it to a rule for all projects.
**Impact:** `factory/standards/design.md` (new §1b); `factory/decisions/registry.yaml` (DR-098). MC Manual standards/DR catalogs auto-derive — no hand-copy; no flow/gate changed, so no narrative-page edit.
## 2026-06-27 — The visual gate honors target_platforms, like the responsive gate (DR-074)
**What:** `visual.spec.ts` no longer diffs a mobile-width snapshot for a desktop-only project — the per-surface visual test early-returns (vacuous pass) for the `mobile` playwright project when `target_platforms` doesn't include mobile, gated on the SAME `TARGETS_MOBILE` signal `responsive.spec.ts` already uses. Deleted MC's 6 now-obsolete `*-mobile-*` baselines; re-blessed the one desktop baseline (`portfolio`) that legitimately grew in height with data.
**Why:** MC is desktop-only, yet the visual gate kept diffing 390px-wide snapshots — just the desktop layout squished, pure noise that drifted with content/time and repeatedly RED'd the gate (it even blocked an unrelated merge this session). The responsive gate already skips for desktop-only; now `target_platforms` chooses the asserted widths for BOTH gates, killing this false-alarm class at the root instead of re-blessing forever. Early-return (not `test.skip`) to satisfy Biome `noSkippedTests`.
**Impact:** `plugin/templates/stack-a-nextjs/e2e/visual.spec.ts` (template) + `mission-control/e2e/visual.spec.ts` (materialized, byte-identical per DR-076); deleted `mission-control/e2e/visual.spec.ts-snapshots/*-mobile-mobile-darwin.png`; re-blessed `portfolio-desktop`. Plugin v9.21.0→v9.22.0 (MINOR). Builds on DR-074. Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-27 — Enforce the parallel-isolation rule; don't leave it soft (DR-099)
**What:** Three mechanisms turn DR-096's self-isolation from a documented rule into something an agent meets in the loop: (1) the PreToolUse write hook (`warn-adhoc-write.sh`) nudges to isolate when product CODE is edited directly in the SHARED main checkout (git-dir without `/worktrees/`) outside an active build — proactive, attributable, non-blocking; (2) `merge-queue.sh` fires a desktop notification on any merge that can't LAND (conflict/red-gate/busy-main) — a blocked merge is never silent; (3) the conversation-isolation rule — handle a foreign red silently, never narrate other sessions to the owner (cross-session status is PULL via Mission Control), never report "done" until in main.
**Why:** The agent built FRD-21 directly in the shared main checkout ("the tree is quiet") instead of a worktree, leaving uncommitted WIP that RED'd a parallel session's gate — exactly what DR-096 prevents, but DR-096 was a SOFT rule the agent rationalized past (and wasn't even live in that already-running session). The owner asked to make it enforced. A hard PreToolUse BLOCK was rejected: a hook can't reliably tell a significant change from a micro-edit, so it would trap legit work or mis-fire — hence a persistent in-the-loop nudge, not a lock.
**Impact:** `factory/decisions/registry.yaml` (DR-099); `factory/standards/build-orchestration.md` (§9 Enforcement); `plugin/scripts/warn-adhoc-write.sh` (isolation nudge) + `plugin/templates/shared/.pandacorp/merge-queue.sh` (loud hand-back); `plugin/templates/shared/.pandacorp/guide.md.tpl` + live `mission-control/.pandacorp/guide.md` (conversation-isolation clause); MC Manual `concepts/estandares-y-reglas.md`. Plugin v9.20.0→v9.21.0 (MINOR); `OVERLAY_VERSION` 8.45.0→8.46.0. Plugin side: `plugin/docs/decision-log.md`. Builds on DR-096/097.

## 2026-06-27 — Direct changes must advance the work-order state (DR-097)
**What:** Propagable overlay rule: whoever implements a change DIRECTLY (by hand, in OR out of `/implement`) owns moving its work order's `implementation_status` to match reality — `IN_PROGRESS` while building, `VERIFIED` the moment the green gate (`.pandacorp/verify.sh`, the objective scripts/CI) passes clean. Never strand finished, gate-green work at `IN_REVIEW`; the board derives the Kanban column from that field.
**Why:** The owner finished FRD-21 manually and the work orders stayed at `IN_REVIEW` (shown as not-Done) because the agent over-applied constitution rule 4 — treating the independent `reviewer` AGENT as mandatory for VERIFIED. Rule 4 forbids SELF-ASSESSMENT; the `verify.sh` gate IS the objective check, and it was green. So manual work must reach VERIFIED on a green gate, not wait for a reviewer nobody runs. Owner asked to codify it. Pairs with DR-096 (the manual parallel-session flow).
**Impact:** `factory/decisions/registry.yaml` (DR-097); `plugin/templates/shared/.pandacorp/guide.md.tpl` + the live `mission-control/.pandacorp/guide.md` (rule now active); MC Manual `concepts/estandares-y-reglas.md`. Plugin v9.19.0→v9.20.0 (MINOR); `OVERLAY_VERSION` 8.44.0→8.45.0. Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-26 — Parallel manual sessions: worktree isolation + serialized merge queue (DR-096)
**What:** A propagable standard for the owner's **manual parallel workflow** (N independent conversations launched by hand, *outside* `/implement`). A session about to make a **non-trivial code change** (same frontier as the write-gate; micro-edits stay in-tree) **self-isolates in its own git worktree** — the agent calls `EnterWorktree` itself, sanctioned by a standing overlay rule (NO orchestrator skill) — bootstraps with `.pandacorp/worktree-bootstrap.sh` (pnpm hardlink install, autoPort `launch.json`, secrets referenced not copied, per-worktree DB or `PANDACORP_FACTORY_ROOT`), and lands its green branch through a **serialized merge queue** `.pandacorp/merge-queue.sh` (atomic `merge.lock` in the shared git dir → rebase onto current main → integration gate → ff-merge → auto-remove worktree; a non-auto-resolvable conflict or red gate is HANDED BACK). Plus the **"not-mine → report, don't fix"** rule wired into `verify-before-stop.sh` (a foreign red is reported, never masked) and a gitignored **active-worktree manifest** for visibility. Every project declares 3 things: fixed-vs-autoPort ports, a reproducible bootstrap, and its per-worktree state-isolation strategy.
**Why:** Owner pain — fanning out agents in parallel kept flapping the gate: session A finishes clean but its whole-program `verify.sh` (tsc/knip/visual read the *entire* tree) REDs on session B's in-flight WIP, and A, blind to B, tries to "fix" code it never wrote. **Verified live this session:** the Stop hook RED'd on a `documentacion`-mobile visual diff caused entirely by a parallel session's uncommitted `globals.css`/`Banner` — zero edits from this session. You can't scope a whole-program gate (tsc is whole-program), so only isolation makes "my gate sees only my work" true. Distinct from `/implement`, which is collision-safe by construction (DR-060/086) and deliberately does NOT use worktrees; this is the uncoordinated case (operationalizes DR-093). Research-grounded (merge-queue semantics, atomic locks, `CREATE DATABASE … TEMPLATE`, pnpm hardlink store, the semantic-conflict ceiling).
**Impact:** `factory/standards/build-orchestration.md` ("Parallel manual sessions" section); `factory/decisions/registry.yaml` (DR-096); `plugin/templates/shared/.pandacorp/merge-queue.sh` + `worktree-bootstrap.sh` (new); `plugin/scripts/verify-before-stop.sh` (red attribution); `plugin/templates/shared/.pandacorp/guide.md.tpl` (self-isolation overlay rule); `mission-control/.claude/launch.json` (autoPort). **Visibility layer (DR-096 §7, owner-driven follow-up):** the invariant "a surviving worktree = unmerged work" + `plugin/templates/shared/.pandacorp/pending-work.sh` (new — unions surviving worktrees with `git branch --no-merged`, age/status, `--json`/`--notify`) + the MC surfacing spec (GLOBAL ambient "N pendientes" indicator in the persistent shell primary, per-project summary-tab breakdown secondary). Plugin v9.17.0→**v9.19.0** (MINOR ×2: isolation+merge-queue, then the visibility check); `OVERLAY_VERSION` →**8.44.0** (new `.pandacorp/` scripts + overlay rule, DR-051). Proposal: `docs/proposals/18-parallel-isolation-and-merge-queue.md`. Follow-ups: MC pending-merge UI (via `/iterate`), an optional thin `/pandacorp:merge` escape hatch. Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-26 — Spec quality: clarification gate (ask-before-generate, origin-calibrated) + complete-not-verbose FRDs (DR-095)
**What:** The product phase (`/spec` + `product-manager`) now (1) runs a **clarification gate** before generating — infer all you can as visible `[ASSUMPTION]`s, then ask only the material gaps, with a mode flag (`--ask`/`--auto`/`--infer`) defaulting by the idea's `origin` (new-idea → ask, discover → auto); and (2) requires the **FRD to carry the agent-critical fields** (data model, edge cases & error states, non-goals, a worked example, a contract sketch) written **complete-not-verbose** (over-specification overloads the agent — the engine already passes one slice per agent, DR-056). PRD stays thin.
**Why:** Owner wants the PRD/FRDs to be the IDEAL input for build agents — "documentation determines whether agents build well or badly." Deep-research (27 sources, 24/25 confirmed) backed the shape (spec-driven dev, EARS, Kiro/Spec Kit) and the two correctives: ambiguity → wrong build (so ask to resolve intent), and over-specification/context-overload is a real failure mode (so complete-not-verbose, NOT "as detailed as possible"). The strong "66% / d>1.2" clarification stat was refuted → framed as an alignment lever. Pattern modelled on PandaTrack's `create-frd-package` (3 discovery roles, "don't write until critical ambiguity is resolved"). A discovered idea's intent is inferred → more elicitation than a user-proposed one.
**Impact:** `factory/decisions/registry.yaml` (DR-095); `plugin/skills/spec/SKILL.md`, `plugin/agents/product-manager.md`, `plugin/templates/docs/{frd,prd}-template.md`. Plugin v9.16.0→v9.17.0 (MINOR); no `OVERLAY_VERSION` change. Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-26 — Visual coherence binds at the VALUE level, not just structural patterns (DR-062 reforzado)
**What:** `factory/standards/design.md` §7 (one-cohesive-app) now states explicitly that cohesion is enforced at the **token/value level** — colors, type sizes, spacing, radii, card/block styles — not only the structural pattern. A new page/section/tab MUST read its siblings and reuse their values; the factory prefers a **shared primitive/token map over a copied `*.styles.ts` constant** so surfaces can't drift. The injectable rule `plugin/templates/rules/styling-and-ui.md` gains a matching "Visual coherence" section.
**Why:** Live incident — Mission Control's new "Spec" tab and the existing "Propuesta" tab diverged (title size, description colour, block tints, card title colour: two style files re-deriving the same look); the owner saw a visible jump on tab switch and asked to codify coherence as a binding rule.
**Impact:** `factory/standards/design.md` §7; `plugin/templates/rules/styling-and-ui.md`. Plugin v9.14.0→v9.15.0 (MINOR). `OVERLAY_VERSION` bump owed on next overlay release (injectable rule text). Plugin side: `plugin/docs/decision-log.md`.

## 2026-06-26 — Enforcement batch: single-source state, concurrency, back-port detector (DR-092/093/094)
**What:** Three reinforcements (proposal 17 P2.6/P2.7/P2.8). **DR-092 (single source for derived state):** a value derived from the data layer that several surfaces show lives in ONE cached resolver; a second independent derivation is REJECTED at review (the data-layer analogue of DR-057). **DR-093 (concurrent sessions):** isolate a second session in its own worktree/branch by default; never sweep another session's WIP into your commit nor edit it to force the gate green; keep `decision-log.md`/`registry.yaml`/`plugin.json` append-only (`requiere_humano` — the isolation mechanism is an owner workflow choice). **DR-094 (back-port detector):** `/upgrade` must LOUDLY report any in-place gate-config divergence with the DR-076 back-port instruction BEFORE the (still unconditional) overwrite, so an in-place fix can't be silently reverted.
**Why:** All three are failures observed live this session: NV3-vs-NV1 (re-derived state), the parallel session breaking the shared gate 4× + plugin.json/decision-log collisions, and MC's biome `!**/*.py` nearly reverted by the upgrade overwrite (caught manually).
**Impact:** `factory/decisions/registry.yaml` (DR-092/093/094); `factory/standards/clean-code.md` (single-source rule, injectable) + `plugin/agents/reviewer.md` (quality lens) for DR-092; `factory/standards/build-orchestration.md` (concurrency section) for DR-093; `plugin/skills/upgrade/SKILL.md` (loud back-port detector) for DR-094. Plugin v9.10.0→v9.11.0 (MINOR); `OVERLAY_VERSION` 8.42.2→8.42.3 (clean-code rule changed, DR-051). Proposal: `docs/proposals/17-enforcement-and-learning-loop.md`.

## 2026-06-26 — Resilient visual-fidelity oracle + UI-FRD oracle enforcement (DR-091)
**What:** The reviewer's per-route fidelity check no longer no-ops when a project has no per-FRD `mocks/`. New **fallback chain (DR-091)**: per-FRD `mocks/<route>` → ELSE the FRD's `visual_source` (global prototype view/shard, rendered live + A/B) → ELSE a `ui: true` FRD with neither is a surfaced finding. Stays **advisory** (DR-072 — visual judges are reward-hackable; not a hard block). And `doc-lint.sh` now flags a `ui: true` FRD with no `fdd.md`, or empty `mocks/` AND no `visual_source` (the un-sharded surface that lets the check no-op).
**Why:** Forensic review (proposal 17) found the verified root cause of the long MC hand-fixing session: MC was never sharded (17/19 FRD `mocks/` empty, `visual_source` → global `index.html`), so the reviewer's `mocks/`-gated per-route check silently skipped 17 surfaces. Owner's own insight shaped the fix ("look in the FRD's mocks first, else the global html in design"). First P0 item of proposal 17.
**Impact:** `plugin/agents/reviewer.md` (fallback chain), `plugin/templates/shared/.pandacorp/doc-lint.sh` (UI-oracle completeness check), `factory/standards/build-orchestration.md` (visual-fidelity gate), `factory/decisions/registry.yaml` (DR-091). Plugin v9.9.0→v9.10.0 (MINOR); `OVERLAY_VERSION` 8.42.1→8.42.2 (doc-lint changed, DR-051). Proposal: `docs/proposals/17-enforcement-and-learning-loop.md`.

## 2026-06-25 — Review worktrees live under one canonical root, named per project (DR-090)
**What:** Sibling rule to DR-089, for the OTHER derived worktree: the manually-created **review/test worktree** (the "test the latest green build without stopping the agent" copy that `/implement` keeps pinned at `last_green_sha`, and that Mission Control's snapshot panel emits a `git worktree add` command for) MUST live under **`/Users/Shared/review-worktrees/<project>/`** — a `Shared`-level sibling of `Proyectos/`, named exactly after the project (no `-review` suffix; the root already says it's for reviews), **never** inside `Proyectos/` and **never** inside `.claude/` (tool-internal — risks Claude Code's worktree sweep deleting a deliberately-persistent review worktree). `Proyectos/` now holds only source checkouts; the two derived-worktree roots are `local-deployments/` (always-on prod deploy, DR-089) and `review-worktrees/` (ephemeral green-snapshot testing, DR-090).
**Why:** Same cleanup the owner asked for with the deployment: `<project>-review` cluttering `Proyectos/` looked like a stray project and confused them. They asked whether review worktrees should go in `.claude/worktree` or a dedicated root like the deployments → dedicated root chosen (`.claude/` rejected: the factory's review worktrees are persistent/manual and must stay out of Claude Code's auto-sweep). Owner-stated (2026-06-25).
**Impact:** Standard: `factory/standards/infra.md` (Worktrees → review-worktree root). Policy: `factory/decisions/registry.yaml` — **new DR-090**. Flow: `plugin/skills/implement/SKILL.md` (the `git worktree add` path) — **plugin v9.8.1→v9.8.2 (PATCH)**. MC: the snapshot command it shows — `mission-control/src/lib/snapshot/snapshot.ts` + tests + FRD-14 (AC-14-001.1/.2) + the Manual "probar" guide (`manualPages.tsx`). The stale `panda-corp-review` (FRD-17 era, 2026-06-18, 732 MB) was removed; the next `/implement` recreates it under the new root. **Manual (DR-046):** DR + standards catalogs auto-derive; the hand-authored "probar" guide updated in the same change → done.

## 2026-06-25 — Local deployments live under one canonical root, named per project (DR-089)
**What:** New convention for a project's **always-on local deployment** (the built, served snapshot of an `internal` tool — e.g. Mission Control on `127.0.0.1:1987`). It MUST live under **`/Users/Shared/local-deployments/<project>/`** — a sibling of `Proyectos/`, at the `Shared` level — in a subfolder **named exactly after the project/repo** (no `-live`/`-deploy` suffix), **never** co-located inside `Proyectos/` with the source checkouts. It is a **production build** (`next build` + `next start`) in an **isolated git worktree** (so its `.next`/`node_modules` never collide with the dev checkout), served always-on via launchd (KeepAlive) on the project's reserved port; live gitignored factory data is read from the main checkout via `PANDACORP_FACTORY_ROOT`. Redeploy = sync the worktree to green `HEAD` + rebuild + restart.
**Why:** Mission Control's local deploy was a worktree confusingly named **`panda-corp-live` sitting inside `Proyectos/`**, mixed in with the real source projects — so the owner couldn't tell what it was or whether to delete it, and it poisoned the visual gate (`reuseExistingServer` reused the stale snapshot server, masking dev changes). One predictable home for all local deployments removes the ambiguity and the cross-talk with dev tooling. Owner-stated (2026-06-25).
**Impact:** Canonical standard: `factory/standards/infra.md` (new "Local deployments" section). Policy: `factory/decisions/registry.yaml` — **new DR-089**. **Migration done** (MC): `git worktree move Proyectos/panda-corp-live → /Users/Shared/local-deployments/panda-corp`; updated `mission-control/.pandacorp/run/serve.sh` (cd) + `deploy-local.sh` (LIVE path); reloaded the launchd job (verified `:1987` serves from the new path). Release skill gains a pointer to DR-089 (**plugin PATCH**). **Manual (DR-046):** the DR + standards catalogs auto-derive; this is an infra location convention (no operator flow/gate changed) → no narrative edit.

## 2026-06-25 — Visual baselines mask live, variable-length data with `data-volatile` (DR-088)
**What:** Generalized the visual-fidelity gate's per-region exclusions (dashboard-banners / activity-log / summary-text — DR-076, commit b50fa7a) into one durable convention: any region whose CONTENT is **live, variable-length data** whose row count changes the page height (an idea-card grid, a proposals/feed list, an activity log) is marked **`data-volatile`** in the component and **masked** from the `fullPage` baseline (`visual.spec.ts` now hides `[data-volatile]` alongside the existing data-testid exclusions). The baseline asserts the page CHROME (layout, nav, headers, empty-state structure) deterministically; the masked region's correctness stays covered by its own unit/component/integration tests, and the shell+smoke gates still assert the route renders without console errors / error boundaries. Recommended marker shape: `style={{display:'contents'}}` so the live render is byte-identical and the marker only takes effect under the test stylesheet.
**Why:** Mission Control's gate kept failing FALSELY on `/board` and `/proposals` — both baselines were coupled to live factory data (idea cards; the four self-learning streams + promotions queue) plus a cold/warm render reflow, so the page height drifted (e.g. `/proposals` 9769→9986→10203px in one session; `/board` on every card add/discard/edit) and the screenshot mismatched even though the route rendered correctly. That forced a manual `--update-snapshots` re-bless on almost every idea-base change — whack-a-mole. A height-drifting data list is not a fidelity regression, so it must not turn the gate RED. (Aligns with Constitution §24: the gate should prove the chrome FAITHFUL, not re-bless drift.)
**Impact:** Canonical: `plugin/templates/stack-a-nextjs/e2e/visual.spec.ts` (the `[data-volatile]` exclusion + comment). Policy: `factory/decisions/registry.yaml` — **new DR-088**. **Plugin v9.7.0→v9.7.1** (PATCH — template-only conformance file, no skill/agent behavior change; conformance-checked by `/pandacorp:upgrade`, DR-059). MC-side application (markers on `IdeaBoardView` + the proposals feed wrapper, MC's copy of `visual.spec.ts`, and the re-blessed tablero+propuestas × desktop/mobile baselines) lands under `mission-control/` — see `mission-control/docs/decision-log.md` (2026-06-25). **Manual (DR-046):** the DR catalog auto-derives; no flow/gate/concept changed → no narrative edit.

## 2026-06-25 — Dependency-capture rubric: declare architectural couplings, not just build order (DR-087a)
**What:** Sharpened the `dependsOn` guidance with a **"what counts as a dependency"** rubric in `factory/standards/build-orchestration.md` (Declared dependencies) + a pointer in the `work-orders` skill. `A depends on B` whenever A reads/consumes/imports / renders-based-on / is-built-on / extends / consumes-the-contract-of B — broader than "what builds before what". A UI-surface WO almost always depends on (1) its own libs, (2) the design-system foundation WOs it uses, (3) the data-reader WOs it renders, (4) any other feature whose data/engine it renders. Under-capturing yields a sparse, misleading dependency graph; only evidence-based couplings (what the WO actually imports/reads), never speculative.
**Why:** Mapping Mission Control's own dependency graph for the DAG revealed the real couplings were **under-captured** — the work-orders READMEs listed only partial build order, so the frontmatter (and the DAG) looked disconnected until a full audit (3 agents reading real source imports) surfaced the architectural couplings (party←build-modes, achievements←gamification+events, every UI surface←FRD-13 foundations, dashboard←half the system). The fix for future projects is guidance: tell authors what a dependency *is*, so deps are complete from the start, not retrofitted.
**Impact:** `factory/standards/build-orchestration.md` (Declared dependencies → new rubric paragraph) + `plugin/skills/work-orders/SKILL.md`. Refines DR-087 (no policy change → no new registry default). **Plugin v9.6.0→v9.6.1** (PATCH — guidance clarification, no behavior change). MC-side proof: `mission-control/docs/decision-log.md` (2026-06-24, the audited 244-dep map written to frontmatter).

## 2026-06-24 — Work-order dependencies are machine-readable `dependsOn` frontmatter (DR-087) — real DAG, no fabrication
**What:** Work orders now declare their dependencies in a **`dependsOn: [WO-NN-MMM]`** frontmatter field — the canonical machine-readable source, mirroring the blueprint Build Plan DAG + the work-orders README "Depends on" column. It lists the **real upstream WOs** (a WO can depend on several, across FRDs); `[]` for a root. Honest data, never a fabricated chain. The work-orders skill writes it; Mission Control's dependency DAG reads it verbatim (independent node for `[]`, real cross-FRD edges otherwise).
**Why:** The owner spotted that MC's DAG showed every WO depending on exactly one other — a pretty linear chain that never happens in reality (a WO blocks several / needs several). Root cause: the real cross-deps existed only in human prose (each FRD's `work-orders/README.md` "Depends on" column, 15/19 FRDs, with genuine fan-in/fan-out + cross-FRD), `lib/work-orders` read no deps, and the DAG **fabricated** a sequential per-FRD chain as a fallback. Same anti-pattern as the timeline's fake bars: don't invent — read real data or show honest emptiness. The owner chose deps-as-frontmatter (durable, machine-readable, like `artifacts`/`source_requirements`).
**Impact:** `factory/standards/build-orchestration.md` (new "Declared dependencies — `dependsOn`" section), `factory/decisions/registry.yaml` (DR-087), `plugin/templates/docs/work-order-template.md` (+`dependsOn: []`), `plugin/templates/docs/work-orders-readme-template.md` ("Depends on" column ↔ frontmatter), `plugin/skills/work-orders/SKILL.md` (populate `dependsOn`). **Plugin v9.5.0→v9.6.0** (MINOR — new compatible field), **`OVERLAY_VERSION` 8.41.0→8.42.0** (templates + skill changed → projects get it on `/upgrade`). MC side (reader + DAG de-fabrication + backfill of its 33 WOs) lands under `mission-control/` (FRD-12). Manual: `concepts/estado-y-archivos` (WO frontmatter). Pending: commit + `claude plugin update`.

## 2026-06-23 — Build engine writes a durable timeline log `.pandacorp/track.jsonl` (timeline data for FRD-12, builds on DR-086)
**What:** Building on DR-086 (commit each WO as it greens), the engine now appends a per-project timing log to `.pandacorp/track.jsonl` at the points it already touches: `wo_start` (a work order begins building), `wo_end` (at its commit, with state), and `review_start`/`review_end`/`frd_end` (the FRD gate). It is **committed machine-state** (like `status.yaml` — staged by the WO commit + the gate), so it is a **durable** record that survives the build, unlike the global `~/.claude/dashboard-events.ndjson` (which rotates + feeds the live Party view). This is the source Mission Control's **Observabilidad → Línea de tiempo** reads: FRD ▸ work order ▸ review, real wall-clock durations, "keep the last attempt" per WO.
**Why:** The timeline needs precise, DURABLE per-WO/FRD timing for every future build; git gives only the finish (commit time — distorted for parallel waves) and the event stream is ephemeral. Recording start/end at the engine's existing transition points (DR-086 made the commit per-WO — the natural `wo_end`) gives accurate durable durations with a small in-place addition. Caveat: only future builds get a track; already-built projects (MC) have none → their timeline falls back to git structure (no fine durations).
**Impact:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (new `TRACK` helper; `wo_start` in both build paths, `wo_end` in `commitWOGreen`, `review_*`/`frd_end` in the gate; track.jsonl staged by the WO commit + the gate). `factory/standards/build-orchestration.md` §2. `plugin/templates/shared/.gitignore` (track.jsonl committed). **Plugin v9.4.0→v9.5.0** (MINOR — new capability), **`OVERLAY_VERSION` 8.40.0→8.41.0** (templates/shared changed → projects get it on `/upgrade`). The MC reader + `TimelineView v2` (FRD-12) land separately under `mission-control/`. Pending: commit + `claude plugin update pandacorp@panda-corp`.

## 2026-06-23 — Build engine commits each work order the instant it greens, not batched per wave (DR-086)
**What:** The build engine (`pandacorp-build`) now commits **each work order the moment its self-test passes** — through a single SERIALIZED git writer (a promise-chain, one commit at a time) staging only that WO's own disjoint `artifacts` + its work-order .md — instead of **batching the commit after the whole build wave finished**. The resume path is unchanged and now strictly finer: a committed WO is `IN_REVIEW` → skipped on relaunch (never rebuilt); only the **still-building (uncommitted)** WOs are redone. So an interruption (cancel / internet drop / crash) discards only the WOs actively building at that instant, not the whole wave (up to `wave` WOs — 8 in powerful mode). The single-writer serialization preserves the no-`index.lock`-race / no-merge invariant (DR-060) even while sibling WOs of the wave are still writing (selective `git add` of disjoint artifacts can't capture a sibling's in-flight files). `last_green_sha` is still advanced ONLY by the FRD gate (the review-verified anchor); the per-WO commits are finer RESUME points via the frontmatter, not new VERIFIED points.
**Why:** Owner: *"descartar trabajo al 99% por un corte de internet es un desperdicio — commiteemos más pronto."* Validated with a 5-agent investigation + red-team (workflow `build-resume-policy`): the **RESTART-from-last-commit** policy is correct and STAYS (resuming partial multi-agent file state is unsafe — no merge path; the durable-execution rule: resume only when steps are idempotent + the checkpoint is durable; the la-campana stash-pop wedge, DR-067, is the concrete failure). The right lever is **finer save points**, not resuming partial disk state. Reading the engine showed it already committed per-wave + resumed committed WOs; the only gap was the **batched** wave-end commit. This fix also makes the engine match what Mission Control's Manual (`concepts/construccion-desatendida`) **already** described ("cada work order que termina verde se commitea inmediatamente") — engine↔Manual now consistent (no Manual edit needed).
**Impact:** Canonical: `factory/standards/build-orchestration.md` §2 (Single-writer commit — finer save points). Engine: `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (new `commitWOGreen` serialized writer in `buildWO`; the batched after-wave commit removed; build/self-test prompts updated). Policy: `factory/decisions/registry.yaml` **new DR-086**. **Plugin v9.3.0→v9.4.0** (MINOR — backward-compatible engine improvement). **`OVERLAY_VERSION` 8.39.0→8.40.0** (templates/shared engine changed → projects get it on `/upgrade`). Restart policy reaffirmed, not changed (refines DR-060/067). **Manual (DR-046):** the DR catalog auto-derives; the narrative (`construccion-desatendida`) already describes this behavior → no narrative edit. Pending: commit + `claude plugin update pandacorp@panda-corp`.

## 2026-06-23 — Pipeline redefined to 6 phases: `operation` folds into `release`, the audit moves into construction, `deploy_target` tracks internal vs external (DR-085)
**What:** Redefined the project lifecycle to **six phases** matching Mission Control's six Campaña rooms: research (pre-project) → `product` → `design` → `architecture` → `implementation` → `release`. Three coupled changes:
- **The audit/security/quality/metrics hardening MOVED from `release` into construction** — it is now the **last step of `/pandacorp:implement`** (once every FRD is `VERIFIED`): security audit (OWASP + ASI Top 10), quality close-out, and telemetry/metrics verification. A build is not "done" until it is secure, quality-gated and instrumented. `/pandacorp:release` no longer audits.
- **`operation` no longer exists as a phase — it is folded into `release`.** `release` no longer means "the act of auditing+deploying"; it means the product is **DEPLOYED/LAUNCHED** (internal or external) and the **terminal** phase, from which the product is iterated (`/pandacorp:iterate`) and its results read (`/pandacorp:review-launch`). Reaching `phase: release` is what triggers review-launch eligibility (was `phase: operation`).
- **Internal vs external is a status field, not a phase:** a new `deploy_target: internal | external` in `.pandacorp/status.yaml`. Internal = an in-house tool used as-is, no external host (e.g. Mission Control on `127.0.0.1` — no production gate, no landing/GTM); external = deployed to an external server (Vercel/AWS/…) behind the human production gate (DR-004) + launch plan. Both are a real release of a software product, distinguished only by `deploy_target` (derived from `return_type`). `/pandacorp:release` performs the deploy/launch (branching on `deploy_target`) + the launch plan and sets `phase: release`. Iterating from `release` may loop back to construction in a future second build pass (conceptually allowed; not over-specified).
**Why:** Owner redefinition — *"release y operación son lo mismo; el concepto es un release de software, interno o externo; la auditoría/calidad/seguridad/métricas es el último paso de la construcción, no una fase posterior."* The old model split "release" (audit+deploy, a gate) from "operation" (live, read metrics) and had no clean way to express an in-house tool that is genuinely launched but never externally deployed. Folding `operation` into `release`, moving the hardening into construction (so the build owns "make it work, secure and measured"), and tracking internal-vs-external as `deploy_target` matches how the owner actually thinks about shipping and aligns the factory's phase vocabulary with Mission Control's six Campaña rooms.
**Impact:** Canonical: `factory/standards/build-orchestration.md` (new §5b "The phase model & `deploy_target`" + §6 "Nothing is left" now runs the hardening before `phase: release`), `factory/standards/observability.md` (telemetry wired in construction, not post-launch), `factory/standards/infra.md` (internal vs external deploy note). Policy: `factory/decisions/registry.yaml` — **new DR-085** + DR-043 reframed (review-launch precondition `phase: release`). Skills: `plugin/skills/release/SKILL.md` (release = deploy/launch internal/external + launch plan; audit removed; `deploy_target`; terminal), `plugin/skills/implement/SKILL.md` (new final hardening step; ends at `phase: release`), `plugin/skills/review-launch/SKILL.md` (under the release phase; trigger `phase: release`), `plugin/skills/adopt/SKILL.md` (phase enumeration drops `operation`, live→`release`+`deploy_target`), `plugin/skills/new-version/SKILL.md`. Root `CLAUDE.md` (operation list + rule-5 board mapping `release→shipped`, no `operation`). **Plugin v8.45.0→v9.0.0** (MAJOR — redefines the lifecycle, a breaking conceptual change; see `plugin/docs/decision-log.md`, same date). **Mission Control** (the 6-room Campaña + its phase→column derivation) is the other agent's scope, owned in `mission-control/`. **Manual (DR-046):** the Reference catalogs (commands + DR) auto-derive the updated skills/DR-085; the hand-authored narrative pages (the pipeline concept page) are part of the Mission Control Manual, deferred to its owner. Pending: commit + `claude plugin update pandacorp@panda-corp`.

## 2026-06-22 — Page chrome lives in a layout component, not per-screen markup (DR-062 extension)
**What:** Strengthened the cohesion standard (`factory/standards/design.md` §7, DR-062) with an explicit structural rule: the persistent header/nav lives in the app shell, and the **page title + body are rendered through ONE shared page-layout component** (e.g. `PageLayout` = the page's single `<main>` + the title block + the body slot) that **every** page wraps its body in — so the title's placement and the title→body spacing are enforced from one place, not re-implemented (and drifting) per screen. A page that hand-rolls its own `<main>`/title wrapper with bespoke padding/background is a cohesion defect. Conditional titles (detail views) and dynamic title tails (live counts) are props to the same layout, not a reason to fork it. Justified exceptions (full-height two-pane "app view", shell-exempt drill-in) are recorded.
**Why:** Mission Control dogfood surfaced it — the page title landed in a different place/spacing per screen because each page rendered its own title inside bespoke wrappers (the Board nested its title in a full-height `<main>` with extra padding, so it sat differently from every sibling; Inicio showed a stray gap from an empty banner slot). Owner: *"no estamos siguiendo el estándar… deberíamos tener un layout… para integridad y coherencia visual en todas las páginas."* Reusing the title *component* (DR-062 already) wasn't enough; the *placement* must be owned by a layout too. Confirmed with the owner that a wrapper each page invokes (vs the root shell rendering the title) is the right shape — it keeps dynamic tails + conditional titles local while enforcing one chrome.
**Impact:** `factory/standards/design.md` §7 (the "Page titles" bullet gains the page-chrome-via-layout sub-rule). Reference catalog of standards in the MC Manual auto-derives (DR-046) — no hand-copy; this strengthens an existing concept (cohesion), not a new flow/gate, so no narrative page change. Applied in Mission Control (see `mission-control/docs/decision-log.md`: new `PageLayout` primitive adopted across the stacked top-level pages + Board). Not a new DR number — extends DR-062.

## 2026-06-22 — Process audit → preventive structural fixes: independent-oracle principle + DR-078/079/080 + self-learning activated (v8.42.0)
**What:** A 31-agent deep-research + red-team audit of the dev PROCESS (seeded with Mission Control's empirical failures: a 100%-done/green build that looked broken, ~half its data readers returning `[]`, the global nav menu missing, the Manual a `<pre>` dump). The red team confirmed the meta-pattern and that ~24 DRs (054–077) had already patched the VISUAL/coherence axis reactively, so the genuinely net-new gaps were narrow. Implemented the survivors worth standing behind (2 P0 + 4 P1 + the canary); deferred 4 low-ROI/overlapping P2s.
- **Constitution §24 — Independent-oracle verification** (the north star): a gate proves a build FAITHFUL, not self-consistent; every gate anchors to a source OUTSIDE the artifact it checks (the prototype for the look, a real+malformed fixture for a reader, a different-family reviewer for behaviour, a human for the value) — never the build's own prior output blessed as its baseline. When a failure escapes the gates, the fix is the **missing independent oracle**, not a 25th self-referential check — this names the reactive-accretion disease. Corollary: every gate is periodically proven to still go RED on a deliberately broken input.
- **DR-078 — fail-loud read boundaries** (the clearest net-new gap; the data plane had NO oracle): parse-don't-validate at every internal-artifact boundary (a reader distinguishes "empty" from "couldn't interpret" and FAILS LOUD on the latter, never a silent `[]`); illegal-empty unrepresentable (`NonEmpty`); every reader unit-tested vs a REAL fixture (incl. the gitignored/foreign-language shape it actually meets) AND a malformed one; an advisory render backstop. Canonical: `quality.md` + the rule templates.
- **DR-079 — gate canary**: `verify.sh --canary` runs deliberately-broken fixtures through the gates on each `/upgrade` and REDs a gate that should reject but stays green (a rotted gate). Complements DR-059/076 (which prove the gate FILES propagate, NOT that they still FUNCTIONALLY reject). No-red-lock (vacuous until fixtures installed).
- **DR-080 — fidelity by independent oracle**: provenance on the bless (the commit records the prototype shard + sign-off + a `prototype_blessed_at` SHA; `verify.sh` advises on a baseline with no recorded oracle), a prototype-freshness pin, and a builder-blind acceptance suite the implementer may not edit. Canonical: `reviewer.md` + `implementer.md` + `verify.sh` + `fdd-template.md`.
- **DR-047 amendment — self-learning ACTIVATED**: the audit verified the loop captured but never refined (1 graduated lesson vs 103 piled-up inbox notes, no trigger wired). Now `/implement` runs a `librarian` harvest at build close-out (lessons freshest there); a periodic review sweep is registered (the in-framework close-out harvest is the durable driver, a machine-local scheduled review the secondary sweep).
**Why:** The owner's intuition held — the process improved reactively, a DR per failure signature, because the gates proved self-consistency not fidelity to an independent oracle (E1–E7). The structural cure is the §24 principle + giving the two un-oracled axes (DATA correctness, GATE liveness) their oracles, and activating the anti-poison loop (DR-047) that was prescribed-but-dormant — so the next build doesn't relearn this one's lessons.
**Deferred (red-team low-ROI / overlapping — flagged, not built):** the advisory `data-presence.spec.ts` render backstop (DR-078 §4, the lowest-value sub-piece + conformance/red-lock complexity); a calibrated VLM fidelity judge (audit P10 — needs a committed gold set, its own change); a traceability-totality gate (P04, overlaps DR-075), a whole-app integration gate (P05, overlaps DR-060/062), an injected-invariants preamble (P14); a permanent LaunchAgent for the review sweep (the registered cron is 7-day session-bound). Red team rejected as already-covered: P06/P07/P11/P12/P13 → DR-075/057/056/074.
**Impact:** `factory/constitution.md` (principle 24), `factory/decisions/registry.yaml` (DR-078/079/080 + DR-047 nota), `factory/standards/quality.md` (Fail-loud read boundaries + Gate canary + the DR-080 bullet). Plugin side (see `plugin/docs/decision-log.md`): `plugin/agents/{reviewer,implementer}.md`, `plugin/skills/{implement,upgrade}/SKILL.md`, `plugin/templates/rules/{quality-and-testing,typescript}.md`, `plugin/templates/stack-a-nextjs/verify.sh`, `plugin/templates/docs/fdd-template.md`, `OVERLAY_VERSION 8.38.0→8.39.0`, `plugin.json v8.42.0` (MINOR). Rationale + the full prioritized list (P0/P1/P2 + dropped): the audit memory `factory-process-audit-2026-06-22`. **Deferred (DR-046):** the MC Manual narrative for §24 + DR-078/079/080 (the Reference catalogs auto-derive). Pending: commit + `claude plugin update`.

## 2026-06-21 — Change-queue completion: verify-then-ARCHIVE, never hard-delete (DR-069 2nd amendment) — plugin v8.41.0
**What:** When a queued change lands, the build now **archives** it instead of leaving it in the active queue or hard-deleting it. On completion it (1) **independently** verifies the durable record exists (generator ≠ verifier — the landing commit touched the canonical doc *and* a `docs/decision-log.md` entry references the change), (2) stamps `status: done` + `shipped_sha` + `shipped_at`, (3) **moves** the file to `changes/done/` (a move, never an `rm`). The active `.pandacorp/inbox/changes/` then holds **pending-only** (the owner's clean queue) while the Spanish owner-language audit trail survives in `done/` (Mission Control reads it for a "recently shipped" view). If the durable record is **missing**, the change is **not** archived — it stays in place and the missing decision-log/FRD update is flagged (archival is the enforcement point for the documentation discipline). **Never auto-delete** `done/`; any prune is a separate, owner-gated, reversible action.
**Why:** The owner asked whether a done change should be deleted (his instinct: keep the folder clean) — a red team of 3 adversarial agents (pro-delete / pro-keep / web-researcher) converged that the GOAL is right but hard-delete is the wrong METHOD *here*: (i) `changes/` is **gitignored** → a delete is **irreversible** (no git history to recover the owner's original Spanish phrasing/intent/classification/`draft→ready` provenance); (ii) the decision-log is **not a guaranteed superset** of the change file (curated-English-technical vs raw-Spanish-intent), so the researcher's own hedge ("delete is only clean when the log is a true superset") flips to archive; (iii) "done" is build-emitted, so wiring destruction to an unverified self-report violates generator ≠ verifier. Industry evidence is lopsided: Kanban/Jira/Linear/GitHub archive-or-close (never auto-delete, "irreversible loss of audit history"); event-sourcing is append-only; even SQS/Sidekiq delete-on-done *only because* a separate system-of-record exists — and the universal reconciler is **commit-before-retire**. Archive captures **100%** of the owner's clean-folder goal at **0%** irreversible risk; hard-delete buys only kilobytes for a one-way door.
**Impact:** `plugin/skills/change/SKILL.md` (archive-not-delete rule), `plugin/skills/implement/SKILL.md` (step-3 drain: verify durable record → stamp `done`+`shipped_sha`+`shipped_at` → move to `changes/done/`), `factory/standards/build-orchestration.md` §8 (the completion paragraph), `factory/decisions/registry.yaml` (DR-069 amended — clause 7 + the nota), `plugin/.claude-plugin/plugin.json` v8.41.0 (MINOR — new lifecycle capability). **No `OVERLAY_VERSION` change** (skills + a standard only). **Deferred:** the MC Manual narrative (DR-046) — folded into the queued "Manual narrative sync" change item (its scope now lists this amendment). Pending: commit + `claude plugin update`.

## 2026-06-21 — Gate-template fidelity + a back-port discipline (DR-076) — plugin v8.40.0, OVERLAY 8.38.0
**What:** The MC re-anchor's `/pandacorp:upgrade` revealed the canonical `stack-a-nextjs` gate templates had drifted BEHIND real projects + carried a DR-074 bug, and that conformance "overwrite from template" would have REGRESSED a project that was ahead. Four fixes (red-team-hardened, 3 opus agents, 2 ran empirical biome/knip tests on MC): **(a)** back-ported the UNIVERSAL `biome.json`/`knip.json` deltas — biome `css.parser.tailwindDirectives:true` (or biome parse-errors on `@theme` in every Tailwind-v4 `globals.css`), `!.pandacorp/**`, `style.useExportType`, **KEEP `noImportantStyles:off`** (the WCAG `prefers-reduced-motion` reset, NOT MC-specific — the v1 misclassification A caught); knip `@6` schema, drop the v6-rejected `_pandacorp` key, `ignoreDependencies:["tailwindcss","@axe-core/playwright"]`. **(b)** `@axe-core/playwright` → `ignoreDependencies` (not tracing `e2e/`, which A proved adds a new false-positive). **(c)** `verify.sh` runs the e2e gates in ONE `playwright test e2e/` (was four; one webServer boot), gating on the spec FILE — a cleanup, NOT the fix for the `ERR_CONNECTION_REFUSED` (C: that is `.next`/process contention, mid-invocation, fixed by the deferred worktree work). **(d)** softened the DR-075 shell wording — a deliberately-authored app-shell FRD (PRD-rooted) is correct, with `foundation:true` WOs; only the greenfield AUTO-emitted orphan is forbidden. **Mechanism UNCHANGED (B):** conformance keeps unconditional overwrite-on-drift (DR-059's binary guarantee intact); the root cause (templates go stale because someone edits the COPY) is fixed by a discipline rule (edit canonical gate files at the SOURCE, never in-place) + a new `PreToolUse` hook `remind-backport-gate-config.sh`.
**Why:** Caught by hand during the MC overlay upgrade — the conformance overwrite would have regressed MC's already-fixed biome/knip. Git-forensics (B): the template `knip.json` was touched once at DR-059 install and never again; MC's v6 fix landed in-place and was never back-ported — a discipline violation, so the fix is enforced discipline (hook + rule), not weakening the gate. Three decisive red-team corrections to v1: keep `noImportantStyles:off` (A), reject the "diff-and-flag" mechanism change (B), the `ERR_CONNECTION_REFUSED` is contention not invocation-count (C).
**Impact:** `plugin/templates/stack-a-nextjs/{biome.json,knip.json,verify.sh,STACK.md}`, `plugin/scripts/remind-backport-gate-config.sh` (new) + `plugin/hooks/hooks.json`, `plugin/skills/upgrade/SKILL.md` (Rules), `factory/standards/{quality.md,build-orchestration.md §3,design.md §5b}`, `factory/decisions/registry.yaml` (DR-076), `plugin/.claude-plugin/plugin.json` v8.40.0 (MINOR — new hook), `plugin/templates/OVERLAY_VERSION` 8.37.0→8.38.0 → projects re-sync the corrected gate config on `/upgrade` (MC already carries it, no regression). Proposal: `docs/proposals/15-gate-template-fidelity.md`. Refines DR-059/074/075. **Deferred (flagged):** factory-side template-lead CI check; `biome.project.json` opt-out (YAGNI); the `.next`-contention worktree fix; biome `recommended`→`preset`; the MC Manual narrative (DR-046). Pending: commit + `claude plugin update`.

## 2026-06-21 — Template library: second-pass audit — agent-created docs + top-level README (DR-077 follow-up) — plugin v8.39.0
**What:** Audited every recurring file: all 12 doc templates are referenced by their creating skill, and the remaining gaps are closed. Added 4 templates (API contract `docs/api/<wo-id>.md`, component inventory `docs/design/components.md`, the changes-queue index, the decisions inbox) and wired each to its creator. Made explicit a distinction the first pass missed: some docs are created by **build agents** (backend-dev, designer) mid-`implement`, not phase skills — so their template is referenced in the **agent prompt**, not a skill. Added a top-level `plugin/templates/README.md` that indexes all template kinds and documents, per creator class (skill / agent / hand-authored-or-tool-generated), HOW the template is honored — plus the list of docs that are **intentionally freeform** (no template by design, anti-over-templating).
**Why:** Owner's second-pass request (no constantly-created file without a template; all creators reference it; and a mechanism for the docs created outside a skill). The non-skill docs (API contracts, component inventory, design tokens) are exactly the ones the owner worried about — their enforcement is the agent prompt + the advisory doc-lint, now documented.
**Impact:** `plugin/templates/docs/{api-contract,components-inventory,changes-readme,decisions-inbox}-template.md` + `plugin/templates/docs/README.md` + `plugin/templates/README.md` (new), `plugin/agents/{backend-dev,designer}.md`, `plugin/skills/{design,change,bug,decide}/SKILL.md`, `plugin/.claude-plugin/plugin.json` v8.39.0 (MINOR). No `OVERLAY_VERSION` change. Extends DR-077. **Deferred:** the MC Manual narrative (DR-046).

## 2026-06-21 — Complete the document-template library + a doc-lint; reject per-doc version-stamp + migration engine (DR-077) — plugin v8.38.0, OVERLAY 8.37.0
**What:** Every recurring document a project generates now has a THIN base template in `plugin/templates/docs/` — added FDD, platform `architecture.md`, ADR, events plan, research, design-system (root `DESIGN.md`), per-FRD work-orders `README`, and the owner-channel change-request card (joining PRD/FRD/blueprint/work-order), indexed by a `README.md` that also states the policy. Each doc-generating skill POINTS at its template (the template is the single structural contract; skills don't re-derive sections). A shipped, conservative **doc-lint** (`.pandacorp/doc-lint.sh`, run from `verify.sh`) checks required frontmatter + that the `REQ→AC→WO` stable-ID spine resolves (no `docs/` ⇒ vacuous pass). The owner's (b) per-document `template_version` stamp and (c) structural migration engine were **deliberately NOT built**: provenance already lives at project grain (`status.yaml` `created_with`/`overlay_version`), a third axis re-creates the state-fracture the pipeline audit flagged, and retrofitting an LLM-generated doc is done by REGENERATION (the agent that wrote it re-emits it from the still-true upstream), not a structural migrator whose only safe surface is low-value boilerplate.
**Why:** Owner-asked; decided by a 10-agent research + red-team workflow (verdict do-reduced, high confidence, red team unanimous reduce). Prior art validates (a) strongly and warns hard on (b)/(c) for this context: copier/cruft are fleet-scale tools with deterministic regeneration; the AI-spec tools (spec-kit/Kiro/Tessl) chose regenerate-or-flag, never auto-migrate. In-repo ground-truth killed (b)/(c): 1 project in the portfolio, the templates' entire git history additive (0 breaking bumps), 0 migration events. The doc-lint — the highest-leverage move — was the one piece the owner's proposal omitted, and `verify.sh` confirmed no doc checks existed.
**Impact:** `plugin/templates/docs/*` (8 new templates + README), `plugin/templates/shared/.pandacorp/doc-lint.sh` (new), `plugin/templates/stack-a-nextjs/verify.sh` (lint call), `plugin/skills/{spec,blueprint,design,work-orders,change,bug}/SKILL.md`, `factory/standards/structure.md` (Templates note), `factory/decisions/registry.yaml` (DR-077), `plugin/.claude-plugin/plugin.json` v8.38.0 (MINOR), `plugin/templates/OVERLAY_VERSION` 8.36.1→8.37.0 (shared changed). Refines DR-049 (structure) + DR-048 (upgrade) + DR-059 (verbatim propagation). **Note:** DR-076 was concurrently claimed by the in-flight proposal 15 (gate-template fidelity) → this took **DR-077**. **Deferred:** the MC Manual narrative (DR-046) — MC is mid-re-anchor. Pending: commit + `claude plugin update`.

## 2026-06-21 — Change-queue readiness gate: `status: draft | ready` (DR-069 amendment) — plugin v8.37.0
**What:** The change queue (DR-069) gains a **readiness gate** so the owner can park half-formed ideas in `.pandacorp/inbox/changes/` for visibility **without the build acting on them**. The `status` field becomes `draft | ready | done`: **`ready`** = complete enough to action → the build drains+builds it; **`draft`** = captured but the owner is still working out the details / it depends on something undone / it needs a design pass / it is infra-deployment the build doesn't implement → **the build SKIPS it untouched**; **`done`** = built, set by the build with the landing commit. **The supervisor's drain takes ONLY `ready` and skips `draft`.** The owner promotes a draft with a single frontmatter edit (`draft → ready`). `/pandacorp:change` defaults a clear, actionable request to `ready`; "just note it" → `draft`.
**Why:** Owner-driven, verbatim: *"que el implement solamente tome las ideas que ya están listas, las que están draft no, porque todavía las estamos trabajando."* The owner had four pending MC items — two cooked (Prompt-2 observability consumer, Manual narrative sync), two still being shaped (a changes/decisions view in MC, the Party rework) — and needed to queue all four but build only the cooked ones. The pre-existing queue had a single `pending` status with no hold switch, so any queued item was build-eligible. This separates "I'm still thinking" from "go build it."
**Impact:** `plugin/skills/change/SKILL.md` (the `status: draft|ready` field + the ready-vs-draft guidance + the only-`ready`-is-built rule), `plugin/skills/implement/SKILL.md` §step-3 drain (take only `ready`, skip `draft`), `factory/standards/build-orchestration.md` §8 (the readiness-gate paragraph + the consumer takes only `ready`), `factory/decisions/registry.yaml` (DR-069 amended — clause 6 + the enum + the nota), `plugin/.claude-plugin/plugin.json` v8.37.0 (MINOR — new queue capability). **No `OVERLAY_VERSION` change** (skills + a standard only — no overlay/template file changed). **Deferred:** the MC Manual narrative (DR-046) — folded into the queued "Manual narrative sync" change item. Pending: commit + `claude plugin update`.

## 2026-06-21 — App shell as a captured foundation + a Shell-Presence Gate that verifies fidelity-to-prototype (DR-075) — plugin v8.36.0, OVERLAY 8.36.0
**What:** The two highest-leverage gaps left after DR-074, both factory-level, both behind "Mission Control shipped with NO global navigation menu and passed 112/112 VERIFIED GREEN." **(B — structural)** A whole-app prototype's **persistent shell** (topbar/primary nav/footer/the layout frame every screen mounts into) belongs to no single FRD, so the per-FRD shard (DR-056, "only that FRD's screens, never the whole app") silently drops it. Fix: the shell is captured as a **foundation work order** — NOT a new FRD (a design-emitted `frd-NN-app-shell` would be an orphan in the `REQ-NN-MMM→WO` spine and the engine has no "build this FRD between foundation and surfaces" primitive; the existing foundation-completeness gate already enforces "no surface until the shell is green" for free, with zero engine change). Captured in BOTH the greenfield path (`design` new **Step 8a** + `designer`) AND the brownfield path (`adopt` step 6 — *where MC actually lost it*, since MC was adopted): register `AppShell`/`Nav` in `components.md` (`artifacts` include `app/layout.tsx`) + record the prototype's nav contract; `blueprint` schedules it in the existing foundation wave (DR-057). **(A — enforcement)** The visual gate (`toHaveScreenshot`) proves *consistency* (matches its own committed baseline), not *fidelity* to the prototype — a menu-less build blessed menu-less baselines and passed green. Fix: a shipped, deterministic, fail-closed **Shell-Presence Gate** — a VERBATIM `e2e/shell.spec.ts` (joins the DR-059/074 byte-diffed conformance set → six e2e files; `verify.sh` gains a fail-closed `test:shell` shim) that asserts the app against the **prototype-anchored** nav contract `e2e/shell.ts` (per-project seed, never byte-diffed; author-declared at design time from the prototype, NOT derived from the app's routes — which would just move the consistency-not-fidelity trap up a level). It iterates `SURFACES` minus author-declared `SHELL_EXEMPT` (**not `BLESSED`** — the MC failure is a route that shipped *blessed* without the shell), settle-first like `_responsive-helper.ts` (abort live transport → `domcontentloaded` → `fonts.ready` → `<main>` visible → web-first auto-retry, DR-071), and per route asserts the shell landmark is VISIBLE, every top-level destination is a VISIBLE in-shell link to its correct path, each destination 2xx-resolves, and on mobile (via `_target.ts`) the nav is reachable (visible or via the author-declared `data-nav-toggle`). Empty contract (no shell — single-screen tool/landing/API) ⇒ vacuous pass. The `reviewer` gets ONE advisory whole-app sentence (the block is the deterministic gate; shell *resemblance* — placement/order/active-state — is a punch-list nit, DR-072 preserved). **Conservative retrofit:** `upgrade` adds `shell.spec.ts` to the byte-diffed set + seeds `shell.ts` **EMPTY** (never a filled contract — a filled nav on an app with no shell red-locks all commits; the real contract is filled in the same change that builds the shell, e.g. MC's re-anchor).
**Why:** Owner-found (continuation of `mc-design-fidelity-failure`): MC's prototype is a SPA with a persistent topbar (Inicio·Tablero·Portfolio·Documentación) the build never constructed — `layout.tsx` mounts only GuildBar+ProposalsBadge+children. The owner sharpened the diagnosis: MC was **adopted** (brownfield, `/pandacorp:adopt`), and adopt's shard had no shell-capture step — so the chrome was dropped at adopt time, not just design time. Red team (3 adversarial opus agents) found v1 over-engineered the same way DR-074-v1 was: (1) shell-as-FRD was the wrong unit → a foundation WO (cheaper AND better-enforced, kills the spine collision + needs no engine change); (2) the A2 semantic whole-app blocking gate was redundant with A1 and re-opened the DR-072 churn → demoted to one advisory reviewer sentence; (3) the nav contract must be PROTOTYPE-anchored, proven against MC's own data (8 SURFACES but 6 nav tabs — `workspace`/`configuration` are routes, not top-level nav; deriving from routes false-reds AND re-creates the consistency trap); (4) iterate `SURFACES` not `BLESSED` (gating on blessed inherits the exact MC blind spot — "the whole ballgame"); (5) A1 must assert visible/in-shell/href-correct/2xx + settle-first or it false-negatives a dead nav and false-reds a hydrating one; (6) Piece C (responsive-shell + prototype-covers-target) was scope creep DR-074 deliberately cut → dropped (the shell rides the shipped responsive gate; only the mobile-nav-reachability check, which the responsive gate does not do, lives inside A1).
**Impact:** `plugin/templates/stack-a-nextjs/e2e/{shell.spec.ts,shell.ts}` (new) + `e2e/playwright.config.ts`, `plugin/templates/stack-a-nextjs/{verify.sh,STACK.md}`, `plugin/skills/{design,blueprint,upgrade,adopt}/SKILL.md`, `plugin/agents/{designer,reviewer}.md`, `factory/standards/design.md` §5b + §9 (wiring) + `quality.md` (gate) + `build-orchestration.md` §3 (foundation names the shell) + §5 (the gate), `factory/decisions/registry.yaml` (DR-075), `plugin/.claude-plugin/plugin.json` v8.36.0 (MINOR — new capability), `plugin/templates/OVERLAY_VERSION` 8.35.0→8.36.0 (templates changed) → projects get the gate on `/upgrade` (back-filled EMPTY `shell.ts`; MC's `/implement`/re-anchor preflight does it). Refines DR-054/055/056/057/072/074. **Deferred:** the MC Manual narrative (DR-046, concepts/el-pipeline + estandares-y-reglas). **Next (separate, not this DR):** re-anchor MC under the new gate — build the missing shell (responsive) + reconcile. Proposal: `docs/proposals/14-fidelity-gate-and-app-shell.md`. Pending: commit + `claude plugin update`.

## 2026-06-21 — Platform target as a tracked field + a shipped, smart responsive verification gate (DR-074) — plugin v8.35.0, OVERLAY 8.35.0
**What:** The owner-stated principle — "the target platform (desktop / mobile / both) must be decided when the app is DEFINED and flow into the verification gates" — implemented as the MINIMAL, robust v2: a tracked `target_platforms` field + a SHIPPED, smart, fail-closed Responsive Gate, NOT per-stage prose ceremony. **(1) The gate ships as VERBATIM stack templates (the real fix).** `plugin/templates/stack-a-nextjs/e2e/` now carries `_responsive-helper.ts` (the `assertResponsive` checks), `responsive.spec.ts`, generalized `smoke.spec.ts`/`visual.spec.ts`, and `playwright.config.ts` — installed by `blueprint`, conformance-checked (byte-diff/overwrite-on-drift) by `upgrade`, exactly the DR-059 mechanism that already works for `verify.sh`/`biome.json`/`knip.json`. This kills the per-project-lenient-authoring root cause (the specs lived in NO template — that is why MC's gate was lenient) AND gives retrofit for free. **(2) The gate is SMART, not naïve.** At the mobile viewport, per scroll-root: RED on `scrollWidth > clientWidth + 1` (sub-pixel only) UNLESS author-marked `data-scroll-x="intentional"` (the escape hatch for legit kanban/DAG/wide-table scroll-x — broken-vs-intentional is DECLARED, never a heuristic); PLUS silent off-canvas clip (`overflow-x:hidden|clip` while wider — what MC actually shipped), tap targets (axe `target-size`, SC 2.5.8 / 24px), and `<main>` not occluded by a fixed bar (WCAG 2.4.11). Settles first (mobile viewport → block the live transport → `domcontentloaded` → `fonts.ready` → `<main>` visible) to kill flake. **(3) Responsive = enforced default, no per-breakpoint mocks** (responsiveness from the fluid design system + the gate; one mock per FRD). **(4) One machine field** `target_platforms ∈ {desktop|mobile|responsive}` in `.pandacorp/status.yaml`, read ONLY by the gate (`e2e/_target.ts`) to choose which widths to assert; `spec`'s PRD records it as a one-line product decision; desktop-only/API/scraper = a vacuous pass. **(5) Conservative retrofit:** `upgrade` back-fills an existing project to `desktop`, `adopt` sets `desktop` for brownfield.
**Why:** MC verified at 390px overflows on every page (the GuildBar, the kanban, the portfolio; the workspace has no mobile baseline at all) yet shipped 112/112 VERIFIED GREEN — because the smoke gate only checks "renders clean" and the visual gate only checks "matches its OWN committed baseline" (even a broken, overflowing baseline). Red team (3 adversarial opus agents) unanimous: the failure is NON-ENFORCEMENT, not a missing field (the rule already existed in `styling-and-ui.md` + `design/SKILL.md` and MC shipped non-responsive anyway), ~80% of the value is in ONE stage (a gate that actually ships), and the proposed naïve `scrollWidth<=width` gate was both unreliable (false-reds MC's legit scroll-x kanbans, which implementers would "fix" with `overflow:hidden` — creating clip bugs) and non-shipping. A rating pass added 3 must-fixes — all applied: (a) `routes.ts`/`_target.ts` EXCLUDED from the byte-diff/conformance set (per-project — byte-diffing the surface manifest clobbers it = data loss); (b) the retrofit back-fills `target_platforms: desktop` NOT `responsive` (an existing non-responsive project would otherwise red-lock all commits on the new mobile gate); (c) the gate READS `target_platforms` to choose the asserted widths.
**Impact:** `plugin/templates/stack-a-nextjs/e2e/{_responsive-helper,responsive.spec,smoke.spec,visual.spec,routes,_target}.ts` + `e2e/playwright.config.ts` (new), `plugin/templates/stack-a-nextjs/{verify.sh,STACK.md}` (the `test:responsive` shim + the Responsive Gate section), `plugin/templates/shared/.pandacorp/status.yaml.tpl` (`target_platforms: responsive` default), `plugin/skills/{spec,blueprint,upgrade,adopt}/SKILL.md`, `factory/standards/design.md` §4b (target platform + responsive gate, + the wiring table), `factory/standards/quality.md` (the gate in the gates list + wiring the previously-advisory axe target-size 2.5.8 into the gate), `factory/standards/build-orchestration.md` §5 (per-FRD + close-out verification), `factory/decisions/registry.yaml` (DR-074), `plugin/.claude-plugin/plugin.json` v8.35.0 (MINOR — new capability), `plugin/templates/OVERLAY_VERSION` 8.34.0→8.35.0 (templates changed) → projects get the gate on `/upgrade` (back-filled `desktop`; MC's `/implement` preflight does it). Refines DR-055/056/059/071. **Deferred:** the MC Manual narrative (DR-046, concepts/el-pipeline + estandares-y-reglas). Pending: commit + `claude plugin update` (the supervisor does both).

## 2026-06-21 — Adaptive repair (patch-in-place before rebuild) + adaptive model escalation (DR-073) — plugin v8.34.0, OVERLAY 8.34.0
**What:** Two engine changes that make a localized gate reject CONVERGE cheaply instead of churning, and put the right model on the right work order. **(1) Patch-in-place before rebuild.** When the FRD gate rejects a SPECIFIC work order for a localized CORRECTION fault, the build is typically ~correct except a bounded fault — so the engine now PATCHES it in place BEFORE reverting, and revert-and-rebuild (DR-070) becomes the *fallback*. The reviewer no longer reverts on a localized reject: it leaves the WO `IN_REVIEW`, keeps the non-progress cap, and returns **`findings: [{ wo, finding (file:line), failingTest (a RED-proven test), files }]`**. The engine runs `attemptPatch` (opus, `xhigh`): fix ONLY the named finding on the EXISTING build, make the RED test pass, then **re-gate WHOLE-PROJECT** — the full FRD adversarial+integration pass AND a whole-project `knip`+`biome`+`tsc` (NOT `--since`: a dead export the patch leaves must not slip to a sibling FRD's global gate — the red-team-A fix) — committing + `VERIFIED` + `reopen_count:0` only on whole-project-clean. The patch runs SYNCHRONOUSLY inside the gate step, so a sibling never sees broken committed code (DR-070's true invariant preserved without a revert). Only if the patch can't green it whole-project does `revertAndReopen` run (set `PLANNED`, INCREMENT `reopen_count`, surgical `git checkout last_green_sha -- <files>` + `git rm`, never a hard reset). **SINGLE counter:** `reopen_count` is the only budget — the in-place patch is a sub-step of one reject cycle, NOT a second `patch_attempts` axis (the CRITICAL refinement over the proposal: it eliminates the nesting/non-termination the red team flagged). **(2) Adaptive model escalation.** `pickWorkerModel(wo)` floors at the mode's `P.worker` and escalates to opus when `difficulty: high` (HYBRID a-priori — owner decision) OR `reopen_count >= 1` (empirical — it already failed once); the patch always runs on opus. **Cost-weighted brake (red-team-B):** `maxAgents` counts agents not tokens, so `agentSpawned` is weighted by model cost (`COST`, opus≈3) — an opus escalation can't silently blow the budget; escalations are logged. **(3) HYBRID difficulty field** — the WO frontmatter carries `difficulty: low|medium|high` (default medium, backward-compatible), populated by the `work-orders` skill + read by the plan agent; a-priori only for `high` (the one case escalating before the first failure pays), with `reopen_count` as the empirical correction.
**Why:** MC Phase-2's WO-07-005 (the complex Configuración surface) needed **4 gate cycles**, each a DIFFERENT progressively-smaller finding (5 EARS → reverse cross-nav → dead-code knip → dead Back button); every reject discarded a ~99%-correct build and the fresh full rebuild re-introduced a new micro-bug. It converged only when a HUMAN recovered the good build from git and patched the one bug (a 4-line fix + a test, ~5 min vs 4 multi-agent passes). Owner: "no tiene sentido descartar todo por un 1% que falla." Revert-and-rebuild is correct only for its original purpose (protecting parallel siblings' global gate); for a localized fault it is waste that actively causes non-convergence. Separately, a complex surface got a sonnet implementer regardless of difficulty or failure history — the engine should escalate to opus when a WO is genuinely hard or has failed, without leaving the mode. Red-team-hardened (3 adversarial opus agents): the core idea is sound, v1 had a fatal whole-project-vs-focused re-gate hole (A) and an unbounded-cost/non-termination hole (B) — both fixed (whole-project re-gate; cost-weighted brake; one unified budget).
**Impact:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (`attemptPatch`, `revertAndReopen`, `pickWorkerModel`, `COST`, `findings` in `FRD_GATE_SCHEMA`, `difficulty`+`reopen_count` in `PLAN_SCHEMA` + the plan prompt, the patch-first reject handler — syntax-checked via async-wrap), `plugin/agents/reviewer.md` (report findings + a RED test, don't revert on a localized reject), `plugin/skills/work-orders/SKILL.md` (the `difficulty` rubric), `plugin/skills/implement/SKILL.md` (patch-first + escalation note), `factory/standards/build-orchestration.md` §6 (gate-reject patch-first + model selection) + §9 (single budget), `factory/decisions/registry.yaml` (DR-073), `plugin/.claude-plugin/plugin.json` v8.34.0 (MINOR — new capability), `plugin/templates/OVERLAY_VERSION` 8.33.0→8.34.0 (the engine — an overlay file — changed) → MC needs `/upgrade` (its `/implement` preflight does it). Refines DR-070 (revert becomes the fallback) + DR-072 (reopen_count is the single budget). **Deferred:** the MC Manual narrative (DR-046, concepts/el-pipeline). Pending: commit + `claude plugin update`.

## 2026-06-21 — Convergence: the split gate + a non-blocking end-of-build Visual QA pass (DR-072) — plugin v8.33.0
**What:** The build redesign that makes an overnight run FINISH (a working draft + a punch-list) instead of churning. After a deep-research workflow + forensics over the week's 7 failed runs, the root cause of the post-reset grind was clear: every surface got rejected once on **visual fidelity** and deferred to the next overnight pass (~1 net FRD/run). **The gate is now SPLIT:** **(1) CORRECTION** — renders clean, tests+types+lint, acceptance criteria, security, no duplicate primitive, **gross** structural mismatch — stays a HARD block (the no-bugs guarantee, NOT lowered). **(2) Visual-fidelity NITS** (15px-vs-16px, spacing, shade) are **ADVISORY** — appended to `.pandacorp/comms/visual-punch-list.md`, never reopen a WO. **(3) A dedicated end-of-build VISUAL QA pass** (the owner's idea), scoped to the FRDs touched that run, OUTSIDE the convergence loop: render → compare semantically to the mock/fdd/tokens → complete the punch-list → fix the cheap gaps DIRECTLY against the EXISTING design docs (no doc change) → re-verify → leave the residual for the owner. Punch-list + bounded polish, never reject-to-rebuild. **(4) Non-progress stop:** a WO reopened ≥ `MAX_REOPENS` (3) → BLOCK needs-owner. **(5) Selective `effort: xhigh`** on the gate/repair/close-out only. Plus the **3 open risks**: R3 (`repairFoundation` verifies `last_green_sha` is an ancestor before any hard reset — an orphaned SHA would have wiped verified work), R2 (the engine warns loudly if `args` arrived as a non-object — the silent unbounded-run bug), R1 (DR-070's external brake).
**Why:** The owner kept expecting a hands-off 100%-done-no-bugs app overnight — which 2026 SOTA cannot deliver (METR: ~6% success at 4h; SWE-Marathon <30%; Devin ~15-30% unattended). The honest, achievable target: a **functionally-complete gate-green working draft + a short visual punch-list** swept in the morning. Convergence is a gate-engineering problem (noisy LLM/visual judges over-reject; over-broad reviewers over-engineer; verifiable in-loop feedback is what converges) — the fix is splitting the gate, not lowering quality.
**Impact:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (split `frdGate`, the Visual QA phase, `MAX_REOPENS`, `effort: xhigh`, the R3 ancestor-guard, the R2 args warning — syntax-checked via async-wrap), `plugin/agents/reviewer.md` (fidelity advisory, gross-only blocks, reopen-cap, the Visual QA role), `factory/standards/build-orchestration.md` §9, `factory/decisions/registry.yaml` (DR-072), `plugin/.claude-plugin/plugin.json` v8.33.0 (MINOR). **Deferred:** the MC Manual narrative (DR-046, concepts/el-pipeline) + a `quality.md` cross-reference. Pending: commit + `claude plugin update`.

## 2026-06-21 — Gate harness: domcontentloaded (not networkidle) for real-time apps + block the live transport in visual (DR-071) — plugin v8.32.1
**What:** The canonical smoke/visual gate (DR-055/056) used Playwright `waitUntil: "networkidle"`, which **never settles for a page with a long-lived connection** (an open SSE/EventSource, a websocket, a long-poll) → the navigation **times out** → the gate **hangs forever on every real-time route**, so no such surface can ever be blessed. This is **why the MC Phase-2 build churned for hours with 0 gate passes** — every dashboard/observability/party/work-orders route opens a `DashboardLiveWatcher` EventSource, and the gate timed out on all of them. Fix, two parts: **(1) smoke** → `waitUntil: "domcontentloaded"` + the existing `toBeVisible("main, h1")` as the deterministic readiness signal (SSE stays live; smoke tests the real page). **(2) visual** → additionally `page.route("**/api/live**", r => r.abort())` BEFORE navigating (the screenshot must be deterministic — streaming data shifting pixels violates the existing "mocked network" precondition), then `domcontentloaded` + the readiness wait + `document.fonts.ready` before `toHaveScreenshot`. The page still renders its initial server snapshot, which is what the blessed baseline captures.
**Why:** The build's OWN log diagnosed it ("...waitUntil:networkidle never settles with an open SSE → / times out; with domcontentloaded the page renders clean, 0 errors"), but the autonomous engine fix (DR-070) addressed the budget cap + dead-code entanglement, not this root cause — so the build kept churning. This is the missing piece that lets a real-time surface actually pass the gate. Complements DR-070: DR-070 stops the overspend + sibling-poisoning, DR-071 lets the surfaces converge.
**Impact:** `plugin/templates/stack-a-nextjs/STACK.md` (smoke + visual blocks), `factory/decisions/registry.yaml` (DR-071), `plugin/.claude-plugin/plugin.json` v8.32.1 (**PATCH** — gate-config fix, no skill/engine behavior change, `OVERLAY_VERSION` unchanged). The MC instance (`mission-control/e2e/{smoke,visual}.spec.ts`) fixed in the same change (build was stopped). Refines DR-055/056. **Deferred:** MC Manual narrative (DR-046). Pending: commit + `claude plugin update`.

## 2026-06-21 — Build engine: honest fine-grained agent cap + gate-reject reverts its code (DR-070) — plugin v8.32.0, OVERLAY 8.29.0
**What:** Two engine fixes (`pandacorp-build.js`) found by supervising MC Phase-2 pass-1 live. **(1) The `maxAgents` cap was a paper guardrail.** It was checked **only between FRDs** and `agentSpawned` under-counted (baseline/plan/close-out never incremented), so a `maxAgents=40` run reached **68 agents / ~4.95M tokens** for **+1 net FRD**. Fix: count every spawn + check the ceiling via `capHit()` at the per-FRD-loop top **and the top of each build wave**; a mid-FRD hit stops at the wave boundary (built WOs left `IN_REVIEW`, resumable). The **supervisor** also enforces a reliable **external** brake (counts `agent-*.jsonl` files, `TaskStop`s past the ceiling) and treats `maxAgents` as the cumulative walk-away budget (no relaunch once reached). **(2) Rejected code poisoned siblings.** `verify.sh --since` scopes only tests; `biome`/`tsc`/`knip` are whole-project, and the wave-writer commits each surface (Option B), so a reopened/blocked WO's committed dead code reddened **every later FRD's global gate** — `frd-11`/`frd-14` blocked `error` "entangled with a sibling FRD". Fix: on reopen/block, the gate/repair agent **reverts the rejected WO's files to `last_green_sha`** (surgical `git checkout`/`git rm`, never a whole-tree reset) and commits the revert with the status change.
**Why:** Supervising the run surfaced that the owner's budget guardrail silently failed and the build degraded as it progressed (siblings poisoned). Both recur every pass if unfixed; the owner chose "fix the engine first" before relaunching MC Phase-2. Validated by reading + `node --check` on the source (CommonJS context; the workflow runtime allows the top-level `return`/`await` the ESM check rejects).
**Impact:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js`, `plugin/skills/implement/SKILL.md` (supervisor external brake), `factory/standards/build-orchestration.md` §6, `factory/decisions/registry.yaml` (DR-070), `plugin/templates/OVERLAY_VERSION` 8.28.0→8.29.0, `plugin/.claude-plugin/plugin.json` v8.32.0 (MINOR). Applied to MC (overlay 8.28→8.29) and Phase-2 relaunched with the fixed engine + external-brake supervisor. **Deferred:** MC Manual narrative (DR-046) — `mission-control/` is mid-build. Pending: commit + `claude plugin update`.

## 2026-06-20 — One owner door + a durable, classified change queue drained at safe points (DR-069) — plugin v8.31.0
**What:** A way to inject a change/feature/bug into a build **already running** (or queue it for the next), through **one command**. **(1) One door:** new **`/pandacorp:change`** — the owner describes ANY change or bug; it classifies (bug vs feature), gives it a **class of service** (Kanban: `expedite`/`standard`), and files it. `bug` + `iterate` become the **internal engines** (still direct aliases); `decide` stays separate (answering a build question). **(2) The queue:** `.pandacorp/inbox/changes/` (one file per change + README index, **in Spanish** — gitignored owner layer), unifying the old `inbox/bugs/` (folds in as `type:bug`). **(3) The safety property:** `change` is **detection-free and doc-free** — it only writes one file, never edits the build's docs and has NO build-detection logic, so a mis-detection of "is a build running?" **cannot corrupt anything** (the change waits durably until the build pulls it; there is no "if no build, edit docs directly" branch to get wrong). The only detector is `implement`'s concurrent-run guard (lease + heartbeat + TTL + fencing token), safe-when-wrong. **(4) The consumer:** the supervisor **drains + routes at each safe point** (work-conserving): `expedite` first / `standard` FIFO; autonomous-resolvable → integrate via the `iterate`/`bug` engine **at the safe point** → the FRD gate (same quality); needs-owner → `decisions.md` + notify + **defer & continue** with independent FRDs; structural/new-design → pause (`rethink_pending`) + guide the owner.
**Why:** Builds take hours/days, so "wait until it finishes to make a change" is not viable. The owner's two fears, both answered with research (Kanban classes of service; human-in-the-loop checkpoints; production agents' injection-queue-drained-at-iteration-boundaries): **(A)** "guarantee 100% it detects a running build?" → you don't need to — capture is detection-free + doc-free, so a misdetection only affects *timing*, never correctness (durable queue + fencing + DR-067 collision-proofing = safe-when-wrong); **(B)** "too many skills, I get confused" → **one door** (`/change`) routes bug/feature internally, while direct verbs stay direct (`/implement`, `/decide`) — NOT a mega-router for everything (that would hurt agility). Not an overload of `implement`: it stays an orchestrator of specialized subagents over deterministic control flow (DR-013); quality is enforced by the independent FRD gate + `verify.sh`, not trust.
**Impact:** new `plugin/skills/change/SKILL.md`; `plugin/skills/implement/SKILL.md` (drain + route at the safe point), `plugin/skills/bug/SKILL.md` (writes to the unified `changes/` as `type:bug`), `plugin/skills/iterate/SKILL.md` (the integration engine `change`/the build invoke); `factory/standards/build-orchestration.md` §8 ("The change queue"); `factory/decisions/registry.yaml` (DR-069). Plugin **v8.31.0** (MINOR — new skill). **Deferred:** Mission Control surfacing the pending `changes/` + `decisions` (in Spanish) + the Manual narrative (DR-046) — `mission-control/` is mid-build. Pending: commit + `claude plugin update`.

## 2026-06-20 — Build-lifecycle honesty: running:false on every exit + stop-the-loop (DR-068) — plugin v8.30.0
**What:** Closed the gaps the stuck-spinner incident exposed. The engine already clears state on a **normal** end (close-out writes `running:false` + a fail-safe agent "never leave a phantom running build"). Two gaps remained: **(1)** a **KILLED/stopped run never reaches** that close-out, so clearing state is the **supervisor's guaranteed LAST act on EVERY exit** (clean end, budget/health/needs-owner stop, owner stop signal, or interruption) — `running:false` + remove the build lock. A stopped build still reading `running:true` is a **lying flag**. Backstop: a stale `running:true` (heartbeat past the 10-min TTL) is **never trusted as alive** — every reader crosses it with heartbeat recency (DR-066) and reads STOPPED, and the next state-writer auto-corrects it. **(2) Stop-a-run ≠ stop-the-loop** — the supervisor relaunches the next pass by design (the overnight walk-away feature), so a lone TaskStop just spawns another pass ("I stopped it but it came back"). To halt the **whole build** the owner sets `rethink_pending: true` (or `.pandacorp/run/stop`), checked at each safe point **and before every relaunch**; the distinction is now surfaced to the owner, not implicit.
**Why:** The owner saw a stuck loader + `running: true` while the build had been **dead ~1h** (measured: 59m since any write/event), and earlier the build "came back" after he stopped it. Meta-lesson baked into the DR: the agent first claimed "the engine doesn't guarantee `running:false`" from a **grep that misfired**, then **reading** the engine (lines 441/453/457-461) showed it DOES on a normal end — *verify by reading the code, not a tool's output* (the new `verify-before-telling` rule, set the same session after repeated corrections).
**Impact:** `plugin/skills/implement/SKILL.md` ("Stop the LOOP vs stop a run" + "Guaranteed shutdown — running:false on EVERY exit"), `factory/standards/build-orchestration.md` §6 ("Build-lifecycle honesty"), `factory/decisions/registry.yaml` (DR-068). Plugin **v8.30.0** (MINOR). No engine edit (it already had the normal-end close-out + fail-safe). Pairs with DR-066 (consumer recency) + DR-067 (tree health). Pending: commit + `claude plugin update`.

## 2026-06-20 — No-stash recovery + working-tree health is a first-class supervisor signal (DR-067) — plugin v8.29.0
**What:** Hardened the build engine/supervisor so a git-tree breakage can't wedge a build for an hour again. Two corollaries of the resumable, single-writer/no-merge design (DR-050 §2) are now **explicit and enforced**: **(1) Never `git stash` to preserve in-flight work** across a kill/relaunch/stop — the build rebuilds uncommitted between-safe-point work from the frontmatter on relaunch; a stash popped later onto a moved tree **conflicts**. The only safe recovery from a dirty/conflicted tree is to **restore to `last_green_sha`**, never a stash-pop; the baseline self-heal drops stale build stashes + leftover temp `preview-wo*` pages on startup. **(2) The supervisor watches the tree's git health as a first-class signal** — the Monitor runs `git status --porcelain` each tick; any `UU`/unmerged path or `<<<<<<<` marker is a **broken tree**, emits an alarm, and routes to the bounded auto-repair (restore to last green). This closes the gap DR-066 left: DR-066 made *liveness* honest, but **a tree can be broken while perfectly alive** — a monitor blind to a broken tree is the same failure class as one blind to liveness.
**Why:** The MC Phase-2 build went **off-script**: its orchestrator improvised `git stash` when it killed/relaunched runs (the skill never told it to). A later apply of a stale `frd02-lacampana` stash onto an already-`VERIFIED` FRD-02 left `<<<<<<<` markers in `Button.tsx` + `CampaignPipeline` + docs → 130 gate errors → the build wedged **~1h** while the supervisor — blind to `git status` — reported "healthy" and even did a soft reset (which does NOT clear unmerged paths). Also explains the **stash pile-up** (one per kill/stop, never cleaned) and the **half-written files** (stop mid-pass). Owner's ask: *"make sure this never happens again; the supervisor and subagents should detect and resolve problems themselves."*
**Impact:** `plugin/skills/implement/SKILL.md` (Rules: no-stash; baseline self-heal restores a dirty/conflicted tree + drops stale stashes/preview pages; Monitor watches `git status`; React restores a broken tree to last green), `factory/standards/build-orchestration.md` §6 ("Working-tree health & no-stash recovery"), `factory/decisions/registry.yaml` (DR-067). Plugin **v8.29.0** (MINOR). The MC working-tree cleanup itself is deferred — `mission-control/` is owned by the still-running Phase-2 build; the hardened engine applies on the next plugin update + relaunch (the baseline self-heal then cleans the stashes/preview cruft automatically). Pending: commit + `claude plugin update`.

## 2026-06-20 — Observability fidelity: a monitor tells the truth about its own liveness (DR-066) — plugin v8.28.0
**What:** Codified a factory-wide standard so any project with a **dashboard/monitor/status page** never presents a self-reported flag as proof of life. Three rules, both sides of the wire: **(a)** liveness = `running` **AND** fresh (`now − heartbeat < window`), never the flag alone — a frozen `running: true` with a stale timestamp is **not** live; **(b)** the UI **declares its own freshness** in three graded bands off the producer tick `T` — *en vivo* (`< 3·T`), *datos de hace X* (stamped, `3·T..hard_TTL`), *sin señal* (`≥ hard_TTL`, the producer's liveness TTL — for the build, the 10-min concurrent-run TTL); **(c)** the **producer emits a positive, time-driven heartbeat** every tick — append a heartbeat event to the stream AND advance a freshness stamp (`last_event_at` / `supervisor_heartbeat`), scheduled (not only event-driven) so a quiet-but-alive process doesn't read as dead. **Gate:** a "live" transport doesn't ship without proving (1) a real state change reflects in the UI fast — push/watch (fs-watch/SSE/websocket) for near-real-time when cheap, **≤ 30 s** worst-case polling — and (2) the *sin señal* path actually engages when the heartbeat stops.
**Why:** An audit of Mission Control's READ layer found `status.yaml` had `running: true` + a **frozen** `supervisor_heartbeat` while the build was advancing — a naïve monitor would have shown "corriendo" as proof of life. Root cause: the heartbeat was advanced only by the **event-driven** Monitor, so it froze between long quiet agents, and nothing in the consumer crossed `running` with recency. A monitor exists to be trusted exactly when something is wrong; its worst failure is a confident lie. Owner choices (2026-06-20): graded 3-band freshness; gate latency = as real-time as possible without hurting app perf / pegging the machine → push/watch when cheap, ≤30 s worst-case polling.
**Impact:** Standards `factory/standards/observability.md` (new "Liveness & freshness fidelity" section + verification bullet), `quality.md` (new "Observability-fidelity gate"), `build-orchestration.md` §9 (producer heartbeat + consumer rule + gate). Producer side: `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (engine advances `last_event_at` + `updated_at` at each safe point — sync-rollups + FRD gate; EMIT documented as the producer heartbeat), `plugin/skills/implement/SKILL.md` (supervisor appends a time-driven `SupervisorTick` heartbeat event + advances the stamp on the scheduled tick), `plugin/templates/shared/.pandacorp/status.yaml.tpl` (declares `run_started_at`/`supervisor_heartbeat`/`last_event_at` + the "never read `running` alone" rule). `factory/decisions/registry.yaml` (DR-066). Plugin **v8.28.0** (MINOR); `OVERLAY_VERSION` 8.27.0 → 8.28.0 (status.yaml.tpl + engine are injected overlay files → conformance re-syncs them). **Deferred (honest scope boundary):** the Mission Control **consumer** side (the UI applying (a)/(b) when reading `status.yaml`) — `mission-control/` is owned by the parallel Phase-2 build window, so this change ships only the standard + producer; the consumer adoption + the Manual narrative sync (DR-046) land when that window is free. Pending: commit + `claude plugin update`.

## 2026-06-20 — Five process improvements from the Mission Control dogfood (DR-063/064/065 + DR-057 extended) — plugin v8.27.0
**What:** Codified five engine/standard improvements discovered while building Mission Control — all general (they apply to every future project, not MC-specific). **(1) Phase-aware Stop gate (DR-063, +improvement #5):** the strict whole-project `verify.sh` no longer runs as the gate of *every* Stop while an incremental build is active — mid-build the tree is legitimately red between safe points, so it blocked every turn (in the building session **and** any other session parked at that `cwd` in a shared repo). The supervisor now keeps a freshness-stamped lock at `.pandacorp/run/build.lock` (touched at launch + each ~2-min heartbeat, removed at close); `verify-before-stop.sh` no-ops while it's fresh (`find -mmin -10`) and re-engages strictly when the build ends or the lock goes stale (same 10-min TTL as DR-050 §9). Enforcement during a build is owned by the engine: per-FRD (`verify.sh --since`) + the full suite at close-out. `verify.sh` stays always-strict; only the Stop-hook wrapper is phase-aware. **(2) Bidirectional functional reconciliation prototype↔FRD (DR-064, refines DR-056):** blessing an approved prototype now reconciles **behaviour**, not just the look — Group A (prototype has it, FRD lacks it → update the FRD) + Group B (FRD wants it, prototype lacks it → build it into the prototype or flag the gap), itemized and resolved before the prototype is canonical. **(3) Complete foundation before fan-out (extends DR-057):** the foundation = the UNION of every shared primitive any surface's mock references, derived from `components.md`; the engine runs a **foundation-completeness gate** before any surface fans out (refuses to start surfaces until the foundation is complete + green). **(4) Bounded auto-repair (DR-065):** for the high-confidence, recoverable, bounded class "a surface failed because a primitive it needs isn't in the foundation", the engine now **auto-resolves** (reset to last green → add the primitive → rebuild → retry, cap 2) instead of stopping to ask — escalating to the owner only on low confidence / human-judgment / after N failed auto-repairs.
**Why:** The Phase-2 Mission Control build exposed each one by suffering it: the Stop gate blocked every turn of the background build; the design re-anchor reconciled only the visual while behaviour diverged (~7 gaps each direction); the foundation was declared "ready" while incomplete (Party primitives Room/AgentSprite/StoneBridge/FlowStrip missing) so surfaces shipped flat; and the engine **detected** that root cause correctly but **stopped to ask** the owner instead of applying the fix it already knew. The owner's framing: "the implement skill should be smart enough to resolve it like you did" — autonomy without loops or burning the budget.
**Impact:** Engine `plugin/templates/shared/.claude/workflows/pandacorp-build.js` (#3 foundation-completeness gate + #4 bounded auto-repair via `missingFoundation` + `FOUNDATION_REPAIR_CAP=2`); `plugin/scripts/verify-before-stop.sh` + `plugin/skills/implement/SKILL.md` + `plugin/templates/stack-a-nextjs/verify.sh` (#1 lock); `plugin/skills/{design,adopt}/SKILL.md` + `plugin/agents/designer.md` (#2); standards `factory/standards/{quality.md,build-orchestration.md,design.md}`; `factory/decisions/registry.yaml` (DR-063/064/065 new + DR-057 extended). Plugin **v8.27.0** (MINOR), `OVERLAY_VERSION` 8.23.0 → 8.27.0 (the `verify.sh` template comment is an injected-file change → conformance re-syncs it). #1's hook is plugin-scoped, so it needs no `upgrade` change (a deliberate decision). Owner choices (2026-06-20): Stop gate = full no-op during an active build; auto-repair cap = 2. Pending: commit + `claude plugin update`.

## 2026-06-20 — DR-046 prose discipline gets an enforcement hook — plugin v8.26.0
**What:** Added a non-blocking `PreToolUse` (Write|Edit) reminder hook (`plugin/scripts/remind-manual-sync.sh`) that makes DR-046's *prose* half reliable. DR-046 already kept the Manual's **Reference** drift-proof by derivation, but the hand-authored **narrative** (Tutorial/Guides/Concepts) relied on the agent remembering — and most factory changes happen in **free conversation** or in `/memory`/`/learn`, not through a skill. The hook fires whenever a conversation edits the **operable surface** (`plugin/skills/`, `plugin/agents/`, `factory/standards/`, `factory/decisions/registry.yaml`, `factory/constitution.md`) and injects a reminder to update the matching `mission-control/content/manual/` page in the **same change** — clarifying that the Reference catalogs auto-derive (don't hand-copy) and only the narrative needs the manual touch. Scoped to the factory repo (it never fires in a product project); independent of cwd and of any active skill. NEVER blocks (exit 0).
**Why:** The owner asked how to *guarantee* the Manual always reflects the factory — Mission Control being the navigable face of Pandacorp's know-how, so anyone can open it and understand the flow, skills and decisions. The derived Reference was already solved; the gap was the narrative. A hook (the same mechanism as the write-gate and `verify-before-stop`) closes it without any new skill or `iterate`/`implement` ceremony — the docs are plain markdown edited in the same conversation. Owner decision (2026-06-20): **reminder-first** while Mission Control's own build is mid-flight (55/78 WOs — a hard block would fight the build's commits), **harden to a hard-blocking Stop variant** once that build finishes.
**Impact:** `plugin/scripts/remind-manual-sync.sh` (new), `plugin/hooks/hooks.json`, `plugin/.claude-plugin/plugin.json` (v8.26.0), `factory/decisions/registry.yaml` (DR-046 nota). Manual updated in the same change: `mission-control/content/manual/concepts/hooks-gates-seguridad.md`. Enforces DR-046 (no new DR). Pending: commit + `claude plugin update` (the hook activates on session restart); later — the hard-block Stop variant.

## 2026-06-19 — "One cohesive application" is a factory standard (DR-062) — plugin v8.25.0
**What:** Made cross-surface visual cohesion an explicit, enforced standard after the owner reviewed the Mission Control prototype and found surfaces that felt like *different apps*: the Documentation page had a bespoke "Códice del gremio" header in a different style than other sections' titles, and Inicio/Tablero/Portfolio had no page title while other pages did. New `factory/standards/design.md` **§7**: standardize the **framing patterns** across every surface (beyond component reuse, DR-057) — ONE page-title block with the **H1 equal to its nav-menu label** (extra context in a subtitle, never a different title — the *you-are-here* principle), ONE section-header / tab / chip / panel / empty-state language; a surface inventing its own variant of an existing pattern is a **cohesion defect**; deviations (an immersive view) are justified, not silent. These framing patterns are first-class entries in `docs/design/components.md`, and the **`reviewer`'s runtime/visual lens now checks cross-surface consistency** (rejects a screen that looks like a different app from its siblings). Resolved the owner's menu-vs-title question: **align them** (H1 = nav label + subtitle). Applied to the MC prototype (added page titles, folded the Códice header into the standard `pageHead`, unified section-headers/rail-labels via shared helpers, **renamed "Manual" → "Documentación"**).
**Why:** Reusing components (DR-057) isn't enough — if each surface frames itself differently (titles, headers, tabs), the app still feels like a bag of apps. The owner asked to *recalcar* this in the design skill so generated apps feel like one product.
**Impact:** `factory/standards/design.md` §7 (+ wiring row), `plugin/skills/design/SKILL.md`, `plugin/agents/designer.md`, `plugin/agents/reviewer.md`, `factory/decisions/registry.yaml` (DR-062). MC prototype standardized (`docs/design/prototype/index-grupo-b.html`). Plugin **v8.25.0** (MINOR; no `OVERLAY_VERSION` change — design-time guidance). Builds on DR-057.

## 2026-06-19 — Canonical gate-config bugs fixed: bash-3.2 portability + biome machinery/docs exclusion (plugin v8.24.1)
**What:** Installing the DR-059 canonical gate into Mission Control (the first real use) surfaced two template bugs that would break **every** project's gate. (1) `plugin/templates/stack-a-nextjs/verify.sh` used `shopt -s inherit_errexit`, a **bash 4.4+** option — on macOS' default **bash 3.2** the gate aborted at startup ("invalid shell option name"). Made it portable: `shopt -s inherit_errexit 2>/dev/null || true` (no-op on old bash). (2) `plugin/templates/stack-a-nextjs/biome.json` had no path scope, so Biome linted the **machinery** (`.claude/workflows/pandacorp-build.js` — a Workflow script with top-level `return`/`await`, not product code) and the **design mocks/prototype** under `docs/`. Scoped it: `files.includes: ["**", "!.claude/**", "!docs/**", "!public/**"]`. Both are config-only PATCH fixes; no rule semantics changed, so `OVERLAY_VERSION` is unchanged.
**Why:** The canonical gate must be **runnable** on the owner's machine and lint only product code — the MC dry-run proved neither held. Found because MC's Stop gate (`verify.sh`) failed loudly the moment the canonical config was installed.
**Impact:** `plugin/templates/stack-a-nextjs/{verify.sh,biome.json}`, `plugin/.claude-plugin/plugin.json` (v8.24.1). Refines DR-059 (no new DR). MC keeps its lenient gate until Phase 2 (see `mission-control/docs/decision-log.md`).

## 2026-06-19 — Demo-only prototype controls are a marked, factory-wide convention (DR-061) — plugin v8.24.0
**What:** Made the "this is a demo control, not real product behaviour" marking a **factory standard**, after the owner noticed the Mission Control Party prototype's effort picker + Encender/Reiniciar buttons read as if the dashboard could *control* the factory (MC is read-only; the build is launched by `/pandacorp:implement`). New `factory/standards/design.md` **§6**: any affordance a prototype adds purely to **preview states** (mode/effort pickers, play/pause, reset, state togglers) that won't exist in the real (read-only or skill/CI-driven) app MUST be wrapped in a **dashed-border block + a small uppercase `DEMO` tag + a one-line note of how the real thing works**; any value the real app will surface (e.g. the effort a build ran with) goes as **read-only data in a real UI surface**, not only in the demo block; the factory-off/idle state is **derived from real state**, not a button. Canonical CSS/HTML pattern included; the design skill + `designer` agent now reference it. Applied to the Mission Control prototype itself (the SOLO DEMO block + effort in the Misión bar).
**Why:** A consistent visual contract so the owner (and anyone reading a mockup) never mistakes a state-preview affordance for real behaviour — recurring because every navigable prototype tends to add such controls.
**Impact:** `factory/standards/design.md` §6 (+ wiring row), `plugin/skills/design/SKILL.md`, `plugin/agents/designer.md`, `factory/decisions/registry.yaml` (DR-061). Prototype: `mission-control/prototype/party-proposal.html` + its spec. Plugin **v8.24.0** (MINOR; no `OVERLAY_VERSION` change — design-time guidance, not an injected project file).

## 2026-06-19 — Verification pass: made the DR-056/057/059/060 fixes REAL (5 blockers + cross-feature review + Option-B commit) — plugin v8.23.0
**What:** A red-team audit + web research (before trusting the process / MC Phase 2) found the recent DRs were largely **declared but not executable**; fixed all of it. **Engine (DR-057/060):** the planner now emits each WO's `artifacts`+`foundation` (the disjoint filter had no data); a **real regex glob matcher** replaces the crude prefix-match (11/11 unit tests); **foundation-first is engine-enforced** (foundation WOs occupy wave 0 alone); **Option-B single-writer commit** (workers never call git — one serialized writer commits each wave; NOT worktrees — see below); Status Note now carries decisions/assumptions. **Blockers:** the visual gate's **baseline-blessing flow** (a missing baseline on a new route is blessed by the reviewer after the VLM judge confirms the mock, NOT a RED dead-stop); `verify.sh --since <sha>` actually scopes vitest (`--changed`); **`docs/design/components.md` is now produced + existence-gated** in design/adopt (the reuse mechanism was inert); the **conformance check covers the toolchain** (knip/madge/playwright deps + test:smoke/visual scripts + strict tsconfig), so a cold-start project isn't RED on a missing tool. **Architecture (P0):** a **cross-feature integration review** at close-out — traces data flow across feature seams + verifies producer/consumer `docs/api/<wo>.md` contracts agree (the dominant parallel-build failure the per-FRD gate can't see). **Worktree decision (reconciled honestly):** rejected git-worktree-per-agent for our case — Claude Code's own *agent-teams* docs prescribe partition-by-files (not worktrees) for a coordinated engine; with disjoint artifacts the isolation is already achieved, and worktrees cost a per-tree node_modules + cold Next build (a symlinked node_modules breaks HMR) and end in a merge (CoAgent: textual merge ≠ semantic safety). Option-B (single-threaded writes, Cognition) is cheaper + safer.
**Why:** The owner asked to GUARANTEE the process won't fail/rework before building more, and to verify (not trust) — including reconciling a past "worktrees won't work" with the audit's "worktrees are best practice" (both true, different contexts). Verification caught 5 build-blockers that would have dead-stopped a real run.
**Impact:** `plugin/templates/shared/.claude/workflows/pandacorp-build.js`, `plugin/templates/stack-a-nextjs/{verify.sh,STACK.md}`, `plugin/agents/{reviewer,implementer,designer}.md`, `plugin/skills/{design,adopt,upgrade}/SKILL.md`, `factory/standards/build-orchestration.md` §2-3. Refines DR-056/057/059/060 (no new DR). Plugin **v8.23.0**, `OVERLAY_VERSION` 8.22.0 → 8.23.0. Next: a **controlled dry-run** (throwaway 2-FRD web project, watched) = the empirical proof before MC Phase 2.

## 2026-06-19 — Process audit fixes: gate-config conformance (DR-059) + engine can't collide parallel WOs (DR-060)
**What:** An exhaustive 3-front process audit (before continuing Mission Control) found two systemic holes; both fixed. **DR-059 (gate-config conformance):** the meta-root-cause — standards were written in prose + a STACK example, but a project's REAL `verify.sh`/`biome.json` never wired them, so the smoke/visual gates (DR-055/056), `knip`, the Biome domains (react/next/test) + a11y group, and complexity=error were all **silently OFF** and nothing checked. Fix (the gate-config analogue of DR-051): the stack ships **canonical `biome.json` + `verify.sh` + `knip.json`** (`plugin/templates/stack-a-nextjs/`) installed **verbatim** by blueprint + upgrade, MAXIMUM fail-closed (`biome check --error-on-warnings`, complexity=error, domains+a11y on, knip + smoke + visual all fail-closed); **`/pandacorp:upgrade` runs a conformance check** that regenerates/fails when a project's gate config drifts. **DR-060 (engine coordination):** the duplicated-banner bug's mechanism, generalized — the `## Status Note` is post-hoc (can't coordinate intra-wave), the disjoint-artifacts rule was unenforced, `docs/api.md` was a shared raced file, and WO state wasn't atomic with its commit. Fix: each WO declares `artifacts: [globs]` and the **engine serializes wave-parallel WOs whose artifacts overlap** (`pickDisjointWave`); per-WO contract `docs/api/<wo-id>.md` replaces the shared file; the implementer/backend reads its deps' Status Notes before coding; the WO commits code+frontmatter+note in **one atomic commit** with index.lock retry.
**Why:** Owner asked for an exhaustive review of the whole process before building more, to avoid building Phase 2 on broken foundations. The audit confirmed: MC's verify.sh was biome+tsc+vitest only (so DR-055/056 + ~14 rules unenforced); the engine could co-schedule colliding WOs (the banner bug, generalized). Owner chose MAXIMUM fail-closed.
**Impact:** New `plugin/templates/stack-a-nextjs/{biome.json,verify.sh,knip.json}`; `STACK.md`, `plugin/skills/{blueprint,upgrade}/SKILL.md` (install verbatim + conformance), `factory/standards/quality.md` (DR-059). Engine `pandacorp-build.js` (artifacts/disjoint selector + per-WO api + dep-note + atomicity), `factory/standards/build-orchestration.md` §2, `plugin/agents/{architect,backend-dev,frontend-dev}.md`, `plugin/skills/{blueprint,work-orders}/SKILL.md`, `plugin/templates/docs/{work-order,blueprint}-template.md` (DR-060). `factory/decisions/registry.yaml` (DR-059, DR-060). Plugin **v8.22.0**, `OVERLAY_VERSION` 8.21.0 → 8.22.0. Follow-up: per-agent git worktree to fully kill the commit race; MC's own gate config + engine copy get wired in Phase 2. Full audit (30+ findings, file:line) in the session.

## 2026-06-19 — Stop parallel agents duplicating components (foundation-first + component inventory) + adopt Claude Design (DR-057, DR-058)
**What:** Two paired changes after the owner spotted two near-identical warn banners in Mission Control (`PluginSyncBanner` + `OrphansBanner`) — built by two agents that never communicated, with duplicated code and slightly different layouts (triangle left vs top) and **no shared `Banner` primitive**. **DR-057 (reuse & coherence):** (1) the Build Plan schedules the shared design-system primitives as a **foundation wave FIRST**, before feature work orders fan out (the owner's "build the common things first"); (2) a living **component inventory `docs/design/components.md`** (name · purpose · path · variants), seeded by design + the foundation WO, that the **engine injects into every UI build prompt** (`reuseRef`) so "reuse → adapt → create-only-if-new" is the default; (3) the `reviewer` quality lens **rejects** a component that re-implements an existing primitive. **DR-058 (Claude Design):** for the EXPLORE path (proposing a UI from scratch) the design phase now **prefers Claude Design** — Anthropic's specialized design tool (claude.ai/design) via the `/design-sync` skill + the `DesignSync` tool — to generate a coherent system + reusable library, whose `_ds_manifest.json` IS the DR-057 inventory; for ADOPT-VISUAL it may push the extracted system up. Hand-coded HTML is the fallback; Claude Design is offered, not forced (needs the owner's claude.ai login).
**Why:** Research (deep-research, 3-0 high confidence): parallel AI agents lacking structured knowledge of the existing system reinvent components (default to shadcn/Tailwind); a machine-readable inventory (Storybook manifests, shadcn registry) measurably raises reuse. Claude Design is REAL — verified by web sources AND by the `DesignSync` tool present in this environment — and converges on the same mechanism (a coherent library + a manifest + self-checking), so it solves coherence-at-design-time and feeds reuse-at-build-time at once.
**Impact:** `factory/standards/build-orchestration.md` §3 (foundation-first + inventory + gate), `factory/standards/design.md` (Claude Design), `factory/decisions/registry.yaml` (DR-057, DR-058). Plugin (same change, **v8.21.0**, `plugin/docs/decision-log.md`): `templates/shared/.claude/workflows/pandacorp-build.js` (`reuseRef` injection), `agents/{implementer,frontend-dev,reviewer,designer}.md`, `skills/{design,blueprint,work-orders}/SKILL.md`, `templates/rules/clean-code.md` (the component-inventory rule → ships to projects). `OVERLAY_VERSION` 8.20.0 → 8.21.0. Builds on DR-049/050 (Build Plan) + DR-054 (does not override an existing approved prototype). Pending: Mission Control's two banners refactored onto a shared `Banner` primitive in Phase 2.

## 2026-06-19 — Guaranteeing 100% visual fidelity when AI agents implement: shard → ground → in-loop → two-layer gate (DR-056)
**What:** Closed the question "how do we *guarantee* an AI agent reproduces the approved HTML prototype 100% visually?" with four required mechanisms, after auditing the engine and researching the field (3 parallel web agents over Design2Code/DCGen/UI2Code^N, v0/Builder.io, Anthropic). The decisive audit finding: **the build engine passes the implementer only a one-line summary** — it never sees the FDD, mocks or tokens; the design reaches it only if it reads fixed paths that were **empty for all ~17 UI FRDs**. DR-056: (1) **Shard** — the design phase splits the approved whole-app prototype into ONE self-contained mock per FRD (`docs/frds/<frd>/mocks/`); the whole-app prototype's defined home is `docs/design/prototype/`; never hand an agent the whole prototype. (2) **Ground/materialize** — the WO's `## Visual reference` is filled with the exact mock + token slice + fdd pointer (the WO body IS the agent's design context), AND the engine **injects** those refs + the in-loop directive into the build prompt. (3) **In-loop** — the builder renders→screenshots→compares-to-mock→self-corrects ≤3 cycles before IN_REVIEW. (4) **Two-layer gate** — Layer A deterministic `toHaveScreenshot` regression (hard block) + Layer B VLM mock-judge (named structural divergences, escalate-on-uncertainty, different model). Plus a **complete-extraction** rule (capture every layer: base + app-wide skin + sub-view specs). Because the reference IS HTML, the agent **translates** it (HTML→React+Tailwind+tokens), the highest-fidelity path.
**Why:** The owner spent significant time polishing the prototype and demanded a guarantee, not a hope. "Use the tokens" never sufficed because the builder never received the design. Research convergence: the dominant failure is element-omission/layout-drift, fixed by scope+ground+loop; and no single verification tool is reliable (pixel diff = "looks the same", VLM = "is the right thing") → layered gate.
**Impact:** New `factory/standards/design.md` §5–6; `factory/standards/build-orchestration.md` §5 (two-layer gate); `factory/decisions/registry.yaml` (**DR-056**). Plugin (same change, **v8.20.0**, `plugin/docs/decision-log.md`): `templates/shared/.claude/workflows/pandacorp-build.js` (`designRef` injection), `agents/{implementer,frontend-dev,reviewer}.md`, `skills/{design,adopt,work-orders}/SKILL.md`, `agents/designer.md`, `templates/docs/work-order-template.md`, `templates/stack-a-nextjs/STACK.md` (Playwright visual config + `verify.sh` Layer-A stage). `OVERLAY_VERSION` 8.19.0 → 8.20.0 (engine template changed → projects get the injection on upgrade). Builds on DR-054 + DR-055. Pending: Mission Control execution (Phase 0 re-skin → Phase 1 shard → Phase 2 re-implement).

## 2026-06-18 — Design anchor refinement: detect-then-confirm, don't ask blind (DR-054)
**What:** The DR-054 anchor flow now **scans the repo first** and **presents what it finds for the owner to confirm**, instead of asking up-front whether a design exists. `design` Step 0 and `adopt` (step 2 inventory + step 3d confirm) scan for a prototype/HTML mockups, `docs/design/`, a token/CSS system, screenshots or the live UI; if found → "encontré esto, ¿es tu referencia? ¿falta alguna?"; if nothing → ask whether it lives elsewhere (Figma); if none → EXPLORE.
**Why:** Owner's call — the factory should do the looking and let the owner validate, not ask blind. A blind question misses a prototype sitting in the repo (how Mission Control's `prototype/` got orphaned in the first place).
**Impact:** `factory/standards/design.md` §1, `factory/decisions/registry.yaml` (DR-054 default). Plugin (same change, **v8.19.1**, `plugin/docs/decision-log.md`): `skills/design/SKILL.md`, `agents/designer.md`, `skills/adopt/SKILL.md`. No overlay file touched (`OVERLAY_VERSION` stays 8.19.0).

## 2026-06-18 — Design fidelity + the Preview Smoke Gate: the approved visual is a frozen contract, and the app must render before VERIFIED (DR-054, DR-055)
**What:** Closed the two systemic holes that made Mission Control ship a UI matching neither its prototype nor a clean render. **DR-054 (design fidelity):** the design phase (`design`) and brownfield adoption (`adopt`) now **ask the owner first** whether an approved visual exists (a prototype, the live UI, an existing token/CSS system, a Figma); if yes, the `designer` takes the **ADOPT-VISUAL path** — extract it *faithfully* into `design-tokens.json` + `DESIGN.md` (+ `design-decisions.md`), stage its assets (incl. embedded iframes), **skip** the 3-direction exploration, and the owner gate becomes a fidelity check. Demoting/relaxing an approved visual is **forbidden**. The frozen contract (DESIGN.md + design-tokens.json + design-decisions.md + per-UI-FRD fdd.md + mocks/) is **mandatory and existence-checked** at the advance gate. Fidelity is enforced downstream (FRD `ui:`/`visual_source`, blueprint Build Plan cites mocks, WO `## Visual reference` + fidelity AC, implementer/frontend-dev must *reproduce* the mock, reviewer verifies the rendered result). **DR-055 (Preview Smoke Gate):** for any FRD with UI routes the gate **renders each route in a real browser** (Playwright) and is **fail-closed** — console error / pageerror / failed request / blank-or-error render fails it, and a *missing* smoke harness is RED, not a skip. It rides inside `verify.sh` and the `reviewer` re-runs it as a 4th lens. New canonical standard `factory/standards/design.md`; build-orchestration §5 layer 3 flipped from opt-in/default-off to mandatory/default-on for UI.
**Why:** The owner's dogfood diagnosis was exact. MC was **adopted** with `prototype/index.html` (+ party iframes) as the agreed 100% visual target, but `adopt` had **no design step**, so the prototype was never migrated; the later `design` brief **demoted it to "functional only" and invented a cold-blue palette** because the `design` skill was hard-wired to invent 3 fresh directions with no anchor-on-approved-visual path; the frozen artifacts were never produced (code referenced a `design-tokens.json` that didn't exist); and **nothing ever opened the app in a browser** — `verify.sh` was biome+tsc+vitest, the reviewer only wrote node tests + read code, the supervisor watched liveness, and the one runtime hook ("run the e2e of critical flows") was a phantom that degraded to vitest (fail-open). So 112/112 WOs went VERIFIED while every route threw React duplicate-key errors and matched no mockup. "Bastaba con entrar una vez a la app."
**Impact:** Plugin (same change, **v8.19.0**, `plugin/docs/decision-log.md`): `skills/{design,adopt,spec,blueprint,work-orders}/SKILL.md`, `agents/{designer,implementer,frontend-dev,reviewer}.md`, `templates/docs/{frd,blueprint,work-order}-template.md`, `templates/rules/quality-and-testing.md` (definition-of-done +smoke), `templates/stack-a-nextjs/STACK.md` (Playwright smoke + fail-closed `verify.sh` stage), `OVERLAY_VERSION` 8.18.0 → 8.19.0. Factory: **new `factory/standards/design.md`** (canonical), `factory/standards/build-orchestration.md` §5, `factory/decisions/registry.yaml` (DR-054, DR-055). Pending: Mission Control remediation (Vía B) re-anchored on the prototype, under the corrected process. Mission Control's Manual surfaces DR-054/055 automatically via the derived decision-rules catalog (DR-046).

## 2026-06-18 — Dev ports allocated from a central ledger, never hashed (DR-022)
**What:** Closed the gap in the port convention: it said "the factory records [a base range] when a project is created" but **nothing recorded it** — there was no allocator or ledger, so the no-collision claim wasn't actually guaranteed. Replaced with a real mechanism: a central ledger `factory/ports.yaml` (personal, **gitignored** — it tracks the owner's local projects, like the portfolio) is the single source of truth. `/pandacorp:scaffold` reserves the next free **10-wide block from base 4000**, records `slug → base` and writes `dev_port_base` into the project's `.pandacorp/status.yaml`; `/pandacorp:blueprint` materializes the app port (`base+0`) into `.claude/launch.json` (the harness preview tool's config) and the app/DB/service ports into `.env`. Offsets within a block keep the agent's build and the owner's review worktree apart (app `+0`/`+1`, Postgres `+2`/`+3`, Redis `+4`/`+5`, `+6..+9` spare). Updated **DR-022**.
**Why:** The owner builds several apps in parallel and asked for a *guarantee*, not a probability, that ports never cross. Rejected the tempting stateless option — hashing the slug into a range — because the birthday problem makes collisions real (~30% at a few dozen projects). Sequential allocation from a ledger gives zero collisions by construction and, because a project keeps its block forever, deterministic re-runs. Same philosophy as the rest of the factory (one source of truth: `registry.yaml`, the portfolio). Block width 10 (owner's choice over 100) → ~600 projects, ample offsets per project.
**Impact:** `factory/standards/infra.md` (Port convention section rewritten — canonical doc), `factory/decisions/registry.yaml` (DR-022 default), `factory/ports.yaml` (new ledger, seeded `panda-corp: 4000`), `.gitignore` (ledger ignored), `.claude/launch.json` (dogfood: panda-corp's app → 4000). Plugin side (same change, **v8.18.0**, `plugin/docs/decision-log.md`): `scaffold` (step 4c reserves), `blueprint` (step 6 materializes), `status.yaml.tpl` (+`dev_port_base`), `OVERLAY_VERSION` 8.17.0 → 8.18.0 (existing projects gain the field on auto-upgrade). Mission Control's Manual surfaces DR-022 automatically via the derived decision-rules catalog (DR-046).

## 2026-06-18 — The owner profile is a living document: bootstrap from history + continuous capture (DR-053)
**What:** Turned `factory/profile.md` from a one-time onboarding form into a **living profile** with two mechanisms. (1) **Bootstrap**: `/pandacorp:onboarding` now, before interviewing, detects the owner's past Claude Code conversations (`~/.claude/projects/*/`, archived included, deleted excluded), **asks yes/no**, and on yes mines them through a **cheap funnel** — layer 0 read distilled auto-memory, layer 1 a *mechanical* `jq` extraction of only the owner's typed turns (0 model tokens), layer 2 parallel agents pulling structured personal signal — then **presents "this is what I already know about you"** and interviews from there, never from zero. (2) **Continuous capture**: a new rule (panda-corp `CLAUDE.md` rule 9 + every product project's `.pandacorp/guide.md` rule 9) appends/updates durable personal facts (interests, hobbies, tastes, goals, assets, working style) into the profile as they surface in any conversation — read-first, deduped. Codified as **DR-053**.
**Why:** The owner wanted the factory to *know him* without re-interviewing from scratch and to keep learning him as they talk — purely for **personalization** (e.g. "I like reading manga" → `/discover` and `/recommend` lean that way). Explicitly **NOT** the engineering self-learning loop (DR-047) nor the decision log: three distinct planes (owner profile vs engineering memory vs decisions), never mixed. Designed cheap on evidence: a measured pandatrack transcript was 18 MB on disk but only ~79 KB (~0.4%) human-typed text, so the bootstrap funnels mechanically before any agent reads — all signal, a fraction of the tokens. `guide.md.tpl` already stamps `{{FACTORY_PATH}}`, so a product project already knows where the factory profile lives; sibling-project layout was already a scaffold rule.
**Impact:** `plugin/skills/onboarding/SKILL.md` (bootstrap step + living-profile note), `plugin/templates/shared/.pandacorp/guide.md.tpl` (rule 9, propagated by upgrade/adopt), `CLAUDE.md` (rule 9 for the factory itself), `factory/profile.example.md` (living-doc note), `factory/decisions/registry.yaml` (DR-053). `OVERLAY_VERSION` 8.16.0 → 8.17.0 (guide.md changed → existing projects gain rule 9 on auto-upgrade); plugin **v8.17.0** (`plugin/docs/decision-log.md`). Mission Control's Manual surfaces DR-053 automatically via the derived decision-rules catalog (DR-046); a build is running there, so it re-syncs via upgrade after.

## 2026-06-18 — Biome is the single lint+format standard (no Prettier, no ESLint) + version policy (DR-052)
**What:** Standardized on **Biome** as the one tool for both formatting and linting — **dropped Prettier and ESLint** from the default stack. Biome's formatter replaces Prettier (~97% compatible); its linter (recommended rules + react/next/test domains + the `a11y` group) replaces ESLint; Tailwind class ordering via `useSortedClasses`. Documented **escape hatch**: a minimal ESLint config running ONLY the rules Biome lacks (Testing-Library-specific query/async lint, full `eslint-plugin-next` parity) — never re-add Prettier. Also added a **version policy**: latest-stable (`@latest`) for new projects/installs; in-flight projects don't churn mid-build; older/brownfield projects install only versions **compatible with their framework major** (a Next.js 13 project doesn't get a lib requiring Next 15). Both codified as **DR-052**.
**Why:** Owner asked to standardize on Biome after the running Mission Control iterate flagged a mismatch (the plan/rules referenced ESLint plugins while the project uses Biome). Confirmed by research (Biome v2.x: 500+ rules, type-aware `noFloatingPromises` without `tsc`, domains, GritQL plugins; gaps are the deep Testing-Library rules, full `eslint-plugin-next`, and the complete `typescript-eslint` type-aware suite → the ESLint escape hatch). `next lint` was removed in Next 16, so a linter is invoked directly regardless. Version policy: owner wants latest-always for new work but compatibility-first for old projects.
**Impact:** `factory/standards/stack.md` (Biome in the stack + Version policy section), `factory/standards/quality.md` (a11y-gate → Biome `a11y` group), `factory/decisions/registry.yaml` (DR-052). Injectable rules updated to Biome rule names / CI-reviewer where Biome lacks them: `code-conventions.md` (versions + deps), `styling-and-ui.md` (`useSortedClasses`), `web-security.md` (`noDangerouslySetInnerHtml`/`noGlobalEval`), `clean-code.md` (`noExcessiveCognitiveComplexity`/`useMaxParams`/`noParameterAssign`/`noImportCycles`/`noBarrelFile`), `quality-and-testing.md` (Testing-Library = escape hatch). Stack template: `plugin/templates/stack-a-nextjs/STACK.md` (Biome setup, hard-enforcement mapped to Biome rules, verify.sh drops the ESLint fallback). `OVERLAY_VERSION` 8.15.0 → 8.16.0; plugin v8.16.0. **Mission Control not touched this turn — a build is running there; it re-syncs via upgrade after.**

## 2026-06-18 — `src/` is now MANDATORY (owner override of the earlier "optional" verdict)
**What:** All application code must live under **`src/`** whenever the stack supports it (`src/app/`, `src/components/`, `src/lib/`, …); the `@/*` alias points at `src/`. Config/tooling and non-code assets (`public/`, `content/`, `docs/`) stay at the repo root. Reversed the prior "pick one, default root-level" rule from earlier today. Updated `project-structure.md` (Source root section → mandatory), `factory/standards/structure.md`, `code-conventions.md` (`@/* → ./src/*`), and the rules README catalog.
**Why:** The owner decided `src/` should not be optional — a clean separation between real code and configuration, an uncluttered root, and a single predictable place every agent looks first. He explicitly overrode the research-based "optional" recommendation (which had been chosen to avoid putting Mission Control in violation); the trade-off he accepts is migrating MC to `src/` (done in the same push). Where a technology genuinely can't use `src/`, apply the spirit (one clear source root separated from config).
**Impact:** `plugin/templates/rules/project-structure.md` + `code-conventions.md` + `README.md`, `factory/standards/structure.md`. `OVERLAY_VERSION` 8.14.0 → 8.15.0; plugin v8.15.0 (`plugin/docs/decision-log.md`). Enforced in Mission Control by an actual `src/` move (same date). Supersedes the `src/`-is-optional note in the "expanded rule set" entry below.

## 2026-06-18 — Rule set expanded from web research: clean-code, TypeScript, accessibility + stack/security/perf deltas
**What:** Researched authoritative best practices (Google eng-practices, Clean Code, Fowler/Metz, official Next.js/React 19/TypeScript/Tailwind v4 docs, OWASP, OpenSSF, WCAG 2.2, web.dev, Testing Library) and added the curated, non-contradicting deltas to the injectable rule library. **3 new rule files:** `clean-code.md` (always — file ≤~300/≤500 lines, function ≤~50, nesting ≤4, cyclomatic ≤~10, SRP/"and"-test, SoC, DRY+rule-of-three, ≤3 params/no boolean-trap, no dead code via knip, purity/immutability, no circular deps, no barrels, JSDoc on the public surface, consistency/explicitness for AI-legibility); `typescript.md` (typescript — `import type`, `satisfies`, discriminated unions + exhaustive switch, no unsafe `as`, `as const` over enums, `readonly`); `accessibility.md` (web-ui — keyboard/focus trap, form label+aria error wiring, prefers-reduced-motion, landmarks/skip-link, WCAG 2.2 drag-alternative/focus-not-obscured/accessible-auth; absorbs the a11y section out of `styling-and-ui.md`). **Extended files:** `react.md` (React 19 `useActionState`/`useOptimistic`/`use`, React Compiler note), `nextjs.md` (caching opt-in + revalidate, granular Suspense streaming, fast Server-only metadata), `styling-and-ui.md` (Tailwind v4 `@theme` tokens, no arbitrary values, prettier CI), `web-performance.md` (long-task breakup, layout-thrash, debounce/throttle, virtualization, content-visibility, passive listeners), `web-security.md` (SSRF safeFetch, no unsanitized HTML/eval, rate-limit, supply-chain: lockfile/`npm ci`/ignore-scripts/cooldown/audit/secret-scan/pinned Actions), `code-conventions.md` (dependency mgmt: packageManager/engines/one-lockfile/justify-deps; git: small commits, no force-push shared). New `typescript` token in the manifest.
**Why:** Owner asked, before continuing the MC migration, to research and fold in additional high-value rules (clean code, scalability, readability, AI-friendliness — file-size limits, SRP/SoC, reuse) and anything else worth enforcing, with the hard constraint that nothing contradict existing rules. The biggest gaps were a clean-code/maintainability file (entirely absent), a TypeScript idiom file, and depth in a11y/security/perf.
**Decision on `src/`:** NOT mandated. Research (official Next.js docs, high confidence) is explicit that `src/` is optional and Next is unopinionated; mandating it would put Mission Control (root-level, working) in violation. Rule is "pick one source-root strategy per project, be consistent, config at repo root; default root-level" (`project-structure.md` + `structure.md`). Flagged to the owner (contrary to his initial lean) — reversible if he wants to mandate `src/`.
**Impact:** `plugin/templates/rules/` (16 files now: +clean-code, +typescript, +accessibility; 7 extended; README manifest + `typescript` token). Canonical: `factory/standards/structure.md` (source-root note). `OVERLAY_VERSION` 8.13.0 → 8.14.0; plugin v8.14.0 (`plugin/docs/decision-log.md`). Propagates to existing projects via `/pandacorp:upgrade` (DR-051). Hard-enforcement lint wiring (knip, max-lines, complexity, import/no-cycle, testing-library, jsx-a11y, no-danger) lands in the stack `verify.sh`/lint config when applied per project.

## 2026-06-18 — Tests live in `_tests/` folders, never loose beside source (file-org aligned to PandaTrack)
**What:** Made test placement **definitive** and enriched the file-organization rules to match PandaTrack's proven convention. **Tests:** unit/component tests live in a **`_tests/` folder inside the component/feature folder** — `Button/_tests/Button.test.tsx` — **never** `*.test.tsx` loose at the same level as implementation files. A component becomes "multi-file" the moment it has any scoped sibling (including a test), so it's promoted to its own folder (`Button/Button.tsx`, never `index.tsx`) with the test under `_tests/`; single-file components stay flat. Shared test infra → `src/test/`; E2E → top-level `e2e/` split by domain. **Also added** to the structure rules: the single-file-vs-multi-file component-folder convention, page-level `_`-sibling folders with scope-by-segment-first, `src/lib/` purpose-grouping with promote-on-second-file, and the smallest-scope promotion rule — all from PandaTrack's `project-structure.mdc`/`testing-strategy.mdc`.
**Why:** The previous wording ("colocated tests next to the code `*.test.ts` **or** in `_tests/`") was ambiguous and permitted loose test files at the same level as source — the exact visual noise the owner flagged in Mission Control (hard to scan the tree, tests clutter file search). PandaTrack already solved this with the `_tests/` folder convention; the owner asked to adopt its file-organization rules verbatim and enforce them.
**Impact:** `factory/standards/structure.md` (test-organization + component-folder + page-folders + lib + promotion sections; tree gains `src/test/`). Injectable rules: `plugin/templates/rules/project-structure.md` (rewritten richer) + `quality-and-testing.md` (test-placement section). Part of the uncommitted plugin v8.13.0 / OVERLAY 8.13.0 change. Retroactive cleanup of Mission Control's existing loose tests is a separate `iterate` migration (deferred).

## 2026-06-18 — Rules are injected as files (docs/rules/), propagated by upgrade, enforced in the gate (DR-051)
**What:** Built the enforcement+propagation system so factory rules actually reach and bind every project — the gap that let Mission Control ignore `core/modules` even though it was written in the embed. **Three enforcement layers + a contract:** (1) **Presence** — a project-injectable rule library lives at `plugin/templates/rules/` (13 files, the portable/operative form of `factory/standards/`, split by purpose/technology, each declaring `applies_when`: `always` | `react` | `nextjs` | `tailwind` | `web-ui` | `public-web` | `prisma` | `next-intl` | `posthog` | `sentry`). Projects carry their rules as FILES in `docs/rules/` (in `docs/`, not `.pandacorp/`, so any agent follows them with or without Pandacorp), loaded by `CLAUDE.md` via `@docs/rules/README.md` (recursive `@import`) and pointed to by `AGENTS.md` — whose old hand-condensed durable-conventions block was replaced by that pointer (kills the two-copies drift). **Selective copy by stack:** `scaffold` injects the `always` files at birth; `blueprint` adds the tech-gated files matching the approved stack (React-only project → `react.md` but not `nextjs.md`); `adopt` injects the set matching a brownfield's inferred stack. (2) **Propagation** — `upgrade` re-copies the plugin's rule files verbatim into existing projects and regenerates `docs/rules/README.md`; bumping `OVERLAY_VERSION` is the trigger (DR-048 auto-upgrade). (3) **Hard gate** — `stack-a/STACK.md` now lists the lint rules to wire into `verify.sh` (`noArrayIndexKey`, `useExhaustiveDependencies`, `noExplicitAny`, barrel-import bans, a11y) so violations FAIL, not just sit in prose. **Contract (DR-051, enforced in `learn`):** a project-facing standard change MUST, in the same change, update the matching `rules/*.md`, wire the hard-enforceable part into the stack lint, and bump `OVERLAY_VERSION`.
**Why:** Root cause of the Mission Control miss: the factory had TWO copies of the rules (canonical `factory/standards/` + a condensed `AGENTS.md.tpl` embed) with nothing syncing them, and `learn` only wrote the canonical copy → new rules never reached projects, and even present rules weren't hard-enforced. Owner's chosen model: rules as portable files in `docs/`, split by technology like PandaTrack's `.cursor/rules`, with a README manifest that doubles as the `@import` loader; copy only what the stack needs. This makes adding a rule in the future automatically integrate into all projects (existing via upgrade, new via scaffold/blueprint).
**Impact:** New `plugin/templates/rules/` (13 files + README manifest). Templates: `shared/CLAUDE.md.tpl` (+rules import), `shared/AGENTS.md.tpl` (durable block → `docs/rules/` pointer). Skills: `scaffold` (copy `always` + generate README — canonical spec), `blueprint` (copy tech-gated by stack), `upgrade` (re-sync `docs/rules/`), `adopt` (inject by inferred stack), `learn` (the propagation contract). Policy: `factory/decisions/registry.yaml` DR-051. Canonical: `factory/standards/README.md` (new section). Hard enforcement: `plugin/templates/stack-a-nextjs/STACK.md`. `OVERLAY_VERSION` 8.7.0 → 8.13.0; plugin v8.13.0 (`plugin/docs/decision-log.md`). Mission Control's own `docs/rules/` cleanup deferred by the owner (separate enforcement task).

## 2026-06-18 — Harvested engineering rules from sibling projects into the standards (PandaTrack + jobresearch-app)
**What:** Audited the in-flight rule sets of two sibling projects — PandaTrack's 37 Cursor `.mdc` rules + the two Vercel skills (`vercel-react-best-practices`, `vercel-composition-patterns`), and jobresearch-app's 6 `.mdc` rules — classified each as portable / tech-gated / project-specific, and adopted the genuinely-new, non-duplicate ones into the factory in three buckets. **Bucket A (general React/programming → `patterns.md` + `conventions.md`):** prop-drilling ≤3 levels → Context; never `index` as list `key`; don't define components inside components; derive-don't-sync (no `useState`+`useEffect` for derived state); composition over boolean-prop explosion (compound components); `useMemo`/`useCallback` only when needed; the "not a magic number" exception for Tailwind values and named-prop literals; `.env.example` kept in sync in the same change; and treat every Server Action as a public endpoint (authn/authz inside it). **Bucket B (performance → `performance.md`):** no request waterfalls (`Promise.all`, defer awaits); `React.cache()` per-request dedup; avoid barrel-file imports in hot paths; dynamic-import heavy non-critical components. (**Bucket C — Prisma/next-intl/PostHog/Sentry/design-system conventions — is tech-gated and went to the stack-a template, logged in `plugin/docs/decision-log.md` v8.12.0.**)
**Why:** Owner noticed the factory wasn't enforcing structure/quality it should (e.g. Mission Control ignoring `core/`+`modules/`, which *already* exists in `structure.md`) and asked to mine the sibling projects' working rules for what's worth standardizing. Most candidates were already covered; this captures only the additive ones. Tech-specific rules go to the stack template (the factory's natural per-stack gate), general ones to the durable standards — so React rules only land in React projects, etc. (Mission Control's actual `core/modules` cleanup was deferred by the owner — an enforcement gap, tracked separately.)
**Impact:** `factory/standards/patterns.md` (Component composition section + Server-Action-as-public-endpoint), `factory/standards/conventions.md` (magic-number exception + Environment variables), `factory/standards/performance.md` (Runtime & data-fetching patterns). Tech-gated half: `plugin/templates/stack-a-nextjs/STACK.md` (plugin v8.12.0).

## 2026-06-17 — Source of truth for build state: the work order; the FRD is a derived rollup
**What:** Codified in `build-orchestration.md` §1 + `registry.yaml` DR-050: the **work order** `implementation_status` is the atomic source of truth; an FRD's/blueprint's `implementation_status` is a **DERIVED rollup** of its work orders (`VERIFIED` iff all; else the worst non-`VERIFIED`: `BLOCKED` > `PLANNED` > `IN_PROGRESS` > `IN_REVIEW`), never an independent state. **On any FRD↔WO discrepancy, the work orders win** — the FRD field is a cache, trustworthy on its own only at `VERIFIED`. "Done" = `VERIFIED`, measured on work orders. The engine keeps the cache honest (re-derives on plan + after each gate); exact readers (Mission Control) derive from the WOs and prefer a breakdown ("7/11 verified") over a single rolled-up word.
**Why:** A stale `frd.md` (FRD-06 said `PLANNED` while its 11 WOs were `IN_REVIEW`) made even the agent misreport whether a feature was done. Needed one unambiguous rule for "what determines done", since docs and WOs can drift (a crash mid-build, an interrupted run, a manual edit).
**Impact:** `factory/standards/build-orchestration.md` (§1), `factory/decisions/registry.yaml` (DR-050). The engine that enforces it: plugin v8.10.0 (`plugin/docs/decision-log.md`).

## 2026-06-17 — The overnight brake is maxAgents (counted in the engine), not maxSpend
**What:** `build-orchestration.md` §6: the real run-stopping budget ceiling is now **`maxAgents`** (a hard cap on the subagents the engine spawns), not `maxSpend` (`budget.spent()`). `budget.spent()` under-counts the heavy subagent work and isn't enforced if the supervisor dies — an MC run hit ~6M tokens against a 2M `maxSpend` after an app restart orphaned it. `maxAgents` is counted inside the engine, so it brakes reliably and survives a dead supervisor; `maxSpend` is demoted to a secondary ceiling.
**Why:** Owner flagged that `maxSpend` could never reliably fire — the orchestrator/verifier writes little, and the engine wasn't capping the real work the subagents do. A spawn-count proxy maps directly to spend AND to the engine's own control flow, so it's both honest and enforceable.
**Impact:** `factory/standards/build-orchestration.md` (§6). Engine + skill + history: plugin v8.9.0 (`plugin/docs/decision-log.md`).

## 2026-06-17 — Build-orchestration §7 documents the supervisor's owner-facing duties (canonical)
**What:** Brought the canonical standard (`build-orchestration.md` §7, "The build supervisor") in line with the supervisor capabilities added in the plugin (v8.7.1/v8.8.0): the **heartbeat is now a VISIBLE periodic message** to the owner (every ~20–30 min via a `ScheduleWakeup` timer, not a silent check); the supervisor **announces each FRD verified** (name, what it does, route to try it, X/Y done); and it **keeps a review worktree** at `last_green` so the owner browses the latest green version (Desktop-session Preview or on-demand dev server) without touching the build. So a future agent reading the *standard* — not only the skill — understands them.
**Why:** Owner asked these be documented for any future agent. The skill is the operable detail; the standard is the canonical statement — both must carry the owner-facing duties (visibility + reviewability), since silence and "discover-it's-all-wrong-at-the-end" were the two real pain points this session.
**Impact:** `factory/standards/build-orchestration.md` (§7). Operable detail + history: `plugin/skills/implement/SKILL.md` + `plugin/docs/decision-log.md` (v8.7.1 heartbeat, v8.8.0 announce + review worktree).

## 2026-06-17 — Build speed & scale: powerful default, focused gates, trimmed cold start (plugin v8.7.0)
**What:** Owner flagged mid-run that the build was slow and the per-FRD gates re-ran the whole test suite (3700+ and growing) — not scalable. Three fixes: `powerful` is the default mode now (more parallelism); the cold start is trimmed (skip baseline `verify.sh` when `HEAD==last_green`; planner reads WO frontmatter only, not full bodies); and the per-FRD gate is **focused** — `verify.sh --since <last_green>` runs biome+tsc globally + only the vitest tests affected since the last green, with the full suite once at close-out. Standards updated: `build-orchestration.md` §5 (focused gate) + `architect.md`/DR-019 (verify.sh gains a `--since` mode).
**Why:** A gate that re-runs every test on every FRD is O(total tests) and collapses past mid-project; focused gates are O(touched). Owner-approved trade-off: an unrelated-feature regression could slip to close-out, mitigated by global tsc/biome each gate + full suite at close-out. Speed is now a first-class concern alongside the rigor we already had.
**Impact:** `factory/standards/build-orchestration.md` (§5). Plugin side (engine + skill + architect + bump 8.7.0, OVERLAY 8.7.0): `plugin/docs/decision-log.md` (same date). MC adopts it next run (engine + verify.sh `--since` copied when the current run ends).

## 2026-06-17 — Overnight test caught a cap-counting bug; engine hardened (plugin v8.5.0)
**What:** The first supervised overnight run of the build engine (on Mission Control) validated the DR-050 core (2 features fully verified, ~400 real tests added, clean consumption) and **caught a real bug the static audit missed**: `maxFrds` counted only features built/blocked, not **reopened** — so when gates reopened features, the cap never tripped and the run crept past its intended limit (the supervising agent stopped it by hand, honoring "better to stop short than burn tokens"). Fixed: the cap now counts features **processed** (built+blocked+reopened); added **`maxSpend`**, an absolute output-token ceiling (via `budget.spent()`) that works without a `+Nk` directive — the real guardrail for unattended runs; and the engine no longer rebuilds `IN_REVIEW` WOs left by an interrupted run. Detail in the plugin log.
**Why:** Validates the "supervise the first real run before walking away" discipline — a static audit (even 4 agents) couldn't catch a bug that only appears with reopens at runtime. The fixes make unattended runs safe without a human as the only token brake.
**Impact:** `factory/standards/build-orchestration.md` (§6: cap counts processed; `maxSpend` is the token guardrail). Plugin side (engine + skill + bump 8.5.0): `plugin/docs/decision-log.md` (same date). MC re-tested next run.

## 2026-06-16 — Worktrees for build parallelism: evaluated, NOT adopted
**What:** Evaluated the owner's idea of running build subagents in isolated git worktrees (`isolation:'worktree'`) for more parallelism / to dodge same-file collisions. Confirmed the harness mechanism: **no automatic merge** — a worktree's changes stay on its own branch and the orchestrator must merge them with raw git; conflicts are manual; `node_modules` is NOT shared (each worktree needs its own `pnpm install`, 30–90s on Next.js); plus open harness bugs (stale-branch reuse on id collision, worktrees forking from `main` not the caller's HEAD). **Decision: do NOT use worktrees in the build engine.** Reasons: (1) it doesn't solve the same-file case — 4 agents writing one file in 4 worktrees = a merge conflict the script can't safely auto-resolve; merging the WOs is strictly better; (2) per-worktree `pnpm install` eats the parallelism gain; (3) script-resolved merges in an unattended overnight build are exactly the silent-breakage risk to avoid; (4) the engine's intra-FRD waves over disjoint files (the new no-same-file-siblings rule) already give real parallelism. **Reserved for:** isolated snapshot-testing (1 read-only worktree on `last_green_sha`, already in the implement skill) and, as a future measured experiment, building fully-independent FRDs in parallel (one worktree per FRD) IF speed ever becomes the measured bottleneck.
**Why:** Owner asked to evaluate worktrees to finish builds faster. Honest verdict: the cost (install per worktree + manual merge + harness bugs) outweighs the benefit for an autonomous JS build, and the problem that motivated it (same-file collisions) is better solved by coarser WOs + the no-same-file rule (v8.4.0). Recorded so a future agent doesn't re-litigate it.
**Impact:** No code change — decision only. Related: `factory/standards/build-orchestration.md` §2 (the real fix), plugin v8.4.0.

## 2026-06-16 — Build orchestration §2: coarser WOs + no same-file wave-siblings (plugin v8.4.0)
**What:** Added a rule to `factory/standards/build-orchestration.md` §2: work orders that build in the same wave must not write the same file/module — parallel implementers collide. Merge (preferred) or serialize with a dependency. Found by an impartial reviewer auditing Mission Control (FRD-10: 4 WOs all creating `lib/achievements.ts`). Also pushed the WO-generating guidance coarser ("group generously — when in doubt, merge") in the `work-orders` skill + `architect`, per owner directive for future projects.
**Why:** Owner wants future projects to generate coarser, better-grouped work orders without the collision problem. Captured as a standard rule + a memory lesson (DR-047), not just an MC patch.
**Impact:** `factory/standards/build-orchestration.md` (§2). Plugin side (skill/architect + bump 8.4.0): `plugin/docs/decision-log.md` (same date).

## 2026-06-16 — Coherence audit: canonical factory docs aligned to DR-050 (plugin v8.3.0)
**What:** An exhaustive pre-overnight audit caught the old per-WO build flow still described in canonical *factory* docs (not just the plugin) and fixed it: `constitution.md` (work order = coarse slice, review per FRD — was "small chunk… reviewer rejects too-large"), `registry.yaml` DR-013 (reviewer at the FRD gate, per-FRD loop — was "reviewer at the close of each work order"), `standards/structure.md` (coarse WOs, order from the Build Plan), `standards/README.md` + `CLAUDE.md` (so a new agent discovers `build-orchestration.md`), and the supervisor is now canonical in `build-orchestration.md` §7. Also fixed the plugin agents (`reviewer`/`implementer`/`architect`) and an engine re-work bug — see the plugin log.
**Why:** The owner asked to be sure everything is documented "so any future agent understands all of this" before an overnight build. The core standard was already coherent; the drift was in the higher-authority docs (constitution/registry) an agent trusts first.
**Impact:** `factory/constitution.md`, `factory/decisions/registry.yaml` (DR-013), `factory/standards/{build-orchestration.md,structure.md,README.md}`, `CLAUDE.md`. Plugin side (agents + engine fixes + bump 8.3.0): `plugin/docs/decision-log.md` (same date). Pending PART 2: MC's v1 engine + Manual prototype still show the old flow (fixed when MC migrates).

## 2026-06-16 — Build freno: health+budget, repair before block, BLOCKED with a reason (DR-050 refined, plugin v8.2.0)
**What:** Refined how a build STOPS, after the owner reviewed the v8.1 guardrail. The build now **runs to completion** by default; it stops only by (a) nothing left, (b) the **budget ceiling** (the real token guardrail), (c) a **health breaker** (3 non-`external` blocks in a row → systemically wrong), or (d) work that **needs the owner**. `maxFrds` is demoted from a default cap of 6 to **opt-in for supervised TEST runs only** — "stop after N features" protects neither tokens nor progress (a feature can cost 10x another). Added **repair-before-block** (a failing work order or FRD gate triggers a repair pass before the engine ever blocks) and a typed **`blocked_reason`** on `BLOCKED` (`needs-owner` | `external` | `error`). Dropped ntfy (the app is poor) — notifications are macOS desktop + a phone `PushNotification`.
**Why:** The owner is about to run unattended/overnight builds and wants the build to *finish the work* rather than halt at an arbitrary count, while staying safe against runaway spend and silent stalls. Stopping by health+budget (not count) + repairing before giving up + a reason on every block expresses exactly "run to completion unless something is genuinely wrong or needs me." A future Pandacorp Mission Control mobile app is the owner's preferred notification channel (noted, not built).
**Impact:** Canonical: `factory/standards/build-orchestration.md` (§6 "How a run stops"), `factory/decisions/registry.yaml` (DR-050 refined). **Plugin v8.2.0 (MINOR)** — see `plugin/docs/decision-log.md` (same date): engine `maxFrds`→Infinity default + `attemptRepair` + health breaker + `blocked_reason` + desktop-only NOTIFY; the `implement` skill aligned; `work-order-template.md` gains `blocked_reason`; `OVERLAY_VERSION` → 8.2.0. Builds on v8.1.0 (the supervisor). Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-16 — The build supervisor: unattended runs are watched, not fired-and-forgotten (plugin v8.1.0)
**What:** Made the build **supervisor** a mandatory, canonical part of the orchestration: launching a build is never just firing the workflow — the agent that runs `implement` always mounts a live supervisor. It watches with `Monitor` (a ~2-min bash poll that costs no tokens — only an emitted event wakes it), heartbeats ~every 15 min, reacts to stalls/blocks (unstick, or stop + notify), feeds AVOIDABLE stalls into the self-learning loop (DR-047), and holds a conservative session budget ceiling. Notifications reach the macOS desktop (from the engine) and the phone via `PushNotification` (from the supervisor, when Remote Control is on).
**Why:** A v7.3 run went >1h unwatched with zero signal and the owner was left blind — the monitoring gap that triggered the whole redesign. "Run and walk away" is only safe if something is actually watching the failure signatures, not just success ("silence is not success"). Decided with the owner this session.
**Impact:** Canonical: `factory/standards/build-orchestration.md` (§7 "The build supervisor"). Operable detail in `plugin/skills/implement/SKILL.md` ("Unattended operation"). **Plugin v8.1.0** — see `plugin/docs/decision-log.md` (same date). Followed immediately by v8.2.0 (the freno refinement).

## 2026-06-16 — Document-driven build orchestration ADOPTED (DR-050, plugin v8.0.0)
**What:** Rebuilt how the factory plans/tracks/runs a build, after the Mission Control dogfood showed ~76% of the effort was re-work. New canonical standard `factory/standards/build-orchestration.md` + policy **DR-050**: build STATE lives in the YAML frontmatter of each FRD/blueprint/work-order (`status` + `implementation_status: PLANNED→IN_PROGRESS→IN_REVIEW→VERIFIED`, the engine's source of truth — it never rebuilds `VERIFIED`); WORK ORDERS are coarse (one view/capability, not atomic); the BUILD PLAN (the WO DAG) lives in each per-FRD blueprint and the engine reads it instead of re-inferring; each closed WO writes a `## Status Note` hand-off; the engine builds and reviews/tests PER FRD (cost O(FRDs) not O(WOs)), with an opt-in functional/browser test layer. Added the factory's first document templates (`plugin/templates/docs/`).
**Why:** The MC build ran ~8h / ~944 subagents for ~37 work orders with the owner blind to stalls; forensics traced it to state-not-in-data (the engine rebuilt finished WOs every relaunch), atomic WOs, per-WO review/verify and runtime dependency inference. Recovers what **PandaTrack** already did and DR-049 left behind. Owner-approved across the session (proposal 11): `IN_REVIEW` over `IMPLEMENTED`, iterate reopens WOs, per-FRD testing. The dogfood itself is the value — it exposed every gap in one day.
**Impact:** Canonical: `factory/standards/build-orchestration.md` (new), `factory/decisions/registry.yaml` (DR-050, 50 entries), `docs/proposals/11-build-orchestration-v2.md` (adopted). **Plugin v8.0.0 (MAJOR)** — `plugin/docs/decision-log.md` (same date): doc templates + skills (spec/blueprint/work-orders/iterate/new-version) + `pandacorp-build.js` rewritten to the per-FRD loop; `OVERLAY_VERSION` → 8.0.0. **Pending (part 2):** Mission Control migration (frontmatter + mark the 37 built `VERIFIED` + re-group the ~77 remaining into coarse WOs + Build Plans + relaunch), a pass over the `implement` skill body, and the Manual (DR-046). Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-16 — Feature-centric docs structure ADOPTED & implemented (DR-049, plugin v7.0.0)
**What:** The owner approved the feature-centric model (the previous entry's proposal) and it is now LIVE across the factory. Canonical standard rewritten: `factory/standards/structure.md` gains a full **"Documentation structure (`docs/`) — feature-centric"** section (the contract); `factory/standards/documentation.md` owner-doc table repointed + a **source-of-truth hierarchy** subsection added. Policy codified as **DR-049** in `registry.yaml`. The model: each FRD is a self-contained module `docs/frds/frd-NN-<slug>/` (`frd.md` + conditional `fdd.md`/`mocks/` + per-feature `blueprint.md`, large→`blueprints/` folder + `work-orders/`), under `docs/product/{prd.md,architecture.md,research.md}` and a global `docs/design/` (= the PDD); `docs/{adr,analytics/events.md,reviews,decision-log.md}` stay global. Two architecture layers (platform `product/architecture.md` vs per-FRD `blueprint.md`); PRD↔FRD siblings (feature-landscape table); work orders live under their FRD (the build walks `docs/frds/*/work-orders/` + orders by WO `Dependencies`); numeric folder-derived IDs `REQ-NN-MMM → AC-NN-MMM.K → CMP-NN-<slug>/IF-NN-<slug> → WO-NN-MMM`.
**Why:** Owner's directive to implement it fully ("modifica todo, cambia todo") after the evaluation + three rounds of refinement (no "pillars" → a `blueprints/` folder; PDD = the `design/` folder; one structure at two fill levels; extensible base skeleton; numeric IDs). Rationale + benchmark in the previous entry and `docs/proposals/10-feature-centric-doc-structure.md` (now marked ADOPTED).
**Impact:** Canonical: `factory/standards/structure.md`, `factory/standards/documentation.md`, `factory/decisions/registry.yaml` (DR-049, validated 49 entries). **Plugin v7.0.0 (MAJOR, breaking paths)** — `plugin/docs/decision-log.md` (same date): 13 skills + 7 party agents + templates (`guide.md.tpl` doc-map, `AGENTS.md.tpl`, `pandacorp-build.js` per-FRD work-order discovery) rewritten; `OVERLAY_VERSION` → 7.0.0; `upgrade` gained docs-migration step 2b; `claude plugin validate` passes. **Mission Control dogfooded**: its 18 FRDs converted to module folders + `product/prd.md` (feature-landscape table), FRD-01/05/08 content updated, cross-links repaired repo-wide, prototype CONFIG updated (DR-049 + incidental DR-048 drift), MC decision-log entry added (Manual stays in sync, DR-046). Existing projects (cotizapdf, pandatrack) migrate via `/pandacorp:upgrade`. Activation: commit + `claude plugin update pandacorp@panda-corp` + restart.

## 2026-06-16 — Feature-centric docs structure evaluated → proposal drafted (pending owner gate)
**What:** Evaluated whether to replace the factory's current *by-type* docs model (`docs/` with flat `frds/`, one global `blueprint.md`, one flat `work-orders/`) with a *by-feature* model where each FRD is a self-contained module folder (`frds/frd-NN/` carrying `frd.md` + conditional `fdd.md` + per-FRD `blueprint.md` + `mocks/` + `work-orders/`), above a thin product layer (`product/prd.md` + a global `product/architecture.md` split from per-FRD blueprints + a global design system). Benchmarked three real systems on disk: ours, **JobLeap** (`0-jobleap-company-context`, 17-FRD/3-repo, the reference the owner liked), and **PandaTrack** (deeper nesting, rejected). Wrote the full proposal in [docs/proposals/10-feature-centric-doc-structure.md](../docs/proposals/10-feature-centric-doc-structure.md). **No standard or skill changed yet** — this is a proposal pending the owner's gate.
**Why:** The owner observed (correctly) that the flat model is comfortable for small/medium MVPs but has a hard ceiling — a single global blueprint becomes a monolith every feature must edit, and growth forces a mid-project flat→nested migration. The by-feature model gives *locality of change* (a new feature = one new folder, nothing else moves), letting a product grow from MVP to corporate platform without restructuring. Key insight from the benchmark: JobLeap separates **two layers of architecture** (global `architecture.md` vs per-FRD `blueprint.md`) which we conflate — that split is why theirs scales. It applies the factory's existing "code by feature" / locality principle (`structure.md`) to `docs/`.
**Context:** Owner chose, via the evaluation, to (a) draft the formal proposal first (not touch skills yet) and (b) adopt the **full package — structure + stable-ID traceability** (`REQ→AC→CMP/IF→WO→tests` with a `FRD > FDD > tokens > blueprint > WO` source-of-truth hierarchy), not folders alone. The proposal resolves his three questions: PRD/FRD as **siblings, not nested** (JobLeap, not PandaTrack); **two design layers** (global design system = our PDD + conditional per-FRD `fdd.md`); **mocks inside the FRD folder**. Governed by **progressive disclosure** (constant folder shape, depth scales with project size, folders on demand) so it doesn't crush small MVPs. On approval: rewrite `factory/standards/structure.md`, add the source-of-truth hierarchy to `documentation.md`, a DR + registry default, a MAJOR plugin bump (6 skills incl. `implement`'s WO-glob → per-FRD walk, + Mission Control + Manual/DR-046), pilot on one project, migrate the rest via `/pandacorp:upgrade`.
**Impact:** `docs/proposals/10-feature-centric-doc-structure.md` (new). Pending owner gate before any change to `factory/standards/`, the plugin, or Mission Control. Owner resolved (2026-06-16): **ID scheme = numeric folder-derived** (`frd-05` → `REQ-05-001`; JobLeap 2-letter code rejected as cryptic); **pilot deferred** (Mission Control is built first regardless, launch-on-new-structure decided later — document fully, don't force a pilot). Clarified for the owner that small vs large are *not two structures* — one shape, two fill levels; growth is additive (a feature = a new `frds/frd-NN/` folder, nothing moves), the only rename ever is `product/prd.md` → `product/prds/`. Further owner refinements (2026-06-16): a heavy per-FRD blueprint splits into a **`blueprints/` folder by coherent concern (NOT "pillars")**, not flat pillar files; the **PDD = the `docs/design/` folder** (there is no separate PDD file — the global design system *is* the PDD); the standard is an **extensible base skeleton** (projects may add their own folders like `runbooks/`, `db/`; only the contract parts — `frds/frd-NN/`, `product/`, `design/`, the ID convention — stay fixed). Still open: analytics global-vs-per-FRD, single PRD vs `prds/` folder.

## 2026-06-15 — Self-learning: durable promotions queue (the `promotion` field)
**What:** Made the rule-promotion approval durable instead of conversation-only. Lessons now carry a **`promotion`** field (`none | proposed | approved | rejected`). `/pandacorp:memory review` sets `promotion: proposed` (with target + rationale) on a rule-worthy lesson; `/pandacorp:memory status` lists the **promotions queue** (all `proposed`); `/pandacorp:learn` sets `approved` on promote or `rejected` on decline. The owner reviews the full list and decides whenever — never forced in the moment. State lives on the lesson (single source); `/memory status` + Mission Control FRD-17 are views.
**Why:** The owner asked how approval works and what happens if he wants to decide later — exposing a gap: promotion proposals lived only in the `/memory review` conversation (ephemeral). A durable per-lesson flag fixes "decide later" today (before the MC app exists) and pre-wires the MC proposals page.
**Impact:** `factory/memory/{README.md,_lesson-template.md,LESSON-0001-*.md}` + `plugin/scripts/validate-memory.sh` (new `promotion` field), `plugin/agents/librarian.md` + `plugin/skills/{memory,learn}/SKILL.md` (set/list it), `plugin/.claude-plugin/plugin.json` (6.3.0). Mission Control: `frd-17-proposals-inbox.md` (promotions-queue criterion). Plugin decision-log: same date (v6.3.0).

## 2026-06-15 — Self-learning: always-on hybrid capture (raw inbox) + A.U.D.N. dedup + provenance
**What:** Made lesson capture GENERAL and automatic, per the owner's ask (capture across the whole workflow, not just builds) and a focused web-research pass. Three tiers (DR-047 updated): (1) **CAPTURE always-on** — a rule in every project's `.pandacorp/guide.md` and the factory `CLAUDE.md` to jot a one-line candidate to a gitignored raw inbox (`.pandacorp/run/lessons.md` per project, `factory/memory/_inbox.md` in the factory) whenever something durable shows up in ANY skill or plain conversation; (2) **REFINE** — the `librarian` drains the inbox + project traces into clean `factory/memory/` lessons with **A.U.D.N. dedup** (ADD/UPDATE/MERGE/NO-OP, so capture volume ≠ store growth) and **provenance** (owner-stated > ci-verified > agent-inferred), at skill boundaries + a scheduled sweep + on demand; (3) **CONSOLIDATE/PROMOTE** — `review` + `learn` + the owner gate. Added a required `provenance` field to the lesson schema + the deterministic validator.
**Why:** The owner clarified the vision (capture continuous and general, even outside skills) and was unsure about a build-only trigger. Research (Mem0 A.U.D.N. dedup, MemoryGraft poisoning, LangMem hot/background, Anthropic structured note-taking, Cursor ambient-vs-deliberate) converged on always-on cheap capture + decoupled refinement + dedup + provenance + a probation/owner gate. Key finding: "more capture is not better" — unverified self-reflections poison the store — so provenance + dedup + the eval/owner gate are the safety backbone. The Claude Code hooks audit confirmed hooks can append/nudge but cannot orchestrate the librarian, so refinement runs via skills + a scheduled job, not a background hook.
**Context:** Owner chose the cadence: always-on capture + refine on a scheduled sweep + the Mission Control memory-health reminder (FRD-17), NOT tied to `implement`. The inbox is gitignored/provisional; refined lessons stay committed English (DR-033). The librarian stays propose-only; promotion stays the owner's (DR-047 high-risk tier).
**Impact:** `factory/decisions/registry.yaml` (DR-047: 3-tier capture + provenance + A.U.D.N.), `CLAUDE.md` (rule 8 capture), `factory/memory/{README.md,_lesson-template.md,LESSON-0001-*.md}` (provenance), `.gitignore` (factory inbox). Plugin v6.2.0 (same date, plugin decision-log): `librarian.md` (inbox + A.U.D.N. + provenance), `skills/memory/SKILL.md` (drain inbox + hybrid cadence), `templates/shared/.pandacorp/guide.md.tpl` (project capture rule), `scripts/validate-memory.sh` (provenance). Pending: activate the scheduled sweep, prototype reconcile (DR-046).

## 2026-06-15 — Project structure: the .pandacorp/ integration layer + overlay versioning & auto-upgrade (DR-048)
**What:** Reorganized every project's factory-integration files into a single **`.pandacorp/`** folder (the project's analogue of `.github/`), separated from the product, and added **overlay versioning with automatic upgrade**. Committed inside `.pandacorp/`: `guide.md` (the managed Origin/write-gate/doc-map that `CLAUDE.md` imports), `status.yaml` (now with `overlay_version` + `created_with`), `idea-origin.md`, `README.md`, `verify.sh`. Gitignored: `.pandacorp/comms/` (Spanish narrative), `.pandacorp/inbox/` (bugs + decisions), `.pandacorp/run/` (runtime). `CLAUDE.md` is now THIN — it `@`-imports `@AGENTS.md` + `@.pandacorp/guide.md` and leaves a free zone for the owner. Product docs stay in `docs/`; the tool contracts (`CLAUDE.md`/`AGENTS.md`/`.claude/`) stay at the root. New skill **`/pandacorp:upgrade`** migrates an old layout, regenerates the managed layer non-destructively and bumps `overlay_version`; the mutating skills' preflight runs it automatically (silent for compatible bumps, announced for breaking ones).
**Why:** The owner asked, across the conversation, for (a) a clear committed-vs-gitignored criterion — the **autosufficiency test** (does a clone need it to continue?), (b) all Pandacorp machinery in one delimited place like `.github/`, (c) a thin `CLAUDE.md` that *references* a managed file so upgrades don't clobber the owner's notes, and (d) projects that stay on the latest overlay automatically. `.pandacorp/` already existed for `verify.sh`, so it was the natural home.
**Context:** Owner's design choices: autosufficiency as the committed/gitignored test (orthogonal to DR-009's language axis); `@import` works for `CLAUDE.md` (Claude Code native) but NOT portably for `AGENTS.md` (other agents), so `AGENTS.md` stays self-contained — which doubles as the graceful-degradation path for a plugin-less fork (DR-044); upgrade is silent-but-safe (managed files regenerate whole, breaking jumps announced). The detector/preflight/hook marker is now simply the presence of `.pandacorp/status.yaml`.
**Impact:** `factory/decisions/registry.yaml` (DR-048; DR-044/045 marker simplified). Plugin **v6.0.0** (breaking paths; same date, plugin decision-log): overlay restructured (`templates/shared/.pandacorp/`, thin `CLAUDE.md.tpl`, `OVERLAY_VERSION`), new `/pandacorp:upgrade`, preflight version-check, detector + hook rewritten, ~39 files path-migrated. Mission Control: FRD-01/02/04/14/16 paths + its own `.pandacorp/` (dogfood). Existing projects migrate via `/pandacorp:upgrade`. Pending: commit + `claude plugin update` + restart.

## 2026-06-15 — Self-learning loop: cross-project memory + harvest/retrieve/eval-gate (DR-047, alternative B)
**What:** Defined the factory's self-learning system and shipped its foundation (Phase 0). New policy **DR-047**: the factory accumulates durable engineering lessons in a new **`factory/memory/`** store (committed English know-how, like `factory/standards/`; typed: problem-solution | library-verdict | pattern | gotcha | anti-pattern), **harvested** at the existing ~15 capture points and **retrieved** by agents before design/blueprint/implement. Autonomy is **tiered by risk (alternative B, semi-autonomous)**: low-risk (store a lesson) auto-applies after a light eval-gate as a *candidate*; medium-risk (a SHOULD standard) auto only if it ships with its verifier; high-risk (a MUST standard, a skill/agent, a DR, any deletion, anything touching a project) always goes through the owner. `learn` becomes the *apply* stage of a closed loop (harvest → store → retrieve → propose → gate → promote → prune), no longer a manual point-tool. Phase 0 shipped: `factory/memory/` (README + lesson template + first seed lesson), DR-047, and the proposal `docs/proposals/09-self-learning-factory.md`.
**Why:** The owner wants the factory to get smarter and faster with use — documenting solved problems, recording which libraries worked/failed, growing skills/rules, self-suggesting improvements in Mission Control, and self-questioning/pruning what stops working ("solito solito"). A deep-research pass (25 claims, 24 at 3-0, primary sources) showed the proven path is **gradient-free externalized memory** (A-MEM, Letta/MemGPT, Voyager, ExpeL, Self-Refine) + **eval-gated self-modification** (DGM, AlphaEvolve), and that the governance edge (pruning stale lessons, anti-poisoning, a library-verdict memory) is **unsolved in the literature** — so an eval-gate + human gate is the responsible design. The factory already had the three knowledge planes (registry=policy, decision-logs=history, standards=know-how) and the capture points, but no cross-project memory and no closed loop; `learn` was 100% manual.
**Context:** The owner chose **alternative B** (semi-autonomous, eval-gated) over A (everything human-gated) and C (full DGM-style self-evolution, deferred as a north star). Key design choices: the store is committed English engineering know-how (not personal data, DR-033) so it propagates like a standard; harvested lessons are *candidates*, not confirmed truth (anti-poisoning, grounded in the ExpeL finding that reflections-on-reflections poison insight extraction); deletion is deprecation, never removal (DR-011/DR-007); the eval-gate reuses existing machinery (`learn` already requires a verifier, `skill-creator` already benchmarks skills). DR-047 operationalizes the long-aspirational DR-030 (recurring pattern → standard) by giving it a substrate and a loop. The autonomy/eval/human-gate shape is the constitution itself (§3 adversarial verification, §7 each intervention reduces future ones) applied to the factory's own evolution. The "Hermes Agent" the owner referenced is real (NousResearch: Memory/Skills/Crons pillars, self-documenting) but its claims are secondary/unverified — used as directional inspiration only.
**Impact:** `factory/decisions/registry.yaml` (DR-047), `factory/memory/` (new: `README.md`, `_lesson-template.md`, `LESSON-0001-*.md`), `docs/proposals/09-self-learning-factory.md` (new), `CLAUDE.md` ("What's here" gains a `factory/memory/` line). Pending (later phases, NOT this change): the harvester agent ("cronista") + capture hooks (Phase 1), retrieval injection into the agents (Phase 2), Mission Control **FRD-17** "Propuestas" inbox (Phase 3/5), the prune job (Phase 4). Mission Control's Manual decision-rules reference (FRD-08) will pick up DR-047 by derivation (DR-046); the prototype's hand-reconciled `CONFIG.rules` + a self-learning Concept page are pending until the system is built.

## 2026-06-15 — Mission Control's Manual stays in sync with the factory (DR-046)
**What:** New policy **DR-046**: Mission Control's Manual (the "Códice del gremio", [FRD-08](../mission-control/docs/frds/frd-08-documentation/frd.md)) is the operable, navigable surface of the factory's know-how and MUST stay in sync with it via two mechanisms — (1) the **Reference** catalogs (commands/agents/decision-rules/standards) are **derived** from the canonical source (plugin skill+agent frontmatter, `factory/decisions/registry.yaml`, `factory/standards/`), so a new/renamed/removed skill, agent, rule or standard appears automatically with no hand-copy; (2) the hand-authored **Guides/Concepts** are kept in sync by the documentation discipline — a change to how the factory is operated updates the affected Manual page in the same change. Encoded the rule in the root `CLAUDE.md` "Decision log" section (a paragraph after the canonical-doc discipline).
**Why:** The owner asked that every relevant change to the factory's workflow (new skills, new agents, flow changes) also be reflected in Mission Control's documentation/Manual, and that the future app keep it defined there rather than drifting. A re-audit proved the need: the prototype Manual had silently drifted — missing 2 skills (`adopt`, `review-launch`), 1 agent (`implementer`), 6 rules (DR-040..045) and 1 standard (`documentation`).
**Context:** Owner's choices — mechanism = derive (reference) + discipline (prose), not pure manual discipline; scope = add the rule AND reconcile the prototype now. The rule lives in policy (registry DR-046) + canonical doc (FRD-08) + factory operating discipline (`CLAUDE.md`), deliberately NOT in `factory/standards/documentation.md` (that standard propagates to product projects; Mission Control is the factory's own tool, not a product project).
**Impact:** `factory/decisions/registry.yaml` (DR-046), `CLAUDE.md` ("Decision log" section). Twin entry + the prototype reconciliation in Mission Control's decision-log (same date): `mission-control/docs/frds/frd-08-documentation.md` rewritten, `mission-control/prototype/index.html` (`CONFIG.{skills,agents,rules,estandares}`).

## 2026-06-15 — Skill write-gate + brownfield adoption (factory↔project boundary hardened)
**What:** Two new policies + a guard subsystem to harden the boundary between the factory and a project. (1) **Write-gate (DR-044)**: changes to a Pandacorp product project that touch app behavior, a canonical doc (PRD/FRD/blueprint/ADR/DESIGN) or state (`status.yaml`/work-orders) flow through the `/pandacorp:*` skills, not ad-hoc free-chat edits — with a PRAGMATIC frontier (reading/debugging and micro non-product edits stay exempt) and a ROUTER that classifies the owner's request and AUTO-INVOKES the right skill, announcing it (entry only; the skill's internal human-gates stay intact). (2) **Brownfield adoption (DR-045)**: the factory stays greenfield-first but now ACCEPTS external projects via the new `/pandacorp:adopt`; every mutating skill gained a PREFLIGHT that stops on a non-Pandacorp folder and points to adopt/spec instead of failing silently or hallucinating.
**Why:** Analysis of "what happens if I run a Pandacorp skill on a project that isn't in the factory" found two gaps: (a) no skill verified "is this a Pandacorp project?" — `implement` hit an empty queue, `iterate` invented PRD/FRDs and queued work-orders into a non-existent queue; (b) nothing stopped free-chat changes from bypassing the documented process → docs/state drift. The owner wanted changes to a Pandacorp project to always flow through the skills, plus a supported path for projects built outside the factory.
**Context:** Owner's design choices — frontier = pragmatic (not "everything by skill"); router = auto-invoke and announce (not propose-and-confirm); enforcement = instruction + a non-blocking warning hook (not a hard block, which would false-positive against the skills themselves). The Pandacorp marker is `docs/status.yaml` + "Origin — Pandacorp" in `CLAUDE.md` (reuses the scope check already in `block-dangerous.sh`; a shared `is-pandacorp-project.sh` formalizes it, distinguishing a product project from the factory, which has no `status.yaml`). Auto-invoke covers entering the skill only; the production (DR-004), money (DR-005), delete (DR-007) and external-comms (DR-008) gates still ask.
**Impact:** `factory/decisions/registry.yaml` (DR-044, DR-045). Plugin (same date, `plugin/docs/decision-log.md`, v5.1.0): `CLAUDE.md.tpl`/`AGENTS.md.tpl` (write-gate section), preflight in `implement`/`iterate`/`release`/`bug`/`new-version`, new `scripts/is-pandacorp-project.sh` + `scripts/warn-adhoc-write.sh` + the `Write|Edit` hook in `hooks/hooks.json`, new skill `plugin/skills/adopt/`. Mission Control: `frd-16-orphan-project-detection.md` (same date, its decision-log). Root `CLAUDE.md` operation table (added `/adopt`). Pending: commit + `claude plugin update` + restart.

## 2026-06-15 — Pipeline re-audit fixes: return-aware delivery, post-launch loop, state-model unification
**What:** Acted on the pipeline re-audit. (1) **State model unified**: idea-card status is now `discovered → recommended → in-pipeline → shipped | discarded` (retired `documented` as a card status); once `in-pipeline` the card freezes as a pointer and the board derives the middle columns from the project's `status.yaml` `phase` — fixing the two-disjoint-machines fracture (CLAUDE.md rule 5, `_idea-template.md`, FRD-01/02). (2) **Return-aware pipeline (DR-042)**: `spec`/`blueprint`/`release`/`product-manager`/`analytics`/`researcher` now read `return_type` — personal skips market/pricing/GTM, monetary/mixed get a demand gate before build + a unit-economics block + a launch plan, opportunity validates the asset and instruments the opportunity metric. (3) **Post-launch loop (DR-043)**: new `/pandacorp:review-launch` + portfolio business columns close the kill/double-down loop. (4) **Engineering refinements**: EARS on every criterion (constitution §1), FRD size cap, feasibility spike + FRD↔blueprint reconciliation, cross-family reviewer in deep (DR-015), independent fact-check of research before the PRD. (5) **Designer (constitution §16)**: bespoke per-domain identity; the RPG/"guild" look is Mission Control's only, never a product template.
**Why:** The audit found the flow strong on engineering but blind on the economic/market axis and fractured in its state model; the v4 i18n migration had translated the issues, not fixed them; and `return_type` was declared (DR-039) but the delivery pipeline never read it.
**Context:** Owner approved all audit recommendations and clarified the designer point (product apps are bespoke per domain, not RPG). State-model design: card = pre-project + terminal source of truth, project `phase` = the in-flight truth, board = derived view (no duplicated state across factory↔project).
**Impact:** `factory/constitution.md` (§1, §16), `factory/decisions/registry.yaml` (DR-042, DR-043; DR-015 note), `factory/standards/conventions.md` (gitignored card-frontmatter-enum carve-out), `factory/portfolio.{md,example.md}` (business columns), `CLAUDE.md` (rule 5, operation table). Plugin/ideas/Mission-Control: their decision logs (same date). Pending: commit + `claude plugin update` + restart.

## 2026-06-15 — Launch market & language is researched per product (not assumed Spanish)
**What:** Added a launch-market-&-language research dimension. During `/pandacorp:spec`, the `researcher` analyzes where to launch (which market/country first) and in which language(s) — single vs multi from the MVP — weighing market size/competition, customer-acquisition ease, ROI and the owner's country/language; the `product-manager` records the decision in the PRD (owner-approved). Products are always i18n-ready; the chosen launch locale sets the UI default (no longer "Spanish by default"). Mission Control and owner-facing tools stay Spanish regardless. `/pandacorp:onboarding` now captures the owner's `country`.
**Why:** The launch language is a market decision per product, not a fixed assumption. The owner's country matters for acquisition ease, but a bigger/higher-ROI market may justify another language or multi-language. No fixed default — case by case.
**Impact:** `plugin/skills/onboarding/SKILL.md` + `factory/profile.example.md` (`country`), `plugin/skills/spec/SKILL.md`, `plugin/agents/researcher.md`, `plugin/agents/product-manager.md`, `factory/standards/conventions.md` (Language/UI), `factory/standards/seo-i18n.md`, `factory/decisions/registry.yaml` (DR-041). Also fixed a stale "documents in Spanish" rule still present in constitution §15, product-manager and spec (a language-migration residual).

## 2026-06-15 — Solo-operator git workflow: direct push to main allowed (no mandatory PR)
**What:** Dropped the "feature branches; never push to main" rule. The solo operator commits and pushes to `main` directly; mandatory PRs/branches are gone (there is no second human to review). The quality gate is the `reviewer` in `/pandacorp:implement` + `.pandacorp/verify.sh`. A throwaway branch stays as an OPTIONAL tool for big/risky changes. Removed the direct-push-to-main block from `block-dangerous.sh`; kept the anti-catastrophe guards (force-push, delete main branch, `reset --hard`, `rm -rf`, `gh repo delete`).
**Why:** With a single operator, human PR review adds no value — it's pure friction. The agentic review during the build is the real gate.
**Impact:** `plugin/scripts/block-dangerous.sh`, `factory/constitution.md` (§11), `factory/standards/conventions.md`, `factory/decisions/registry.yaml` (DR-040), the project templates `CLAUDE.md.tpl`/`AGENTS.md.tpl`, the build agents (`implementer`, `backend-dev`, `frontend-dev`), the `iterate` skill, `mission-control/PLAN.md`. Applies to the factory and every scaffolded project.

## 2026-06-15 — Interaction language: the agent always talks to the owner in Spanish
**What:** Made explicit a second language axis. The ARTIFACT language follows git state (committed = English / gitignored = Spanish, DR-009). The INTERACTION language is separate: everything the agent says to the owner — in chat and inside any skill (questions, explanations, progress, recommendations, summaries) — is ALWAYS in Spanish, regardless of the artifact's language.
**Why:** The owner operates Pandacorp in Spanish; the "committed = English" rule must not be misread as "answer the owner in English." The agent writes English into committed files but addresses the owner in Spanish.
**Impact:** `CLAUDE.md` (rule #1), `factory/standards/conventions.md` (Language), `factory/decisions/registry.yaml` (DR-009), and the project templates `CLAUDE.md.tpl` / `AGENTS.md.tpl` (propagates to every project).

## 2026-06-15 — Language migration executed (whole repo → English; Spanish only in the comms layer/UI)
**What:** Executed the policy below on a dedicated branch (`refactor/i18n-english`, one commit per phase, tag `refactor-i18n-baseline`). Renamed Spanish folders/files to English with `git mv` (`fabrica`→`factory`, `estandares`→`standards`, `decisiones`→`decisions`, `docs/investigacion`→`docs/research`, `docs/propuestas`→`docs/proposals`, `mission-control/docs/diseno`→`design`, `constitucion`→`constitution`, `bitacora`→`decision-log`, `registro`→`registry`, `estado`→`status`, FRD/doc slugs, zone assets); updated ~306 cross-references; migrated machine enums/keys to English (idea status, project phase, frontmatter and status.yaml keys, owner-profile schema, build-mode tokens); translated ~95 committed docs to English via a subagent fan-out + verifier; split the status.yaml prose into a gitignored `summary.md`; bumped the plugin to 4.0.0.
**Why:** Implement the language policy (entry below) so the public repo reads as English while the owner keeps operating in Spanish.
**Context:** Spanish stays only where the policy allows: the Mission Control prototype UI copy, gitignored personal data, and the gitignored communication layer (`summary.md`, `decisions.md`, `iteration.md`, `progress.md`). Verified with an adversarial review: 154 tracked files preserved, `git log --follow` history intact, no content lost, personal data still gitignored, machine files parse, prototype renders with Spanish labels, `claude plugin validate` passes.
**Impact:** Repo-wide. Canonical rule in `CLAUDE.md` (rule #1), `factory/standards/conventions.md` (Language), `factory/decisions/registry.yaml` (DR-009); plugin in `plugin/docs/decision-log.md` (v4.0.0). Pending: merge to `main` (owner gate).

## 2026-06-15 — Language policy: committed = English / gitignored = Spanish
**What:** Change to the language rule for artifacts. **The state in git decides the language**: everything committed goes in ENGLISH —code, commits, **file and folder names**, and product/technical documents (PRD, FRD, blueprint, ADR, README, tests, and the project's `docs/decision-log.md`)—; everything gitignored goes in SPANISH —the communication with Pandacorp (project summary, `docs/decisions.md`, logs, activity, Mission Control feed, `docs/iteration.md`) and the owner's personal data—. `docs/status.yaml` is committed with only machine state in English (keys/enums/counters/SHAs) and its human-readable prose moves to the gitignored Spanish layer; Mission Control shows it in Spanish. The user's UI continues via i18n, Spanish by default.
**Why:** The owner wants to keep the industry standard (anyone who clones the GitHub repo sees everything in English) while still operating Pandacorp in Spanish. The previous rule ("documents in Spanish") was the opposite and would have forced on-the-fly translation in the interface; with this policy each artifact is born already in the correct language, without a translation layer. Resuming on another machine still works because what matters (FRD/PRD/work orders/`status.yaml`) is committed and in English; the Spanish layer is a regenerable local view (closing/advancing the phase before jumping to another machine protects the in-flight feedback in `iteration.md`).
**Context:** Owner's decisions in the conversation: (1) file names ALWAYS in English, in every project, regardless of the content's language; (2) the PROJECT decision log is the real history of the product → English + committed (the factory's is documented today in Spanish and will be translated in the sweep); (3) `status.yaml` committed with machine state in English + the prose to the Spanish layer. The Spanish layer is local-only: losing the old history when switching machines is acceptable as long as the durable parts are in the English docs.
**Impact:** Canonical docs updated TODAY (in Spanish, to be translated in the sweep): `CLAUDE.md` (rule #1), `factory/standards/conventions.md` (Language section), `factory/decisions/registry.yaml` (DR-009 rewritten). **PENDING** (large sweep, not yet executed): translate ~100 committed docs to English, rename ~40 files/folders with Spanish names, separate the prose from `status.yaml` into the gitignored layer, set up the convention for the local Spanish layer, and propagate to the templates (`CLAUDE.md.tpl`, `AGENTS.md.tpl`, the scaffold's `.gitignore`). Mission Control: its UI copy stays in Spanish by design (it is the owner's Spanish tool).

## 2026-06-15 — App rename: "cockpit" → "Mission Control" (and the RPG panel → "Party")
**What:** Owner's decision: the factory app is no longer called "cockpit" and is now called **Mission Control**; the per-project RPG panel previously called "Mission Control" is now **Party**. The folder `cockpit/` → `mission-control/` was renamed (with `git mv`) and the vocabulary was updated across the whole repo: paths (`cockpit/` → `mission-control/`), prose ("the cockpit" → "Mission Control"), the panel's canonical docs (`MISSION-CONTROL.md` → `PARTY.md`, `frd-06-*`), `.claude/launch.json`, and `.claude/hooks/decision-log-reminder.sh`. "Pandacorp" is kept as the name of the factory/brand.
**Why:** By convention, "Mission Control" names the center that supervises and commands the entire operation (NASA, macOS), not a sub-panel; the name was applied backwards and was being confused with the whole app. It stands as: Pandacorp (organization) → Mission Control (control center = the app) → Party (the agent crew of each mission).
**Context:** The owner requested the rename after noticing the inconsistency; he chose "Party" (an RPG term) for the panel, consistent with the UI (the neighboring subtab was already "Work orders"). The non-visible internal identifiers of the prototype were preserved (`cockpitDataDiagram`, slug `pandacorp-cockpit`, id `c-cockpit`, functions `mc*`/`missionBody`). The historical file name `docs/proposals/05-interfaz-cockpit.md` was renamed to `05-mission-control-interface.md`.
**Impact:** `CLAUDE.md`, `README.md`, `DECISION-LOG.md`, `factory/standards/{infra,external-services}.md`, `factory/decisions/registry.yaml` (DR-031), `factory/portfolio.example.md`, `plugin/skills/{implement,decide,recommend,codify,bug,blueprint}/SKILL.md`, `plugin/scripts/emit-event.sh`, `plugin/templates/shared/docs/status.yaml.tpl`, `docs/**`, the entire `mission-control/` folder, `.claude/launch.json`, `.claude/hooks/decision-log-reminder.sh`. Product doc: see [mission-control/docs/decision-log.md](../mission-control/docs/decision-log.md) (same date).

## 2026-06-14 — The factory opens as a public template (depersonalization + profile + portability)
**What:** We prepared the repo to upload it to **public** GitHub so that anyone can clone it and use it as their own factory. Three structural changes: (1) **depersonalization** — the hardcoded personal identity was removed (the owner's own name, ~167 occurrences in ~110 files), replacing it with the generic role "the owner"; (2) **owner profile** — a new skill `/pandacorp:onboarding` that interviews the owner and generates `factory/profile.md` (personal, gitignored), which the rest of the factory reads to personalize itself; versioned seeds `profile.example.md` and `portfolio.example.md`; (3) **portability** — the absolute paths to the factory were removed from skills/scripts/Mission Control; the root is resolved dynamically (cwd / repo root). Personal data (profile, portfolio, idea cards) is left gitignored.
**Why:** The owner wants to share the know-how without leaking what is his, and to have the repo work as-is on any machine. A factory written around one person and with absolute paths is not reusable.
**Context:** Owner's decisions — remove the own name (don't even leave it nor parameterize it with tokens); the onboarding interview as the personalization mechanism; exclude only idea cards + `portfolio.md` (the decision logs and `docs/` are kept as the "why" of the framework); history cleaned only of the personal cards (filter-repo); no LICENSE for now.
**Impact:** `README.md` (new), `.gitignore`, `CLAUDE.md`, `factory/profile.example.md` and `factory/portfolio.example.md` (new), `plugin/skills/onboarding/` (new), `plugin/scripts/scan-ideas.sh` and several skills (relative paths), `mission-control/PLAN.md`, `factory/decisions/registry.yaml` (DR-033). Pending: commit + `claude plugin update`.

## 2026-06-14 — Documentation discipline propagated to all projects (standard)
**What:** The two-layer rule (canonical doc + decision log) goes from being only the factory's to a **propagable engineering standard**: a new `factory/standards/documentation.md`; every project is born with a `docs/decision-log.md` (scaffold template); and the rule is injected into each project's `CLAUDE.md` and `AGENTS.md`.
**Why:** The owner asked that the discipline apply to EVERY project, not just the factory. The standards in `factory/standards/` are injected into each project via scaffold + agents; that is the correct channel for it to always be enforced.
**Context:** The distinction was clarified in the standard — `docs/decision-log.md` (durable history) ≠ `docs/iteration.md` (transient phase memory, DR-032) ≠ `registry.yaml` (policy). Enforcement: the `reviewer` checklist + phase gate; automatable in the future.
**Impact:** `factory/standards/documentation.md` (new), `factory/standards/README.md`, `factory/standards/structure.md`, `plugin/templates/shared/docs/decision-log.md.tpl` (new), `plugin/templates/shared/CLAUDE.md.tpl`, `plugin/templates/shared/AGENTS.md.tpl`, `plugin/skills/scaffold/SKILL.md`. Pending: commit + `claude plugin update`.

## 2026-06-14 — Documenting = canonical doc + decision log (two layers)
**What:** We refined the "document everything" discipline: each relevant change is documented in **two places**. (1) The **canonical doc** that owns the fact is updated to reflect the current truth (app behavior → the FRD; technical → blueprint/ADR; design → DESIGN/tokens; plugin → the skill/agent file; idea → its card). (2) The area's **decision log** records what changed and why, linking that doc.
**Why:** The owner clarified that a log is not enough: the documentation has to go **where it belongs**. The canonical doc answers "what is true now?" and the decision log "how did we get here and why?". The doc alone loses the why; the decision log alone leaves the doc out of date.
**Context:** Three distinct things remain and are not mixed — canonical doc (truth), decision log (history), `registry.yaml` (policy). Routing map of change→doc in `CLAUDE.md`.
**Impact:** `CLAUDE.md` (Decision Log section rewritten with the map and the two-layer rule), `DECISION-LOG.md` (How it is used).

## 2026-06-14 — Decision-log discipline: document everything, by area
**What:** We adopted a **per-area decision log** (Mission Control, plugin, ideas, factory) with an index in `DECISION-LOG.md` (root). Each relevant decision is noted with a date, with *what* and *why*. It is codified as a rule in `CLAUDE.md` + a reminder hook.
**Why:** Until now the *why* of decisions was scattered (commit messages, `registry.yaml`, or it was lost). The owner wants **everything** we decide to be recorded and visible, organized by area, so the thread can be picked up again even as time passes or the conversation is lost.
**Context:** The owner chose: scope = *decisions + the why* (not raw transcripts); organization = *one decision log per area* (not global nor hybrid); enforcement = *rule in CLAUDE.md + reminder hook*. Discarded: a single global chronological log (mixes topics) and dumping entire conversations (noise).
**Impact:** `DECISION-LOG.md`, `CLAUDE.md`, `mission-control/docs/decision-log.md`, `plugin/docs/decision-log.md`, `factory/ideas/decision-log.md`, `factory/decision-log.md`, hook in `.claude/settings.json`.
