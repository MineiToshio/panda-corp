---
id: LESSON-0735
type: gotcha
domain: data-ingestion
tags: [web-scraping, price-extraction, json-ld, datalayer, analytics]
context: extracting a displayed price from a retail web page that exposes the same product through multiple surfaces (structured data, analytics dataLayer, raw DOM attributes)
trigger: use this when choosing which on-page source to parse a product's displayed price from
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): on Buscalibre, the local/displayed price lives in the product page's JSON-LD (schema.org Offer, priceCurrency per country); the analytics dataLayer `precio_producto` value and the listing's `data-precio` attribute are instead a per-country BASE price (local = base x a fixed rate), not the price actually shown to the shopper"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a retail page exposed the "same" price value through at least three surfaces — structured
JSON-LD data, an analytics `dataLayer` push, and a raw `data-*` attribute on the listing markup — but the
analytics/attribute values encoded a different, internal BASE price (used to derive the per-country
displayed price via a fixed conversion rate), not the price actually shown to the shopper.

**Lesson:** a site's analytics instrumentation (`dataLayer`, tracking pixels) and ad-hoc `data-*`
attributes are built for the site's OWN internal/marketing purposes and are not guaranteed to carry the
same semantic value as what is rendered on screen — especially for anything currency/locale-dependent.
Structured, standards-based markup (schema.org JSON-LD `Offer`/`price`/`priceCurrency`) is both more
stable across site redesigns and more likely to match the actually-displayed value, because it is what
search engines and price-comparison crawlers rely on.

**Apply next time:** when a page offers more than one source for a price (or any other locale-sensitive
value), prefer the structured schema.org/JSON-LD data over analytics `dataLayer` pushes or raw `data-*`
attributes — and verify by comparing the parsed value against the literally rendered, visible text on a
real page before trusting either source.
