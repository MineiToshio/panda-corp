---
id: LESSON-0769
type: pattern
domain: observability
tags: [sentry, alerting, email, operational-alerts]
context: deciding how a backend/pipeline surfaces operational failures (job failures, ingestion errors, quota exhaustion) to the owner
trigger: use this when choosing or reviewing the delivery channel for operational failure alerts in a project that already has Sentry wired for error tracking
source: "panda-libre .pandacorp/run/lessons.md 2026-12-03 (owner-stated)"
provenance: owner-stated
created: 2026-12-04
status: active
promotion: none
confidence: high
times_applied: 0
applied_in: []
links: []
---

**Situation:** a project already instrumented with Sentry for error tracking faced the question of how
to notify the owner of operational failures (a job failing, an ingestion run erroring out, a quota being
exhausted) — a separate transactional-email provider (e.g. Resend) was one option on the table.

**Lesson:** operational failure alerts route through Sentry — capture the failure as a Sentry event and
let a Sentry alert rule deliver the notification — rather than standing up a second provider (email,
Resend, etc.) purely for ops alerting. Sentry is already the error-tracking source of truth; routing
alerts through it avoids a second delivery pipeline with its own setup, credentials and failure modes for
a capability Sentry already covers.

**Apply next time:** when a project needs operational-failure notifications and Sentry is already (or
will be) wired for error tracking, default to Sentry events + Sentry alert rules; reach for a dedicated
email provider only for user-facing transactional email, not internal ops alerting.
