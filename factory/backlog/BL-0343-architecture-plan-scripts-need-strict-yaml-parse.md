---
id: BL-0343
type: bug
area: plugin-skill
title: "architecture plan checks (waves/ac-matrix/plan-consistency/flip-active) accept WO frontmatter that strict YAML parsers reject"
status: open
severity: p2
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01): the architecture plan scripts accepted a work-order frontmatter with an unquoted `title: A: B` value — valid under the scripts' own lenient parsing, but rejected by Mission Control's strict YAML reader when it later tried to read the same file"
closes:
links: [LESSON-0534]
---

## Problem
`plugin/skills/architecture/scripts/{waves,ac-matrix,plan-consistency,flip-active}.mjs` parse work-order
frontmatter leniently enough to accept a value like `title: A: B` (an unquoted scalar containing a second
colon-space, which is not valid YAML scalar syntax under a strict parser) without complaint. Mission
Control's own YAML reader (used to render the work-order in the UI) uses a strict YAML parser and rejects
the same file outright. The architecture gates (readiness/consistency/grounding) all passed on a plan
containing this malformed frontmatter, so the defect was invisible until Mission Control tried to read
the work order — by which point the plan had already been flipped active and construction may have
started against it. This is the same general shape as LESSON-0534 ("YAML frontmatter literal backslash
needs single quotes") — a work-order author producing YAML that a lenient in-house parser tolerates but a
spec-compliant one does not.

## Root cause
The plan scripts' frontmatter parser (whatever YAML library/regex approach they use) is more permissive
than the YAML spec that Mission Control's reader enforces — so a syntactically-invalid-but-plausible-
looking value can pass every mechanical architecture check and only fail downstream, in a different tool,
with no connection drawn back to "the work order's frontmatter is malformed."

## Fix plan
Add a STRICT YAML parse step to the architecture plan checks (a single shared validation point all four
scripts can call, or folded into the existing frontmatter-reading helper they share) that fails loud on
any work-order frontmatter a strict YAML parser (the same library/semantics Mission Control's reader
uses) cannot parse — surfaced as a readiness-gate-class finding (DR-100), not a silent pass. Prefer
fixing this at the SHARED frontmatter-reading helper (if the four scripts already share one) so the fix
applies once, not four times.

## Tests (prove the fix — TDD, RED → GREEN)
A fixture work order with an unquoted `title: A: B`-style value: assert the plan-check scripts currently
accept it (RED-before evidence), then assert the fix rejects it with an actionable "quote this YAML
scalar" message (GREEN). Cross-check the fixture against the actual strict YAML library Mission Control
uses, to confirm the fix's strictness matches that downstream consumer exactly (no over- or under-
strictness).

## Done when
- The strict YAML parse step is wired into the shared architecture plan-check path; the fixture test
  above is green.
- `factory/standards/build-orchestration.md` or the architecture skill's `references/gates.md` notes the
  check; plugin version bumped (PATCH, no behavior change beyond a new fail-closed check).

## Out of scope
- Rewriting the plan scripts' YAML parsing library wholesale (only the strictness gap for work-order
  frontmatter is in scope).
