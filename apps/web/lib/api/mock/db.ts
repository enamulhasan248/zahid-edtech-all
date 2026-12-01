// Mock data store, seeded from the prototype (edu-kit.js: CRS, TCH, STU, WHO, OUT).
// Shapes follow prisma/schema.prisma; DTO mapping lives in the handlers.
import type {
  ContentKind,
  CourseStatus,
  Locale,
  NodeType,
  RichText,
  UserRole,
  UserStatus,
} from '../types'

export interface MockUser {
  id: string
  email: string
  password: string
  fullName: string
  role: UserRole
  status: UserStatus
  statusReason?: string | null
  preferredLocale: Locale
  emailVerifiedAt: string | null
  mustChangePassword: boolean
  tempPasswordExpiresAt: string | null
  headline: string | null // NEW (Q2): not in DB
  bio: string | null
  createdAt: string
}

export interface MockCourse {
  id: string
  slug: string
  title: string
  subtitle: string | null
  overview: RichText
  language: Locale
  price: string
  status: CourseStatus
  courseAdminId: string
  teacherIds: string[]
  studentCount: number
  rating: { average: number; count: number } | null // NEW (Q3): no reviews table
  publishedAt: string | null
  createdAt: string
}

export interface MockNode {
  id: string
  courseId: string
  parentId: string | null
  nodeType: NodeType
  depth: number
  sortKey: string
  title: string
  status: 'DRAFT' | 'PUBLISHED' | 'UNPUBLISHED'
  isFreePreview: boolean
  contentKind: ContentKind | null
  durationSeconds: number | null
  deletedAt: string | null
}

const iso = (d: string) => new Date(`${d}T04:00:00Z`).toISOString()
export const DEMO_PASSWORD = 'Shikhi#2026'

const user = (
  id: string,
  fullName: string,
  role: UserRole,
  extra: Partial<MockUser> = {},
): MockUser => ({
  id,
  email: `${fullName.split(' ')[0].toLowerCase()}@shikhi.example`,
  password: DEMO_PASSWORD,
  fullName,
  role,
  status: 'ACTIVE',
  preferredLocale: 'en',
  emailVerifiedAt: iso('2026-11-02'),
  mustChangePassword: false,
  tempPasswordExpiresAt: null,
  headline: null,
  bio: null,
  createdAt: iso('2026-11-02'),
  ...extra,
})

const teacher = (id: string, fullName: string, headline: string, bio: string) =>
  user(id, fullName, 'TEACHER', { headline, bio })

export const users: MockUser[] = [
  user('u-admin', 'Imran Chowdhury', 'PLATFORM_ADMIN', { email: 'admin@shikhi.example' }),
  teacher(
    'u-t1',
    'Nusrat Jahan',
    'Spoken English coach · 8 years',
    'Nusrat has coached more than 2,000 learners to speak English with confidence.',
  ),
  teacher(
    'u-t2',
    'Tanvir Ahmed',
    'Bangla literature teacher',
    'Tanvir teaches Bangla grammar and composition at secondary level.',
  ),
  teacher(
    'u-t3',
    'Rafiq Hasan',
    'Software engineer & mentor',
    'Rafiq builds software for a living and mentors new programmers.',
  ),
  teacher(
    'u-t4',
    'Maliha Rahman',
    'SSC & HSC maths tutor',
    'Maliha prepares students for SSC and HSC higher mathematics.',
  ),
  teacher(
    'u-t5',
    'Sadia Karim',
    'Performance marketer',
    'Sadia runs paid social campaigns for Bangladeshi brands.',
  ),
  user('u-s1', 'Ayesha Rahman', 'STUDENT', { preferredLocale: 'bn' }),
  ...[
    'Imran Hossain',
    'Farhana Akter',
    'Mahfuz Alam',
    'Tasnim Sultana',
    'Sabbir Khan',
    'Nadia Islam',
    'Rakib Hasan',
  ].map((n, i) => user(`u-s${i + 2}`, n, 'STUDENT')),
]

// State variants for demos: an unverified student (can log in, can't buy) and a suspended one.
Object.assign(
  users.find((u) => u.fullName === 'Rakib Hasan')!,
  { emailVerifiedAt: null },
)
Object.assign(
  users.find((u) => u.fullName === 'Sabbir Khan')!,
  {
    status: 'SUSPENDED',
    statusReason: 'Account sharing',
  },
)

/** Shown on the login page in mock mode only (D-025). */
export const DEMO_ACCOUNTS = [
  { role: 'student', email: 'ayesha@shikhi.example' },
  { role: 'teacher', email: 'tanvir@shikhi.example' },
  { role: 'courseAdmin', email: 'nusrat@shikhi.example' },
  { role: 'admin', email: 'admin@shikhi.example' },
] as const

