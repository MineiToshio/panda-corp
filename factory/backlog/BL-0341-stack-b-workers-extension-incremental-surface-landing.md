---
id: BL-0341
type: change
area: templates
title: "Add a sanctioned incremental-landing contract for extension surfaces to the stack-b-workers-extension gates"
status: done
severity: p1
opened: 2026-11-30
closed: 2026-11-30
source: "panda-libre architecture session (work-order planning: seven waves, surfaces land progressively)"
closes: "stack-b-workers-extension incremental-landing contract (pendingProfiles/pendingStates/POPUP.pending + surfaces stage); canary 40/40; plugin 11.4.0, overlay 9.13.0"
links: [BL-0339, BL-0340, DR-056, DR-059, DR-079]
---

## Problem
panda-libre's build lands in seven waves: the product-page mount comes first, the popup and the static site in wave 6.
The canonical stack-b-workers-extension browser gates (BL-0339/0340) made `smoke.spec.ts` RED while `HOST_PAGES` was
empty. `visual.spec.ts` failed on any unmapped oracle profile and compared every state of a mapped one. So every
full-gate landing before the last wave was RED by construction. Stack A avoids this with per-route registration and
`missing` baselines blessed at the feature gate. This stack had no equivalent, and the project's work-order map assumed
a "pending profile" declaration the harness did not support.

## Fix plan
1. `e2e/_types.ts`: `ORACLE.pendingProfiles`, `ORACLE.pendingStates` (exact key or "/"-ended prefix) and
   `POPUP.pending`, each mapping to the work order that builds the surface.
2. `visual.spec.ts` reports pending states as `pending-surface` annotations and never compares them. `shell.spec.ts`
   reports a pending popup. `smoke.spec.ts` accepts an empty `HOST_PAGES` while something is pending.
3. New `check-surfaces.mjs` + verify.sh `surfaces` stage (derived through
   `derive-stack-b-workers-extension-verify.py`):
   - always RED on an invalid or stale declaration;
   - RED on any pending entry when completeness is required (`PANDACORP_REQUIRE_COMPLETE_SURFACES=1` at build
     close-out, or `phase: release`);
   - otherwise prints the pending list.
4. Canary negatives; a harness-test green-side probe; STACK.md contract section; skills references; version bump.

## Tests (prove the fix — TDD, RED → GREEN)
`bash plugin/scripts/test-stack-b-workers-extension-harness.sh`:
- a popup declared pending lands green: the surfaces stage reports it, the browser gates pass and its state is not
  compared;
- the surfaces stage is RED for it with completeness required;
- the canary reds on: pending at close-out, pending at `phase: release`, a stale profile, a profile both mapped and
  pending, and an unmatched state key.

## Done when
The harness test passes; canary 0 rotted; docs and versions updated; `validate-backlog.sh` green.
