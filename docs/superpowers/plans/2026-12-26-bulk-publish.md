# Bulk Publish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** "Publish all" and "Select → Publish selected" in the course builder.

**Architecture:** One new API route calls the existing `ContentService.publish` once per item, deepest items first, and reports the items that can't go live. The web works out ticks and counts in `tree-rules.ts`; the builder page shows them.

**Tech Stack:** NestJS + Prisma (`be/`), Next.js + TanStack Query + next-intl (`fe/`), Jest in both.

**Spec:** `docs/superpowers/specs/2026-12-26-bulk-publish-design.md`

## Global Constraints

- Permission `studio.content.publish` and the course's TEACHER role, as for single publish.
- No new dependency and no database change.
- Colours, sizes and corners come from the existing theme classes; text goes in `messages/en.json`.
- Uncommitted work already in `fe/` stays untouched; commit only when the user asks.

## Review Focus

- A selected item fails: the chapter above it is not published just because of it. (Task 1)
- An id from another course is ignored, never published. (Task 1)
- A live lesson inside an unpublished chapter is ticked: the chapter is published. (Tasks 1, 2)
- Unticking one lesson leaves the chapter partly ticked, and that lesson is not sent. (Task 2)
- Someone deletes a ticked item meanwhile: it is ignored and the rest publish. (Task 1)

---

### Task 1: API route

**Files:** modify `be/apps/api/src/modules/content/content.{dto,service,controller}.ts`, `Agentic_AI_Docs/api-contract.md`; test `be/apps/api/test/content.api.ts`

**Produces:** `POST /courses/:courseId/nodes/publish` `{nodeIds: uuid[]}` (1 to 5000) → `{published: number, skipped: {id, code}[]}`

- [ ] Failing tests: mixed tree (good draft, empty lesson, invalid quiz, unpublished item, live lesson with edits); parents published only through a successful child; foreign and deleted ids ignored; role matrix; empty list → 422.
- [ ] `ContentService.publishMany(ctx, courseId, nodeIds)`: live nodes of the course sorted by depth, deepest first; publish pending ones; on success add the parent; expected errors go to `skipped`, unexpected ones are rethrown.
- [ ] Tests pass; lint and typecheck pass; contract line added.

### Task 2: Selection rules

**Files:** modify `fe/apps/web/features/studio/tree-rules.ts`; test `tree-rules.test.ts`

**Produces:** `isPending(n)`, `tickOf(n, selected): boolean | 'mixed'`, `publishPlan(nodes, selected): { ids: Id[]; items: StudioNode[] }` where `ids` are the ticked items to send and `items` the pending ones including parents.

- [ ] Failing tests for ticks, parents and pending items; implement; pass.

### Task 3: Builder page

**Files:** modify `fe/apps/web/lib/api/endpoints/studio.ts` (`publishNodes(courseId, nodeIds)`), `fe/apps/web/app/[locale]/studio/courses/[id]/content/page.tsx`, `fe/apps/web/messages/en.json`; test `content/page.test.tsx`

- [ ] Failing page test: select mode, tick a chapter, untick one lesson, confirm, exact ids sent, skipped item listed with its reason.
- [ ] Bar at the top of the page, tick boxes in place of drag handles, confirmation with counts, skipped list.
- [ ] Tests, lint, typecheck, then a check in a real browser.
