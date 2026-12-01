---
id: BL-0348
type: bug
area: templates
title: "stack-b-workers-extension's canonical e2e/visual.spec.ts cannot render prototype states addressed by query-style routes or needing a 'js' action, blocking most fidelity states"
status: done
severity: p1
opened: 2026-12-01
closed: 2026-12-01
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01, tagged 'WO-06-001 review'): the canonical `e2e/visual.spec.ts` template's `prototypeUrl` treats a query-style oracle-state route (`?store=CL#...`) as a FILE PATH rather than a URL with query parameters, and has no support for a 'js' action (an in-page script step needed to set up some states) — 95 of 153 panda-libre fidelity states had to stay `pending` in the oracle because the harness itself cannot render them, not because the surfaces aren't built yet"
closes: "Query routes and async js actions in plugin 11.5.0 / overlay 9.14.0. Harness green, canary passed."
links: [BL-0339, BL-0340, BL-0341]
---

## Problem
`stack-b-workers-extension`'s shipped `e2e/visual.spec.ts` (BL-0339/0340's canonical visual gate) builds
each oracle state's URL via a `prototypeUrl` helper that assumes every route is a bare hash fragment
appended to one static prototype file path (`prototype.html#state`). panda-libre's frozen
`oracle-states.json` needs query-string-bearing routes (`?store=CL#state`) to parametrize which store/
locale a state represents, and `prototypeUrl` mis-handles the `?` as if it were part of a file path rather
than a URL query component — so those states fail to even LOAD, let alone compare. Separately, some
states need a small in-page script action (a "js" action type) to reach a particular configuration before
capture (e.g. toggling a setting), which the harness's current action vocabulary does not support at all.
Together, these two capability gaps block the MAJORITY (95 of 153) of this project's fidelity states from
ever being captured/compared — this is distinct from BL-0341's `pendingProfiles`/`pendingStates`
mechanism, which defers states that are not YET built; these states ARE built, the harness simply cannot
render their addressing scheme.

## Root cause
`e2e/visual.spec.ts`'s `prototypeUrl` and action-vocabulary were designed against the simpler case every
prior canonical-harness fixture exercised (hash-only routes, declarative `prepare`/`act` steps with no
need for arbitrary script execution) — a capability gap that only surfaces on a project whose prototype
genuinely needs parametrized (query-string) routes and a scripted setup action.

## Fix plan
1. Fix `prototypeUrl` (or wherever the harness builds the navigation URL for an oracle state) to treat a
   `?`-bearing state key as `<file>?<query>#<hash>` correctly — parse query parameters and the hash
   fragment as distinct URL components, not as one opaque path string.
2. Add a `js` action type to the harness's `act`/`prepare` action vocabulary (`e2e/_types.ts` and
   `e2e/oracle/**`): an action that evaluates a short, reviewed script in the page context before capture,
   with the same provenance/review discipline as other action types (no arbitrary unreviewed code at
   capture time).
3. Extend `plugin/scripts/test-stack-b-workers-extension-harness.sh`'s fixture to include at least one
   query-style route state and one `js`-action state, so the canonical harness test itself exercises both
   capabilities going forward.

## Tests (prove the fix — TDD, RED → GREEN)
The extended fixture's query-style and `js`-action states fail to render/compare today (RED-before,
reproducing panda-libre's actual symptom on a minimal fixture); after the fix, both render and compare
correctly against their captured baselines (GREEN). `verify.sh --canary` still reports 0 rotted gates.

## Done when
- The harness test's new fixture states pass; canary reports 0 rotted gates.
- `STACK.md` documents the query-route and `js`-action support; plugin/overlay versions bumped.
- panda-libre's own `oracle-states.json` can drop its 95 `pending` entries once it re-syncs the fixed
  template (tracked separately, in that project, not part of this item's scope).

## Out of scope
- Re-running panda-libre's own design-freeze capture against the fixed harness (that is this item's
  closing project's own follow-up, once the template ships).

## Resolution

Plugin 11.5.0 and overlay 9.14.0 extend the canonical Stack B Workers + MV3 visual gate with
query-aware prototype routes and reviewed async `js` actions. Differential tests confirm the
legacy hash and mock-file behavior. The independent harness run passed both new states, rejected
a throwing action and passed the canary. The fixture also includes a wrong-store query probe
that expects a pixel mismatch.

Follow-up: `prototype.anchor_offset` geometry is outside this gate's measurements. A check for
that field would require a separate change.