/** Mock refresh "cookie" (browser only); the real one is httpOnly and invisible to JS. */
export const MOCK_SESSION_KEY = 'shikhi.mock.session'

/** Login throttling state (DB: users.failed_login_count / locked_until; 5 fails → 15 min). */
export const loginFailures = new Map<string, { count: number; lockedUntil: number | null }>()

const doc = (...paragraphs: string[]): RichText => ({
  type: 'doc',
  content: paragraphs.map((text) => ({ type: 'paragraph', content: [{ type: 'text', text }] })),
})

export const courses: MockCourse[] = [
  {
    id: 'c-1',
    slug: 'spoken-english-foundations',
    title: 'Spoken English Foundations',
    subtitle: 'Speak clearly and confidently in everyday situations.',
    overview: doc(
      'Build the sounds, rhythm and phrases you need for everyday conversations.',
      'Short video lessons, practice PDFs and quick quizzes after each chapter.',
    ),
    language: 'en',
    price: '1500.00',
    status: 'PUBLISHED',
    courseAdminId: 'u-t1',
    teacherIds: ['u-t1', 'u-t2'],
    studentCount: 18,
    rating: { average: 4.7, count: 12 },
    publishedAt: iso('2026-11-10'),
    createdAt: iso('2026-11-04'),
  },
  {
    id: 'c-2',
    slug: 'bangla-grammar',
    title: 'বাংলা ব্যাকরণ ও রচনা',
    subtitle: 'ব্যাকরণের মূল নিয়ম ও সুন্দর রচনা লেখার কৌশল।',
    overview: doc('ধ্বনি, শব্দ, বাক্য ও রচনার মূল নিয়ম সহজভাবে শিখুন।', 'প্রতিটি অধ্যায় শেষে ছোট কুইজ।'),
    language: 'bn',
    price: '1200.00',
    status: 'PUBLISHED',
    courseAdminId: 'u-t2',
    teacherIds: ['u-t2'],
    studentCount: 12,
    rating: { average: 4.5, count: 8 },
    publishedAt: iso('2026-11-11'),
    createdAt: iso('2026-11-05'),
  },
  {
    id: 'c-3',
    slug: 'python-for-beginners',
    title: 'Python for Beginners',
    subtitle: 'Write your first real programs, step by step.',
    overview: doc(
      'Start from zero and finish with small programs you wrote yourself.',
      'Every concept comes with a video, an exercise and a quiz.',
    ),
    language: 'en',
    price: '2500.00',
    status: 'PUBLISHED',
    courseAdminId: 'u-t3',
    teacherIds: ['u-t3'],
    studentCount: 9,
    rating: { average: 4.8, count: 6 },
    publishedAt: iso('2026-11-12'),
    createdAt: iso('2026-11-06'),
  },
  {
    id: 'c-4',
    slug: 'ssc-higher-math',
    title: 'এসএসসি উচ্চতর গণিত',
    subtitle: 'এসএসসি উচ্চতর গণিতের পূর্ণ প্রস্তুতি।',
    overview: doc(
      'বীজগণিত, জ্যামিতি ও ত্রিকোণমিতির প্রতিটি অধ্যায় ধাপে ধাপে।',
      'অনুশীলনের জন্য পিডিএফ ও কুইজ।',
    ),
    language: 'bn',
    price: '1800.00',
    status: 'PUBLISHED',
    courseAdminId: 'u-t4',
    teacherIds: ['u-t4'],
    studentCount: 7,
    rating: null,
    publishedAt: iso('2026-11-14'),
    createdAt: iso('2026-11-07'),
  },
  {
    id: 'c-5',
    slug: 'digital-marketing-basics',
    title: 'Digital Marketing Basics',
    subtitle: 'Run your first social media ad campaign.',
    overview: doc('Plan, launch and measure a small paid social campaign.'),
    language: 'en',
    price: '0.00',
    status: 'DRAFT',
    courseAdminId: 'u-t5',
    teacherIds: ['u-t5'],
    studentCount: 0,
    rating: null,
    publishedAt: null,
    createdAt: iso('2026-11-08'),
  },
]

