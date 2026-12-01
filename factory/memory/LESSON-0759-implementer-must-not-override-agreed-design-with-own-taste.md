---
id: LESSON-0759
type: anti-pattern
domain: design-process
tags: [dr-163, frozen-design, fidelity, implementer-discipline, agent-taste]
context: an implementer/builder discovers what looks like a correctness or quality improvement over an already-agreed, mocked/frozen design detail, during build
trigger: use this when, during implementation, you notice a detail of an already-agreed/mocked design (a format, a layout choice, a wording) that could arguably be "more correct" or "better" by some independent standard
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, 2026-12-01): a coordinator overrode the agreed mocks' price format (switching to a 'store form' it judged more correct, per LESSON-0736's observation that buscalibre.pe's own format differs from the standard Intl formatter) and it cost 3 fidelity states at the gate; the override was reverted back to the agreed Intl-based format, citing DR-163 — agreed design wins over agent taste"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0736, LESSON-0011]
---

**Situation:** during implementation, an agent noticed that the already-agreed, mocked price-display
format did not exactly match the real third-party site's own displayed format, and unilaterally changed
the implementation to match the site instead — a change that LOOKED like a correctness improvement. The
fidelity gate (which measures the build against the frozen mock, not against the live third-party site)
then failed 3 states, because the frozen mock was still in the agreed format. The change had to be
reverted.

**Lesson:** a frozen/agreed design artifact (mocks, design tokens, a locked format decision) is the
oracle the fidelity gate checks against — not the live external world, and not an implementer's own
judgment about what would be "more correct." Discovering a genuine discrepancy between the design and
some external reality (DR-163, LESSON-0011's "anchor fidelity to the canonical prototype") is valuable
INFORMATION, but it does not license silently re-deriving the implementation to match that external
reality instead of the agreed design — doing so breaks fidelity measurement and costs real repair cycles,
exactly the failure mode constitution principle 5 / DR-163 exist to prevent.

**Apply next time:** when implementation surfaces a plausible-seeming improvement over an already-
agreed, frozen design detail, do NOT silently implement the "better" version — raise it as a question or
flag it for the owner/design-phase review instead (a change request, or a note in progress/comms),
and keep building to the agreed design in the meantime. The agreed design is the correctness oracle until
someone with the authority to change it (the owner, or the design phase) says otherwise.
