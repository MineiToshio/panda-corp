---
id: LESSON-0758
type: gotcha
domain: testing
tags: [playwright, bfcache, cdp, browser-extension, content-script, isolated-world]
context: testing a browser extension's content script in Playwright, where a CDP `Runtime.evaluate` call is used to re-trigger or inspect the content script's isolated-world execution
trigger: use this when a browser-extension content script appears to re-run unexpectedly during a Playwright test, with no corresponding page navigation or reload
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): Playwright disables bfcache (back-forward cache); a CDP `Runtime.evaluate` call in the extension's isolated world re-runs a content script without needing any extra permissions"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: []
---

**Situation:** a content script appeared to re-execute inside a test, with no page navigation or
explicit reload triggering it. Two Playwright/CDP-specific facts combine to explain this: Playwright
disables the browser's back-forward cache (bfcache) by default (so back/forward navigations are always
full reloads, not bfcache restores — a known Playwright testing-mode difference from normal browser
behavior), and a CDP `Runtime.evaluate` call targeting the extension's content-script ISOLATED WORLD can
itself re-run that content script's top-level code, with no special permission required beyond CDP
access.

**Lesson:** when testing a browser extension via Playwright/CDP, a content script's execution lifecycle
does not match what it would be in a normal, interactively-used browser — bfcache being off changes when
reloads happen, and CDP's ability to evaluate directly inside the isolated world is itself a trigger for
re-running the script, independent of any user-visible navigation event.

**Apply next time:** when a content script's re-execution timing matters for a test's correctness (e.g.
asserting it runs exactly once per page load), be explicit about whether the test harness itself (a CDP
`Runtime.evaluate` call into the isolated world) might be the thing causing an extra run — don't assume
re-execution implies a real navigation/reload happened, and account for Playwright's bfcache-disabled
default when reasoning about back/forward test scenarios.
