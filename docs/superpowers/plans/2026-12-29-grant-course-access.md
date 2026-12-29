# Grant Course Access Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** People with the "Grant access" permission, at first only the Super Admin, can open any course for any student without a payment.

**Architecture:** The grant route, its rules and the permission `admin.enrollments.grant` already exist. A data migration takes the
key from Admins, two small search routes make the permission work alone, and one shared dialog serves the Enrollments page and the
student page.

**Tech Stack:** NestJS 11, Prisma 7 / MySQL 8.4, Next.js 16, TanStack Query, next-intl, Jest.

**Spec:** `docs/superpowers/specs/2026-12-29-grant-course-access-design.md`

## Global Constraints

- **Never edit, check out or stash in `be/` or `fe/`.** Another session is building `feat/dynamic-courses` there. Make a worktree of
  each repo on a new branch `feat/grant-access` from `origin/staging` (superpowers:using-git-worktrees). Paths below are inside them.
- That session also uses the default test databases. Run every backend test with your own:
  `API_TEST_DATABASE_URL=mysql://root:root@127.0.0.1:3307/edtech_grant_api_test`, `API_TEST_REDIS_URL=redis://127.0.0.1:6380/14`,
  `TEST_DATABASE_URL=mysql://root:root@127.0.0.1:3307/edtech_grant_test`.
  (Names must end in `_test`: the tools refuse any other.)
- SQL file number **013**: `012_subjects.sql` belongs to `feat/dynamic-courses`.
- No new permission key, table, column or dependency. `packages/shared` does not change.
- `admin.enrollments.view` and `admin.enrollments.revoke` stay as they are for everyone.
- A grant never creates an order, ledger entry or teacher earning.
- Text goes in `messages/en.json` (English only). Colours, sizes and corners come from the existing components.
- Commit locally per task. Push or merge only when the user asks.

## Review Focus

- **An admin picks a student, then changes the search text:** the choice is cleared and Confirm is disabled, never a hidden grant to
  the first student. (Task 3)
- **An Admin whose only permission is Grant access:** finds the student and course and completes the grant. (Tasks 2, 3)
- **A student with a payment waiting for review gets access, then the payment is approved:** the sale is still recorded. (Task 2)
- **The migration meets an Admin whose only key is Grant access:** they end with an empty list, not NULL. NULL would give them the
  whole template at the next start. (Task 1)
- **The course is already open for the student:** the dialog stays open with a message that makes sense to an admin. (Task 3)

---

### Task 1: Only the Super Admin has the permission at first

**Files (`be`):**
- Create: `packages/db/prisma/sql/013_grant_access.sql`, `packages/db/prisma/migrations/20261229010000_grant_access/migration.sql`
- Modify: `apps/api/src/modules/permissions/permissions.service.ts` (`STARTING_KEYS`), `apps/api/test/global-setup.ts` and
  `packages/db/tools/test-db.sh` (add 013 to the end of both SQL lists)
- Test: `apps/api/test/menu-permissions.api.ts`

**Interfaces — Produces:** `STARTING_KEYS.ADMIN` = every admin key except `admin.enrollments.grant`.

- [ ] **Step 1: Failing tests**, in the style of the pricing migration test in the same file:

```ts
it('the grant migration takes Grant access from admins and the Admin template, nothing else', async () => {
  // full = all admin keys; only = ['admin.enrollments.grant']; none = ['admin.orders.view']; sup = superAdmin()
  // First set the ADMIN template's keys to ALL_PERMISSIONS.admin and note its version. Run 013 twice; after each run:
  expect(await keys(full.id)).toEqual(without('admin', 'admin.enrollments.grant').sort())
  expect(await keys(only.id)).toEqual([])
  expect(await keys(none.id)).toEqual(['admin.orders.view'])
  expect((await t.prisma.user.findUniqueOrThrow({ where: { id: sup.id } })).permissions).toBeNull()
  // The ADMIN template has every key except grant, and the same version as before.
})

it('a new Admin template has everything except Grant access', async () => {
  // As the TEACHER test: delete the ADMIN template, call onApplicationBootstrap(), then restore the version.
  expect((await t.app.get(PermissionsService).template('ADMIN')).keys).toEqual(without('admin', 'admin.enrollments.grant'))
})
```

