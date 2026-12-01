---
id: LESSON-0734
type: gotcha
domain: data-ingestion
tags: [web-scraping, robots-txt, waf, auth-wall, empirical-verification]
context: designing a collector/scraper's crawl strategy and response-classification logic against assumptions about a typical retail site's behavior (pagination, bot-detection markers, auth-gated endpoints)
trigger: use this when building a scraper/collector against a third-party site and writing the logic that classifies responses (paginated vs not, challenged vs not, logged-in vs not)
source: "panda-libre .pandacorp/run/lessons.md + docs/reviews/spike-d3-buscalibre-feasibility.md (D3 feasibility spike, 2026-11-30/12-01, agent-inferred): three independent assumptions about Buscalibre's behavior were each wrong when checked empirically — (1) `robots.txt` disallows `/*?*` (every query-string URL), so listing pages cannot be paginated/sorted via query params at all — the collector must build its URL set from path-only pages; (2) EVERY normal page (not just challenge pages) embeds the AWS WAF `challenge.js` SDK script tag, so a body-text match on that string would flag every page as blocked — the challenge predicate must key on HTTP status (202/403/405/429) plus the actual challenge-page markup, never on the token SDK's presence; (3) the wishlist items endpoint answers HTTP 200 with a plain-text body `Inicie sesion` when there is no session, instead of a redirect to the login page (only the dashboard page itself redirects) — a `no_session` classifier that only checks for a redirect will misclassify this as success"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** three separate, independently-formed assumptions about how a target retail site "normally"
behaves — crawl pagination via query strings, a bot-detection script tag implying a block, and a missing
session implying a redirect — were each falsified by directly inspecting real responses (`robots.txt`,
raw HTML, and the actual unauthenticated response body/status).

**Lesson:** generic expectations about how a site "should" behave (pagination exists, a WAF vendor's SDK
script means you're blocked, an unauthenticated request redirects to login) do not transfer reliably to a
specific target. Each of these assumptions, if left unverified, would have produced a concretely wrong
classifier: paginating into disallowed URLs, flagging every normal page as a WAF challenge, or treating a
"please log in" response as a successful empty result.

**Apply next time:** before writing a collector/scraper's crawl-set builder or response classifier against
any specific target site, verify each load-bearing assumption against real evidence from that site — fetch
and read the actual `robots.txt`, capture a real response body/status for the auth-gated and non-auth-gated
cases, and look at what a genuinely normal page's markup contains (not just what a "challenge" page should
look like in theory) — rather than coding the classifier from generic expectations of how such sites
usually work.
