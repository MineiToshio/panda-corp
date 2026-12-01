---
id: LESSON-0737
type: gotcha
domain: agent-tooling
tags: [claude-in-chrome, chrome-web-store, web-fetch, locale]
context: using the Claude in Chrome tool to read or interact with a chromewebstore.google.com listing page (e.g. checking reviews/ratings for a competing extension)
trigger: use this when researching a Chrome Web Store listing (competitor extension reviews, ratings, descriptions) and Claude in Chrome is the first instinct
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): Claude in Chrome reported 'extensions gallery cannot be scripted' when attempting to read chromewebstore.google.com; switched to a plain web-fetch agent with a `?hl=es-419` query parameter to read the Spanish-language reviews instead"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0023]
---

**Situation:** Claude in Chrome refused to script/interact with a `chromewebstore.google.com` listing
page, reporting that the extensions gallery cannot be scripted (likely a Google-side restriction on
automating that surface, not a bug in the tool).

**Lesson:** the Chrome Web Store's own listing/gallery pages are off-limits to browser automation tools
like Claude in Chrome — this is a platform restriction, not something a retry or a different selector
will work around.

**Apply next time:** when researching a Chrome Web Store listing (competitor reviews, ratings,
description), skip Claude in Chrome for that specific surface and use a plain web-fetch agent instead; a
locale query parameter (e.g. `?hl=es-419`) controls which language the reviews/description render in, if
a specific locale's content is needed.
