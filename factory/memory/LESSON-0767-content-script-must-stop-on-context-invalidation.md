---
id: LESSON-0767
type: gotcha
domain: browser-extensions
tags: [manifest-v3, content-script, wxt, context-invalidation, chrome-storage]
context: a Manifest V3 extension's content script keeps running in an already-open tab after the extension itself is reloaded/updated/disabled
trigger: use this when debugging a browser extension where an open tab throws a misleading storage-permission error, or keeps firing timers/listeners, right after the extension was reloaded during development or updated in production
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (agent-inferred)"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0025, LESSON-0749, LESSON-0758]
---

**Situation:** after an extension reload (common during development, but also happens on an update in
production), a content script already injected into an open tab becomes "orphaned" — its execution
context is invalidated, but the tab doesn't reload, so the old script keeps running. It then tried to
access `chrome.storage`/`wxt/storage` and got back a misleading error suggesting the `storage` permission
was missing, when the real problem was that the script's own extension context no longer exists.

**Lesson:** Manifest V3 extension APIs throw a generic/misleading error (not a clear "your context was
invalidated" message) when called from a content script whose extension context has already been
invalidated — a developer chasing the literal error text (missing permission) will not find the real bug.
An orphaned content script must detect invalidation explicitly (the runtime typically exposes a way to
check, e.g. a `chrome.runtime.id` check or an `onInvalidated`-style event depending on the framework) and
proactively STOP all of its own work on it: clear its timers, remove its event listeners, abort any
in-flight fetches, and avoid touching extension APIs — rather than letting stale code keep running and
surfacing confusing downstream errors.

**Apply next time:** build every content script to detect its own context invalidation on startup and
treat it as a first-class lifecycle event: cancel timers/listeners/fetches and stop doing any extension-API
work once invalidated. If a storage/permission-shaped error appears in a tab that predates the latest
extension reload/update, check context invalidation before trusting the literal error message.
