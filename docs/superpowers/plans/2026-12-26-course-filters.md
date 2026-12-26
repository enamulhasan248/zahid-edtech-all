# Course Filters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The courses page gets a filter panel on the left with search, subject, price, mentor, includes and topics.

**Architecture:** The page loads all published courses once. Pure functions in `course-filters.ts` read the address, filter, sort and count. `filter-panel.tsx` draws the controls, and `catalog.tsx` joins them and writes changes with `window.history.replaceState`, which Next.js feeds back into `useSearchParams` without a server request.

**Tech Stack:** Next.js 16, TanStack Query, next-intl, motion, Tailwind 4, Jest + Testing Library (all present).

**Spec:** `docs/superpowers/specs/2026-12-26-course-filters-design.md`

## Global Constraints

- Paths below are relative to `fe/apps/web/`; branch `feat/site-redesign`. Read `AGENTS.md` there first.
- No new dependency, no backend change.
- Colours, font sizes and corners come from the theme in `globals.css`; no literals such as `text-[17px]` or `bg-[#…]`. All text goes in `messages/en.json`.
- `globals.css`, `messages/en.json` and studio files hold someone's uncommitted work: leave it untouched, and do not edit `globals.css`.
- Commit only when the user asks. Then stage only this feature's part of `en.json`.

## Review Focus

- A search is typed and a box ticked straight after: both must apply. (Task 2)
- A hashtag on a course card is clicked while a search is active: the list and the search box must both reset. (Task 2)
- A shared link names an unknown subject, or a mentor with no courses: no crash, and the filter can be removed. (Tasks 1, 2)
- Bangla text typed on another keyboard encodes letters such as য় differently: it must still match. (Task 1)
- A filter is ticked far down a long list: the results must come back into view, not the footer. (Task 3)

---

### Task 1: Filter rules

**Files:** create `features/catalog/course-filters.ts`; test `features/catalog/course-filters.test.ts`

**Consumes:** `subjectOf`, `SUBJECTS`, `SubjectId` from `@/lib/subjects`; `CourseSummary` from `@/lib/api/types`.

**Produces:**

```ts
export type Subject = SubjectId | 'other'
export type Price = 'free' | 'paid'
export type Has = 'videos' | 'pdfs' | 'quizzes'
export type Sort = 'newest' | 'price_asc' | 'price_desc' | 'students'
export interface Filters {
  q: string; subject: Subject[]; price: Price | null
  teacher: string[]; has: Has[]; tag: string[]; sort: Sort
}
export interface Option<T> { value: T; count: number; name?: string } // name: mentors only
export interface Options {
  subject: Option<Subject>[]; price: Option<Price | null>[]
  teacher: Option<string>[]; has: Option<Has>[]; tag: Option<string>[]
}
export const NO_FILTERS: Omit<Filters, 'sort'>
export function parseFilters(sp: URLSearchParams): Filters
/** The address query after a change: '' or '?…'. Keeps other parameters (utm_…), drops `page`. */
export function withFilters(sp: URLSearchParams, patch: Partial<Filters>): string
export function filterCourses(courses: CourseSummary[], f: Filters): CourseSummary[] // filtered and sorted
export function optionsFor(courses: CourseSummary[], f: Filters): Options
```

Address keys are `q, subject, price, teacher, has, tag, sort`; lists are comma-separated; `sort=newest` is left out.

- [ ] **Step 1: Write the failing tests**

