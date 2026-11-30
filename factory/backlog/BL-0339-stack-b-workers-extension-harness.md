---
id: BL-0339
type: change
area: templates
title: "Build the canonical gate harness for the Workers + D1 API / WXT MV3 extension monorepo stack variant"
status: done
severity: p1
opened: 2026-11-30
closed: 2026-11-30
source: "owner/conversation — panda-libre architecture phase, step 6a (BL-0016, DR-105): stack B ships no verify.sh and stack A's harness passes the data-layer and API-contract guards vacuously on a pnpm-workspace monorepo"
closes: "plugin/templates/stack-b-workers-extension/ (canonical harness, canary 32/32), plugin 11.2.0, overlay 9.11.0"
links: [BL-0016, DR-059, DR-079, DR-105, DR-140, DR-055, DR-056, DR-074, DR-075]
---

## Problem
panda-libre (architecture phase) locked Cloudflare Workers + Hono + D1/Drizzle for the API and WXT + Preact for a
Chrome MV3 extension, in a pnpm workspace (`packages/api`, `packages/extension`, `packages/shared`; panda-libre
ADR-0016/0017/0019). The factory ships a canonical gate harness only for stack A (Next.js, one root `src/`).
`plugin/templates/stack-b-hono/` is provisional prose with no `verify.sh`. Running stack A's `verify.sh` on the
monorepo is fail-open: the data-layer guard is vacuous without Prisma, the API-contract guard is vacuous without
`src/app/api`, madge/structure guard look only at `src/`, `tsc --noEmit` ignores project references, and the browser
gates assume a Next production server. Architecture step 6a forbids a project-local harness: the canonical one must be
built and proven in the factory first. No panda-libre work order can start until it exists.

## Fix plan
Add a NEW stack directory `plugin/templates/stack-b-workers-extension/` (a stack-B variant, kept separate from
`stack-b-hono/` because that guide is a Node container + Postgres service with a different gate contract; mixing both
in one verbatim set would make one of them fail-open). Projects declare it as their stack in `architecture.md` and
`/pandacorp:upgrade` resolves `templates/stack-b-workers-extension/` with no special casing.

1. `verify.sh` — forked from stack A's canonical script, keeping every shared mechanism verbatim (owner lock, gate
   report, host slot, `--since/--only/--files/--light/--tests/--affected/--diagnose-unit`, seeds, ledger, policy,
   green stamp). Multi-package changes:
   - source roots `packages/*/src` for the structure guard, madge (`packages/*/src`) and live-data scanning; a missing
     `packages/{api,extension,shared}/src` is RED (no vacuous pass).
   - `data-layer`: RED on any `drizzle-orm*` import or a named `D1Database` import, or raw `env.DB` access, outside
     `packages/api/src/queries/` and `packages/api/src/db/`; RED when Drizzle is a dependency but `queries/` is missing.
   - `api-error-contract`: paren-balanced scan of Hono `c.json/text/body/html/newResponse`, `c.status()`, `new
     Response(…{status})` with a 4xx/5xx literal outside the shared `problem()` helper; RED when Hono is a dependency
     and `packages/api/src/lib/problem.ts` is missing.
   - `tsc -b` (project references); Vitest projects through the root config; `--since` → `vitest --changed`.
   - `database-clean`: RED when a Vitest/Wrangler config or test opts into persisted state, or when the run mutated any
     `packages/*/.wrangler/state` (fingerprint before vs after).
   - new stages `migration-drift` (`.pandacorp/check-migrations.mjs`: schema↔migrations drift via drizzle-kit, empty→N
     and N-1→N on representative rows with node:sqlite), `seed-validate` (`.pandacorp/check-seeds.mjs`: every seed file
     parsed by its registered Zod schema), `manifest` (`wxt build` + `.pandacorp/check-manifest.mjs` against the
     project's reviewed `manifest-policy.json`).
   - browser gates: `e2e/ext-server.mjs` (fresh `wrangler dev` state + `wxt build --mode e2e`) replaces
     `prod-server.mjs`; smoke (extension loads, panels mount on fixtures, no console errors), shell (single mounts +
     popup render) and visual (Shadow-DOM captures vs the prototype through `oracle-states.json`, pixelmatch slices).
     Responsive declared desktop-only, hydration N/A.
2. `canary.sh` — generated negative corpus for every gate above, including the new guards and stages.
3. `biome.json` (Preact profile), `knip.json` (workspaces), `vitest-policy.ts` (workspace helpers + ephemeral Workers
   storage assertion), canonical e2e set, `STACK.md`.
4. A runnable fixture monorepo `plugin/scripts/fixtures/stack-b-workers-extension/` and
   `plugin/scripts/test-stack-b-workers-extension-harness.sh` that installs the templates verbatim into a temp copy,
   runs the full `verify.sh` (green) and `verify.sh --canary` (every negative fixture RED).
5. Architecture `references/stack-install.md` + `stack-b-hono/STACK.md` pointer; plugin decision log; semver bump.

## Tests (prove the fix — TDD, RED → GREEN)
- `bash plugin/scripts/test-stack-b-workers-extension-harness.sh`: full `verify.sh` on the green fixture exits 0 with
  every sub-gate present in `gate-report.json`; `verify.sh --canary` exits 0 with every canaried gate rejecting its
  generated broken input (the negative corpus); stack A's original `verify.sh` run on the same fixture is shown to pass
  the data-layer and API guards vacuously (the RED-before evidence).

## Done when
- The harness test above is green and the canary reports 0 rotted gates.
- `STACK.md`, `references/stack-install.md` and the plugin decision log are updated; plugin version bumped and manifests
  regenerated; `validate-backlog.sh` green.

## Out of scope
- Installing the harness into panda-libre (that project's own architecture step copies it verbatim).
- `/pandacorp:upgrade` code changes beyond what the stack-dir resolution already does.
- Changing stack A or `stack-b-hono/`'s Node/Postgres contract.
