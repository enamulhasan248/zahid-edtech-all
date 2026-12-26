# Courses page with a filter panel

Approach and scope approved 2026-12-26. Points marked *(call)* were decided while writing this up.

**Why:** students can narrow the catalogue several ways at once and find the right course quickly as it grows.

## Behaviour

```
            All HSC Science Courses
┌ Filters ─────────┐  12 courses       Sort: Newest ▾
│ [search…]        │  Physics ×   Free ×    Clear all
│ Subject          │  ┌──────┐ ┌──────┐ ┌──────┐
│  ☑ Physics    4  │  │course│ │course│ │course│
│  ☐ Chemistry  3  │  └──────┘ └──────┘ └──────┘
│ Price            │  ┌──────┐ ┌──────┐ ┌──────┐
│ Mentor           │  │course│ │course│ │course│
│ Includes         │  └──────┘ └──────┘ └──────┘
│ Topics           │
└──────────────────┘
```

| Group    | Choices                                                | Several ticked means |
| -------- | ------------------------------------------------------ | -------------------- |
| Search   | title, subtitle, mentor name, hashtag; `#phy` = hashtags starting with it | every word must be found |
| Subject  | the five subjects, plus Other for courses whose title names none *(call)* | any of them |
| Price    | All, Free, Paid                                        | one only |
| Mentor   | mentors of the listed courses                          | any of them |
| Includes | Videos, PDF notes, Quizzes                             | all of them |
| Topics   | the courses' hashtags, most used first                 | any of them |

- Groups combine: Physics + Chemistry + Free shows free courses in either subject.
- The number beside a choice is how many courses it gives together with the other groups. Choices with 0 are dimmed, not removed, so rows never jump.
- Only choices found in the catalogue are listed. A group without any is hidden. Mentor and Topics show 6, then "Show more"; ticked ones always show.
- Sort: newest (default), price low to high, price high to low, most students.
- Above the courses: the count, the sort, one removable chip per active filter, and "Clear all" (keeps the sort).
- Results change at once with the present sliding motion. If the visitor is far down the list, the start of the results comes back into view.
- Filters live in the page address. Old links (`?subject=`, `?price=free`, `?teacher=`, `?tag=`, `?q=`) still work. Unknown subjects, prices and sorts are ignored.
- From 1024px wide the panel is on the left and stays in view, with its own scroll if it is taller than the screen. Below that, the search box stays on the page *(call)* beside a "Filters" button that opens the groups as a sheet from the bottom.
- With no published courses the page shows "Courses are coming soon" and no panel.
- The panel replaces the large subject words, the hashtag row and the page buttons on this page only. Same night-sky theme; a ticked subject lights up in its colour.

## Approaches

1. **Load the course list once and filter in the browser (chosen).** Instant, numbers beside every choice, no backend change. Stops making sense at several hundred courses.
2. Filter in the API. Needed for a very large catalogue, but every tick waits for the server, and multiple choices and counts must be built there first.
3. New stored fields (HSC year, paper, course type). Cleanest filters, but needs a database change, a new teacher form and every course filled in. Hashtags cover this for now.

The list loads in batches of 100 until complete *(call)*, so no course is silently missing.

## Not included

Language (the site is English only), ratings (not in the course list), price slider, saved filters, a stored subject field. The `/search` page stays as it is.

## Release

Staging, with the redesign. Not production.
