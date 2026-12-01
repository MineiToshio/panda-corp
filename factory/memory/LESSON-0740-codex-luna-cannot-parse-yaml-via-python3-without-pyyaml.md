---
id: LESSON-0740
type: gotcha
domain: agent-tooling
tags: [codex, luna, yaml, pyyaml, model-tier, brief-authoring]
context: dispatching a Codex luna/low-effort (MECH tier) worker a task that requires reading a YAML file (e.g. a WO/FRD frontmatter block, a config file)
trigger: use this when writing a brief for a Codex luna/low (MECH-tier) worker that needs to read a YAML file's contents
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, two near-identical occurrences in the same inbox): Codex luna/low attempted to read a YAML file via `python3` and gave up because PyYAML was not installed, abandoning the inventory/task rather than falling back to reading the file as plain text"
provenance: agent-inferred
created: 2026-12-01
status: candidate
promotion: none
confidence: medium
times_applied: 0
applied_in: []
links: [LESSON-0269]
---

**Situation:** a Codex luna/low (MECH tier) worker, when asked to read a YAML file's contents, reached
for `python3 -c "import yaml; ..."` — and since the sandbox had no `PyYAML` installed, it gave up on the
task entirely rather than falling back to a simpler approach (reading the file as plain text, or using a
shell-based key lookup).

**Lesson:** a MECH-tier worker follows the most literal/obvious tool for a stated task and does not
reliably improvise a fallback when that tool is unavailable (consistent with LESSON-0269's "mech/haiku
needs literal verbatim commands, not prose derivation") — asking it to "read the YAML" implicitly invites
it to reach for a YAML-aware library that may not exist in its sandbox.

**Apply next time:** when briefing a MECH-tier (Codex luna/low, Claude haiku) worker that needs
information from a YAML file, tell it explicitly to read the file AS PLAIN TEXT (or give it the exact
grep/sed command to extract the needed key) rather than leaving "parse the YAML" to its own judgment —
this avoids the PyYAML-dependency dead end entirely.
