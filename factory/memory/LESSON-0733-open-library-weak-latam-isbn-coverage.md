---
id: LESSON-0733
type: library-verdict
domain: data-ingestion
tags: [open-library, isbn, book-metadata, latam, library-verdict]
context: resolving ISBNs or book metadata for Latin American / non-English-market editions via the Open Library API
trigger: use this when choosing a book-metadata/ISBN-resolution source for a catalog that includes Latin American publisher editions
source: "panda-libre .pandacorp/run/lessons.md (D3 feasibility spike research, 2026-11-30/12-01, agent-inferred): Open Library resolved only 2 of 7 real Buscalibre ISBNs sampled, and only the Spanish (Salamandra) ones — none from LatAm publishers"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: []
---

**Situation:** a sample of 7 real ISBNs from a Latin American book retailer (Buscalibre) was checked
against the Open Library API. Only 2 resolved, both from a Spanish (Spain) publisher — none of the
Latin American publishers' editions were found.

**Lesson:** Open Library's catalog coverage skews heavily toward English-language and Spain-published
editions; it is not a viable primary source for Latin American publisher editions or ISBNs. A small
sample (7 ISBNs) is not a rigorous benchmark, but the gap (0/5 for non-Spain editions) is large enough to
treat as a real signal, not noise.

**Apply next time:** when a catalog/project needs book metadata for Latin American editions
specifically, do not default to Open Library as the sole or primary source — budget for a fallback
(a retailer's own structured data, a regional ISBN registry, or manual curation) and verify coverage on a
real sample from the target market before committing to it architecturally.
