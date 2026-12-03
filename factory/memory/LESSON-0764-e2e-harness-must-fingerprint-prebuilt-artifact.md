---
id: LESSON-0764
type: gotcha
domain: testing
tags: [e2e, playwright, stale-build, fingerprint, browser-extension]
context: an e2e harness that boots a server/extension against a PRE-BUILT artifact (a compiled extension bundle, a production build) rather than building fresh on every run
trigger: use this when an e2e test fails for a reason that doesn't match the current source — check whether the harness is serving a stale pre-built artifact before trusting the failure as a real regression
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-01/02 (agent-inferred): e2e/ext-server.mjs reused a stale built extension bundle, so a scope test failed for the wrong reason; fixed by fingerprinting build inputs so the harness rebuilds when they change"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0480, LESSON-0604]
---

**Situation:** an e2e harness (`e2e/ext-server.mjs`) started a browser extension from a pre-built bundle
on disk rather than rebuilding it for every run. After a source change, the harness kept serving the
OLD bundle — nothing invalidated it — so a test that should have exercised the new behavior failed
against the stale one instead, with a failure message that read like a real scope/behavior bug rather
than "you're testing yesterday's build."

**Lesson:** this is the same family as LESSON-0604's "the suite went red right after a change, but is the
change actually the cause" discipline, specialized to build artifacts rather than framework upgrades: any
e2e harness that boots against a pre-built artifact (an extension bundle, a compiled binary, a production
build directory) rather than compiling fresh every run needs an explicit staleness check — fingerprint the
artifact's build inputs (source files, config, dependency lockfile) and rebuild whenever that fingerprint
changes, rather than trusting whatever happens to already be on disk. Without it, a failure that is really
"the harness served an old build" is indistinguishable from a genuine regression, and debugging it wastes
time looking at the wrong commit.

**Apply next time:** when an e2e/integration harness depends on a pre-built artifact instead of building
fresh on every invocation, fingerprint its build inputs and force a rebuild on any mismatch before the
harness boots — and when an e2e failure's symptom doesn't match the diff that supposedly caused it, check
for a stale pre-built artifact before deeper debugging.