// ---- Outline generation (counts from prototype CRS) ----
interface Plan {
  chapters: string[]
  lessons: number
  videos: number
  pdfs: number
  images: number
  quizzes: number
}
const plans: Record<string, Plan> = {
  'c-1': {
    chapters: [
      'Getting started',
      'Sounds and rhythm',
      'Everyday conversations',
      'At work',
      'Travel and directions',
      'Speaking with confidence',
    ],
    lessons: 32,
    videos: 21,
    pdfs: 6,
    images: 1,
    quizzes: 5,
  },
  'c-2': {
    chapters: ['ধ্বনি ও বর্ণ', 'শব্দ ও পদ', 'বাক্য গঠন', 'বিরাম চিহ্ন', 'রচনা লেখা'],
    lessons: 28,
    videos: 16,
    pdfs: 8,
    images: 0,
    quizzes: 4,
  },
  'c-3': {
    chapters: [
      'Setting up',
      'Values and variables',
      'Making decisions',
      'Loops',
      'Functions',
      'Lists and dictionaries',
      'Files',
      'Your first project',
    ],
    lessons: 46,
    videos: 34,
    pdfs: 5,
    images: 2,
    quizzes: 8,
  },
  'c-4': {
    chapters: [
      'সেট ও ফাংশন',
      'বীজগাণিতিক রাশি',
      'জ্যামিতি',
      'ত্রিকোণমিতি',
      'সূচক ও লগারিদম',
      'দ্বিপদী বিস্তৃতি',
      'স্থানাঙ্ক জ্যামিতি',
    ],
    lessons: 40,
    videos: 30,
    pdfs: 4,
    images: 1,
    quizzes: 6,
  },
  'c-5': {
    chapters: ['What is digital marketing', 'Audiences', 'Ads that work', 'Measuring results'],
    lessons: 18,
    videos: 12,
    pdfs: 3,
    images: 0,
    quizzes: 2,
  },
}

// Sort keys only need to be ordered strings here; the studio uses `fractional-indexing`.
const key = (i: number) => `a${String(i).padStart(3, '0')}`

function buildOutline(course: MockCourse): MockNode[] {
  const plan = plans[course.id]
  const bn = course.language === 'bn'
  const nodes: MockNode[] = []
  const text = plan.lessons - plan.videos - plan.pdfs - plan.images
  // Spread each kind evenly through the course so chapters mix videos, PDFs and text.
  const kinds = (
    [
      ['VIDEO', plan.videos],
      ['PDF', plan.pdfs],
      ['IMAGE', plan.images],
      ['TEXT', text],
    ] as [ContentKind, number][]
  )
    .flatMap(([kind, count]) =>
      Array.from({ length: count }, (_, j) => ({ kind, at: (j + 0.5) / count })),
    )
    .sort((a, b) => a.at - b.at)
    .map((x) => x.kind)

  let lessonNo = 0
  let n = 0
  const add = (node: Omit<MockNode, 'id' | 'courseId' | 'status' | 'deletedAt'>) => {
    const full: MockNode = {
      ...node,
      id: `${course.id}-n${++n}`,
      courseId: course.id,
      status: 'PUBLISHED',
      deletedAt: null,
    }
    nodes.push(full)
    return full
  }

  plan.chapters.forEach((title, ci) => {
    const chapter = add({
      parentId: null,
      nodeType: 'CHAPTER',
      depth: 0,
      sortKey: key(ci),
      title: `${ci + 1}. ${title}`,
      isFreePreview: false,
      contentKind: null,
      durationSeconds: null,
    })
    const share =
      Math.round(((ci + 1) * plan.lessons) / plan.chapters.length) -
      Math.round((ci * plan.lessons) / plan.chapters.length)
    // Every second chapter groups its lessons in a section (and a sub-section) to exercise depth 1–3.
    let parent = chapter
    if (ci % 2 === 1) {
      parent = add({
        parentId: chapter.id,
        nodeType: 'SECTION',
        depth: 1,
        sortKey: key(0),
        title: `${ci + 1}.1 ${bn ? 'অংশ' : 'Part'} 1`,
        isFreePreview: false,
        contentKind: null,
        durationSeconds: null,
      })
    }
    for (let li = 0; li < share; li++) {
      if (ci % 4 === 1 && li === Math.floor(share / 2)) {
        parent = add({
          parentId: parent.id,
          nodeType: 'SUBSECTION',
          depth: 2,
          sortKey: `${key(li)}m`,
          title: `${ci + 1}.1.1 ${bn ? 'অনুশীলন' : 'Practice'}`,
          isFreePreview: false,
          contentKind: null,
          durationSeconds: null,
        })
      }
      const kind = kinds[lessonNo++]
      add({
        parentId: parent.id,
        nodeType: 'LESSON',
        depth: parent.depth + 1,
        sortKey: key(li + 1),
        title: `${bn ? 'পাঠ' : 'Lesson'} ${ci + 1}.${li + 1}`,
        isFreePreview: ci === 0 && li < 2,
        contentKind: kind,
        durationSeconds: kind === 'VIDEO' ? 180 + ((lessonNo * 97) % 720) : null,
      })
    }
    if (ci < plan.quizzes) {
      add({
        parentId: chapter.id,
        nodeType: 'QUIZ',
        depth: 1,
        sortKey: key(900),
        title: bn ? `কুইজ ${ci + 1}` : `Chapter ${ci + 1} quiz`,
        isFreePreview: false,
        contentKind: null,
        durationSeconds: null,
      })
    }
  })
  return nodes
}

export const nodes: MockNode[] = courses.flatMap(buildOutline)
