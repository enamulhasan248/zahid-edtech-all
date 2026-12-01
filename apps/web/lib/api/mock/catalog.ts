import type {
  CourseCounts,
  CourseDetail,
  CourseSummary,
  OutlineNode,
  Page,
  TeacherProfile,
  TeacherSummary,
} from '../types'
import { courses, nodes, users, type MockCourse, type MockNode, type MockUser } from './db'
import { fail, mock } from './transport'

const toTeacher = (u: MockUser): TeacherSummary => ({
  id: u.id,
  fullName: u.fullName,
  avatarUrl: null,
  headline: u.headline,
})

const liveNodes = (courseId: string) =>
  nodes.filter((n) => n.courseId === courseId && !n.deletedAt && n.status === 'PUBLISHED')

function counts(courseId: string): CourseCounts {
  const ns = liveNodes(courseId)
  const lessons = ns.filter((n) => n.nodeType === 'LESSON')
  const kind = (k: string) => lessons.filter((n) => n.contentKind === k).length
  return {
    chapters: ns.filter((n) => n.nodeType === 'CHAPTER').length,
    lessons: lessons.length,
    videos: kind('VIDEO'),
    pdfs: kind('PDF'),
    images: kind('IMAGE'),
    files: kind('FILE'),
    quizzes: ns.filter((n) => n.nodeType === 'QUIZ').length,
  }
}

export function toSummary(c: MockCourse): CourseSummary {
  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    language: c.language,
    price: c.price,
    currency: 'BDT',
    status: c.status,
    thumbnailUrl: null,
    teachers: c.teacherIds.map((id) => toTeacher(users.find((u) => u.id === id)!)),
    counts: counts(c.id),
    studentCount: c.studentCount,
    publishedAt: c.publishedAt,
  }
}

export function buildTree(flat: MockNode[]): OutlineNode[] {
  const byParent = new Map<string | null, MockNode[]>()
  for (const n of flat) byParent.set(n.parentId, [...(byParent.get(n.parentId) ?? []), n])
  const build = (parentId: string | null): OutlineNode[] =>
    (byParent.get(parentId) ?? [])
      .sort((a, b) => (a.sortKey < b.sortKey ? -1 : a.sortKey > b.sortKey ? 1 : 0))
      .map((n) => ({
        id: n.id,
        parentId: n.parentId,
        nodeType: n.nodeType,
        depth: n.depth,
        sortKey: n.sortKey,
        title: n.title,
        isFreePreview: n.isFreePreview,
        contentKind: n.contentKind,
        durationSeconds: n.durationSeconds,
        children: build(n.id),
      }))
  return build(null)
}

const published = () => courses.filter((c) => c.status === 'PUBLISHED')

function findPublic(slug: string, userId: string | null) {
  const c = courses.find((x) => x.slug === slug)
  // Drafts are visible only to the course's teachers and platform admins (preview mode).
  const canPreview =
    !!userId &&
    (c?.teacherIds.includes(userId) ||
      users.find((u) => u.id === userId)?.role === 'PLATFORM_ADMIN')
  if (!c || (c.status !== 'PUBLISHED' && !canPreview)) fail(404, 'NOT_FOUND', 'Course not found')
  return c
}

function paginate<T>(items: T[], query: URLSearchParams): Page<T> {
  const page = Math.max(1, Number(query.get('page') ?? 1))
  const pageSize = Math.min(100, Math.max(1, Number(query.get('pageSize') ?? 24)))
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    page,
    pageSize,
    total: items.length,
  }
}

function filterCourses(query: URLSearchParams): CourseSummary[] {
  const q = query.get('q')?.trim().toLowerCase()
  let list = published().map(toSummary)
  if (q) {
    list = list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.teachers.some((t) => t.fullName.toLowerCase().includes(q)),
    )
  }
  const language = query.get('language')
  if (language) list = list.filter((c) => c.language === language)
  const price = query.get('price')
  if (price === 'free') list = list.filter((c) => Number(c.price) === 0)
  if (price === 'paid') list = list.filter((c) => Number(c.price) > 0)
  const teacherId = query.get('teacherId')
  if (teacherId) list = list.filter((c) => c.teachers.some((t) => t.id === teacherId))
  return query.get('sort') === 'price_asc'
    ? list.sort((a, b) => Number(a.price) - Number(b.price))
    : list.sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
}

mock('GET /courses', ({ query }) => paginate(filterCourses(query), query))
mock('GET /search', ({ query }) => paginate(filterCourses(query), query))

mock('GET /courses/:slug', ({ params, userId }): CourseDetail => {
  const c = findPublic(params.slug, userId)
  return { ...toSummary(c), overview: c.overview, courseAdminId: c.courseAdminId, rating: c.rating }
})

mock('GET /courses/:slug/outline', ({ params, userId }) =>
  buildTree(liveNodes(findPublic(params.slug, userId).id)),
)

// ---- Teachers directory (NEW, Q2) ----
const teachersWithCourses = () =>
  users.filter((u) => u.role === 'TEACHER' && published().some((c) => c.teacherIds.includes(u.id)))

const toProfile = (u: MockUser): TeacherProfile => ({
  ...toTeacher(u),
  bio: u.bio,
  publishedCourseCount: published().filter((c) => c.teacherIds.includes(u.id)).length,
})

mock('GET /teachers', ({ query }) => {
  const q = query.get('q')?.trim().toLowerCase()
  const list = teachersWithCourses()
    .filter((u) => !q || u.fullName.toLowerCase().includes(q))
    .map(toProfile)
  return paginate(list, query)
})

mock('GET /teachers/:id', ({ params }) => {
  const u = teachersWithCourses().find((t) => t.id === params.id)
  if (!u) fail(404, 'NOT_FOUND', 'Teacher not found')
  return toProfile(u)
})
