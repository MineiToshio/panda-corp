# Stack B variant — Workers API + MV3 browser extension monorepo (Hono · D1/Drizzle · WXT · Preact)

**Owner scope (DR-026/131):** PostHog and Sentry are installed only when each is explicitly approved for now in the architecture round. Deferred/excluded means no SDKs, stubs, credentials or provider checks. Decide multilingual features and SEO separately.

Installation guide for `/pandacorp:architecture` (BL-0339). Use case: a **Chrome MV3 extension** with its own small **edge API** on Cloudflare Workers (D1 for data), sharing rules and contracts between both sides. It is a variant of golden path B (Hono) deployed to Workers instead of a container, with D1 instead of Postgres. A headless Node + Postgres service stays on `stack-b-hono/`; a web app stays on stack A.

This stack ships its **canonical gate harness** (DR-059): installed byte-for-byte, conformance-checked by `/pandacorp:upgrade`, proven by `verify.sh --canary` (DR-079). The harness was proven on the fixture monorepo `plugin/scripts/fixtures/stack-b-workers-extension/` by `plugin/scripts/test-stack-b-workers-extension-harness.sh` (full `verify.sh` green, 40/40 canary checks RED on the negative corpus). `verify.sh` itself is DERIVED from stack A's canonical gate by `plugin/scripts/derive-stack-b-workers-extension-verify.py`; re-run it after any stack A change (the harness test fails on drift).

## Layout (the gate depends on it — fail-closed)

```
pnpm-workspace.yaml          packages: [packages/*]; allowBuilds for esbuild + workerd
package.json                 root devDependencies: biome, typescript, vitest, knip, madge, tsx,
                             @playwright/test, @axe-core/playwright, pixelmatch@7, pngjs,
                             @types/pngjs, @types/node
tsconfig.base.json           strict + noUncheckedIndexedAccess, moduleResolution bundler
tsconfig.json                { "files": [], "references": [shared, api, extension, e2e] }  ← `tsc -b`
vitest.config.ts             pandacorpWorkspaceVitest({...}) from .pandacorp/vitest-policy.ts
playwright.config.ts         VERBATIM (from e2e/playwright.config.ts)
biome.json · knip.json       VERBATIM
packages/shared/             runtime-neutral TS (no DOM/Workers/Node types); composite tsconfig;
                             SUBPATH exports ("./verdict": "./src/verdict.ts"), never an index barrel
packages/api/                Worker: src/{routes,services,queries,db,lib/problem.ts,env.ts},
                             migrations/ (drizzle-kit out = Wrangler migrations_dir), seeds/, ops/,
                             test/, drizzle.config.ts, wrangler.jsonc, vitest.config.ts
packages/extension/          WXT (srcDir "src"): src/entrypoints/, components/, lib/,
                             manifest-policy.json, wxt.config.ts; postinstall "wxt prepare"
e2e/                         VERBATIM set + project-owned routes.ts and fixtures/
```

`packages/{api,extension,shared}/src` must all exist: the structure guard is RED otherwise, because every source-scanning gate would pass vacuously on a missing root.

## Installation (pin at the install point — DR-102 + SEC-4 cooldown)

