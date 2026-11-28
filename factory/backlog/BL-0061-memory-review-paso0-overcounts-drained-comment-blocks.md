---
id: BL-0061
type: bug
area: standards
title: "pandacorp-memory-review PASO 0 note-count must strip <!-- Drained ... --> blocks before counting"
status: open
severity: p2
opened: 2026-07-10
closed:
source: "factory/memory/_inbox.md note, 2026-07-10 harvest (landed mid-drain) — pandacorp-memory-review dry run"
closes:
links: [BL-0034, BL-0039]
---

## Problem
`plugin/docs/routines.md`'s `pandacorp-memory-review` canonical prompt, PASO 0, defines the pending-note
count as: "Cuenta las notas pendientes: líneas con contenido en factory/memory/_inbox.md + en el
.pandacorp/run/lessons.md de cada proyecto del portfolio" (line 34). Read literally (a naive `wc -l` or
"grep for any non-empty line") this wildly OVERCOUNTS, because both `_inbox.md` and every project's
`.pandacorp/run/lessons.md` keep EVERY past harvest's `<!-- Drained ... -->` summary as an HTML comment
block appended in the same file (this is the documented, intentional pattern — see the file itself, e.g.
`factory/memory/_inbox.md` lines 7-181 as of 2026-07-10). On 2026-07-10 a literal read counted 160/55/110/11
raw content-bearing lines across the checked files when only 2/0/14/11 were actually LIVE pending notes
outside any drained block — a ~50-80x overcount on the worst file. Since PASO 0's full-sweep trigger fires
at "notas pendientes >= 20", this overcount would cause the routine to trigger a full sweep almost every
day regardless of whether there is real pending work, defeating the "only work when there is something to
do" design intent stated in the routine's own description.

## Root cause
The PASO 0 line was written assuming the inbox files contain ONLY live notes, without accounting for the
drained-history convention that both this doc's own examples (see the harvest reports checked into
`_inbox.md`) and the `memory`/`librarian` skill rely on. No script backs this count — it is prose delegated
to whichever agent runs the routine, so its accuracy depends entirely on that agent independently
remembering to exclude HTML comment blocks, which is not stated anywhere in PASO 0's text.

## Fix plan
Update `plugin/docs/routines.md`'s PASO 0 bullet (line 34 area) to state explicitly: strip every
`<!--...-->` block (multi-line, DOTALL) from each candidate file BEFORE counting non-empty lines outside
the file's own header/intro prose, and count only lines that look like a raw capture note (the
`- <tag> · ...` bullet shape used by `_inbox.md`/`lessons.md`). Prefer specifying a small deterministic
one-liner (e.g. a `ruby`/`awk`/`sed` filter, or a tiny counting script under `plugin/scripts/`) over prose
that a future read could reinterpret loosely — the goal is a count any agent reproduces identically.

