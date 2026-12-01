---
id: LESSON-0744
type: gotcha
domain: testing
tags: [pnpm, vitest, dedupe, opentelemetry, jest-dom, peer-dependencies]
context: installing Vitest and its ecosystem in a pnpm-workspace monorepo, where an optional Vitest peer (e.g. `@opentelemetry/api`) gets pulled in by the installer
trigger: use this when `@testing-library/jest-dom`'s type augmentation (e.g. `toBeVisible`, `toHaveTextContent` matchers) is not recognized by TypeScript/Vitest despite the package being installed
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, tagged WO-02-001): after an install pulls in Vitest's optional peer `@opentelemetry/api`, run `pnpm dedupe`, or two separate Vitest instances end up installed and break `jest-dom`'s type augmentation"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: []
---

**Situation:** installing an optional Vitest peer dependency (`@opentelemetry/api`) in a pnpm-workspace
monorepo resulted in TWO separate installed instances of Vitest (rather than one shared, hoisted
instance) — and because `@testing-library/jest-dom`'s type augmentation (the `expect(...).toBeVisible()`
style matchers) is wired to a SPECIFIC Vitest instance's `expect`, having two instances broke the type
augmentation for whichever one jest-dom wasn't augmenting.

**Lesson:** pnpm's strict, non-flattened dependency resolution means pulling in an optional peer
dependency can inadvertently cause a tool like Vitest to be installed twice at different locations in the
tree — which is invisible until something that depends on a SINGLE shared instance (like jest-dom's
global type augmentation) silently stops working.

**Apply next time:** after any install that could have pulled in a new optional peer dependency for
Vitest (or any tool whose ecosystem relies on a single shared instance), run `pnpm dedupe` before
investigating a type-augmentation or "works at runtime but not in types" symptom — this is often the
actual fix, not a config problem in the augmenting package.
