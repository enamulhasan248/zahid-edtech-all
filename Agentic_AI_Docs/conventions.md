# Conventions (frontend first) — proposed, confirm in Phase 2 plan

## Naming
| Thing | Rule | Example |
|---|---|---|
| Files / folders | kebab-case | `course-card.tsx`, `use-course.ts` |
| Components | PascalCase export, one per file | `CourseCard` |
| Hooks | `useX` | `useCourseOutline` |
| Types | PascalCase, mirror DB names | `Course`, `OrderStatus` |
| Enum values | exactly as DB (`PAID`, `bn`) | — |
| i18n keys | `area.page.element` | `checkout.coupon.apply` |
| Error-code keys | `errors.<CODE>` | `errors.COUPON_EXHAUSTED` |
| Route folders | match Arch §5 / Brief routes | `app/[locale]/(public)/courses/[slug]` |

## Web folder structure (`apps/web`)
```
app/[locale]/(public|auth|account|learn|checkout|studio|admin)/…   route groups = shells
components/ui/        shadcn primitives (restyled to tokens)
components/kit/       brief §2.4 shared components (CourseCard, StatusBadge, DataTable…)
components/shells/    layouts per shell
features/<module>/    page-level pieces + hooks per module (catalog, auth, checkout, learn, quiz, studio-*, admin-*)
lib/api/              client.ts (fetch + auth + error mapping), endpoints/*, mocks/*, types.ts
lib/{i18n,format,auth,analytics}/
messages/en.json, bn.json
```
Types live in `packages/shared` once the monorepo exists; until then `lib/api/types.ts`.

## Component patterns
- Server Components by default; `"use client"` only for interactivity / Query hooks.
- Pages compose `features/*`; features compose `kit/*`; kit composes `ui/*`. No upward imports.
- Every data view handles: loading (Skeleton), empty (EmptyState), error (ErrorState + retry), not-found → `notFound()`.
- Role-gated UI is **not rendered** (no disabled placeholders, D-011). Use a `<Can>`-style check, never CSS hide.
- Semantic HTML: `button` for actions, `a`/`Link` for navigation, labelled inputs, landmarks; Radix for menus/dialogs/tabs.

## Styling
- Tailwind 4 `@theme` in `app/globals.css` holds the prototype palette (D-014: ink, bg, surface, muted, hairline, error, yellow/orange/red/mint/blue) + DS spacing, radius 0, shadows. No raw hex / px in components.
- Fonts: Archivo + Noto Sans Bengali via `next/font`; `lang` attribute per locale.
- Rules: 2px dividers, flush-left labels, radius 0, accent sparingly, `:focus-visible` accent ring.
- Breakpoints: phone < 600, tablet 600–999, desktop ≥ 1000 (prototype); test at 390 / 768 / 1280.
- Contrast ≥ 4.5:1 for body text; accent text uses `accent-700`.

## State management
- Server state: TanStack Query only. Keys `[module, entity, params]`.
- URL state: filters, sort, pagination, tabs → search params.
- Forms: React Hook Form + Zod schemas (shared with API later).
- Client state: auth session (access token in memory) via one React context. No global store unless needed.

## Data layer
- `lib/api/client.ts`: typed `request<T>()`; adds bearer token, `x-request-id`, `Idempotency-Key` where needed; on 401 → one refresh → retry; throws `ApiError {code,message,details,requestId,status}`.
- Endpoints are typed functions; implementation chosen by env `NEXT_PUBLIC_API_MODE=mock|live`.
- Mocks return DB-shaped data with realistic latency and can simulate error codes.

## Error handling
- Map `ApiError.code` → `t('errors.<CODE>')`; fallback generic message + requestId.
- Field errors (Zod + `details`) inline; action results as toast; page-level problems as banner.
- 409 `STALE_WRITE` → stale-edit dialog. 404/403 from API → 404 page.

## i18n & formatting
- Every user string in `en.json` + `bn.json` (no hard-coded copy). Western digits + `৳` in bn (Brief Q11 default).
- Money `formatMoney(amount, locale)` → `BDT 1,000` / `৳ 1,000`. Dates in Asia/Dhaka.

## Commits
Conventional Commits + requirement/page IDs: `feat(web): course catalog page [W1-02, V-01]`, `fix(web): …`, `chore(repo): …`, `docs(ai): …`. Small, one logical change each. (Requires git, not initialised yet.)

## Definition of done (Plan §5 + this session)
1. Lint, type-check, build pass.
2. Loading, empty, error states present; responsive at 390 / 768 / 1280.
3. Strings in en + bn; Bangla layout checked.
4. Keyboard navigable, labelled, contrast OK.
5. Uses typed API client + mocks; no inline fake data in components.
6. `state.md` and `backlog.md` updated; committed.
