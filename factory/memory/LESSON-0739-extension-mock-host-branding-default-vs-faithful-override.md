---
id: LESSON-0739
type: pattern
domain: design-process
tags: [browser-extension, mock-design, branding, trademark, owner-decision]
context: designing the UI mockups for a browser extension that injects UI into a specific third-party store/site's pages
trigger: use this when designing mocks/prototypes for an extension whose UI is injected into a real third-party host page, and deciding whether the mock host page should use neutral placeholder branding or the real site's look
source: "panda-libre .pandacorp/run/lessons.md: a design-process note first proposed, as a default pattern, that mock host pages for a third-party store must be a neutral placeholder — never the real store's branding — so published review artifacts don't impersonate the real company (agent-inferred); the owner then explicitly REVERSED this default for panda-libre: the prototype must replicate Buscalibre faithfully (plain-text logo, placeholder CONTENT but real layout/styling) specifically so the owner can see WHERE the injected UI actually lives on the real page (owner-stated)"
provenance: owner-stated
created: 2026-12-01
status: active
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a reasonable-sounding DEFAULT was proposed for extension-UI mock design: use a neutral
placeholder for the mock host page (never the real store's branding/logo), to avoid a publicly-shared
review Artifact appearing to impersonate the real company. For panda-libre, the owner explicitly
overrode this default: the mock needed to replicate the real host site (Buscalibre) faithfully — plain-
text logo as the only concession, but real layout and styling intact — because the whole point of the
mock, in this case, was to let the owner see exactly WHERE the injected extension UI would sit on the
real page.

**Lesson:** "neutral placeholder branding for a mocked third-party host page" is a sensible default to
avoid impersonation risk on publicly-shared design artifacts, but it is not universal — when the mock's
actual PURPOSE is to validate placement/integration of injected UI against a real page's real layout, a
neutral placeholder can defeat that purpose (a generic placeholder page may not have the real page's
density, structure, or scroll behavior). The right choice depends on what question the mock is answering.

**Apply next time:** when designing mocks for a browser extension that injects UI into a specific
third-party page, do not silently default to either option — ask (or state the default and let the
owner confirm/override) whether the mock's purpose is primarily (a) a publicly-shareable design review
(favor neutral placeholder branding to avoid impersonation) or (b) validating real injected-UI placement
and integration (favor faithful replication of the real host page's structure/styling, with placeholder
CONTENT rather than placeholder LAYOUT).
