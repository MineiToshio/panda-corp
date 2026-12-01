---
id: LESSON-0756
type: library-verdict
domain: serverless-infra
tags: [cloudflare-workers, htmlrewriter, regex, cpu-limit, free-plan, html-parsing]
context: choosing how to parse a fetched HTML page (e.g. a scraped listing/product page) inside a Cloudflare Worker that must stay on the Free plan's CPU budget
trigger: use this when deciding whether to use HTMLRewriter or a string/regex-based parser to extract data from HTML fetched inside a Cloudflare Worker
source: "panda-libre docs/reviews/spike-d3-buscalibre-feasibility.md (D3 feasibility spike, S2, 2026-12-01, agent-inferred): on a real Worker (remote `wrangler dev`), parsing a ~0.5MB listing page with HTMLRewriter (5 selectors) cost about 12ms CPU — over the Workers Free plan's 10ms CPU-time limit, with error 1102 observed under repeated looping; the same page parsed by a single regex over the HTML string cost about 0.35ms, and the product JSON-LD regex-extract cost about 0.18ms; local workerd measurements (Apple M5) showed the same ~2.5x-lower pattern (≈5-13ms HTMLRewriter vs well under 1ms regex)"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** two approaches to extracting structured data from a fetched HTML page inside a
Cloudflare Worker were measured against real CPU-time constraints: `HTMLRewriter` with a handful of CSS
selectors, versus a plain string/regex-based parser over the same HTML text. On a page of realistic size
(~0.5MB with inline CSS/SVG), `HTMLRewriter` cost roughly 12ms of Worker CPU time — ABOVE the Workers
Free plan's 10ms-per-request CPU limit, and repeated/looped parsing even triggered the platform's CPU-
limit error (1102). The regex-based parser cost under 1ms for the same extraction.

**Lesson:** `HTMLRewriter` is a streaming, allocation-heavy API built for transforming responses as they
pass through, not a cheap one-shot "grab a few fields from this page" tool — its per-request CPU cost
can be an order of magnitude higher than a targeted regex/string parse over the same content, and on the
Workers Free plan that difference is the line between fitting the CPU budget and not fitting it at all.

**Apply next time:** when a Cloudflare Worker needs to extract a small, well-known set of fields from a
fetched HTML page (not transform/stream the whole response) and must stay on the Free plan's CPU budget,
default to a targeted string/regex-based parser rather than `HTMLRewriter` — reserve `HTMLRewriter` for
genuine streaming-transform use cases, or for Workers on a paid plan with CPU headroom to spare, and
measure real CPU cost against the plan's actual limit before committing to either approach.