## Tests (prove the fix — TDD, RED → GREEN)
Manual doc check (documentation-only change; no executable gate currently runs this routine's prose). RED
= current text (verified via `grep -n "Cuenta las notas pendientes" plugin/docs/routines.md`) has no
mention of excluding `<!--...-->` blocks. GREEN = the updated PASO 0 text explicitly names the strip-before-
count step (or delegates to a named deterministic script that does so), and manually re-running the count
against `factory/memory/_inbox.md`'s current live-note tail yields the correct small number, not the raw
line count.

## Done when
`plugin/docs/routines.md` PASO 0 documents (or scripts) stripping drained-comment blocks before counting
pending notes; the plugin version is bumped per DR-034 (PATCH — doc/prose-only fix, no new capability); a
decision-log entry links this item.

## Out of scope
The separate orphan-of-harvest detection bug in PASO 0 (BL-0034 — a different bullet in the same step,
about resolving `.pandacorp/status.yaml` paths, not about counting notes) and the drift-detector between
this doc and the installed tasks (BL-0039). This item is scoped to the note-COUNT bullet only.

## Note (annotated 2026-07-10, item stays open)

Adjacent precedent, not a fix for this item: the 2026-07-10 skills-improvement batch (S8) moved a
DIFFERENT loose count in the same memory-review flow — the prune-freeze "≥3 distinct measured projects"
check — from agent-eyeballed prose to a deterministic script line (`plugin/scripts/validate-memory.sh`
now prints `applied_in union: N distinct project(s): ...` + `prune-freeze: ACTIVE|INACTIVE (...)`, and
`plugin/skills/memory/SKILL.md` step 8 now asserts against that line instead of counting by hand). Same
pattern this item's own Fix plan proposes (a small deterministic counting script/filter instead of prose
an agent must reinterpret) — worth reusing as a model when this item is worked, but it does NOT touch
`plugin/docs/routines.md`'s PASO 0 pending-note count, which is this item's actual scope. Separately,
testing S8's new script against the real store surfaced that `LESSON-0022`'s `applied_in` field contains
a free-text value with an embedded comma (`pandacorp-build.js Hardening phase (audit-20, 2026-07-01)`),
which YAML's flow-sequence syntax splits into two bogus array entries — inflating the distinct-project
count (3 real projects read as 5). Flagged separately (not this item's scope); see the spawned follow-up
task for the data-quality fix.

## Corroborating occurrence (2026-07-24, panda-corp itself, `_inbox.md` note harvested 2026-07-28)
A second live measurement of the exact overcount mechanism, this time on the factory's own inbox alone:
a `pandacorp-memory-review` PASO 0 run applied a naive `grep -v` non-empty/non-`#`-line count directly over
`factory/memory/_inbox.md` and got **427** "pending" lines, when the true pending-note count was **0** (the
inbox and all 3 portfolio projects' `.pandacorp/run/lessons.md` were fully drained as of 2026-07-24 — every
one of those 427 lines lived inside a `<!-- Drained YYYY-MM-DD harvest: ... -->` block). Same root cause
already documented above (2026-07-10: 50-80x overcount); this instance is a full-inbox worst case (a true
count of 0 read as 427, i.e. no upper bound on the overcount ratio once enough drain history accumulates in
a single file) — reinforces that PASO 0's full-sweep trigger (`>= 20` pending) will misfire on ANY
sufficiently-drained inbox unless the fix (strip `<!--...-->` blocks before counting) ships. No new backlog
item filed — same fix plan, same scope, this is corroboration only.

## Note (annotated 2026-08-02) — the naive stripper this item must NOT ship

A concrete failure mode was found live in this file's own history and must be designed around when this
item is worked, sharpening the Fix plan above: several `<!-- Drained ... -->` blocks in
`factory/memory/_inbox.md` DISCUSS the block-dangerous.sh arrow-token false-positive (LESSON-0105/BL-0047)
and, in doing so, QUOTE example patterns that themselves contain the literal three-character HTML-comment
close token (e.g. a grep pattern shown as a worked example that ends with that token). A single-marker
state machine that toggles "in comment" on the FIRST line containing that closing token — the obvious naive
implementation — closes the comment block too early at that quoted occurrence, and everything between the
premature close and the block's REAL closing token then reads as live/pending content. This was reproduced
live during the 2026-08-02 harvest pass (an ad hoc per-line stripper written to sanity-check this very item
got the right count only by luck, not by design — same fragile shape this note flags). **Fix must therefore
not close on the first occurrence of the closing token after the block's opening marker; it must find the
token that actually terminates that specific block** — e.g. a DOTALL/multiline regex matching from an
opening marker to the LAST occurrence of the close token before the NEXT opening marker or EOF, not a
line-by-line first-close state machine. Whoever implements the Fix plan should add this exact case (a
quoted worked example ending in the comment-close token, nested inside a live drained block) as a fixture,
not just a plain single-comment happy path. See also LESSON-0008 (line-anchored-parsing-not-substring-greedy,
updated 2026-08-02 with this as a third corroborating instance) for the general principle this is an
instance of.

## Note (annotated 2026-08-11) — a concrete tag-anchored count formula, alternative to comment-stripping

A different, simpler counting approach was proposed and worth recording alongside the Fix plan's
comment-stripping approach: instead of stripping `<!--...-->` blocks before counting non-empty lines,
count only lines that START with one of the raw-capture tag prefixes actually used in these files —
`grep -cE '^(gotcha|gap|pattern|lesson|verdict|nota|note)\s*·' <file>`. Since every genuinely pending note
in `_inbox.md`/`lessons.md` begins one of these tags at the start of the line (per the file's own
documented bullet shape), and no drained-history prose inside a `<!-- Drained ... -->` block happens to
start a line with one of these exact tag-prefix-plus-middle-dot patterns, this regex is a cheap,
single-command alternative to the DOTALL comment-stripping pre-pass — it sidesteps the naive-stripper
failure mode documented in the 2026-08-02 annotation above entirely, because it never has to find where a
comment block ends. Whoever implements the Fix plan should evaluate this as the simpler primary approach
(one `grep -cE`, no stripping pass) before building the DOTALL stripper, and apply the SAME regex-anchored
count uniformly to each portfolio project's own `.pandacorp/run/lessons.md`, not just the factory inbox.
Caveat to verify before relying on it as the sole fix: confirm no `<!-- Drained ... -->` block's own prose
ever quotes a worked example that itself starts a line with one of these tag prefixes (the same class of
quoted-worked-example trap the 2026-08-02 annotation found for the comment-close token) — spot-checked
against this file's own history as of 2026-08-11, no such line found, but the implementer should still
add a fixture for it. Source: factory/memory/_inbox.md agent-inferred note (2026-08-11 harvest).

## Note (annotated 2026-09-05) — an orphan `-->` line passes a naive `startswith('-')` filter

A further refinement to the tag-anchored counting approach (2026-08-11 annotation above): implementing the
correct count by stripping drained `<!-- ... -->` blocks and counting only lines that begin with `-`
surfaced a false positive. After stripping, a `-->` token that ends up alone on its own line (the residue
of a block's closing delimiter) ALSO starts with `-` and is counted as a live note by a naive
`startswith('-')` filter — on the 2026-09-05 run this produced 7 "live notes" (6 real + 1 `-->` artifact)
instead of 6. Whoever implements the Fix plan must exclude lines that are exactly `-->` (or start with
`-->`) after stripping — a plain `startswith('-')` filter is not sufficient, and the tag-anchored
`grep -cE '^(gotcha|gap|pattern|lesson|verdict|nota|note)\s*·'` formula from the 2026-08-11 annotation
already sidesteps this specific trap (it never matches `-->`), reinforcing it as the preferred primary
approach over a bare `-` prefix check. This did not change the 2026-09-05 sweep's outcome (7 vs. 6 was
still under the `>= 20` threshold) but would affect a run near the threshold. Source:
factory/memory/_inbox.md agent-inferred note (2026-09-05 harvest, harvested 2026-09-07).

## Note (annotated 2026-09-06) — the block-boundary anchor itself must be `^-->\s*$`, not a substring search

A THIRD, distinct trap (2026-09-06): to find where the LAST drained block ends, an unanchored
`grep -n -- '-->' <file> | tail -1` (matching the substring `-->` anywhere in any line, not anchored to
line-start) picked the file's OWN LAST LINE as the boundary — because that line (the 2026-09-05 note
above, discussing the close token as data) contains the literal three-character token `-->` inside its own
prose, not at line-start. With that wrong boundary, PASO 0 counted 0 pending notes when 7 were actually
live. The correct anchor is `grep -n '^-->$'` (a line that IS exactly `-->`, nothing else). Any
implementation of this item's Fix plan must anchor the drained-block boundary to `^-->\s*$`, never to an
unanchored substring search — otherwise any future note that mentions the closing token in its own text
(as both the 2026-09-05 and this 2026-09-06 note do) breaks boundary detection itself, not just the
downstream count. Source: factory/memory/_inbox.md agent-inferred note (2026-09-06 harvest, harvested
2026-09-07).

## Note (annotated 2026-08-11, 2nd) — an mtime-based shortcut that avoids reading/counting entirely

