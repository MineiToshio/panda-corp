---
id: BL-0347
type: bug
area: templates
title: "stack-b-workers-extension's green-stamp hashing ignores e2e/tsconfig.tsbuildinfo, so nothing certifies on a fresh worktree's first gate run"
status: open
severity: p2
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01, tagged 'W2 landing'): green-stamp (DR-146/DR-158's certified-tree mechanism) hashes the working tree before/after a full gate run to detect in-place mutation; it did not exclude `e2e/tsconfig.tsbuildinfo`, which `tsc` itself creates/writes during the FIRST gate run in a fresh worktree — so the post-run hash never matches the pre-run hash, the stamp is never written as green, and nothing downstream (merge-queue's certified-tree reuse, DR-141 batch landing) can rely on it"
closes:
links: [BL-0339, BL-0340, BL-0341]
---

## Problem
On `stack-b-workers-extension`, a FRESH worktree's first full `verify.sh` run never produces a usable
green-stamp: `tsc -b` (project references) writes `e2e/tsconfig.tsbuildinfo` as a build-cache side effect
the first time it compiles that project reference, which green-stamp's tree-hash mechanism (DR-146/
DR-158, comparing a hash taken before the run to one taken after) was not told to ignore — so the stamp
check always reports "inputs changed during the run" and refuses to certify, even though the ONLY thing
that changed is a cache artifact `tsc` itself is expected to write. Every subsequent run on that same
worktree is fine (the file already exists and doesn't change again), but the first-run failure means a
freshly-bootstrapped worktree can never produce its first certified green stamp without a throwaway extra
run to "pre-warm" the cache file — an undocumented, easy-to-miss workaround.

## Root cause
Green-stamp's declared-outputs exclusion list (the `e2e/.run-outputs`-style mechanism DR-158/DR-165
phase 0.5 introduced for exactly this class of "the gate itself writes a file during the run" problem) was
written for stack A's gate outputs and never extended to cover `stack-b-workers-extension`'s own
`tsc -b` project-reference build-info file.

## Fix plan
Add `e2e/tsconfig.tsbuildinfo` (and any sibling `*.tsbuildinfo` paths `tsc -b` writes under this stack's
multi-package project-reference layout — check `packages/*/tsconfig.tsbuildinfo` too) to
`stack-b-workers-extension`'s `e2e/.run-outputs`-equivalent declared-outputs list, the same mechanism
already used for stack A's own gate-written artifacts, so green-stamp excludes them from its before/after
hash comparison.

## Tests (prove the fix — TDD, RED → GREEN)
Extend `plugin/scripts/test-stack-b-workers-extension-harness.sh`: run the full `verify.sh` on a FRESH
fixture checkout with no pre-existing `*.tsbuildinfo` files (RED-before: the stamp check fails to certify
on this first run); after the fix, the same fresh-checkout run produces a valid green stamp on its first
attempt (GREEN).

## Done when
- The harness test above passes on a genuinely fresh checkout (no pre-warming run).
- `STACK.md` notes the declared-outputs addition; plugin/overlay versions bumped.

## Out of scope
- Any other green-stamp mechanism changes outside this one declared-outputs gap for
  `stack-b-workers-extension`.
