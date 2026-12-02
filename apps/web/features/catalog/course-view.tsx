import { useTranslations } from 'next-intl'
import type { Review } from '@/lib/api/endpoints/community'
import type { CourseDetail, CourseSummary, OutlineNode } from '@/lib/api/types'
import { Link } from '@/i18n/navigation'
import { Avatar, Card, StatusBadge, Tag } from '@/components/ui/display'
import { CardGrid, CourseCard, Thumb } from '@/components/kit/course-bits'
import { OutlineTree } from '@/components/kit/outline-tree'
import { RichText } from '@/components/kit/rich-text'
import { Faq } from '@/components/kit/sections'
import { ReviewCard, Stars } from '@/features/reviews/review-card'
import { TrackEvent } from '@/features/catalog/track-event'
import { BuyBox, MobileBuyBar, PreviewBanner } from './buy-box'

/** W1-04 body. Pure (no data fetching): rendered on the server for visitors and in the browser for owners. */
export function CourseView({
  course,
  outline,
  reviews = [],
  related = [],
}: {
  course: CourseDetail
  outline: OutlineNode[]
  reviews?: Review[]
  related?: CourseSummary[]
}) {
  const t = useTranslations('course')
  const c = useTranslations('common')
  const h = useTranslations('home')
  const counts: [string, number][] = [
    [t('chapters'), course.counts.chapters],
    [t('lessons'), course.counts.lessons],
    [t('videos'), course.counts.videos],
    [t('pdfs'), course.counts.pdfs],
    [t('quizzes'), course.counts.quizzes],
  ]
  return (
    <>
      <TrackEvent name="course_view" courseId={course.id} />
      <PreviewBanner course={course} />
      <div className="mx-auto grid w-full max-w-[1220px] grid-cols-1 items-start gap-9 px-4 py-5 sm:px-8 sm:py-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-7">
          <nav aria-label={t('breadcrumb')} className="flex gap-1.5 text-xs text-muted">
            <Link href="/courses" className="hover:underline">
              {t('courses')}
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page" className="font-bold text-ink">
              {course.title}
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl sm:text-[46px]">{course.title}</h1>
            {course.status !== 'PUBLISHED' && <StatusBadge status={course.status} />}
            <Tag>{c(`languageName.${course.language}`)}</Tag>
          </div>
          {course.subtitle && <p className="text-lg">{course.subtitle}</p>}
          {course.rating && (
            <a href="#reviews" className="flex items-center gap-2 text-sm">
              <Stars
                value={course.rating.average}
                label={t('ratingLabel', { n: course.rating.average })}
              />
              <b>
                {t('ratingShort', { average: course.rating.average, count: course.rating.count })}
              </b>
            </a>
          )}
          <div className="rule lg:hidden">
            <Thumb course={course} height={180} />
          </div>
          <div className="flex flex-wrap gap-4">
            {course.teachers.map((x) => (
              <Link
                key={x.id}
                href={`/teachers/${x.id}`}
                className="flex items-center gap-2 hover:underline"
              >
                <Avatar name={x.fullName} url={x.avatarUrl} size={36} />
                <b className="text-sm">{x.fullName}</b>
              </Link>
            ))}
          </div>
          <section className="flex flex-col gap-3 bg-surface p-5">
            <h2 className="text-base">{t('includes')}</h2>
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {counts.map(([label, n]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="text-[26px] font-bold">{n}</dd>
                </div>
              ))}
            </dl>
          </section>
          {course.overview && (
            <section className="flex flex-col gap-2">
              <h2 className="text-lg sm:text-[22px]">{t('overview')}</h2>
              <RichText doc={course.overview} />
            </section>
          )}
          <section className="flex flex-col gap-2">
            <h2 className="text-lg sm:text-[22px]">{t('outline')}</h2>
            <p className="text-[13px] text-muted">{t('outlineHint')}</p>
            {outline.length ? (
              <OutlineTree nodes={outline} mode="public" slug={course.slug} />
            ) : (
              <p className="text-sm">{t('outlineEmpty')}</p>
            )}
          </section>
          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg sm:text-[22px]">{t('teachers')}</h2>
            {course.teachers.map((x) => (
              <div key={x.id} className="flex items-start gap-3">
                <Avatar name={x.fullName} url={x.avatarUrl} size={56} />
                <div className="flex flex-col gap-0.5">
                  <Link href={`/teachers/${x.id}`} className="font-bold hover:underline">
                    {x.fullName}
                  </Link>
                  {x.headline && <p className="text-[13px] text-muted">{x.headline}</p>}
                </div>
              </div>
            ))}
          </section>
          <section id="reviews" className="flex scroll-mt-20 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg sm:text-[22px]">{t('reviews')}</h2>
              {course.rating && (
                <>
                  <Stars
                    value={course.rating.average}
                    label={t('ratingLabel', { n: course.rating.average })}
                  />
                  <b>
                    {t('ratingShort', {
                      average: course.rating.average,
                      count: course.rating.count,
                    })}
                  </b>
                </>
              )}
            </div>
            {reviews.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">{t('noReviews')}</p>
            )}
          </section>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Card>
              <h3 className="text-base">{t('lifetime')}</h3>
              <p className="text-[13px] text-muted">{t('lifetimeBody')}</p>
            </Card>
            <Card>
              <h3 className="text-base">{t('refund')}</h3>
              <p className="text-[13px] text-muted">{t('refundBody')}</p>
            </Card>
          </div>
          <Faq
            items={[
              [h('faq1'), h('faq1Body')],
              [h('faq2'), h('faq2Body')],
              [h('faq4'), h('faq4Body')],
            ]}
          />
          {related.length > 0 && (
            <section className="flex flex-col gap-3">
              <h2 className="text-lg sm:text-[22px]">{t('related')}</h2>
              <CardGrid>
                {related.map((r) => (
                  <CourseCard key={r.id} course={r} />
                ))}
              </CardGrid>
            </section>
          )}
        </div>
        <aside
          className="sticky top-20 hidden flex-col gap-3.5 rule bg-white p-5 lg:flex"
          aria-label={t('buyBox')}
        >
          <Thumb course={course} height={100} showLanguage={false} />
          <BuyBox course={course} outline={outline} />
        </aside>
      </div>
      <MobileBuyBar course={course} />
    </>
  )
}
