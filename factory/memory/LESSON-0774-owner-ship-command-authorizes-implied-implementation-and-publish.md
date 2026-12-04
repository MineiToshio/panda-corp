---
id: LESSON-0774
type: pattern
domain: human-gates
tags: [owner-approval, publish-gate, implied-scope, catalog-ingestion, re-asking]
context: the owner gives a short ship/upload instruction ("súbelo"/"sube todo") answering a held decision that required extra engineering work to realize (new reference-data rows, a schema/view-matrix addition), not just a data edit
trigger: use this when a short owner ship instruction answers a held decision whose realization needs extra implementation beyond the narrow data change, and it is unclear whether that extra work and the publish step both need their own separate card/ask
source: "funko-tracker .pandacorp/run/lessons.md, 2026-12-03/04 (owner-stated): the 2026-12-03 delta review held the One Piece Nook/Bitty Bot/Pin lines pending a decision; the owner's \"sube todo\"/\"súbelo\" answer authorized adding the product_format rows + view-matrix entries (commit 9897caec) AND pushing the result, in one instruction, with no separate card for the extra implementation and no second ask before shipping"
provenance: owner-stated
created: 2026-12-04
status: active
promotion: none
confidence: high
times_applied: 0
applied_in: []
links: [LESSON-0602, LESSON-0659, LESSON-0670, LESSON-0704]
---

**Situation:** a delta/content review held several catalog lines pending because the taxonomy/schema did
not yet support them (no `product_format` row, no view-matrix entry). The owner's answer to the held
question ("entran") plus a short ship command ("sube todo"/"súbelo") was the only signal given — no
separate instruction authorized the schema rows, the ADR, the view-matrix changes, or the push itself.

**Lesson:** for this owner, a short ship command answering a held decision authorizes the ENTIRE chain
needed to realize that decision — not just the narrow data row the question was literally about. "It
enters the catalog" implies doing whatever engineering change (reference-data rows, matrix entries,
docs) is needed for it to actually work, and "súbelo"/"sube todo" is itself the distinct, explicit publish
instruction LESSON-0602 requires before shipping a batch — it does not need a second, separate "ship this"
ask once given. Parking the implied implementation as a pending card, or re-asking before publishing,
is friction this owner has shown he does not want (same spirit as LESSON-0704's "don't ask again for
something already covered," applied to depth — implementation + publish — rather than breadth across
several items).

**Apply next time:** when an owner's answer to a held decision implies engineering work beyond the literal
data change (a new taxonomy/format row, a schema addition, a matrix entry), do that implementation in the
same pass rather than filing it as a separate pending card — and when the same reply or the next short
instruction is a plain ship/upload command ("súbelo", "sube todo"), treat it as the explicit publish
authorization (satisfying LESSON-0602) without asking a second time. Keep asking separately only for a
decision the owner has not yet actually answered.