- [ ] **Step 2:** `pnpm --filter @shikhi/api test:api -- menu-permissions`. Expected: both new tests FAIL.
- [ ] **Step 3: Implement.** 013 follows `009_pricing_access.sql`: set `@app_source = 'migration'` and
      `@app_action = 'GRANT_ACCESS'`; one `UPDATE` for `role_templates` (role `ADMIN`) and one for `users` (role `PLATFORM_ADMIN`, also
      `permissions_changed_at`), each removing the key with the same `JSON_TABLE` + `COALESCE(…, JSON_ARRAY())` form and only where
      `JSON_CONTAINS` finds it; reset both variables to NULL. The migration file is a one-line header plus the same SQL, like
      `20261226010000_pricing_access`.
- [ ] **Step 4:** Run Step 2 again, then `pnpm --filter @shikhi/db test:db`. Expected: all PASS.
- [ ] **Step 5: Commit** `feat(api): only the Super Admin starts with Grant access`.

### Task 2: Searches that work with this permission alone

**Files (`be`):**
- Modify: `apps/api/src/modules/admin/admin-courses.controller.ts`, `apps/api/src/modules/admin/admin.dto.ts`,
  `apps/api/src/modules/learning/learning.service.ts`
- Test: `apps/api/test/admin.api.ts`

**Interfaces — Produces** (both `@Perm('admin.enrollments.grant')`):

| Route | Query | Result |
|---|---|---|
| `GET /admin/enrollments/students` | `q`, trimmed, 2 to 100 characters | `{ id, fullName, email }[]`: up to 10 ACTIVE accounts with role STUDENT, name or email contains `q`, by `fullName` |
| `GET /admin/enrollments/courses` | `q?`, trimmed, up to 100 characters | `{ id, title, status }[]`: up to 20 courses not deleted, title contains `q`, by `title` |

Service methods: `LearningService.grantStudents(q: string)` and `LearningService.grantCourses(q?: string)`.

- [ ] **Step 1: Failing tests** in the "manual access" group:

```ts
it('Grant access works without any other permission', async () => {
  // G = admin with only ['admin.enrollments.view', 'admin.enrollments.grant']; s = a student with a unique name
  expect((await t.http().get(api('/admin/users')).set(G)).status).toBe(404)
  expect((await t.http().get(api(`/admin/enrollments/students?q=${encodeURIComponent(s.fullName)}`)).set(G)).body)
    .toEqual([{ id: s.id, fullName: s.fullName, email: s.email }])
  // The grant itself: 201. Then: no orders row and no teacher_earnings row for this student.
})

it('the searches leave out staff, suspended students and deleted courses', async () => {
  // A teacher and a suspended student share a unique name part: result is [].
  // A draft course is found with status 'DRAFT'; a deleted course is not found.
  // ?q=a on students: 422.
})

it('without the permission, searching and granting are refused', async () => {
  // Admin with every key except grant: both GETs and the POST answer 403 PERMISSION_DENIED.
  // expectMatrix on both GETs: { ...hidden, PLATFORM_ADMIN: 200 }
})

it('a payment approved after a grant still counts as a sale', async () => {
  const held = await buyAndPay(c.course.id, { riskLevel: 1 })
  // Grant the course to held.u: 201, source MANUAL_GRANT. Release held.paymentId: 200.
  // The enrollment is ACTIVE with source PURCHASE, the order is PAID, and teacher earnings exist for it if the course has shares.
})
```

- [ ] **Step 2:** `pnpm --filter @shikhi/api test:api -- admin.api`. Expected: the first three FAIL (404 on the new routes). The last
      one pins behaviour that should already hold. If it fails, stop and report it: that is a payment bug, not part of this plan.
- [ ] **Step 3: Implement** the two DTOs, service methods and routes. Match email on `emailNormalized` in lower case, as
      `UsersService.list` does. Do not reuse `UsersService.row`: it returns more than name and email.
- [ ] **Step 4:** Run Step 2 again, then `pnpm --filter @shikhi/api check`. Expected: PASS. "Every admin and studio route names its
      permission" must pass too.
- [ ] **Step 5: Commit** `feat(api): find students and courses with the Grant access permission`.

### Task 3: One Grant window, on two pages

**Files (`fe/apps/web`):**
- Create: `features/admin/grant-access.tsx`, `features/admin/grant-access.test.tsx`,
  `app/[locale]/admin/enrollments/page.test.tsx`, `app/[locale]/admin/users/[id]/page.test.tsx`
- Modify: `lib/api/endpoints/admin.ts`, `components/ui/dialog.tsx`, `app/[locale]/admin/enrollments/page.tsx`,
  `app/[locale]/admin/users/[id]/page.tsx`, `messages/en.json`, `e2e/fixtures.e2e.ts`

**Interfaces**
- Consumes: the two routes of Task 2; the existing `grantAccess(userId, courseId, reason)`.
- Produces:

