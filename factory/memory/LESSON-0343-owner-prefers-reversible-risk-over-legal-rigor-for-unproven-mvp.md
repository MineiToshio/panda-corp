---
id: LESSON-0343
type: pattern
domain: product-strategy
tags: [mvp, risk-management, legal-risk, reversibility, launch-posture]
context: deciding how much upfront legal/IP rigor to apply to a decision for a product that has no validated users yet
trigger: use this when a decision point for an unproven/pre-validation MVP has both a pragmatic-but-reversible option and a more legally rigorous-but-slower option
source: "pandasaga .pandacorp/run/lessons.md 2026-10-14 (owner-stated): for an unproven MVP, the owner chose reusing internet images with credit/link/takedown-on-request over upfront legal clearance, and asked that legal considerations be presented as a short risk note with a revisit trigger rather than a blocker"
provenance: owner-stated
created: 2026-10-15
status: active
promotion: proposed   # 2026-10-18 (librarian review) — target: factory/decisions/registry.yaml (new DR default: for a legal/compliance decision point on an unproven, pre-validation MVP, present the reversible/pragmatic option as a short risk note with a revisit trigger as the DEFAULT recommendation, reserving a blocking stance for non-reversible exposure or anything crossing into monetization/scale). Cited by 2 distinct projects (pandasaga, funko-tracker) with zero contradicting evidence — this is a recurring owner RISK POSTURE decision with a stated default, the registry's exact shape.
confidence: medium
times_applied: 3
applied_in: [pandasaga, funko-tracker, panda-libre]
links: [LESSON-0274]
---

**Situation:** a decision about how to source demo images had two paths: a slower path with upfront
licensing clearance, and a faster, pragmatic path (reuse credited internet images with a link to origin
and comply with any takedown request) that carries real but reversible legal exposure. For a product with
no validated users yet, the owner chose the faster path and explicitly asked that legal considerations be
framed as a flagged risk with a stated revisit trigger (before monetizing), not as a blocker preventing
the MVP from shipping.

**Lesson:** for an unproven MVP (no users validated the demand yet), this owner's standing preference is
to accept a pragmatic, REVERSIBLE risk over paying the upfront cost of full legal/compliance rigor, as
long as the exposure has a clear mitigation (credit, link, honor takedown) and a named point where it
must be revisited (before monetizing, before scaling). Presenting a legal point as an absolute blocker on
an unproven MVP, rather than a risk note with a revisit trigger, mismatches this owner's actual risk
tolerance and can stall validation work that doesn't need to stall.

**Apply next time:** when a legal/compliance question arises for a pre-validation MVP and a pragmatic,
reversible mitigation exists, present it as a short risk note (what the exposure is, the mitigation, the
revisit trigger) rather than treating it as a blocking requirement — reserve hard blocking for risks that
are NOT reversible (e.g. anything that can't simply be taken down/undone on request) or that cross into
monetization/scale, where the posture should shift.
