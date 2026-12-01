---
id: LESSON-0757
type: gotcha
domain: testing
tags: [biome, fixtures, lint-scope, test-data]
context: committing real external captures (HTML/JSON fixtures scraped or saved from a live third-party source) into a project's test-fixture directory
trigger: use this when about to commit a batch of real external-source fixture files (captured HTML/JSON pages) for tests
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, W0 landing 2026-12-01): Biome checks every file by default, so committing real captured HTML fixtures without an explicit ignore turned the whole gate red"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: low
times_applied: 0
applied_in: []
links: [LESSON-0568, BL-0340]
---

**Situation:** committing a batch of real, externally-captured fixture files (HTML/JSON pages saved
from a live third-party site, for use as test data) turned the project's whole lint/format gate red —
the canonical stack's linter config scopes broadly ("everything except a short list of excluded
patterns") by default, and nothing in that default scope anticipated a directory of real, unmodified
external captures that are data, not authored source.

**Lesson:** a stack's default linter/formatter scope is tuned for the SOURCE code it expects to see
(consistent formatting, known file types) — a directory of real external captures kept deliberately
unmodified (so parsers are tested against genuine markup, not a sanitized approximation) is a different
kind of content the default scope was never designed to pass through cleanly, and it will surface as a
gate failure that looks unrelated to any actual code change.

**Apply next time:** before committing a batch of real external-source fixture files (especially ones
kept intentionally unmodified for parser-fidelity reasons), check whether the project's linter/formatter
config already excludes that fixture directory — and if not, add an explicit exclusion for it (scoped to
the fixture path, not a blanket file-type exemption) rather than discovering the gate failure after the
commit.