```ts
import type { CourseSummary } from '@/lib/api/types'
import { filterCourses, optionsFor, parseFilters, withFilters } from './course-filters'

const none = { chapters: 0, lessons: 0, videos: 0, pdfs: 0, images: 0, files: 0, quizzes: 0 }
const course = (id: string, title: string, price: string, mentor: string, tags: string[], counts = {}, studentCount = 0) =>
  ({ id, title, subtitle: null, price, studentCount, hashtags: tags, counts: { ...none, ...counts },
     teachers: [{ id: mentor.toLowerCase(), fullName: mentor }] }) as unknown as CourseSummary
// In API order: newest first.
const all = [
  course('p1', 'HSC Physics 1st Paper', '1500.00', 'Nusrat', ['hsc27', 'waves'], { videos: 3, quizzes: 1 }, 5),
  course('p2', 'HSC Physics 2nd Paper', '0.00', 'Rafiq', ['hsc27'], { videos: 1 }, 9),
  course('c1', 'HSC Chemistry', '900.00', 'Nusrat', ['organic'], { pdfs: 2 }, 5),
  course('e1', 'Spoken English', '0.00', 'Tania', []),
]
const f = (query = '') => parseFilters(new URLSearchParams(query))
const ids = (query: string) => filterCourses(all, f(query)).map((c) => c.id)

test.each([
  ['', ['p1', 'p2', 'c1', 'e1']],
  ['subject=physics,chemistry', ['p1', 'p2', 'c1']],
  ['subject=physics,chemistry&price=free', ['p2']],
  ['subject=other', ['e1']],
  ['price=paid', ['p1', 'c1']],
  ['teacher=nusrat,tania', ['p1', 'c1', 'e1']],
  ['has=videos,quizzes', ['p1']],
  ['tag=waves,organic', ['p1', 'c1']],
  ['tag=%23WAVES', ['p1']],
  ['q=nusrat', ['p1', 'c1']],
  ['q=nusrat+physics', ['p1']],
  ['q=%23hsc', ['p1', 'p2']],
  ['q=%23aves', []],
  ['sort=price_asc', ['p2', 'e1', 'c1', 'p1']],
  ['sort=price_desc', ['p1', 'c1', 'p2', 'e1']],
  ['sort=students', ['p2', 'p1', 'c1', 'e1']],
  ['teacher=gone', []],
])('%s', (query, want) => expect(ids(query)).toEqual(want))

test('unknown values are ignored', () =>
  expect(f('subject=art,physics&price=cheap&has=x&sort=y')).toEqual({ ...f(), subject: ['physics'] }))

test('Bangla matches however its letters are encoded', () => {
  const list = [course('b', 'এইচএসসি রসা\u09df\u09a8', '0', 'Tania', [])]
  expect(filterCourses(list, { ...f(), q: 'রসা\u09af\u09bc\u09a8' })).toHaveLength(1)
})

test('counts use the other groups; "includes" also uses its own ticks', () => {
  const o = optionsFor(all, f('subject=physics&price=free&has=videos'))
  expect(o.subject).toEqual([
    { value: 'physics', count: 1 }, { value: 'chemistry', count: 0 }, { value: 'other', count: 0 },
  ])
  expect(o.price).toEqual([
    { value: null, count: 2 }, { value: 'free', count: 1 }, { value: 'paid', count: 1 },
  ])
  expect(o.has).toEqual([
    { value: 'videos', count: 1 }, { value: 'pdfs', count: 0 }, { value: 'quizzes', count: 0 },
  ])
})

test('mentors and topics: most courses first, then by name, in the same order whatever is ticked', () => {
  const o = optionsFor(all, f('subject=other'))
  expect(o.teacher.map((x) => x.name)).toEqual(['Nusrat', 'Rafiq', 'Tania'])
  expect(o.tag.map((x) => x.value)).toEqual(['hsc27', 'organic', 'waves'])
})

test('the address keeps other parameters and drops the page', () => {
  const sp = new URLSearchParams('utm_source=fb&page=2&q=x')
  const next = new URLSearchParams(withFilters(sp, { q: '', subject: ['physics', 'math'] }))
  expect(Object.fromEntries(next)).toEqual({ utm_source: 'fb', subject: 'physics,math' })
  expect(withFilters(new URLSearchParams('sort=students'), { sort: 'newest' })).toBe('')
})
```

- [ ] **Step 2:** `pnpm --filter @shikhi/web test course-filters` (from `fe/`) fails: module not found.
- [ ] **Step 3: Implement.** Compare text after `.normalize('NFC').toLowerCase()`. Search splits on spaces; each word must be in title + subtitle + mentor names + hashtags, and a `#word` must start a hashtag. Sort a copy, so ties keep API order. Count an OR group by filtering with that group set to the one choice; count `has` with the choice added to its ticks.
- [ ] **Step 4:** Same command passes.

