---
id: LESSON-0747
type: gotcha
domain: serverless-infra
tags: [sentry, cloudflare-workers, test-isolation, order-dependence]
context: writing integration tests that toggle Sentry on/off via configuration/options and assert the resulting behavior (e.g. "Sentry off" should mean no error is reported)
trigger: use this when a "Sentry off" (or any Sentry-configuration) integration test passes or fails depending on what OTHER tests ran before it in the same file/suite
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): the Sentry Cloudflare client is cached per isolate, so '\"Sentry off\" integration' tests are order-dependent; test the OPTIONS FUNCTION directly instead of relying on the cached client"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0678, LESSON-0760]
---

**Situation:** an integration test asserting "when Sentry is configured off, nothing gets reported"
passed or failed depending on test ORDER — because `@sentry/cloudflare`'s client is cached per Workers
isolate (the runtime process), so a PRIOR test in the same run that initialized Sentry "on" left a live
client cached, and a later "off" test observed that stale cached client instead of a fresh evaluation of
its own options.

**Lesson:** a Cloudflare Workers isolate-cached client (Sentry's, or any SDK that caches its
initialization per isolate for performance) does not reset between tests the way a fresh-module-per-test
runner might assume — this is the same class of global-state test pollution LESSON-0678 documents more
generally (shuffled test order reveals it), applied here to a specific SDK's caching behavior.

**Apply next time:** when testing Sentry (or any isolate-cached SDK client) configuration behavior,
don't assert against the live/cached client singleton — call and assert directly on the OPTIONS-
RESOLUTION function (the pure logic that decides what the client would be configured with) instead, so
the test is independent of whatever got cached by earlier tests in the same isolate.
