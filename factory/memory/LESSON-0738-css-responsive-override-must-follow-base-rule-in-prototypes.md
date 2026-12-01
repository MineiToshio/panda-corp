---
id: LESSON-0738
type: gotcha
domain: css
tags: [css-cascade, specificity, container-queries, media-queries, prototype]
context: authoring a single-file HTML/CSS prototype with a base rule and a responsive override at the same specificity (`@container`/`@media`)
trigger: use this when a responsive (`@container`/`@media`) override of a base CSS rule appears to have no effect, or a preflight/visual check reports overflow at a breakpoint that should be fixed by the override
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): an `@container`/`@media` override placed BEFORE the base rule it was meant to override silently lost (same specificity, later-in-source rule wins) — caught by preflight as a 375px overflow"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0339]
---

**Situation:** a single-file prototype's `@container`/`@media` responsive block was placed BEFORE the
base rule it was supposed to override in the stylesheet's source order. Since both rules have the same
specificity, the LATER rule in source order wins — so the base rule silently overrode the responsive
block instead of the other way around. A preflight check caught the resulting overflow at the 375px
breakpoint.

**Lesson:** CSS cascade resolution at equal specificity is purely about source order, not intent — a
responsive override authored with the correct selector and declarations still loses if it appears earlier
in the file than the rule it is meant to adjust. This is easy to get backwards when a prototype's CSS is
written/edited incrementally (base styles added first, then a responsive pass added later but inserted in
the "wrong" place, e.g. near related rules instead of at the end).

**Apply next time:** when writing or editing a single-file prototype's CSS, always place `@container`/
`@media` responsive blocks AFTER the base rules they are meant to adjust, and if a responsive override
appears to have no visual effect, check source order (not just selector specificity) before assuming the
selector itself is wrong.
