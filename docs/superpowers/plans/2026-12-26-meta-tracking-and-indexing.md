# Meta Tracking and Google Indexing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The Super Admin enters Meta and Google codes on one page, and the site reports visitor actions to Meta and can be indexed by Google.

**Architecture:** One `platform_settings` row (`marketing`) holds the settings. The web reads the public half through a cached call and loads the Pixel. The worker sends server events from the outbox through a new `meta` queue; visitor details wait in Redis.

**Tech Stack:** NestJS 11, BullMQ, Redis, Next.js 16, next-intl. No new dependencies, no migration, no new environment variables.

**Spec:** `docs/superpowers/specs/2026-12-26-meta-tracking-and-indexing-design.md`

## Global Constraints

- Super Admin only (`@SuperAdmin()`, others get 404). The token never leaves the API and never appears in logs, errors or audit rows in clear.
- Colours, sizes and corners come from the globals.css tokens. Web text goes in `messages/en.json`.
- Meta endpoint: `https://graph.facebook.com/v27.0/<pixel id>/events`; events older than 7 days are refused.
- No commits unless the user asks. Not for production until approved.

## Review Focus

- Redis or Meta down during signup, order or contact → the student notices nothing.
- A whole `<meta>` tag or a token with spaces pasted → accepted, cleaned.
- Forged `_fbp` / `_fbc` cookies → dropped.
- API down while the web renders → pages still render, without the Pixel.
- Password-reset and verification links → never sent to Meta.

### Task 1: API
**Files:** new `modules/marketing/{marketing.module,service,controller,dto}.ts`, `jobs/queues.ts` + spec, `jobs/outbox-relay.ts`, `common/request-context.ts`, `auth.service.ts`, `commerce.service.ts`, `community.{service,dto}.ts`, `ops.service.ts`, `app.module.ts`, new `test/marketing.api.ts`

**Produces:**
- `OUTBOX_ROUTES: Record<string, QueueName[]>`; `ORDER_PAID` and `USER_REGISTERED` → `['email', 'meta']`; `CONTACT_RECEIVED` → `['meta']`.
- `GET /marketing` (public) → `{ origin, pixelId, domainCode, googleCode }`, `pixelId` null while off.
- `GET|PUT /admin/marketing` → `{ enabled, pixelId, hasToken, testEventCode, domainCode, googleCode }`; PUT also takes `accessToken` (empty = keep).
- `POST /admin/marketing/test` → `{ sent, error }`.
- `POST /contact` gains `eventId?: uuid`.
- Event ids: `reg-<userId>`, `lead-<orderId>`, `purchase-<orderId>`, contact = `eventId`.

- [x] Write `test/marketing.api.ts` (fetch mocked): access, save and encryption, each event's payload, Review Focus lines. See it fail, implement, see it pass with auth, bkash, community, worker, pipeline tests.

### Task 2: Web tracking and settings page
**Files:** new `lib/meta-pixel.ts` + test, new `components/meta-pixel.tsx`, `app/[locale]/layout.tsx`, `lib/api/public.ts`, `lib/api/endpoints/{admin,site,community}.ts`, `app/api/revalidate/route.ts`, course view, checkout, bKash, register and contact pages, new `app/[locale]/admin/marketing/page.tsx`, `admin-shell.tsx`, `lib/auth/permissions.ts` + test, `messages/en.json`

- [x] Test `lib/meta-pixel.ts` first: events before load wait; nothing on private pages; off = dropped.

### Task 3: Indexing
**Files:** new `app/robots.ts`, `app/sitemap.ts`, `public/brand/share.png`; `app/[locale]/layout.tsx`, course page metadata

- [x] `next build` passes with and without the API; check the tags of the home and course pages in the output.

### Task 4: Browser check and docs
- [x] Settings page and events in a real browser (Meta calls intercepted).
- [x] `Agentic_AI_Docs/{decision,api-contract,frontend-spec}.md`, `openapi.json`.
