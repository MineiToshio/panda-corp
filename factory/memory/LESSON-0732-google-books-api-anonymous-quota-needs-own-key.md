---
id: LESSON-0732
type: gotcha
domain: data-ingestion
tags: [google-books-api, api-key, quota, external-integration]
context: calling the Google Books API (volumes search/lookup) without supplying an API key
trigger: use this when integrating the Google Books API for ISBN/title lookups or metadata enrichment
source: "panda-libre .pandacorp/run/lessons.md (D3 feasibility spike research, 2026-11-30/12-01, agent-inferred): Google Books API calls with no API key returned 'Quota exceeded' — a shared anonymous quota, not this project's own rate limit"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** calling the Google Books API without an API key hit "Quota exceeded" almost immediately.
This is NOT a per-project rate limit — anonymous/keyless requests share one global quota pool across
every unauthenticated caller on the internet, so it can be exhausted by other traffic entirely unrelated
to the current project.

**Lesson:** never integrate the Google Books API keyless, even for a quick research spike or a low-volume
feature — the anonymous quota is shared and unpredictable, so "it worked in my test" gives no signal about
production reliability.

**Apply next time:** always provision and use a project-scoped Google Cloud API key for any Google Books
API integration, from the first exploratory call. Record the key in the project's secrets per
`external-services.md`, never rely on the keyless default even temporarily.
