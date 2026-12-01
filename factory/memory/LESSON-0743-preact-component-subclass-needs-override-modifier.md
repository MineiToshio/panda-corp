---
id: LESSON-0743
type: gotcha
domain: frontend
tags: [preact, typescript, override-modifier, class-components]
context: writing a Preact class `Component` subclass (e.g. an error boundary) under a TypeScript config that requires the `override` modifier on overridden members
trigger: use this when a Preact class Component subclass fails to typecheck on `state`, `render`, or `getDerivedStateFromError`
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred): Preact Component class subclasses need the `override` keyword on `state`/`render`/`getDerivedStateFromError` under this project's tsconfig"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: []
---

**Situation:** a Preact class `Component` subclass (used for something like an error boundary) failed
TypeScript's `noImplicitOverride`-style check on members (`state`, `render`,
`getDerivedStateFromError`) that override a base-class member — the same rule React class components run
into, since Preact's `Component` base class declares these members too.

**Lesson:** Preact's class-component API intentionally mirrors React's, so TypeScript strictness rules
that are well-known pitfalls for React class components (the `override` modifier requirement under
`noImplicitOverride`) apply identically to Preact class components — this is not a Preact-specific quirk,
it is the same TS rule hitting the same shape of base class.

**Apply next time:** when writing a Preact class `Component` subclass under a strict TS config, add the
`override` modifier to every member that overrides a base `Component` member (`state`, `render`, any
lifecycle method including `getDerivedStateFromError`), the same way you would for a React class
component.
