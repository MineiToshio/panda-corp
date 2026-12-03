---
id: LESSON-0768
type: gotcha
domain: browser-extensions
tags: [spa, navigation, history-api, content-script, visit-detection]
context: a content script or extension feature that triggers logic "when the user visits a specific page" on a target site built as an SPA (single-page app, hash or History API routing)
trigger: use this when a visit-triggered content-script feature works when the target URL is opened directly/via a full reload, but silently fails to fire when the user reaches the same view by clicking around inside the site (no full page load)
source: "panda-libre .pandacorp/run/lessons.md, 2026-12-02 (agent-inferred) — generalizes a site-specific finding: a target site's dashboard opened a tracked view by in-page navigation (hash/history) without a full page load"
provenance: agent-inferred
created: 2026-12-03
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0025, LESSON-0767]
---

**Situation:** a content-script feature that should trigger when the user visits a specific view on a
third-party site worked correctly when that view was opened via a direct navigation (typed URL, fresh
page load), but never fired when the user reached the exact same view by clicking around inside the
site — because the site is a single-page app and that in-app transition is a hash/History API change,
not a new page load. The feature's "did the user arrive at this view" detection only listened for the
page-load event, so it silently missed every SPA-internal arrival.

**Lesson:** on any modern web app built as an SPA, "the user is now viewing X" and "a new page finished
loading" are NOT the same event — most of a site's own internal navigation (clicking a menu item, opening
a modal route, a dashboard switching tabs) never fires a full page load, only a `history.pushState`/
`hashchange`-style transition. A content script or extension feature that gates on page-load alone will
work in manual testing (typing the URL directly reloads the page) and then quietly fail to fire for real
users navigating the normal way inside the site — the exact gap between "works when I test it" and
"works for users."

**Apply next time:** when a content-script/extension feature needs to detect "the user is now viewing
view X" on a target site, listen for BOTH a full page load AND in-page SPA navigation (hash changes,
`history.pushState`/`replaceState` interception, or a MutationObserver on the relevant DOM region) —
never assume a page-load listener alone covers every way a user can arrive at the tracked view.
