---
id: LESSON-0421
type: pattern
domain: design-process
tags: [redesign, real-content, full-flow, mockup-fidelity, owner-review]
context: producing design-exploration mockups for a REDESIGN of an app that already exists, for the owner to judge how the final product will actually look and feel
trigger: use this when preparing mockups/prototypes for a redesign of an EXISTING app (not a greenfield design) and the review's purpose is for the owner to judge the final result, not just a style direction
source: "Mission Control Orbita redesign, round 3, 2026-10-17 (owner-stated): the owner needed complete walkthroughs with real content (Tablero and Portfolio through Spec/Architecture/Documents/Work-Orders) because a mockup with placeholders did not let him judge how it would actually turn out"
provenance: owner-stated
created: 2026-10-18
status: active
promotion: none
confidence: medium
times_applied: 1
applied_in: [panda-libre]
links: [LESSON-0304, LESSON-0317]
---

**Situation:** for a redesign of an already-shipped internal dashboard, a single representative screen with
placeholder content was not enough for the owner to judge the direction — he needed to walk complete
sections of the app (board plus a project's full pipeline: spec, architecture, documents, work orders) with
real content standing in each one.

**Lesson:** evaluating a REDESIGN is a different judgment than evaluating a new style direction in the
abstract — the owner is implicitly comparing the new look against the real, lived experience of the current
app across its actual sections. A single screen, or a flow populated with lorem/placeholder boxes, lets him
judge only the chrome in isolation; it cannot show whether the redesign still works end-to-end once real
content (varying lengths, real states, real density) flows through it.

**Apply next time:** for a redesign (as opposed to a greenfield design-exploration pass), build complete
recorridos — every section the redesign actually touches, each populated with real or representative
content pulled from the live product — rather than one polished screen with placeholder text. This is the
same "real content over placeholders" principle as LESSON-0304/LESSON-0317, applied to flow SCOPE
(complete journeys, not an isolated screen) rather than to image assets or data volume.