### Task 2: Panel and page

**Files:**
- Create: `features/catalog/filter-panel.tsx`; test `features/catalog/catalog.test.tsx`
- Rewrite: `features/catalog/catalog.tsx`
- Modify: `components/ui/dialog.tsx`, `components/ui/form.tsx`, `components/kit/course-bits.tsx`, `features/catalog/subjects.tsx`, `messages/en.json`

**Consumes:** everything Task 1 produces.

**Produces:**

```tsx
type Change = (patch: Partial<Filters>) => void
export function SearchBox(p: { value: string; onChange: (q: string) => void })
export function FilterPanel(p: { filters: Filters; options: Options; onChange: Change })
export function FilterChips(p: { filters: Filters; options: Options; onChange: Change }) // null when none active
```

- [ ] **Step 1: Add or replace this text** in `catalog` in `messages/en.json`. Remove `explore`, `popularTags`, `taggedWith`, `clearTag`, `showing` there. Reuse `price`, `free`, `paid`, `newest`, `priceLow`, `sortBy`, `count`, `searchLabel`.

```json
"filters": "Filters", "subject": "Subject", "other": "Other", "allPrices": "All", "mentor": "Mentor",
"includes": "Includes", "videos": "Videos", "pdfs": "PDF notes", "quizzes": "Quizzes", "topics": "Topics",
"priceHigh": "Price: high to low", "students": "Most students", "clearAll": "Clear all",
"removeFilter": "Remove filter: {name}", "showMore": "Show more", "showFewer": "Show fewer",
"showCourses": "Show {n, plural, one {# course} other {# courses}}",
"searchPlaceholder": "Course, mentor or #hashtag", "zeroBody": "Remove a filter or try another word."
```

- [ ] **Step 2: Write the failing page tests.** Mock `@/lib/api/endpoints/catalog`, `./use-owned` (`useOwned: () => new Map()`, `ownedProps: () => ({})`) and `@/features/site/sky` (`useStill: () => true`). Mock `Link` in `@/i18n/navigation` as a plain `<a>`. Wrap as in `features/reviews/review-form.test.tsx`, with the four courses from Task 1. Make the address live:

```tsx
jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  useSearchParams: () => {
    const search = useSyncExternalStore(
      (on) => (addEventListener('address', on), () => removeEventListener('address', on)),
      () => location.search,
    )
    return new URLSearchParams(search)
  },
}))
const real = history.replaceState.bind(history)
history.replaceState = (...a) => (real(...a), void dispatchEvent(new Event('address')))
```

(Inside the factory, take `useSyncExternalStore` from `jest.requireActual('react')`.) Cards leave with an animation, so wait for them with `waitFor`. Tests, each starting from its own address:

| Test | Do | Expect |
| --- | --- | --- |
| ticks combine | tick Physics, then Free | only "HSC Physics 2nd Paper"; address has `subject=physics` and `price=free`; "1 course" |
| type then tick at once | type `nusrat`, tick Physics without waiting | only "HSC Physics 1st Paper"; both in the address |
| address changes from outside | open `?q=nusrat`, then `act(() => history.replaceState(null, '', '?tag=hsc27'))` | search box empty; the two physics courses |
| chips | open `?subject=physics&price=free`, press "Remove filter: Free", then "Clear all" | 2 courses, then 4; focus is on the count |
| unknown mentor | open `?teacher=gone` | "No courses match"; "Remove filter: Mentor" brings back 4 |
| clear keeps the sort | open `?q=zzz&sort=students`, press "Clear filters" | 4 courses, `sort=students` kept, box empty |
| leaving mid-typing | type `x`, unmount, wait 400 ms | address unchanged |
| over 100 courses | first reply has `total: 101` | `listCourses` called with `page: 2`; count says 101 courses |
| empty catalogue | reply has no courses | "Courses are coming soon"; no "Filters" |

