---
id: LESSON-0772
type: gotcha
domain: serverless-infra
tags: [cloudflare-workers, cron-triggers, sentry, scheduling]
context: writing a Cloudflare Cron Trigger schedule expression (wrangler.toml `[triggers] crons`) that includes a weekday field
trigger: use this when a Cloudflare Workers deploy fails its trigger-provisioning step with error code 10100, or when a Sentry Cron Monitor's schedule silently disappears for a cron expression that names Sunday as weekday 0
source: "panda-libre .pandacorp/run/lessons.md 2026-12-03 (agent-inferred)"
provenance: agent-inferred
created: 2026-12-04
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0771]
---

**Situation:** Cloudflare Cron Triggers number weekdays 1=Sunday through 7=Saturday, and REJECT `0`
outright — a cron expression using the common Unix convention (`0`=Sunday) fails the deploy's trigger-
provisioning step with error code 10100. Separately, `@sentry/cloudflare`'s `cronTriggersIntegration`
(LESSON-0771) also cannot convert a `0`-numbered weekday to Sentry's own Cron Monitor schedule format —
it silently drops the monitor's schedule instead of erroring.

**Lesson:** Cloudflare's cron weekday numbering is non-standard (1-7, Sunday-first, no zero) and differs
from the POSIX/Unix cron convention (0-6 or 0-7, Sunday=0) most engineers default to; both the deploy
pipeline and Sentry's own cron integration fail on a `0`, but one fails LOUD (deploy error 10100) and the
other fails SILENT (schedule just doesn't appear in Sentry).

**Apply next time:** write Cloudflare Cron Trigger weekday fields as the three-letter names (`SUN`-`SAT`)
instead of numbers wherever the syntax allows it, sidestepping the numbering mismatch entirely; if a
numeric weekday is unavoidable, use 1-7 with Sunday=1, never 0.
