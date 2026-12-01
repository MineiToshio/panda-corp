---
id: BL-0345
type: change
area: standards
title: "DR-138's 'nothing hosted before release' has no sanctioned exception for a feasibility spike that must run from the host's own edge"
status: open
severity: p2
opened: 2026-12-01
closed:
source: "panda-libre .pandacorp/run/lessons.md (agent-inferred, harvested 2026-12-01): the architecture skill's D3 feasibility spike needed to run from Cloudflare's edge (`wrangler dev --remote`) to measure real colo latency/CPU/WAF behavior, which DR-138 ('nothing hosted before /pandacorp:release') has no documented path for — an owner-default exception had to be improvised on the spot"
closes:
links: [DR-138]
---

## Problem
DR-138 states "everything is local until `/pandacorp:release`: no Vercel (or other host) project, no
preview/staging deployment and no host-side configuration before it." For a Cloudflare-Workers-stack
project, an architecture-phase feasibility spike legitimately needs to run code FROM the provider's edge
(`wrangler dev --remote`, which proxies execution through a real Cloudflare colo) to answer questions a
local-only `wrangler dev` cannot answer at all: real CPU-time cost under the platform's actual limits,
real inter-colo/D1 network latency, and real WAF/bot-detection behavior as seen from a real edge location.
panda-libre's D3 spike needed exactly this (see `docs/reviews/spike-d3-buscalibre-feasibility.md`), and
the architecture skill had no documented, pre-approved path for it — the owner had to approve an ad-hoc
exception in conversation, with no durable record of under what conditions this is allowed next time.

## Root cause
DR-138 (and the architecture skill's own preflight) was written with a traditional web-app deploy target
in mind (Vercel/similar, where "hosted" means a publicly reachable deployment with real users/traffic
risk). It did not anticipate a serverless-edge platform where a THROWAWAY, ephemeral, non-deployed
execution (`wrangler dev --remote`: no Worker is ever actually deployed, verified via `wrangler
deployments list` returning "does not exist") can still answer architecture-grounding questions that are
otherwise unanswerable locally — this is a DIFFERENT risk profile than a real deployment, but the rule as
written doesn't distinguish it.

## Fix plan
Add an explicit, narrowly-scoped exception to DR-138 (or a companion note in
`factory/standards/build-orchestration.md`/the architecture skill's references) for a provider-edge
feasibility spike on a serverless platform: permitted ONLY when (a) nothing is actually deployed (verified
afterward, e.g. `wrangler deployments list` / the provider's equivalent showing zero resources), (b) any
created resource (a throwaway D1 database, a Worker binding) is deleted immediately after the spike and
that deletion is verified, (c) the spike is scoped to answering a specific architecture-grounding question
that cannot be answered locally, and (d) the owner explicitly approves it per-spike (consistent with
DR-037's "spending money"/provisioning gate pattern) rather than it being silently assumed allowed. Record
this as a reusable pattern in the architecture skill's own references so the NEXT project on this stack
doesn't need to improvise the same conversation.

## Tests (prove the fix — TDD, RED → GREEN)
Not independently automatable (a policy/documentation fix). Prove it via: the architecture skill's
preflight/step text includes the exception's exact conditions, and the next time a project needs this kind
of spike, the owner-approval step cites this DR rather than being negotiated from scratch.

## Done when
- DR-138 (or its companion standard) documents the narrow edge-feasibility-spike exception with its four
  conditions.
- The architecture skill's references point to it.
- `factory/decision-log.md` records the change.

## Out of scope
- Widening DR-138's general "nothing hosted before release" rule beyond this one narrow, verified-
  ephemeral spike case.
