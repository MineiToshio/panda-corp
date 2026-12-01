---
id: LESSON-0754
type: gotcha
domain: design-process
tags: [chromium, screenshot, full-page-capture, tiling, design-freeze]
context: capturing a full-page screenshot of a long gallery/catalog of design-freeze states in one composite capture
trigger: use this when a long full-page screenshot capture (tens of thousands of pixels tall) comes back with blank/white regions despite the page's computed styles looking correct
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): capturing the full identity gallery exceeded 20,000px and Chromium left blank/white tiles despite identical computed styles; capturing ONE state at a time (a hash per state, in clean mode) avoided the clipping and allowed capturing every state separately"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0460]
---

**Situation:** a single composite full-page screenshot spanning a long gallery of design states
exceeded roughly 20,000px in height. Chromium's screenshot capture produced blank/white tiles in parts
of the output, even though the underlying page's computed styles were correct for those regions — a
capture-mechanism limitation, not a rendering defect (consistent with LESSON-0460's "large PNG comparison
can overflow DevTools pipe" — large raster captures in Chromium/DevTools have known size ceilings).

**Lesson:** Chromium's full-page screenshot capture has a practical size ceiling well below "as tall as
the page can scroll" — a gallery/catalog long enough to need pagination for human viewing is also long
enough to break a single composite capture, producing silent blank tiles that are easy to misdiagnose as
a style/rendering bug.

**Apply next time:** when capturing a long gallery of states (a design-freeze identity/component
catalog, a large results list), capture ONE state at a time (navigate to a per-state hash/route in a
clean browser context and screenshot just that viewport or a bounded region) instead of one giant
composite full-page capture — this avoids the Chromium tiling ceiling entirely and scales to any number
of states.