A THIRD approach, orthogonal to both counting formulas above, was proposed and reportedly used
successfully during the 2026-08-11 sweep itself: for the PER-PROJECT half of PASO 0 (checking each
portfolio project's `.pandacorp/run/lessons.md`), skip reading/counting the file's content altogether —
compare the file's mtime (`stat -f '%Sm' -t '%Y-%m-%dT%H:%M:%SZ'`) against that project's `status.yaml`
`last_harvest` timestamp. Since both files are only ever written by a capture event or a harvest drain, an
mtime not newer than `last_harvest` proves nothing changed since, with no need to open or parse the file
at all. This is the cheapest of the three approaches for the per-project check specifically (it doesn't
apply as directly to the factory's own `_inbox.md`, which has no equivalent external `last_harvest`
pointer to compare against other than its own drain-history — the tag-anchored `grep -cE` formula above
remains the right approach there). See `factory/memory/LESSON-0190`
(mtime-vs-last-processed-timestamp-beats-recounting-append-only-log-content) for the generalized pattern
and its relationship to LESSON-0180's stamp-then-commit lag-tolerance guidance (BL-0086). Whoever
implements this item's Fix plan should evaluate combining: mtime-shortcut for the per-project check, plus
the tag-anchored `grep -cE` count (or the DOTALL stripper) for the factory inbox itself. Source:
factory/memory/_inbox.md agent-inferred note (2026-08-11 harvest, landed mid-drain).

## Corroborating occurrences (2026-08-26, 2026-08-28, 2026-08-29, 2026-09-03) — four consecutive scheduled-run hits, no new information

Three more live PASO 0 runs hit this exact bug on three of four consecutive scheduled `pandacorp-memory-review`
days (4th, 5th and 6th occurrences overall): naive line counts of 552/626/630 "pending" lines in the factory
inbox (true live count 0, then 0, then 2) plus 136/271/28 in mission-control/personal-page-v2/pandacast's
`lessons.md` (true live count 0/0/0 throughout) would each have force-triggered a full sweep. Each was caught
by hand-walking the drained blocks instead of trusting the count — no false sweep actually ran. The three
notes explicitly say they add no new design information beyond the two already-recorded fix formulas
(tag-anchored `grep -cE` and the mtime-vs-`last_harvest` shortcut, both above, still unimplemented) — this is
recorded as a single aggregated entry rather than three, per this item's own precedent of not re-deriving
already-established facts. Net signal: the bug is now confirmed on a near-daily cadence on a real recurring
scheduled job (not a one-off/hypothetical), which strengthens — but does not change — the existing
prioritize-the-fix case already made by the 2026-08-26/28 notes; severity kept at `p2` since no false sweep
has yet actually executed (the manual workaround still catches it every time, at the cost of a few extra
Read/Bash calls per run).

A SEVENTH occurrence (2026-09-03, panda-corp itself, harvested 2026-09-07): PASO 0 again used `wc -l`/
`grep -c '.'` and reported 682/602 "pending notes" in `factory/memory/_inbox.md`; stripping the drained
`<!-- ... -->` blocks and counting only live `^- ` entries gave the true count: 2. All three checked
portfolio projects' `.pandacorp/run/lessons.md` (mission-control, personal-page-v2, pandacast) showed 0
live notes despite non-zero raw line counts too. Same no-new-information shape as the 4th-6th occurrences
above — the naive count would again have force-triggered a full sweep on a nearly-empty inbox. No further
occurrence needs logging here unless a run's naive count actually triggers a false full sweep, or a new
trigger surface/count mechanism is found — the existing two fix designs are ready to implement as-is.

## Note (annotated 2026-09-13) — the tag-anchored formula undercounts to a false ZERO on project-level `lessons.md` files

A FOURTH distinct trap, and the mirror-image of this item's original bug (false NEGATIVE, not false
POSITIVE): the 2026-08-11 tag-anchored formula (`grep -cE '^(gotcha|gap|pattern|lesson|verdict|nota|note)\s*·'`)
assumes the tag sits at the very start of the line. That holds for `factory/memory/_inbox.md`'s own bullet
shape, but portfolio projects' `.pandacorp/run/lessons.md` files use a DIFFERENT bullet shape —
`- (owner-stated|agent-inferred) <tag> ·` — where the tag is preceded by a leading `- (provenance) ` prefix,
so the tag never sits at line-start there. Reproduced live 2026-09-11 (pandacorp-memory-review PASO 0
sweep): the line-start-anchored regex, run against personal-page-v2's `lessons.md`, returned 0 pending
notes when 13 were actually live past the last drained block (lines 391-433) — caught only by manually
reading the file tail instead of trusting the count. Fix: the per-project anchor needs an optional
`^\s*-\s*\((owner-stated|agent-inferred)\)\s*` prefix before the tag group, distinct from the factory
inbox's own (paragraph-style, no such prefix) anchor — i.e. whoever implements this item's Fix plan must
apply TWO different regexes, one per file shape, not the single uniform regex the 2026-08-11 annotation's
closing sentence assumed ("apply the SAME regex-anchored count uniformly to each portfolio project's own
`.pandacorp/run/lessons.md`, not just the factory inbox"). Source: factory/memory/_inbox.md agent-inferred
note (2026-09-11 finding, harvested 2026-09-13).

## Corroborating occurrence (2026-09-24) — EIGHTH occurrence, no new information

Another live PASO 0 hit of the original overcount bug: a raw `grep -c` non-empty-line count of
`factory/memory/_inbox.md` reported 822 "pending" lines when only 3 were actually live past the last
`<!-- Drained ... -->` boundary. Caught by manually finding the last drained-block boundary before trusting
the count, avoiding a false full-sweep trigger. No new fix-design information beyond what the 2026-08-11/
2026-09-05/2026-09-06/2026-09-13 annotations already established; folded here per this item's own
no-redundancy precedent. Source: factory/memory/_inbox.md agent-inferred note (2026-09-24 PASO 0 sweep,
harvested 2026-09-25).

## Note (annotated 2026-09-26) — the 2026-09-06 isolated-line anchor (`^-->\s*$`) is itself wrong; most real closes are inline

A fix-design CORRECTION, not just another corroboration: the 2026-09-06 annotation above proposed anchoring
block-boundary detection on an isolated `^-->\s*$` line. Empirically this is wrong for nearly every real
drain block, which closes INLINE at the end of its last sentence (e.g. "No new backlog item. -->"), never on
its own line. Verified directly during a 2026-09-26 PASO 0 count: `grep -n '^-->\s*$'` found only 1 isolated
match in mission-control's 339-line `lessons.md` (a stale early block), while the file's true last close
(line 327, inline) went unmatched; the factory's own `_inbox.md` (932 lines at the time) had ZERO isolated
`-->` lines despite 10+ drained blocks. An implementation built on the 2026-09-06 anchor alone would
systematically misread genuinely-drained history as live pending notes. What worked for manual verification
instead: find the LAST literal `-->` occurrence (anchored or not) and diff its line number against the
file's total line count — content after it is live, nothing after it means fully drained (confirmed against
all 4 inbox files' actual endings that session: factory/mission-control/personal-page-v2/pandacast).
Supersedes the 2026-09-06 annotation's anchor as the SOLE boundary rule — its point about never using an
unanchored substring search still stands, but "isolated line" was the wrong refinement; "last occurrence,
anchored or not" is closer, though see the next annotation for why even that is insufficient alone.

## Note (annotated 2026-09-27) — "last literal `-->`" itself false-positives when a LIVE note's own prose quotes/discusses the token

A further refinement: the 2026-09-26 annotation's "find the last literal `-->`, diff against total lines"
fix-design false-positives when a live PENDING note's own prose quotes or discusses the `-->` token (exactly
what one of this file's own then-live notes was doing, describing grep patterns against `-->`). A
`grep -n -- '-->' factory/memory/_inbox.md | tail -3` run during a 2026-09-27 PASO 0 pass matched three
lines, all inside that live note's own text, well past the true last drained-block close — naively taking
the last match would have wrongly treated prose-mentioned `-->` as the comment boundary and undercounted
pending notes. Manual Read-based verification was needed to find the true close. The fix-design needs a
stricter anchor (e.g. comment-close must be the line's own trailing token after real prose, not inside
backticks/quotes) before "last literal occurrence" is safe to automate — i.e. combine the 2026-09-26
"pick the last occurrence" refinement with an anchor that excludes quoted/backticked mentions of the token.

## Note (annotated 2026-09-29) — anchoring on recurring drain-block boilerplate phrases breaks when the phrase repeats; must pick the occurrence closest to EOF

A third, distinct refinement: anchoring block-boundary detection on a DISTINCTIVE recurring drain-block
boilerplate phrase (e.g. "prune-freeze stays INACTIVE...") is equally unsafe when that same phrase repeats
across multiple drain blocks in one file. During a 2026-09-29 PASO 0 sweep, `grep -n "prune-freeze stays"`
on mission-control's 339-line `lessons.md` matched 5 times (one per historical drain block); a first-match
`awk` grabbed an early, stale block instead of the true last drain 13 lines from EOF, which would have
silently included ~200 lines of already-drained history as "pending." Generalizes both prior annotations
into one operative rule: whichever anchor is finally chosen (last literal `-->` with a quote-exclusion per
2026-09-27, or a boilerplate-phrase match), it must always resolve ties by **proximity to EOF, not document
order**. (True count that pass was verified manually: 11 live notes in mission-control, 2 in
personal-page-v2, 2 in factory/`_inbox.md`, 0 in pandacast — 15 total, correctly under the 20-note
full-sweep threshold.)

Checked all three 2026-09-26/27/29 notes above against LESSON-0008
(line-anchored-parsing-not-substring-greedy, active, high confidence): LESSON-0008 already states the
general principles these notes keep re-deriving — "(a) ... scan the **last** match if multiple are
structurally valid" and "(c) for a delimiter PAIR ... match the closing token that immediately precedes the
NEXT opening marker or EOF, not a line-by-line first-close state machine" — and its own `source` field
already cites this exact BL-0061/`_inbox.md` incident family (2026-08-02 harvest). These three notes are
further live reproductions of that SAME already-cited incident family, from the SAME project/routine, not a
second independent project — per DR-047 anti-poisoning and this item's own 2026-09-13 precedent (which
reached the identical conclusion for an adjacent facet), this does not warrant another LESSON-0008 update,
let alone a new lesson. No memory-side change made; this is pure fix-design sharpening of BL-0061 itself.

