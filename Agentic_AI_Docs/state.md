# State
Last updated: 2026-12-01

## Phase
Phase 2 — building. Backlog section 0 (Foundation) DONE. Next: section 1 (Kit + shells).

## Done
- Phase 0/1 docs; decisions D-001…D-031.
- FE-001…FE-010 (commits on `main`): workspace (`apps/*`), Next 16.4.6 app `apps/web` (`@shikhi/web`), theme tokens (prototype palette, radius 0, Archivo + Noto Sans Bengali), next-intl en/bn with `proxy.ts` + `next/root-params`, formatters, typed API client (refresh single-flight, idempotency, request id), mock transport + catalog/auth mocks, error-code → en/bn messages, Query provider + sonner toasts, session context, permissions + `RequireArea` guard.
- Checks: `pnpm --filter @shikhi/web check` = lint + typecheck + 29 Jest tests + build, all green.

## Key paths (apps/web)
- `app/[locale]/layout.tsx` root layout · `app/globals.css` tokens · `i18n/*` · `proxy.ts`
- `lib/api/{client,errors,error-codes,types}.ts`, `lib/api/endpoints/*`, `lib/api/mock/{transport,db,handlers,auth,catalog}.ts`
- `lib/auth/{permissions,session}.ts(x)`, `components/auth/require-area.tsx`, `components/providers.tsx`
- Messages `messages/{en,bn}.json`; key parity enforced at typecheck by `messages/parity.ts`.
- Demo logins (mock): ayesha / tanvir / nusrat @shikhi.example, admin@shikhi.example, password `Shikhi#2026`; rakib = unverified, sabbir = suspended.

## In progress
- Nothing.

## Next step (exact)
FE-011: restyle shadcn/Radix primitives to tokens (Button, Input, Select, Checkbox, Radio, Switch, Tabs, Dialog, Dropdown, Accordion). Take exact styles from prototype `edu-kit.js` (`btn`, `inp`, `field`, `chk`, `SwC`, `SegC`, `TabsC`, `AccC`, `modal`) — see prototype-map.md.

## Open questions / blockers
- Confirm Bangla brand "শিখি" (D-019) and proposed D-027…D-030.
- Bangla error copy in `messages/bn.json` is a draft (Brief Q10: client reviews).
- Needs BE later: teacher headline, reviews, restore requests, certificates, contact messages; API-level error codes (D-030).
- Mock limits (`lib/api/mock/transport.ts` shortcut): data in memory, server and browser copies separate, reset on reload.
- `app/[locale]/not-found.tsx` not built yet (FE-015); guards currently show Next's default 404.

## Doc inconsistencies noted (not edited)
- Spec header v0.1 vs filename v1.1; Spec §6 says schema TBD but DB is done (Brief §7.3).
- V-05 verification at register vs DB at purchase (Q5 default: login allowed, buy blocked).
- Plan's `docs/decisions.md` → here `Agentic_AI_Docs/decision.md`. DS readme lists missing files. DB has `TRUE_FALSE` quiz type.
