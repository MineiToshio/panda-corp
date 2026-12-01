---
id: LESSON-0745
type: gotcha
domain: testing
tags: [cloudflare-workers, vitest-plugin, d1, test-isolation, rollback]
context: writing D1/Workers storage-backed tests with `@cloudflare/vitest-plugin` 1.x and expecting per-test isolation
trigger: use this when D1/Workers storage state appears to leak between tests in a `@cloudflare/vitest-plugin`-based suite
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): `@cloudflare/vitest-plugin` 1.x has no automatic per-test storage rollback — call `reset()` and re-run migrations in `beforeEach` to get isolation"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0431, LESSON-0464, LESSON-0760]
---

**Situation:** tests written against `@cloudflare/vitest-plugin` 1.x's simulated D1/Workers storage
expected the kind of automatic per-test rollback that many DB-testing setups provide (a transaction
rolled back after each test) — but the plugin does not provide this automatically; storage state
persists across tests within the same run unless explicitly reset.

**Lesson:** `@cloudflare/vitest-plugin`'s simulated storage behaves more like a long-lived shared
database than a transactional per-test sandbox — test isolation is the test SUITE's responsibility, not
something the plugin gives you by default. This mirrors the general "DB-dependent gate must self-
provision/reset its database" discipline already known for other stacks (LESSON-0431), applied here to
the Workers-specific plugin.

**Apply next time:** in any `@cloudflare/vitest-plugin`-based test suite, explicitly call the plugin's
`env.<BINDING>.reset()` (or equivalent) and re-apply migrations/seed data in a `beforeEach` hook to get
clean per-test state — never assume isolation is automatic just because the storage is "simulated."
