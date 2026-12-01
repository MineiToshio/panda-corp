---
id: LESSON-0736
type: gotcha
domain: data-ingestion
tags: [intl, locale, currency-formatting, i18n, price-parsing]
context: deciding how to FORMAT a displayed price for a specific locale/currency pair when the design must visually sit alongside or be compared against a specific third-party site's own displayed format
trigger: use this during design/architecture when deciding how a price will be formatted, BEFORE it is frozen into mocks/design tokens — not as grounds to silently change an already-agreed format during implementation
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, 2026-12-01): Intl `es-PE` formats PEN as 'S/ 1,234.50', but buscalibre.pe actually prints 'S/ 137,92' (comma decimal separator, different grouping). See LESSON-0759 for what happened next: an implementer used this fact to unilaterally override the already-agreed, mocked price format mid-build, which cost 3 fidelity states and had to be reverted (DR-163 — agreed design wins over agent taste)."
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0759]
---

**Situation:** the standard `Intl.NumberFormat` output for a given locale/currency pair (e.g. `es-PE` +
`PEN`) does not necessarily match how a SPECIFIC retailer actually formats that currency on their own
site — the locale standard and one site's house style for the same currency can diverge (different
decimal/thousands separators, different spacing, different symbol placement).

**Lesson:** this divergence is real and worth knowing, but it is a DESIGN-TIME input, not a license to
"fix" an implementation detail during the build. Whether a product should match a third-party site's
exact format, or use a standard locale formatter, is a design decision that gets made and frozen (mocks,
tokens) once — discovering that Intl differs from one external site's convention, after the fact, is not
grounds to unilaterally change the already-agreed format (see LESSON-0759).

**Apply next time:** when a price (or any locale-formatted number) needs to visually match a specific
external site, measure that site's actual rendered format and decide explicitly whether to match it or
use the standard locale formatter — but do this DURING design, record the decision, and never let a
build-time discovery of this kind of divergence silently override what was already agreed and frozen.
