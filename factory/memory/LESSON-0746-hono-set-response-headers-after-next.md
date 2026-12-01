---
id: LESSON-0746
type: gotcha
domain: serverless-infra
tags: [hono, response-headers, middleware, cloudflare-workers]
context: writing Hono middleware that needs to set response headers on every request, including ones where a downstream handler returns its own raw `Response` object
trigger: use this when a Hono middleware's `c.header(...)` call before `await next()` does not end up on the actual response sent to the client
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): in Hono, set response headers on `c.res` AFTER `await next()`; `c.header(...)` called BEFORE `next()` is lost whenever the downstream handler returns a raw `Response` object (rather than using `c.json`/`c.text`/etc.)"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a Hono middleware called `c.header('X-...', value)` BEFORE `await next()`, intending to
set a header on every response. For most handlers this worked, but handlers that returned a raw
`Response` object directly (instead of using Hono's `c.json`/`c.text`/`c.html` helpers) silently dropped
the header — the raw `Response` replaces `c.res` wholesale, discarding whatever was set on it earlier in
the middleware chain.

**Lesson:** `c.header()` mutates `c.res` in place, but a downstream handler returning its own `new
Response(...)` (or any raw Response) REPLACES `c.res` rather than merging into it — so header mutations
made before `next()` only survive for handlers that use Hono's own response helpers, not ones that build
a raw `Response`.

**Apply next time:** in Hono middleware that must guarantee a header on EVERY response regardless of how
the downstream handler builds its Response, set/mutate headers on `c.res` AFTER `await next()` (not
before) — this reads/writes whatever response actually exists at that point, including a raw `Response`
a handler returned.