Resolve every version with `resolve-versions.mjs` (≥ 7 days old, exact pins). Versions the harness was proven with (2026-11-30): hono 4.13.20, drizzle-orm 0.45.4, drizzle-kit 0.31.11, wrangler 4.166.0, `@cloudflare/vitest-plugin` 1.9.0 (renamed from `@cloudflare/vitest-pool-workers` 2026-08-19; same configuration API, exported as `cloudflareTest`/`readD1Migrations`), `@cloudflare/workers-types` 5.20261122.2, vitest 5.1.1, wxt 0.21.5, preact 11.2.0, `@preact/preset-vite` 2.10.6, typescript 7.0.2, biome 2.6.8, knip 6.48.0, madge 8.0.0, tsx 4.23.15, `@playwright/test` 1.65.1, `@axe-core/playwright` 4.14.0, pixelmatch 7.1.0 (the design's 7.x semantics), pngjs 7.0.0, zod 4.6.6. Then `pnpm exec playwright install chromium`.

## Canonical files (VERBATIM — never hand-edit in a project; back-port fixes here, DR-076)

| Template | Installed at |
|---|---|
| `verify.sh`, `canary.sh` | `.pandacorp/` (mode 755) |
| `check-migrations.mjs`, `check-seeds.mjs`, `check-manifest.mjs`, `check-cycles.mjs`, `check-surfaces.mjs`, `vitest-policy.ts` | `.pandacorp/` |
| `biome.json`, `knip.json` | repository root |
| `e2e/playwright.config.ts` | `playwright.config.ts` (root) |
| `e2e/{smoke,shell,visual,responsive}.spec.ts`, `e2e/{_extension,_oracle-route,_types}.ts`, `e2e/ext-server.mjs`, `e2e/tsconfig.json` | `e2e/` |
| `e2e/routes.ts` | `e2e/routes.ts` — **seed once, project-owned** (never byte-diffed) |

Also install the shared overlay helpers verify.sh calls (`green-stamp.sh`, `doc-lint.sh`, `test-gate-policy.mjs`, `check-project-skills.mjs`) as for every stack.

## Standard configuration

1. **TypeScript project references.** `packages/shared` is `composite` (declarations to `node_modules/.tsbuild`); `api`, `extension` and `e2e` are `noEmit` leaves referencing it. The extension tsconfig extends `./.wxt/tsconfig.json` and sets `"jsx": "react-jsx"`, `"jsxImportSource": "preact"`; the API tsconfig lists `"types": ["@cloudflare/workers-types", "@cloudflare/vitest-plugin/types"]`. Ignore `*.tsbuildinfo`. verify.sh runs `tsc -b` (a root `tsc --noEmit` would check nothing).
2. **Vitest projects.** Root `vitest.config.ts` = `pandacorpWorkspaceVitest({ workers: ["packages/api/vitest.config.ts"], node: [{ name: "shared", root: "packages/shared" }, { name: "extension", root: "packages/extension", dom: [<explicit DOM test globs>] }] })` — Node by default, DOM only for listed files (DR-159). The API config is a `defineProject` with `cloudflareTest(pandacorpWorkersOptions({ wrangler: { configPath }, miniflare: { bindings: { TEST_MIGRATIONS } } }))` and a setup file calling `applyD1Migrations(env.DB, env.TEST_MIGRATIONS)`; resolve paths with `import.meta.dirname` and import the policy with its `.ts` extension. Per-test isolated in-memory storage: **never** a persist option (the helper throws; `database-clean` is RED).
3. **Data layer (STRUCT-2).** Drizzle and D1 only in `packages/api/src/queries/` (one file per model, `getXByY`/`createX`…) and `packages/api/src/db/` (schema + `createDb(d1)`). `Env` declares `DB: D1Database` with the ambient workers type (no import). Routes and services call queries; the extension never touches the database.
4. **API error contract (API-1, RFC 9457).** `packages/api/src/lib/problem.ts` exports `problem(c, status, title, extra)` returning `application/problem+json` through `c.newResponse`; `app.notFound`/`app.onError` and every route branch use it. Shared Zod contracts (`packages/shared/src/contracts/`) validate on both sides.
5. **Migrations.** drizzle-kit `generate` writes `packages/api/migrations/NNNN_*.sql` + `meta/`; Wrangler applies the same directory (`migrations_dir`). No down migrations: the `migration-drift` stage proves empty→N and N-1→N instead. Representative rows for N-1→N: `migrations/fixtures/<N-1 file name>` when synthetic rows cannot satisfy constraints; deliberate data loss is declared in the migration with `-- pandacorp:allow-data-loss <table>`.
6. **Seeds.** Authority files `packages/api/seeds/<name>.json`, each registered in `packages/api/seeds/schemas.ts` as `export const seedSchemas = { "<name>": zodSchema }`.
7. **Manifest policy.** `packages/extension/manifest-policy.json` = the reviewed store disclosure: `{"permissions", "optional_permissions", "host_permissions", "content_script_matches", "web_accessible_matches"}` (arrays, `[]` when none). The production build must match it exactly. Development hosts (127.0.0.1) are granted only in `--mode e2e`.
8. **Extension API origin.** The background reads `import.meta.env.WXT_API_ORIGIN` (production default compiled in); the e2e build sets it to the local `wrangler dev` origin.
9. **Shadow DOM mounts.** `createShadowRootUi` with an open shadow root and a stable `name` (the mount selector the gates use). Use `cssInjectionMode: "manual"` unless the content script ships a CSS file: `"ui"` with no CSS makes WXT fetch a missing resource, a console error the smoke gate catches.

## The gate — what `verify.sh` runs (fail-closed, DR-059)

`structure-guard` → `live-data-asserts` (advisory) → `data-layer` → `api-error-contract` → `doc-lint` → `residual-ambiguity` → `biome` (code and JSON; markdown is out of Biome's scope, `doc-lint` owns it, so the managed AGENTS/CLAUDE/README never red the gate) → `tsc` (`-b`) → `knip` (workspaces) → `madge` (`check-cycles.mjs`: madge's API per package with the tsconfig path aliases such as WXT's `@/` and every workspace subpath export resolved; an unresolved local import is RED, because the madge CLI silently skips them and misses alias cycles) → `migration-drift` → `seed-validate` → `manifest` (production `wxt build` + policy check) → `surfaces` (the incremental-landing contract below) → `vitest` (root projects; shuffled with a recorded seed; `--since <sha>` → `--changed`) → `playwright` → `database-clean` (static persist scan + `.wrangler/state` fingerprint unchanged). `--light` skips `manifest`, `vitest` and `playwright`. All shared flags (`--since/--only/--files/--tests/--light/--affected/--diagnose-unit/--report-all`), the gate report, host slot, ledger, owner exclusions and green stamp behave exactly as in stack A.

**Browser gates.** `node e2e/ext-server.mjs build` (fresh loopback port, `wxt build --mode e2e`) runs on every gate; Playwright's webServer is `ext-server.mjs serve`: `wrangler dev` on a throwaway state directory outside the repository with every D1 migration applied and `e2e/fixtures/seed.sql` loaded. Each test gets a fresh persistent Chromium profile with the extension loaded; a router serves the declared host pages from fixtures and aborts any other external request (no live store access).
- **smoke** (DR-055): the service worker registers; each `HOST_PAGES` mount attaches and renders its Shadow DOM, the ready selector shows, no console/page error, no request escapes the router. Empty `HOST_PAGES` is RED.
- **shell** (DR-075): each mount exactly once after the page settles; the popup renders its ready landmark.
- **visual** (DR-056): every recipe in the design's `oracle-states.json`, in every viewport × theme frame — the prototype vs the build at its profile: a host fixture page with the Shadow-DOM mount attached, the popup, or a **static `site` page** served by the Worker's static assets under `wrangler dev` (plain browser context, `javaScriptEnabled: false` for no-JS pages; the API package's optional `build:site` script runs in `ext-server.mjs build`). Each frame checks **L1/L2 computed styles** when `ORACLE.computedStyles` points at the design's `computed-styles.json` (every component whose `route` is the recipe's route, root + children, prototype vs build: typography, paint, display and dimensions exact; padding, margin, gap, radius, shadow and offsets within 1 px; visible in the prototype but absent in the build is RED), **L3 pixels** (pixelmatch per 900 px slice, threshold 0.1, anti-aliasing ignored, ≤ 0.5 %) and **L4 axe** (`@axe-core/playwright`, WCAG 2.0/2.1/2.2 A+AA, 0 serious/critical; the mount only for content scripts; a no-JS page is analysed on its replayed no-JS DOM). Unknown profiles and missing mock files are RED; Chrome-owned surfaces are declared in `ORACLE.nonVisualProfiles` with a reason. The oracle is the live prototype, so there are no blessed snapshots to maintain. Compared with stack A this is a superset: stack A diffs blessed snapshots and runs axe only for target size; it has no computed-style comparison. Keyboard/focus journeys stay in the project's own feature specs. Geometry is checked through pixels and computed styles only. The gate does not measure `prototype.anchor_offset`.
  - `#hash` opens `ORACLE.prototype` with `ORACLE.query` and the hash.
  - `?query[#hash]` opens `ORACLE.prototype`. Route keys override matching keys in `ORACLE.query` and new keys are appended.
  - `file[#hash]` uses the legacy mock-file route. A question mark in the mock path is part of the filename.
  - Prototype actions run in order before capture. Alongside `click`, `hover`, `waitFor` and `press`, `{"js": "<statements>"}` runs reviewed, design-authored statements as an async function body in the prototype page. The gate waits for completion and reports a throw or rejection as `<state key>: js action failed: ...`.
- **responsive** (DR-074): DECLARED desktop-only — RED if `target_platforms` is not `desktop`.
- **hydration**: N/A (no server-rendered forms). **Header scan**: N/A for the extension; the API's headers are asserted in its route tests.

## Incremental landing — surfaces built across waves (BL-0341, sanctioned contract)

The frozen `oracle-states.json` describes every surface from day one, but a build lands them in waves (host-page mount first, popup and public pages later). The contract, all in the project-owned `e2e/routes.ts`:

- **The work order that has not built a surface yet declares it pending, with the WO that builds it:** `ORACLE.pendingProfiles = { "<oracle build profile>": "WO-NN-MMM" }` for a whole surface, `ORACLE.pendingStates = { "<state key>" | "<key prefix ending in />": "WO-NN-MMM" }` for states of an already-mapped profile, `POPUP.pending = "WO-NN-MMM"` for the popup's shell check. Before the first content script lands, `HOST_PAGES` may be empty while anything is pending.
- **The work order that builds the surface removes its pending entry** in the same change (maps the profile, adds the `HOST_PAGES` entry, deletes `POPUP.pending`). A profile is either mapped or pending, never both.
- **Every wave's full gate is green:** pending states are reported (Playwright `pending-surface` annotations and the `surfaces` stage log), never compared, and nothing pending is ever silently skipped.
- **Fail-closed at the end:** the `surfaces` stage is RED on any pending entry when completeness is required: the build close-out runs its full gate as `PANDACORP_REQUIRE_COMPLETE_SURFACES=1 bash .pandacorp/verify.sh`, and every gate at `phase: release` (including `/pandacorp:release`'s own run) requires it automatically. An invalid declaration is RED in every run: an empty WO reason, a stale profile or state key that matches nothing in the oracle, a profile both mapped and pending, or an oracle profile neither mapped, non-visual nor pending.

`e2e/routes.ts` (project-owned) declares `HOST_PAGES` (`{id, url, fixture, mounts, ready}`), `POPUP` (`{path, ready}`) and `ORACLE` (`{states, prototype, query, profiles, nonVisualProfiles, pendingProfiles?, pendingStates?, computedStyles?, axeTags?, prepare?, act?}`); a profile is `{page, mount}`, `{popup: true}` or `{site: true, javaScriptEnabled?}`; `prepare`/`act` seed a recipe's scenario and perform its build actions. Static pages: wrangler `assets: { directory: "./public" }` in `packages/api/wrangler.jsonc`, built by `packages/api`'s `build:site` script (output gitignored).

## CI / deploy

The primary gate is local (`verify.sh`). Deploy through Workers Builds from GitHub with `main` as production (DR-138), set up at `/pandacorp:release`; the extension ships through the Chrome Web Store by the owner. Never `wrangler deploy` from a laptop or agent session.