## Note (annotated 2026-10-06) — the isolated-line anchor finds ZERO matches, not just a WRONG one, when a file's only drain block closes inline

A further distinct failure shape, sharpening (not duplicating) the 2026-09-26 annotation's point that most
real closes are inline rather than isolated: on `pandacast/.pandacorp/run/lessons.md`, whose only drain
block (the 2026-07-10 harvest) closes inline at the end of its last sentence, an isolated-line-anchored
search (`^-->\s*$` / `^-->`) returns ZERO matches — not a wrong-occurrence match like the 2026-09-26 case
(which still found SOME isolated line, just the wrong one). A zero-match result is operationally more
dangerous: naive logic might read "no isolated close found" as "this file was never drained" or "the drain
marker is corrupted/missing" and either treat the whole file as suspect or fall back to raw-line counting —
when the correct reading is "fully drained, 0 live pending notes," confirmable only by reading the whole
file (or applying the already-established "last literal occurrence, anchored or not" rule from the
2026-09-26/27/29 annotations, which does not depend on an isolated-line match existing at all). Whoever
implements this item's Fix plan must treat "isolated-anchor zero matches" and "isolated-anchor wrong match"
as two symptoms of the SAME already-discredited approach (the isolated-line anchor itself, superseded
2026-09-26) — no new fix design needed beyond what the 2026-09-26/27/29 annotations already converged on;
this is corroboration of why that approach must not ship, from a second edge case. No new backlog item; no
memory-side change (checked against LESSON-0008 per the 2026-09-29 annotation's precedent — same
already-cited incident family, not independent corroboration). Source: factory/memory/_inbox.md
agent-inferred note (2026-10-06 harvest, harvested 2026-10-10).

## Note (annotated 2026-10-14) — the tag-anchored formula's "factory inbox needs no provenance-prefix exception" assumption, from the 2026-09-13 annotation, is now ALSO false: the inbox itself grew a leading date prefix

The 2026-09-13 annotation above explicitly exempted `factory/memory/_inbox.md` from the provenance-prefix
fix it specified for project-level `lessons.md` files, reasoning that the factory inbox's own bullet shape
was "paragraph-style, no such prefix" and so the plain tag-anchored formula
(`grep -cE '^(gotcha|gap|pattern|lesson|verdict|nota|note)\s*·'`) remained safe there. A live PASO 0 run on
2026-10-14 found this is now FALSE: the factory inbox's current live bullet shape is
`- YYYY-MM-DD · <tag> · ...` (a leading date, added to the convention at some point after 2026-09-13), so
the line-start-anchored regex returns 0 when 1 note is actually live — reproduced live and confirmed via
`grep -n '^- 20[0-9]\{4\}-'`, which does match. This is the SAME false-ZERO failure mode the 2026-09-13
annotation already proved for project `lessons.md` files, now reproduced on the one file that annotation
explicitly carved out as exempt. Fix: whoever implements this item's Fix plan needs a THIRD regex variant,
not just the two (plain tag-start vs. the `^\s*-\s*\((owner-stated|agent-inferred)\)\s*` provenance-prefix
variant) the 2026-09-13 annotation already distinguishes — an optional
`^-\s*\d{4}-\d{2}-\d{2}\s*·\s*` date-prefix anchor before the tag group, specific to the factory inbox's
own current bullet shape. The practical implication: a single regex is no longer safe for ANY of the
three file shapes encountered so far (factory inbox with date-prefix, project `lessons.md` with
provenance-prefix, and whatever plain tag-start shape the 2026-08-11 original formula assumed) — the fix
must either try all three anchors per file or detect the live shape before counting. Source:
factory/memory/_inbox.md agent-inferred note (2026-10-14 scheduled sweep, harvested 2026-10-15).

