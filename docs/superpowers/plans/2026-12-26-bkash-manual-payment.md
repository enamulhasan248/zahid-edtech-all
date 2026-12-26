# Manual bKash Payment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Students pay by bKash and send their number and transaction ID; admins approve or reject; the Super Admin controls the payment methods.

**Architecture:** A bKash submission is a `payments` row that goes INITIATED → ON_HOLD in one transaction. The existing review then moves it to VALIDATED (the DB opens the course, books shares and queues the receipt) or, for a rejection, to FAILED (no money recorded). Method settings are one JSON row in `platform_settings`.

**Tech Stack:** NestJS 11, Prisma 7 / MySQL 8.4 triggers, Next.js 16, TanStack Query, next-intl. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-26-bkash-manual-payment-design.md`

## Global Constraints

- Payment methods: Super Admin only (`@SuperAdmin()`, others get 404). Review: existing `admin.payments.view / release / refuse`.
- SSLCommerz code stays; it is off and cannot be turned on from the console while the gateway is the stub.
- Colours, sizes and corners come from the globals.css tokens. Web text goes in `messages/en.json`.
- Other sessions edit the same working trees: small edits only, own test database (`API_TEST_DATABASE_URL`, `API_TEST_REDIS_URL`), no commits unless the user asks.

## Review Focus

- A transaction ID typed in lower case, with spaces, or already used on another order → same ID, refused once used.
- A bKash number typed as `+880 1712-345678` or in Bangla digits → accepted as `01712345678`.
- An order that passes its 60 minutes while waiting for review → stays open; approval still works.
- A student who opens checkout again while a payment waits → sees "We're checking", no second order.
- bKash switched off while a student is on the payment page → a clear message, nothing recorded.

---

### Task 1: Database
**Files:** `be/packages/db/prisma/schema.prisma`, `sql/002_audit_triggers.sql` (generated), new `sql/010_bkash_payments.sql`, new `migrations/20261226020000_bkash_payments/migration.sql`, `be/packages/db/tools/test-db.sh`, `be/apps/api/test/global-setup.ts`

**Produces:** `enum PaymentMethod { SSLCOMMERZ BKASH }`; `Payment.method` (default SSLCOMMERZ), `Payment.payerAccount String? @db.VarChar(20)`.

- [ ] Add the enum and columns; regenerate the audit triggers; 010 = `v_orders_to_expire` without orders that have an ON_HOLD payment; migration = ALTER + 010 + regenerated triggers of `payments`.
- [ ] Add 010 to both SQL lists.

### Task 2: API
**Files:** `be/packages/shared/src/error-codes.ts` (and the `fe` copy), new `payments/payment-methods.service.ts` + `.controller.ts` + `.dto.ts`, `payments.service.ts`, `commerce.service.ts`, `commerce.controller.ts`, `commerce-emails.ts`, `ops.service.ts`, `jobs/queues.ts` + spec, `packages/emails/src/index.ts` + test, `test/bkash.api.ts` (new), fixtures that pay through the stub.

**Produces:**
- Codes `PAYMENT_METHOD_UNAVAILABLE` (409), `TRANSACTION_ID_USED` (409).
- `GET /payment-methods` (student) → `{ bkash: { number, accountType, qrUrl, instructions } | null, sslcommerz: boolean }`
- `GET /admin/payment-methods`, `PUT /admin/payment-methods/bkash { enabled, number, accountType: 'PERSONAL'|'MERCHANT', qrUrl, instructions }` → `{ bkash: {...}, sslcommerz: { enabled, connected } }`
- `POST /orders/:id/bkash { payerNumber, transactionId }` (Idempotency-Key) → order view
- Order view payments gain `method, payerAccount, bankTranId`; admin payment rows also gain `student { id, fullName, email }`.
- Email `payment_rejected { name, orderNo, courseTitle, amount, reason, url }`; `receipt` gains `approved?: boolean`.

- [ ] Write `test/bkash.api.ts` first: access to the settings; submit → ON_HOLD → approve → PAID + enrolled + one approval email; reject → FAILED, no ledger row, email with the reason, same ID can be sent again; every Review Focus line; gateway refund refused for bKash; review email only to people who can release.
- [ ] Run it, see it fail; implement; run it with payments, admin, journeys, analytics, staff-view, permissions tests.

### Task 3: Web
**Files:** new `app/[locale]/admin/payment-methods/page.tsx`, new `app/[locale]/(public)/checkout/bkash/page.tsx`, `checkout/[slug]/page.tsx`, `checkout/result/page.tsx`, `features/checkout/outcome.ts` + test, `admin/payments/page.tsx`, `features/admin/refund-form.tsx`, `admin-shell.tsx`, `lib/auth/permissions.ts` + test, `lib/api/endpoints/{commerce,admin}.ts`, `messages/en.json`

- [ ] Outcome test first: waiting bKash payment on an expired order → `review`; rejected bKash payment → `rejected`.
- [ ] Build the pages. QR upload reuses `ImageSlot` (JPG / PNG / WebP up to 2 MB).
- [ ] Lint, types, unit tests; look at the four screens in a browser.

### Task 4: Docs
`Agentic_AI_Docs/{decision,api-contract,error-codes,db-summary,frontend-spec}.md`, `openapi.json`.