- [ ] **Step 3:** `pnpm --filter @shikhi/web test catalog.test` fails on the missing panel.
- [ ] **Step 4: Small shared changes**
  - `Dialog`: new `sheet?: boolean`. The dialog sits at the bottom, full width, square bottom corners, and its actions stay in view while the content scrolls.
  - `Checkbox`: its text `<span>` gets `min-w-0 flex-1`, so the count can sit at the right edge.
  - `CardGrid`: new `panel?: boolean`, giving 3 columns from `xl` instead of `lg`.
  - `Subjects`: remove the `free` prop and `'free'` from `SubjectFilter`; only the old catalog used them.
- [ ] **Step 5: `filter-panel.tsx`**
  - Each group is a `<fieldset>` with a `<legend>`, using `Checkbox` (`type="radio"` for Price). A row is the name and its count; 0 dims the row but keeps it usable. A ticked subject takes its `GROUND` colour.
  - Mentor and Topics show the first 6 plus any ticked; the rest sit behind a "Show more" button with `aria-expanded`.
  - `SearchBox` is an uncontrolled input that reports 250 ms after the last key, or at once on Enter. It remembers the last text it sent and takes over `value` only when that differs, so slow updates never overwrite typing. Clear the timer on unmount.
  - Chips cover every active filter, search included. A mentor missing from the options is called "Mentor".
- [ ] **Step 6: `catalog.tsx`**
  - Query key `['catalog', 'courses', 'all']`. Fetch page 1 with `pageSize: 100`, then the remaining pages in parallel, and join them. Add `// shortcut: every course is loaded and filtered in the browser; move to the API past a few hundred courses.`
  - `change(patch)` reads `window.location.search` at that moment, not the rendered value, and calls `window.history.replaceState(null, '', location.pathname + withFilters(…))`.
  - Keep `PageHead` (title and line only), the `AnimatePresence` grid, `EmptyState` and `ownedProps`. The page buttons go.
  - From `lg`: two columns, `260px` and the rest. The panel is a `glass` `<aside aria-label="Filters">`, sticky below the header (`--bar`), with a maximum height of the screen and its own scroll. Below `lg`: search box and "Filters" button with the number of active filters; the button opens `Dialog sheet` with "Show n courses" and "Clear all".
  - The count is a `role="status"` with `tabIndex={-1}`; removing a chip or clearing moves focus there. Sort uses `SelectField`.
  - If the top of the results is above the screen after a change, scroll it into view, clear of the header.
- [ ] **Step 7:** `pnpm --filter @shikhi/web test`, `lint` and `typecheck` pass.

### Task 3: Browser check and docs

**Files:** modify `e2e/cat.e2e.ts`, `Agentic_AI_Docs/frontend-spec.md` (row W1-02, repo root)

- [ ] **Step 1:** In CAT-04/05 remove the two `language=bn` uses (the site is English only) and add `subject=physics,chemistry&has=videos`, checking the cards shown against the same rule applied to `GET /courses?pageSize=100`.
- [ ] **Step 2:** Start the local stack (`Agentic_AI_Docs/state.md`, "How to run") and add enough demo courses to make the page scroll. Check at 390, 768, 1024, 1440 and 1920px:
  - no sideways scroll, and card titles are readable beside the panel;
  - the panel stays in view, and the wheel scrolls it when it is taller than the screen;
  - ticking a filter at the bottom of the list brings the results back into view;
  - on 390px the sheet opens, scrolls, keeps "Show n courses" visible, and closes with Esc;
  - everything works by keyboard with a visible focus ring; with reduced motion, cards do not slide;
  - links from a card hashtag and the old `?tag=`, `?teacher=`, `?price=free` addresses work.
- [ ] **Step 3:** Update W1-02: filters are search, subject, price, mentor, includes, topics; sort has four choices; sheet on phones.
- [ ] **Step 4:** `pnpm --filter @shikhi/web check` passes. Show the user screenshots of the desktop and phone page before any commit or deploy.
