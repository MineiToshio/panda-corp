---
id: LESSON-0773
type: gotcha
domain: agent-tooling
tags: [claude-in-chrome, browser-extension, cross-extension, debugging]
context: using Claude in Chrome's javascript_tool/screenshot against a page where a THIRD-PARTY browser extension (not Claude's own) injects UI
trigger: use this when Claude in Chrome's javascript_tool or screenshot tool errors with "Cannot access a chrome-extension:// URL of different extension" on a page that hosts another extension's injected content
source: "panda-libre .pandacorp/run/lessons.md 2026-12-03 (agent-inferred)"
provenance: agent-inferred
created: 2026-12-04
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0199, LESSON-0737]
---

**Situation:** debugging a browser extension's injected UI on a real host page (Buscalibre), Claude in
Chrome's `javascript_tool` and `screenshot` failed with "Cannot access a chrome-extension:// URL of
different extension" — the page contains a THIRD-PARTY extension's own `chrome-extension://` frame,
which Chrome's extension-isolation model blocks a different extension (Claude's) from reaching into or
screenshotting across.

**Lesson:** this is a Chrome extension-isolation boundary, not a Claude-in-Chrome bug or a sign the
target extension is broken/inactive — same-origin, read-only JavaScript against the HOST PAGE itself
still works fine (e.g. `fetch()` of a plain same-origin path like `/robots.txt`). When the actual
question is "is the third-party extension even running," that is answerable WITHOUT touching its
isolated frame at all: `fetch()` the dashboard/list endpoints the extension's content script would call,
or probe one of the extension's own web-accessible resources (e.g. a font it serves) from the host page's
origin — both prove liveness without crossing the extension-isolation boundary.

**Apply next time:** on a "different extension" access error, don't treat it as evidence the target
extension is dead or the tooling is broken; fall back to same-origin host-page JS to check the extension's
observable side effects (network calls it would trigger, web-accessible resources it serves) before
spending time debugging the extension's own code.