## Note (annotated 2026-10-17) — a THIRD, not-yet-recorded counting method fails on a different axis: boundary detection, not line-tag matching

All prior annotations above sharpen either the naive-overcount formula or the tag-anchored-undercount
formula — both are LINE-TAG matching approaches. A 2026-10-16 scheduled sweep tried a third, structurally
different method: `awk '/^-->/{line=NR}' file` to find the last drained-block's closing boundary and treat
everything after it as pending. This method silently reported pandacast's `lessons.md` as 48/48 pending
(never drained) when the file was actually fully drained, because that file's drain-block closing `-->`
is appended INLINE at the end of a prose sentence (e.g. "...no new lesson file. -->") rather than alone on
its own line — the same isolated-line-anchor trap the 2026-09-26/27/29/10-06/10-10 annotations already
converged on rejecting for exactly this reason, now reproduced by a fresh, independently-written attempt
that didn't consult those prior annotations before being written. Only a manual tail-read of the raw file
caught the false positive. This is a BOUNDARY-DETECTION failure (where does the drained content END), a
different facet from the line-tag-matching formulas the 2026-08-11/09-05/09-06/09-13/10-14 annotations
cover — whoever implements this item's Fix plan must treat "find where the pending region starts" and
"count/classify lines within the pending region" as two SEPARATE sub-problems, and the boundary-detection
sub-problem must reuse the already-converged "last literal `-->` occurrence, anchored or not, nearest EOF"
rule (2026-09-26/27/29) rather than re-deriving an isolated-line-anchor approach from scratch again. No new
backlog item — same item, same note-count scope, a sharper cross-check for whoever eventually implements
the fix design that has now accumulated enough independent annotations to be unambiguous. Source:
factory/memory/_inbox.md agent-inferred note (2026-10-16 scheduled sweep, harvested 2026-10-17).

## Note (annotated 2026-10-21) — a FOURTH live shape, with no tag at all: `- YYYY-MM-DD (provenance): text`

A 2026-10-20 sweep found yet another live bullet shape in `factory/memory/_inbox.md`, distinct from every
prior one on record (plain tag-start 2026-08-11; provenance-prefix-then-tag 2026-09-13; date-then-tag
2026-10-14): several live notes have NO tag word at all — `- 2026-10-19 (owner-stated): text...` — while
OTHER live notes in the very same file, written the next day, DO carry a tag (`- 2026-10-20 gotcha ·
(agent-inferred): text`). Confirms this item's core thesis stronger than any single prior annotation: the
raw-capture bullet shape is not a stable contract at all — it drifts note-to-note, not just file-to-file —
so no fixed tag-vocabulary regex (plain, provenance-prefixed, date-prefixed, or any future variant) can
ever be the sole counting mechanism; a new shape will keep appearing. Reinforces that counting must either
(a) rely SOLELY on the already-converged boundary-detection rule (last literal `-->`, anchored or not,
nearest EOF — 2026-09-26/27/29) plus a shape-agnostic "line starts with `- ` and is not itself `-->`" rule
(no tag matching needed at all for the COUNT, only for routing/classification after counting), or (b) stop
reinventing the count and instead enforce ONE canonical bullet shape at write time (the capture-lessons-
reminder.sh / rule-8 prompt text itself), closing the drift at the source rather than chasing it at read
time. No new backlog item; same item, same scope. Source: factory/memory/_inbox.md note, 2026-10-20 sweep
(agent-inferred), harvested 2026-10-21.

## Note (annotated 2026-10-25) — an explicit drain marker, anchored on the WHOLE line, worked cleanly across 5 files in one pass

A distinct, untried approach: every harvest that fully drains a file already writes an explicit
`<!-- No live notes pending as of YYYY-MM-DD. -->` marker right after the drain (a convention already in
use in both `factory/memory/_inbox.md` and portfolio projects' `.pandacorp/run/lessons.md`, visible
throughout this file's own `source:` citations), distinct from a drain summary's own closing `-->`.
Anchoring on `grep -n "No live notes pending as of"`'s LAST match, then counting/classifying only lines
after it, was tried live during the 2026-10-25 harvest across 5 files in one pass (factory inbox: 7 live
— matched a manual read; funko-tracker: 25 live; mission-control/personal-page-v2/pandacast: 0 live
each) with no false positive from a live note merely discussing the marker phrase (none existed at the
time). This sidesteps every boundary-detection trap the 2026-09-26/27/29/10-06/10-16/10-20 annotations
above converged on (it never needs to find where a `<!-- Drained ... -->` block's own closing `-->`
sits, isolated or inline) — it only needs the marker line to exist and be unambiguous. **Caveat, same
class of trap as the 2026-09-27 annotation:** this breaks the day a LIVE note's own prose quotes the
phrase "No live notes pending as of" (not yet observed) — whoever implements this must require the
marker to be matched as the WHOLE line content (e.g. `^<!-- No live notes pending as of .*\. -->$`), not
a substring match, to stay safe against that trap. Worth evaluating as the simplest fix for this item
before adding further tag-regex or `-->`-boundary variants — it is orthogonal to (and potentially
replaces the need for) every line-tag-matching and `-->`-boundary-matching approach recorded above,
provided every harvest reliably writes the marker (which is not itself verified/enforced anywhere; a
harvest that forgets to write it would make this approach silently fail back to the already-documented
traps). Source: factory/memory/_inbox.md note, landed mid-drain during the 2026-10-25 harvest
(agent-inferred).

## Note (annotated 2026-10-26) — a boolean-flag `awk` one-liner over-matches from the FIRST marker onward, not just the last

A further distinct implementation trap, found while applying the 2026-10-25 marker-anchor approach above:
a one-liner `awk '/<marker>/{ln=NR} ln && NR>ln' file` does NOT isolate content after the LAST marker —
once `ln` is set truthy by the FIRST match, it stays truthy for the rest of the script's run (awk never
resets it), so the condition `ln && NR>ln` is true from just after the first marker all the way to EOF,
printing every line after the FIRST drain marker, including the content of every subsequent already-
drained block. On a file with several historical drain markers this reproduces the exact overcount shape
this item already documents, just via a new specific one-liner shape. Fix: compute the last marker's line
number FIRST with a dedicated pass (`LAST=$(grep -n '<marker>' file | tail -1 | cut -d: -f1)`), then
`tail -n +$((LAST+1)) file` — two separate commands, not one stateful `awk` pass. Checked against
LESSON-0008 (already cites this exact BL-0061/`_inbox.md` incident family): this is a further live
reproduction from the SAME project/routine, not independent cross-project corroboration, so per this
item's own 2026-09-29/10-06 precedent it does not warrant another LESSON-0008 update. No new backlog item.
Source: factory/memory/_inbox.md agent-inferred note (2026-10-26 harvest PASO 0).

