---
id: LESSON-0742
type: gotcha
domain: testing
tags: [knip, vitest, monorepo, workspace-root, dead-code]
context: a pnpm-workspace monorepo with inline Vitest config per package, where a shared DOM test-setup file is referenced by path from each package's config
trigger: use this when Knip reports a shared Vitest DOM-setup file as unused in a pnpm-workspace monorepo, even though a package's Vitest config clearly references it
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): in Vitest-inline-config projects, Knip also resolves `domSetupFiles`/setup-file paths from the WORKSPACE ROOT, not from the config file that references them — a relative path that works for Vitest at runtime can still be attributed to the wrong workspace by Knip, making it report the setup file as unused"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: []
---

**Situation:** a Vitest DOM test-setup file, referenced by a relative path from a package's own
`vitest.config.ts`, resolved correctly at Vitest runtime but was reported as an UNUSED devDependency/file
by Knip. The root cause is that Knip resolves config-referenced file paths relative to the WORKSPACE
ROOT, not relative to the config file doing the referencing — so a path that is correct for Vitest can be
wrong from Knip's point of view, misattributing the reference (or missing it) across workspace
boundaries.

**Lesson:** in a pnpm-workspace monorepo, Vitest and Knip do not necessarily agree on what a relative
path inside a config file resolves to. A setup-file reference that "just works" for the test runner can
still desync from the dead-code checker.

**Apply next time:** when a package's Vitest config references a shared setup/support file by relative
path, use an ABSOLUTE path derived from `import.meta.url` (e.g. `new URL('../shared/setup.ts',
import.meta.url).pathname`) instead of a bare relative path — this keeps the reference workspace-
root-independent, so Vitest and Knip resolve it to the exact same file.
