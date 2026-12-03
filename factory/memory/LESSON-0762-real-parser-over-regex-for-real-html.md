---
id: LESSON-0762
type: pattern
domain: web-scraping
tags: [html-parsing, dom-parser, regex, tokenizer, scraping]
context: extracting structured data from real (not idealized) third-party HTML, in either a content script (browser DOM available) or a server/Worker context (no DOM)
trigger: use this when a regex-based HTML extractor keeps failing review for new edge cases on real production markup — treat a second review BLOCK on the same regex as the signal to stop patching the regex and switch parser strategy
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (agent-inferred): after two review BLOCKs on regex HTML parsing, switching to DOMParser in the content script (where a DOM is available) and to one linear tokenizer in the Worker (where it is not) ended the loop"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0756, LESSON-0569]
---

**Situation:** a scraper extracted data from real third-party HTML using hand-written regexes. Real pages
have enough structural variance (attribute quoting style, nesting, optional elements) that each review
pass found a new edge case the regex didn't handle, and patching it in only grew the regex without
converging — two consecutive review BLOCKs on the same extractor, each over a different edge case the
previous fix hadn't anticipated.

**Lesson:** regex is not a context-free grammar and HTML is not regular — chasing HTML spec edge cases
with ever more regex alternatives is an open-ended game the regex cannot win, and repeated review BLOCKs
on the same extractor for *different* edge cases (not a single recurring bug) is the signal that the
strategy itself, not the current pattern, is wrong. The fix is to switch representation, picked by where
the code runs: where a real DOM is available (a content script, any code injected into/running inside a
browser page), use `DOMParser`/the native DOM — it already handles quoting, whitespace and nesting
correctly. Where no DOM is available (a server/Worker context), a single linear tokenizer (one pass that
understands tag/attribute boundaries, even a minimal one) still beats a growing pile of regexes, because
it has one place to add a new case instead of a new alternative scattered through a pattern.

**Apply next time:** after a SECOND review BLOCK on a regex-based HTML extractor for a genuinely new edge
case (not a typo/off-by-one in the existing pattern), stop patching the regex and switch to `DOMParser`
(DOM-available contexts) or a real linear tokenizer (no-DOM contexts) instead of writing a third regex
revision.