## Note (annotated 2026-10-27) — the marker anchor itself needs a FULL-LINE match, not a substring `grep`; a note quoting the marker in backticks as a worked example is a false positive

The very caveat the 2026-10-25 annotation above flagged as "not yet observed" happened the next day: an
unanchored `grep -n '<!-- No live notes pending as of'` (no `^`) matched a LIVE note's own prose — the
2026-10-26 note above, which quotes the marker text inside backticks as a worked example — as if it were
a real marker line, and discarded genuinely-pending notes written after it (undercounting 2 pending
notes as 4 once fixed, i.e. the bug hid real work rather than fabricating fake work, the dangerous
direction for a routine deciding whether to skip a sweep). Fix (exactly as the 2026-10-25 annotation's
own caveat prescribed): anchor to the WHOLE line with `grep -n '^<!-- No live notes pending as of'`
(start-of-line anchor on the literal marker prefix), not a bare substring search. This re-corroborates
BL-0061's core thesis with a NEW variant of the trap (substring-match-vs-full-line-anchor on the marker
itself, not the `-->` boundary token this item's earlier annotations covered) — checked against
LESSON-0008 per the same precedent above, still the same project/routine, no new lesson warranted. No new
backlog item. Source: factory/memory/_inbox.md agent-inferred note (2026-10-27 harvest PASO 0).

## Corroborating occurrence (2026-11-04) — the tag-anchored regex still undercounts; the marker-anchor technique (2026-10-25) remains the working approach