```ts
// lib/api/endpoints/admin.ts
export const grantStudents: (q: string) => Promise<{ id: Id; fullName: string; email: string }[]>
export const grantCourses: (q: string) => Promise<{ id: Id; title: string; status: AdminCourse['status'] }[]>
// components/ui/dialog.tsx: ConfirmDialog gains `disabled?: boolean`; Confirm is disabled by it or by a missing reason
// features/admin/grant-access.tsx
export function GrantAccessDialog(p: { open: boolean; onClose: () => void; student?: { id: Id; fullName: string } }): ReactNode
```

**Texts (`messages/en.json`):**

| Key | Text |
|---|---|
| `admin.enrollments.grantBody` | Opens the course for this student without an order. No payment is recorded. If they paid another way, write it in the reason. |
| `admin.enrollments.findStudent` | Find a student by name or email |
| `admin.enrollments.findCourse` (new) | Find a course |
| `errors.ALREADY_ENROLLED` | This course is already open on this account. |

- [ ] **Step 1: Failing tests.**
  - `grant-access.test.tsx`: (a) search, pick a student and a course, type a reason, confirm: `grantAccess` is called once with
    `(studentId, courseId, reason)` and `onClose` runs; (b) pick a student, then change the search text: the select is back on "—",
    Confirm is disabled and nothing was sent; (c) the same for the course; (d) with `student` given, there is no student search and
    their name shows; (e) a draft course is listed as "Title · Draft", a published one as "Title"; (f) `ALREADY_ENROLLED` keeps the
    dialog open and shows the new text.
  - `enrollments/page.test.tsx`: with only `view` and `grant`: the Grant button shows, the course filter does not, `adminCourses` is
    never called and the student's name is plain text. With `view` alone there is no Grant button.
  - `users/[id]/page.test.tsx`: Grant access shows for an active student with the permission. It does not show for a teacher, a
    suspended student, or without the permission.
- [ ] **Step 2:** `pnpm --filter @shikhi/web test -- grant-access enrollments users`. Expected: FAIL.
- [ ] **Step 3: Implement.**
  - The dialog wraps `ConfirmDialog` with `reason`, and moves the present fields and states out of the Enrollments page. The student
    search runs from 2 characters; the course search runs whenever the dialog is open. Changing a search clears its choice. On
    success, invalidate `['admin', 'enrollments']`: it covers both pages. Closing clears everything.
  - Enrollments page: use the dialog. Show the course filter and run its `adminCourses` query only with `admin.courses.view`. Link the
    student's name only when `canOpen('/admin/users')`.
  - Student page: a small Grant access button beside the other actions.
  - `fixtures.e2e.ts`: the demo admin is a normal Admin and loses the key, and several suites grant through it. Next to the
    `payment_methods` line, append `admin.enrollments.grant` to that user's `permissions` when it is missing, through `sql(…)`.
- [ ] **Step 4:** Run Step 2 again, then `pnpm --filter @shikhi/web check`. Expected: PASS.
- [ ] **Step 5: Commit** `feat(web): grant course access from Enrollments and the student page`.

### Task 4: Check in the real app and document

- [ ] **Step 1: Click through** both apps on a throwaway database with the demo seed, at 390 px and 1440 px wide:
  1. As a normal Admin: Enrollments opens, there is no Grant button, and Revoke still works.
  2. As the Super Admin: give that Admin Grant access in Menu permissions. The button appears after a reload.
  3. As an Admin with only that permission: grant a paid course. As the student, open it from My Learning.
  4. Grant from a student's page: the row appears in their Courses tab, and in History with the reason.
  5. Grant an unpublished course: the student opens it and sees only published lessons.
  6. Sales and the ledger are the same as before the grants.
- [ ] **Step 2: Document** in the workspace repo: the two routes in `Agentic_AI_Docs/api-contract.md`, and a decision in `decision.md`
      with the next free number (`feat/dynamic-courses` plans to use D-062). `decision.md` has uncommitted changes from other work:
      leave them, and stage only the new line.
- [ ] **Step 3: Hand over.** Report the results. Ask the user before pushing or merging to `staging`.

## Deploy notes

- Back up the staging database first. Order: `be`, then `fe`; the present web keeps working in between.
- Admins lose the button when the migration runs. Afterwards the Super Admin gives it to those who need it.
- Copying the Admin template to a person later removes Grant access again, unless it was added to the template.
- Migration 013 may go live before 012. `migrate deploy` applies the missing one later.
- When merging with `feat/dynamic-courses`, keep both files in the two SQL lists, in number order.
