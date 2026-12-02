import { cacheLife, cacheTag } from 'next/cache'
import {
  getCourse,
  getCourseOutline,
  getTeacher,
  listCourses,
  listTeachers,
} from './endpoints/catalog'
import { isApiError } from './errors'

// Server-side reads for public pages (Arch §5 ISR): cached, tagged `catalog` / `course:<id>`; the API calls
// POST /api/revalidate on publish, price change or outline edits. Anonymous only (no token on the server).
const LIFE = { stale: 60, revalidate: 300, expire: 3600 }

export async function catalog() {
  'use cache'
  cacheLife(LIFE)
  cacheTag('catalog')
  // shortcut: launch has ≤ 5 courses (Brief W1-01), so one page of 100 is the whole catalog; paginate past that.
  return (await listCourses({ pageSize: 100 })).items
}

export async function teachers() {
  'use cache'
  cacheLife(LIFE)
  cacheTag('catalog')
  return (await listTeachers({ pageSize: 100 })).items
}

/** null = not public (unpublished, deleted or unknown): the page then tries again in the browser for owners. */
export async function course(slug: string) {
  'use cache'
  cacheLife(LIFE)
  cacheTag('catalog')
  try {
    const [c, outline] = await Promise.all([getCourse(slug), getCourseOutline(slug)])
    cacheTag(`course:${c.id}`)
    return { course: c, outline }
  } catch (e) {
    if (isApiError(e) && e.status === 404) return null
    throw e
  }
}

export async function teacher(id: string) {
  'use cache'
  cacheLife(LIFE)
  cacheTag('catalog')
  try {
    const [t, courses] = await Promise.all([
      getTeacher(id),
      listCourses({ teacherId: id, pageSize: 100 }),
    ])
    return { teacher: t, courses: courses.items }
  } catch (e) {
    if (isApiError(e) && (e.status === 404 || e.status === 422)) return null
    throw e
  }
}
