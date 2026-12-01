import { getCourse, getCourseOutline, listCourses, searchCourses } from '../endpoints/catalog'
import type { OutlineNode } from '../types'

const ALLOWED_PARENT: Record<string, (string | null)[]> = {
  CHAPTER: [null],
  SECTION: ['CHAPTER'],
  SUBSECTION: ['SECTION'],
  LESSON: ['CHAPTER', 'SECTION', 'SUBSECTION'],
  QUIZ: ['CHAPTER', 'SECTION', 'SUBSECTION'],
}

function walk(
  nodes: OutlineNode[],
  parentType: string | null,
  visit: (n: OutlineNode, p: string | null) => void,
) {
  const keys = nodes.map((n) => n.sortKey)
  expect(new Set(keys).size).toBe(keys.length) // unique among siblings
  expect([...keys].sort()).toEqual(keys) // returned in sort order
  for (const n of nodes) {
    visit(n, parentType)
    walk(n.children, n.nodeType, visit)
  }
}

it('lists only published courses, newest first', async () => {
  const page = await listCourses()
  expect(page.items.map((c) => c.slug)).not.toContain('digital-marketing-basics')
  expect(page.total).toBe(4)
  const dates = page.items.map((c) => c.publishedAt!)
  expect([...dates].sort().reverse()).toEqual(dates)
})

it('filters by language and price and sorts by price', async () => {
  expect((await listCourses({ language: 'bn' })).items.every((c) => c.language === 'bn')).toBe(true)
  expect((await listCourses({ price: 'free' })).total).toBe(0)
  const prices = (await listCourses({ sort: 'price_asc' })).items.map((c) => Number(c.price))
  expect(prices).toEqual([...prices].sort((a, b) => a - b))
})

it('searches title and teacher name', async () => {
  expect((await searchCourses('python')).items[0].slug).toBe('python-for-beginners')
  expect((await searchCourses('nusrat')).items[0].slug).toBe('spoken-english-foundations')
  expect((await searchCourses('zzz')).total).toBe(0)
})

it('hides drafts from anonymous users', async () => {
  await expect(getCourse('digital-marketing-basics')).rejects.toMatchObject({ status: 404 })
})

it('builds outlines that obey the DB tree rules and match the prototype counts', async () => {
  const course = await getCourse('spoken-english-foundations')
  expect(course.counts).toMatchObject({ chapters: 6, lessons: 32, videos: 21, pdfs: 6, quizzes: 5 })
  let lessons = 0
  walk(await getCourseOutline(course.slug), null, (n, parent) => {
    expect(ALLOWED_PARENT[n.nodeType]).toContain(parent)
    expect(n.depth).toBeLessThanOrEqual(3)
    if (n.nodeType === 'LESSON') lessons++
  })
  expect(lessons).toBe(course.counts.lessons)
})