A further live PASO 0 run confirms two already-established facts with no new design information: the
tag-anchored regex (`^(gotcha|gap|pattern|lesson|verdict|nota|note)\s*·`, 2026-08-11) still undercounts to
0 on real files, because live notes are markdown bullets (`- gap · ...`), not lines starting directly with
the tag — the SAME false-ZERO failure mode the 2026-09-13/10-14/10-21 annotations already proved for other
bullet shapes, now reproduced again. The technique that worked this sweep was exactly the 2026-10-25
marker-anchor approach: find each file's LAST `<!-- No live notes pending as of ... -->` (or `<!-- Drained
... -->`) marker and read/count only the lines after it. No new backlog item; same item, same scope. Source:
factory/memory/_inbox.md agent-inferred note (2026-11-04 pandacorp-memory-review sweep, harvested
2026-11-04 during the funko-tracker harvest pass).

## Corroborating occurrence (2026-11-08) — a nested bullet list INSIDE the drained block's own prose ("NEW lessons added") false-positives a naive `^- ` count, with no trailing marker at all

A further live PASO 0-style hit, on pandasaga's `.pandacorp/run/lessons.md` this time: a naive
`grep -c '^- '` over the WHOLE file reported 50 "pending" notes, but the file was entirely drained — all
50 lines were bullet points INSIDE the last harvest's own `<!-- Drained ... -->` summary comment (a
"NEW lessons added" list the drain summary itself writes as prose), and the file ends right after that
comment's closing `-->`, with no trailing `<!-- No live notes pending as of ... -->` marker at all (the
2026-10-28 annotation below already documents this exact "marker absent" shape for a different reason —
an empty `$LAST`; this is a second way the same "marker absent" file shape bites, this time a bullet-tag
count rather than a marker-anchor count). This is the SAME root cause BL-0061 already names — a line-tag
match (`^- `) with no awareness of whether the matched line sits inside an already-drained comment block
— applied to a nested bulleted sub-list within the block's own prose rather than the block's closing
boundary token. Correct technique (verified by hand this session, no new design beyond what is already
converged above): find the LAST `-->` that actually closes a comment (anchored to line-start per the
2026-09-26/27/29 annotations' "last occurrence, nearest EOF, excluding quoted mentions" rule), then count
`^- ` lines strictly after it — not anywhere in the file, and not relying on an explicit "No live notes"
marker existing (per the 2026-10-28 annotation, its absence must never be read as "count everything").
Checked against LESSON-0008 (line-anchored-parsing-not-substring-greedy, active, high confidence) per this
item's own 2026-09-29/10-06/10-26/10-27 precedent: same project/routine incident family, already cited, no
new lesson warranted. No new backlog item — same item, same scope. Source: factory/memory/_inbox.md
agent-inferred note (2026-11-08 PASO 0 sweep).

## Corroborating occurrence (2026-11-09) — even "find the last `-->` that closes a comment" lands inside a LIVE note's own prose when that note quotes comment syntax; the working fix needs a line-start `^<!--` anchor on the OPENING token too

A further live PASO 0 hit, this time against `factory/memory/_inbox.md` itself, right after the
2026-11-08 corroboration above was drafted into this very file: a plain rightmost-`-->`-substring search
(tried both as shell `grep` and as a Python `str.rfind`, to rule out a tool-specific quirk) landed inside
the then-most-recent live note's OWN prose (which quoted `` `-->` `` and a worked `<!-- ... -->` example
in backticks as part of describing this exact bug), reporting a false "0 pending" — the opposite-direction
mirror of the 2026-09-27 annotation's finding for a LIVE note quoting the token, now reproduced again,
plus a NEW failure shape: a non-line-anchored `<!--.*?-->` regex scanning the whole file separately
mis-landed 13 already-drained bullets (sitting, as always, between two older drained comment blocks) as
"pending," because "outside any comment" is not equivalent to "after the LAST comment" — drained bullets
are never deleted or moved on drain, so plenty of them structurally sit outside any comment block's span
while still being fully processed history. The technique that held up under hand verification (2 pending,
matching a manual read): require `<!--` to match at the START OF A LINE (`^<!--`, MULTILINE+DOTALL) when
enumerating comment-block OPENINGS (not just closings — this item's prior annotations converged hard on
anchoring the CLOSING `-->`, but had not yet needed to anchor the opening token the same way), take the
LAST such block by that anchor, and count `^- ` lines strictly after its end. Checked against LESSON-0008
(line-anchored-parsing-not-substring-greedy, active, high confidence): this is the same already-cited
project/routine incident family, generalizing an already-stated principle (anchor to structural position,
never substring-anywhere) to the block's OPENING delimiter specifically — no new lesson warranted per this
item's own 2026-09-29/10-06/10-26/10-27/11-08 precedent. No new backlog item — same item, same scope.

## Corroborating occurrence (2026-11-12) — the exact 2026-11-09 trap (a live note quoting the comment tokens in backticks) reproduced again, in the same session attempting to count this very file

A further live hit, found while this harvest pass itself tried to re-derive the pending count for
`factory/memory/_inbox.md`: a naive line-count (counting non-empty lines) and a naive unanchored search
for the last `-->` both broke on the SAME live note already sitting in the file at the time — a note
which, describing this exact bug class, quoted the three-character HTML comment-close token and a worked
`<!-- ... -->` example inside backticks. The naive last-`-->` search matched that quoted token inside the
live note's own prose instead of the real boundary. This is the identical failure shape the 2026-11-09
annotation above already named and fixed (anchor the OPENING `<!--` to the start of a line too, take the
LAST such block by that anchor, count bullet lines strictly after its end) — reproduced on the very next
live note written after that fix was recorded, confirming the trap recurs every time a new live note
documents the bug by quoting the tokens, not just once. Checked against LESSON-0008
(line-anchored-parsing-not-substring-greedy, active, high confidence) per this item's own
2026-09-29/10-06/10-26/10-27/11-08/11-09 precedent: same already-cited project/routine incident family, no
new lesson warranted. No new backlog item — same item, same scope. Source: factory/memory/_inbox.md
agent-inferred note (2026-11-12, harvested 2026-11-13).

## Note (annotated 2026-10-28) — when the marker is ABSENT entirely, an empty `$LAST` silently makes `tail -n +$((LAST+1))` print the WHOLE file instead of signaling "zero pending"

A further distinct trap in the 2026-10-25 marker-anchor formula's own shell implementation
(`LAST=$(grep -n '^<!-- No live notes pending as of' file | tail -1 | cut -d: -f1); tail -n
+$((LAST+1)) file`): it silently assumes the marker always exists. On portfolio projects whose
`.pandacorp/run/lessons.md` was fully drained but whose last harvest never wrote the explicit marker
(observed 2026-10-28 on pandacast, pandasaga and personal-page-v2 — each file ends right at the closing
`-->` of its last `<!-- Drained ... -->` block, with no following marker line), `grep` finds nothing, so
`$LAST` is empty; bash arithmetic treats an empty variable as `0`, so `$((LAST+1))` evaluates to `1`, and
`tail -n +1` prints the ENTIRE file as if every line were a live pending note (63.6KB of fully-drained
history read as pending, on personal-page-v2) — the opposite failure direction from most prior
annotations (which undercounted); this one fabricates maximum false pending work with no error at all.
Fix: explicitly check `[ -z "$LAST" ]` before using it; when empty, fall back to the position of the
LAST `<!-- Drained ... -->` block's own closing `-->` (already-established boundary logic from the
2026-09-26/27/29 annotations above) — if nothing follows that close, the correct count is 0 pending, not
"no marker found, treat whole file as pending." Checked against LESSON-0008 per this item's own
2026-09-29/10-06/10-26/10-27 precedent: same project/routine family, no new lesson warranted. No new
backlog item. Source: factory/memory/_inbox.md agent-inferred note (2026-10-28, landed mid-drain during
the 2026-10-28 harvest).

## Corroborating occurrence (2026-11-14) — the already-converged marker-anchor technique applied cleanly during the 2026-11-15 factory harvest itself

A further live application, with no new failure mode: a 2026-11-14 note restated this item's own
already-established core technique (find the LAST line-anchored `^<!-- No live notes pending as of`
marker — the 2026-10-25 annotation's approach — and count only what follows it, rather than
re-deriving a parser from a naive HTML-comment strip, which overcounts exactly as this item's original
2026-07-10 Problem section describes) as a caution against re-deriving the count from scratch. Applying
it during the 2026-11-15 factory harvest (the very next drain) correctly found 8 live notes past the
last marker (line 2000 of `factory/memory/_inbox.md` at the time), matching a manual read. No new
design information — the marker-anchor technique (2026-10-25, corroborated 2026-11-04/11-12) remains the
working approach; this note is itself an instance of that already-converged fact, not a new trap. No new
backlog item; checked against LESSON-0008 per this item's own standing precedent, no new lesson
warranted. Source: factory/memory/_inbox.md agent-inferred note (2026-11-14, harvested 2026-11-15).

## Corroborating occurrence (2026-11-17) — the marker-anchor technique's FIXED phrase is itself not a stable contract: a different project closed its drain with a different exact sentence

A new facet of the already-converged marker-anchor technique (2026-10-25): a pending-note counter that
anchors to the single exact phrase `No live notes pending as of <date>.` under/over-counted on
`personal-page-v2/.pandacorp/run/lessons.md`, whose most recent drain closed with a different exact
sentence, `No live notes remain.` — a valid drain-closing marker in spirit, but a different literal
string than the one the counter's fallback logic was anchored to. Verified by hand (reading the file's
tail directly): the true pending count was 0, not the 1 the mismatched-phrase fallback reported. This is
the SAME root-cause family this item already documents at length (a fixed-string/fixed-tag anchor breaks
the moment a real file uses a different, equally valid variant of the convention — see the 2026-10-21
annotation's "no fixed tag-vocabulary regex can ever be the sole counting mechanism" finding, and the
2026-10-14 annotation's parallel finding for the factory inbox's own bullet shape) — here the variance is
in the CLOSING-MARKER SENTENCE itself, not the live-note bullet shape. No new fix-design principle beyond
what is already converged (match the marker's FUNCTION — "this file's tail after the last drain close" —
rather than one exact literal sentence; e.g. accept a small enumerated set of known closing phrases, or
anchor structurally on the last `<!-- ... -->` block's end per the 2026-09-26/27/29 boundary-detection
rules, which do not depend on the marker's wording at all). Checked against LESSON-0008
(line-anchored-parsing-not-substring-greedy, active, high confidence) per this item's own
2026-09-29/10-06/10-26/10-27/11-08/11-09/11-12 precedent: same already-cited project/routine incident
family (a fixed-string anchor shadowed by a real but differently-worded variant), no new lesson warranted.
No new backlog item — same item, same scope. Source: factory/memory/_inbox.md agent-inferred note
(2026-11-17, pandacorp-memory-review sweep, harvested 2026-11-18).

## Corroborating occurrence (2026-11-18) — PASO 0's own prompt wording, not a script, is the ambiguity; no new design beyond the original Fix plan

A further occurrence, pinned to the routine's own prompt TEXT rather than any counting implementation:
`plugin/docs/routines.md`'s PASO 0 literally says "cuenta las notas pendientes: líneas con contenido,"
with no mention of anchoring to the last `<!-- No live notes pending as of ... -->`/`<!-- Drained ... -->`
marker. Taken literally, a raw non-empty-line count of `factory/memory/_inbox.md` (2053 lines at the time)
returned 1762 "pending" lines when only 14 were actually live past the last 2026-11-15 drain marker — no
false sweep resulted this time only because the correctly-anchored count (15, including a note that
landed after this harvest's own brief was written) still sat under the `>= 20` threshold. This is no new
design information: the original Fix plan already specifies exactly this fix ("state explicitly: strip
every `<!--...-->` block... before counting"). Recorded only to reinforce that the doc's prose itself
remains unfixed as of this date. No new backlog item; checked against LESSON-0008 per this item's own
standing precedent, no new lesson warranted. Source: factory/memory/_inbox.md agent-inferred note
(2026-11-18, same sweep).

## Corroborating occurrence (2026-11-23) — a stale/overcounted figure propagated INTO a dispatching prompt itself, not just a routine's internal PASO 0 message

A new propagation surface for the same root bug: this harvest pass was dispatched with an explicit claim
of "29 líneas pendientes" in `factory/memory/_inbox.md`. Direct verification (the raw file tail, read via
the `Read` tool rather than any regex/line-count shortcut) found the file ends at line 2237 with
`<!-- No live notes pending as of 2026-11-22. -->` and strictly nothing after it — the true live count was
**0**, confirmed against `count-lesson-citations.sh`'s no-op recount and `git log` showing the prior
harvest (`8c12ded5`, 2026-11-22) had already drained the then-live tail the same day. This is the first
occurrence on record where the overcount wasn't just an internal PASO 0 self-check caught by the same
agent before acting on it — it was handed to a dispatched sub-agent as the premise for the task itself, one
layer further from the file than every prior occurrence. No new fix-design information (the already-
converged marker-anchor technique, 2026-10-25, again resolved it correctly by hand); reinforces that
whatever surfaces this count (a scheduled routine OR an orchestrator briefing a sub-task) needs the same
fix, not just the routine's own internal step. No new backlog item — same item, same scope. Source: this
harvest dispatch's own task framing (2026-11-23).

## Corroborating occurrence (2026-11-28) — same dispatch-framing propagation surface as 2026-11-23, this time with the exact counting mechanism pinned: an unanchored `grep -cE '^- '` over the WHOLE file

A second occurrence of the 2026-11-23 propagation surface (a stale/overcounted figure handed to a
dispatched harvest sub-agent as the task's own premise, not just an internal PASO 0 self-check): this
harvest was dispatched with "factory/memory/_inbox.md tiene 29 líneas pendientes con contenido (supera
el umbral de 20)." Direct verification (reading the raw file via the `Read`/`Bash` tools, never a
shortcut regex) found the file is 2260 lines, ends with `<!-- No live notes pending as of 2026-11-26.
-->`, and `tail -n +2261` (one past that marker's line) is empty — the true live count was **0**, with
`git status --short factory/memory/_inbox.md` confirming no uncommitted edits since that drain. New
information this occurrence adds (distinct from 2026-11-23, which did not identify its propagation's
exact mechanism): the precise figure 29 reproduces deterministically from `grep -cE '^- ' <file>` run
over the **whole file with no last-marker anchor at all** — every already-drained block's own prose
that happens to quote/restate a historical bullet line (`- 2026-10-26 gotcha · ...`, `- 2026-11-10
(owner-stated) ...`, etc., several of which this file's drain summaries print verbatim as part of
"Notes 1-2 (... ) → checked against ..." narration) still starts with `- ` and gets counted, even though
every one of those lines sits inside a `<!-- Drained ... -->` comment block closed long ago. This is a
NEW confirmed variant of the root bug distinct from the already-catalogued naive formulas (raw
non-empty-line count; unanchored `-->`-boundary search; tag-anchored `grep -cE
'^(gotcha|gap|...)\s*·'`; the `awk` boolean-flag one-liner) — a bare `^- ` bullet-prefix count has the
SAME failure shape as the 2026-11-08 "nested bullet list inside a drain summary's own prose"
annotation, but confirmed here as the exact mechanism behind a specific propagated figure (29) rather
than a generic nearby number. No new fix-design principle beyond what is already converged (anchor to
the LAST `^<!-- No live notes pending as of` / `^<!-- Drained` marker before counting ANYTHING,
regardless of which line-shape regex is used for the count itself — the marker-anchor step is
necessary no matter which per-line classifier runs after it). Checked against LESSON-0008
(line-anchored-parsing-not-substring-greedy, active, high confidence) per this item's own
2026-09-29/10-06/10-26/10-27/11-08/11-09/11-12/11-17/11-18/11-23 precedent: same already-cited
project/routine incident family, no new lesson warranted. No new backlog item — same item, same scope.
This reinforces the 2026-11-23 annotation's point with an escalation: the propagation surface (a
dispatched sub-agent task framing, one layer further from the file than the routine's own internal
PASO 0 message) has now recurred twice, which raises the priority case for fixing the ROUTINE'S own
PASO 0 text (this item's original Fix plan) over fixing it only at each ad hoc counting call site.
Source: this harvest dispatch's own task framing (2026-11-28).
