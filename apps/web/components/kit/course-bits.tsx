import { useTranslations } from 'next-intl'
import type { CourseSummary } from '@/lib/api/types'
import { useFormat } from '@/lib/format/use-format'
import { Link } from '@/i18n/navigation'
import { Avatar, PALETTE, ProgressBar, StatusBadge, Tag } from '@/components/ui/display'

// Course kit (prototype `thumb`, `courseCard`, price). No hooks besides i18n/format: usable on server and client.
const hash = (s: string) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0)

export function Logo() {
  const t = useTranslations('common')
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2" aria-label={t('home')}>
      <span className="flex size-[30px] items-center justify-center rule bg-red font-extrabold">
        {t('brandMark')}
      </span>
      <span className="text-xl font-extrabold tracking-tight">{t('brand')}</span>
    </Link>
  )
}

/** Prototype `thumb`: the course image, or a coloured block with the first letter and stripes. */
export function Thumb({
  course,
  height = 130,
  showLanguage = true,
}: {
  course: Pick<CourseSummary, 'id' | 'title' | 'language' | 'thumbnailUrl'>
  height?: number
  showLanguage?: boolean
}) {
  const t = useTranslations('common')
  return (
    <div
      className={`relative shrink-0 overflow-hidden border-b-2 border-ink ${PALETTE[hash(course.id) % PALETTE.length]}`}
      style={{ height }}
    >
      {course.thumbnailUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- API image redirect (D-043)
        <img src={course.thumbnailUrl} alt="" className="size-full object-cover grayscale" />
      ) : (
        <>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgb(32_30_29/.09)_0_2px,transparent_2px_14px)]" />
          <div
            aria-hidden
            className="absolute left-3.5 leading-none font-extrabold text-ink"
            style={{ fontSize: height * 0.85, bottom: -height * 0.12 }}
          >
            {[...course.title][0]}
          </div>
        </>
      )}
      {showLanguage && (
        <span className="absolute top-3 right-3 bg-ink px-2 py-0.5 text-[11px] font-bold text-white uppercase">
          {t(`languageShort.${course.language}`)}
        </span>
      )}
    </div>
  )
}

export function Price({ amount, className }: { amount: string; className?: string }) {
  const t = useTranslations('common')
  const f = useFormat()
  return <span className={className}>{Number(amount) ? f.money(amount) : t('free')}</span>
}

export function TeacherLine({ teachers }: { teachers: CourseSummary['teachers'] }) {
  const first = teachers[0]
  if (!first) return null
  return (
    <div className="flex items-center gap-2">
      <Avatar name={first.fullName} url={first.avatarUrl} size={24} />
      <span className="truncate text-[13px] text-muted">
        {teachers.map((x) => x.fullName).join(', ')}
      </span>
    </div>
  )
}

/** Prototype `courseCard` (public, owned and studio variants). The title is the link (whole card clickable). */
export function CourseCard({
  course,
  href,
  owned,
  studio,
}: {
  course: CourseSummary
  href?: string
  owned?: { percent: number; done: number; total: number; ended?: boolean }
  studio?: { status: string; students: number; edited: string }
}) {
  const t = useTranslations('common')
  const target = href ?? `/courses/${course.slug}`
  return (
    <article className="relative flex min-w-0 flex-col rule bg-white hover:bg-hover">
      <Thumb course={course} />
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap gap-1.5">
          <Tag>{t(`languageName.${course.language}`)}</Tag>
          {studio && <StatusBadge status={studio.status} />}
          {owned?.ended && <StatusBadge status="REVOKED" />}
        </div>
        <h3 className="text-base leading-tight">
          <Link href={target} className="after:absolute after:inset-0">
            {course.title}
          </Link>
        </h3>
        <TeacherLine teachers={course.teachers} />
        <div className="flex-1" />
        {owned ? (
          <div className="flex flex-col gap-2">
            <ProgressBar percent={owned.percent} label={`${owned.done}/${owned.total}`} />
            <div className="text-[13px] font-bold">
              {owned.ended
                ? t('accessEnded')
                : owned.percent >= 100
                  ? t('completed')
                  : t('continue')}
            </div>
          </div>
        ) : studio ? (
          <div className="flex justify-between text-[13px] text-muted">
            <span>{t('studentsCount', { n: studio.students })}</span>
            <span>{studio.edited}</span>
          </div>
        ) : (
          <Price amount={course.price} className="text-lg font-extrabold" />
        )}
      </div>
    </article>
  )
}

/** Responsive grid: 1 / 2 / n columns (prototype `grid`). */
export function CardGrid({ children, cols = 3 }: { children: React.ReactNode; cols?: 3 | 4 }) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}
    >
      {children}
    </div>
  )
}
