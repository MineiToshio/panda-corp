---
id: LESSON-0741
type: gotcha
domain: tooling
tags: [shell, zsh, alias, npm, test-builtin]
context: running a shell existence check (`test -e <path>`) in this owner's interactive shell environment
trigger: use this when a file-existence check in a Bash tool call unexpectedly triggers npm or otherwise behaves unlike the plain POSIX `test` builtin
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): in the owner's shell, `test -e <ruta>` triggers npm (an alias or shell function named `test` conflicts with the builtin)"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: [LESSON-0305]
---

**Situation:** running `test -e <path>` to check whether a file exists unexpectedly invoked `npm`
instead of the POSIX `test` builtin — the owner's interactive shell has an alias or function named `test`
that shadows the builtin (similar in spirit to LESSON-0305's `path`-named loop variable shadowing the
`PATH` environment variable: a shell customization silently changes the meaning of an ordinary-looking
command).

**Lesson:** this owner's shell environment has non-default customizations that can intercept common
command NAMES (not just environment variable names) — a command that behaves like a universal POSIX
primitive in one shell is not guaranteed to behave that way here.

**Apply next time:** use `[ -e <path> ]` (the bracket form) or `ls <path>` to check file existence
instead of the word-form `test -e <path>`, to sidestep whatever alias/function is shadowing `test` in this
shell, rather than debugging the unexpected `npm` invocation each time.
