---
id: LESSON-0771
type: gotcha
domain: serverless-infra
tags: [sentry, cloudflare-workers, cron-monitors, deduplication]
context: wiring Sentry Cron Monitor check-ins for a Cloudflare Workers scheduled handler via @sentry/cloudflare's cronTriggersIntegration
trigger: use this when adding Sentry Cron Monitor check-ins to a Cloudflare Workers scheduled handler, or when a recurring Sentry alert for a repeatedly-failing scheduled job stops showing up after the first occurrence
source: "panda-libre .pandacorp/run/lessons.md 2026-12-03 (agent-inferred)"
provenance: agent-inferred
created: 2026-12-04
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** `@sentry/cloudflare` >= 11.17 ships `cronTriggersIntegration({ monitorSlug })` to produce
Sentry Cron Monitor check-ins from `withSentry`'s `scheduled` handler — it is NOT a default integration,
it must be added explicitly. Separately, Sentry's `captureMessage` deduplication drops consecutive
identical messages, so a recurring alert whose title never changes (e.g. the same literal string on every
run) only ever surfaces once even though the underlying condition recurs daily.

**Lesson:** two distinct gotchas compound here: (1) Cron Monitor check-ins require explicitly adding
`cronTriggersIntegration({ monitorSlug })` to the Sentry config — it will not appear just by using
`withSentry`; (2) any recurring alert raised via `captureMessage` (cron-related or not) needs a varying
component in its message/title, or Sentry's dedupe treats every subsequent occurrence as the same event
and never re-surfaces it.

**Apply next time:** when wiring Sentry Cron Monitors on a Cloudflare Workers scheduled handler, add
`cronTriggersIntegration({ monitorSlug })` explicitly; and for any recurring `captureMessage`-based alert
expected to fire repeatedly, include a varying part (e.g. the UTC day) in the message so Sentry's dedupe
doesn't silently swallow every occurrence after the first.
