---
id: BL-0342
type: bug
area: plugin-skill
title: "scaffold step 7 sets an SSH git remote via gh repo create; set HTTPS explicitly instead"
status: open
severity: p2
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01): `gh repo create --source --push` (scaffold step 7) set an SSH remote that failed on a machine with no SSH key configured for GitHub; sibling projects use HTTPS remotes. Worked around by hand with `git remote set-url origin <https-url>`."
closes:
links: []
---

## Problem
`plugin/skills/scaffold/SKILL.md` step 7 creates the project's GitHub repo and pushes with
`gh repo create --source . --push` (or equivalent), which defaults to whatever remote protocol `gh`'s own
configuration/environment picks — on at least one machine this produced an SSH remote
(`git@github.com:...`), and that machine had no SSH key set up for GitHub, so every subsequent `git push`/
`fetch` failed until the remote was manually reset to HTTPS (`git remote set-url origin
https://github.com/...`). Every other Pandacorp-managed project in this portfolio uses an HTTPS remote
(per DR-010's "auto-approve as a PRIVATE repo"), so this one project silently diverged from the rest at
birth, and the failure only surfaces on first push/fetch after scaffold completes — not during scaffold
itself, since the `--push` step may still succeed if the agent's own git credential helper happens to work
over SSH too.

## Root cause
`gh repo create ... --push` (or the specific flag/flow scaffold uses) does not pin the remote protocol
explicitly; it is sensitive to the invoking environment's `gh` config / git protocol preference
(`gh config get git_protocol`), which is not guaranteed to be HTTPS on every machine this factory might
run on.

## Fix plan
In `plugin/skills/scaffold/SKILL.md` step 7 (repo creation), after `gh repo create`, explicitly set the
origin remote to the HTTPS form (`git remote set-url origin https://github.com/<owner>/<repo>.git`)
regardless of what `gh` chose, OR pass `--remote-name`/an explicit `git_protocol=https` to `gh` if its CLI
supports pinning the protocol for that single invocation (verify against the installed `gh` version's
flags before choosing). Keep this a mechanical, always-applied step — do not make it conditional on
detecting whether an SSH key exists, since HTTPS is already the portfolio-wide convention (DR-010) and
should not depend on the machine's SSH setup.

## Tests (prove the fix — TDD, RED → GREEN)
A scaffold dry-run / fixture test that stubs `gh repo create` and asserts the resulting
`.git/config` / `git remote -v` output is the HTTPS form, never `git@github.com:...`, regardless of a
stubbed `gh config get git_protocol` returning `ssh`.

## Done when
- `scaffold`'s repo-creation step always leaves an HTTPS origin remote, proven by the test above.
- `plugin/docs/decision-log.md` records the fix; plugin version bumped (PATCH).

## Out of scope
- Changing `adopt`'s remote-handling for brownfield projects (that path reads an EXISTING remote, it
  doesn't create one).
