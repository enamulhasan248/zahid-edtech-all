# State
Last updated: 2026-12-01

## Phase
Phase 2 step 1: frontend plan proposed in chat → waiting for user approval.

## Done
- Phase 0 read-through; Phase 1 context layer (all files here).
- User answers applied → decision.md D-014…D-022 (prototype palette, build NEW items, Next 16, apps/web beside DB, git, brand Shikhi, Brief defaults, no deadlines).
- Arch doc §3 updated to Next.js 16 (user-approved).
- git init on `main`; `.gitignore` (secrets, generated, map.txt, .tmp) + `.gitattributes` (LF). Commits: baseline, docs(ai).

## In progress
- Nothing.

## Next step (exact)
1. User approves the Phase 2 plan + its 4 decision points (workspace edit, charts, mock auth, tests).
2. Record approvals in decision.md; start backlog FE-002.

## Open questions / blockers
- Phase 2 plan decision points (see last chat message): P1 add `packages: [apps/*]` to root `pnpm-workspace.yaml`, defer Turborepo until `apps/api`; P2 hand-rolled SVG charts vs a chart library; P3 mock login with demo accounts per role; P4 Jest + Testing Library (Arch) for unit, Playwright later.
- Needs BE later (NEW items have no DB support): teacher headline, reviews, restore requests, certificates, contact messages.
- Root `pnpm-workspace.yaml` has unanswered `allowBuilds` placeholders ("set this to true or false") for prisma; may break `pnpm install`.

## Doc inconsistencies noted (not edited)
- Spec header v0.1 vs filename v1.1; Spec §6 says schema TBD but DB is done (Brief §7.3).
- V-05 "register with verification" vs DB enforcing verification only at purchase (Brief Q5 default: login allowed, buy blocked).
- Plan says decisions go in `docs/decisions.md`; this layer uses `Agentic_AI_Docs/decision.md`.
- DS readme lists files not present. DB has `TRUE_FALSE` question type; Brief shows single/multiple only.
