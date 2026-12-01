---
id: LESSON-0755
type: gotcha
domain: testing
tags: [playwright, navigation, hash-fragment, page-state-leak]
context: using `page.goto()` to navigate between two URLs that differ only by hash fragment, inside a Playwright script/check that mutates in-page state across navigations
trigger: use this when a Playwright script navigating between hash-only URL variants shows state from a PREVIOUS scenario leaking into a later one
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): Playwright `page.goto` to the same URL with only a different hash does NOT reload the document, so prototype state (e.g. a 10k-book synthetic scenario) leaks into later checks and can make a self-check crawl for hours; navigate to `about:blank` first to reset"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a Playwright script navigated between several variants of the same URL differing only by
hash fragment (`page.html#scenario-a`, `page.html#scenario-b`, ...), expecting each navigation to start
from a clean document. Browsers correctly treat a hash-only URL change as an in-page navigation (no
document reload, matching standard web behavior for `#fragment` changes) — so any JavaScript-held state
from the PREVIOUS scenario (e.g. a synthetic large dataset loaded for one test case) was still present
when the "next" scenario's hash loaded, silently corrupting the check and, in this case, making a
self-check crawl for hours against stale state.

**Lesson:** `page.goto()` to a URL that differs from the current one only by its hash fragment behaves
exactly like a user clicking an in-page anchor link — it does NOT reload the document or reset any
JavaScript state, even though it looks like "navigating to a different page" in the test code.

**Apply next time:** when a Playwright script needs a genuinely fresh document between hash-only URL
variants (any scenario that mutates page-level JS state), navigate to `about:blank` first and THEN to
the target hash URL — this forces an actual document reload and guarantees no state survives from the
previous scenario.
