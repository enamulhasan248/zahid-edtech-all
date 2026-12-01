# State
Last updated: 2026-12-01

## Phase
Session 1 · Phase 1 (AI context layer) DONE → waiting for user approval before Phase 2 (frontend plan).

## Done
- Phase 0: read Spec, Plan, Arch, Brief, DB doc, schema (models/enums), prototype (kit, tokens, mock data).
- Phase 1: created all `Agentic_AI_Docs/*` files.

## In progress
- Nothing.

## Next step (exact)
1. User answers the open questions below and approves Phase 1.
2. Write the Phase 2 frontend plan (stack confirm, folders, tokens/theme, shells + kit, guards, data layer, page order) → user approval.
3. Start `backlog.md` FE-002.

## Open questions / blockers
1. **Repo placement:** DB package is at project root (no `packages/db`). Create `apps/web` beside it now and move DB later (needs approval), or keep web standalone?
2. **Git:** project is not a git repo. OK to `git init` (commits are required)?
3. **Palette:** DS mono red `#ec3013` vs prototype pastel 5-colour + `#f35252` vs Brief Q16 "neutral until brand". Which is the source?
4. **Brand:** is "Shikhi" the approved platform name (en + bn)?
5. **Next.js version:** docs pin 15; keep 15 or use current stable?
6. **NEW items:** confirm none are built until decided (D-015), esp. teachers directory, reviews, earnings, media library.
7. **Brief Q-defaults:** may the frontend follow the brief's defaults (Q5 login unverified, Q11 Western digits, Q17 quiz, Q19 one media + attachments, Q20 names only, Q23) until told otherwise?
8. **Screenshot** `uploads/draw-*.png` (W1-08 with red circles on side space): what change is wanted?
9. **Timeline:** Plan go-live was 29–30 Nov 2026 (passed). Is there a new frontend target date?
10. **Prompt vs disk:** DB docs are not under `Database MySQL/edtech-db/`; they are at root + `Documents/edtech-database-design.md` (same content as root README). Noted, no action.

## Doc inconsistencies noted (not edited)
- Spec header v0.1 vs filename v1.1; Spec §6 says schema TBD but DB is done (Brief §7.3).
- V-05 "register with verification" vs DB enforcing verification only at purchase (Brief Q5).
- Plan says decisions go in `docs/decisions.md`; this layer uses `Agentic_AI_Docs/decision.md`.
- DS readme lists files not present (components/, foundations/, theme.json, templates/).
- DB has `TRUE_FALSE` question type; Brief shows single/multiple only. `users` has no headline column.
