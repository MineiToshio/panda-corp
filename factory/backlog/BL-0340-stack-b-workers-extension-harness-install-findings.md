---
id: BL-0340
type: bug
area: templates
title: "Fix the stack-b-workers-extension harness findings from its first real install (markdown scope, static-site visual surface, madge aliases)"
status: done
severity: p1
opened: 2026-11-30
closed: 2026-11-30
source: "panda-libre architecture session (first real install of BL-0339, byte-identical copy)"
closes: "stack-b-workers-extension: markdown out of Biome scope, static-site + computed-styles + axe visual gate, check-cycles.mjs; canary 35/35; plugin 11.3.0, overlay 9.12.0"
links: [BL-0339, DR-059, DR-079, DR-056]
---

## Problem
The first real install of `plugin/templates/stack-b-workers-extension/` (BL-0339) in panda-libre surfaced three defects:
1. **Blocker:** the canonical `biome.json` (Biome 2.6.8) includes `**` minus a few folders, so Biome formats ROOT
   markdown. The factory-managed `AGENTS.md` block is not Biome-formatted (`*assisted*` → `_assisted_`, blank lines
   around headings), so `verify.sh --light` is RED on a pristine overlay file.
2. **Gap:** the visual gate covers host pages and the popup only. panda-libre's frozen `oracle-states.json` also has a
   `static-site` profile (FRD-13 public pages, Worker static assets, mock prototype files, a 375 px frame, no JS), and
   the design's fidelity checklist requires computed-style (L1/L2) and axe (L4) checks.
3. **Gap (worse than the reported warning):** the madge CLI skips imports it cannot resolve: WXT's `@/…` alias and
   workspace subpath exports. Every cycle through an alias is invisible while the gate prints "No circular dependency
   found". With TypeScript 7 its `--ts-config` reader cannot run (no TS JS API).

## Root cause
1. The template's Biome scope was copied from stack A, written for Biome versions that ignored markdown.
2. The visual spec assumed every prototype route is a hash on one prototype file and every build profile lives in the
   extension context.
3. madge's CLI resolution has no tsconfig `paths`/package `exports` support in this layout and no fail-closed signal.

## Fix plan
1. `biome.json`: exclude `**/*.md` (markdown is `doc-lint`'s scope). The fixture root carries the pristine managed
   `AGENTS.md`/`CLAUDE.md`/`README.md` from `templates/shared/` so the full gate proves it stays green.
2. `e2e/visual.spec.ts` + `_types.ts`: mock-file prototype routes, a `site` build profile (Worker static assets under
   `wrangler dev`, plain context, optional no-JS), live computed-style comparison driven by the design's
   `computed-styles.json` (`ORACLE.computedStyles`), axe-core WCAG A/AA (serious/critical = RED) on the build capture.
   `ext-server.mjs build` runs the API package's optional `build:site`.
3. New `check-cycles.mjs` (madge API per package with tsconfig aliases + workspace exports resolved; RED on any
   unresolved local import); verify.sh's `madge` gate runs it.
4. Persist the verify.sh derivation script (`plugin/scripts/derive-stack-b-workers-extension-verify.py`) and fail the
   harness test when the template drifts from a fresh derivation of stack A's gate.

## Tests (prove the fix — TDD, RED → GREEN)
`bash plugin/scripts/test-stack-b-workers-extension-harness.sh`: RED-before evidence for Biome-on-markdown and for the
madge CLI missing an alias cycle; full `verify.sh` green on the fixture (now with a static-site oracle state, computed
styles and axe); `verify.sh --canary` with new negative fixtures (alias cycle, computed-style drift, axe violation).

## Done when
- The harness test passes and the canary reports 0 rotted gates.
- STACK.md, stack-install reference, upgrade skill and decision logs updated; plugin and overlay versions bumped.
