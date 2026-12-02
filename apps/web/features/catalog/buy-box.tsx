'use client'

import { useTranslations } from 'next-intl'
import type { CourseDetail, OutlineNode } from '@/lib/api/types'
import { courseRole } from '@/lib/auth/permissions'
import { useSession } from '@/lib/auth/session'
import { ButtonLink, TextLink } from '@/components/ui/button'
import { Banner, ProgressBar } from '@/components/ui/display'
import { Price } from '@/components/kit/course-bits'
import { flatItems } from '@/components/kit/outline-tree'
import { useOwned } from './use-owned'

function useVariant(course: CourseDetail) {
  const { user, status } = useSession()
  const enrollment = useOwned().get(course.id)
  const role = courseRole(user, course.id)
  if (enrollment?.status === 'ACTIVE') return { kind: 'enrolled' as const, enrollment }
  if (role) return { kind: 'teacher' as const }
  if (course.status !== 'PUBLISHED') return { kind: 'unavailable' as const }
  return { kind: 'buy' as const, anonymous: status !== 'authenticated' }
}

const checkoutHref = (slug: string, anonymous: boolean, coupon?: boolean) => {
  const target = `/checkout/${slug}${coupon ? '?coupon=1' : ''}`
  return anonymous ? { pathname: '/login', query: { returnTo: target } } : target
}

/** W1-04 price block: visitor / student / enrolled / own-course / not-on-sale variants. */
export function BuyBox({ course, outline }: { course: CourseDetail; outline: OutlineNode[] }) {
  const t = useTranslations('course')
  const v = useVariant(course)
  if (v.kind === 'enrolled') {
    const e = v.enrollment
    const first = flatItems(outline)[0]?.id
    const resume = e.lastNodeId ?? first
    return (
      <div className="flex flex-col gap-2.5">
        <ProgressBar percent={e.progressPercent} label={`${e.lessonsDone}/${e.lessonsTotal}`} />
        {resume && (
          <ButtonLink
            variant="primary"
            full
            trailing="arrow"
            href={`/learn/${course.slug}/${resume}`}
          >
            {t('resume')}
          </ButtonLink>
        )}
        <ButtonLink full href={`/learn/${course.slug}`}>
          {t('goToCourse')}
        </ButtonLink>
      </div>
    )
  }
  if (v.kind === 'teacher')
    return (
      <div className="flex flex-col gap-2.5">
        <Price amount={course.price} className="text-3xl font-extrabold" />
        <p className="text-[13px] text-muted">{t('ownCourse')}</p>
        <ButtonLink full href={`/studio/courses/${course.id}`}>
          {t('openStudio')}
        </ButtonLink>
      </div>
    )
  if (v.kind === 'unavailable') return <Banner tone="warning">{t('notOnSale')}</Banner>
  const free = !Number(course.price)
  return (
    <div className="flex flex-col gap-2.5">
      <Price amount={course.price} className="text-3xl font-extrabold" />
      <ButtonLink
        variant="primary"
        full
        trailing="arrow"
        href={checkoutHref(course.slug, v.anonymous)}
      >
        {free ? t('enrollFree') : t('buyNow')}
      </ButtonLink>
      {!free && (
        <TextLink href={checkoutHref(course.slug, v.anonymous, true)}>{t('haveCoupon')}</TextLink>
      )}
      <p className="text-xs text-muted">{t('buyNote')}</p>
    </div>
  )
}

/** Sticky bottom bar on phone and tablet. */
export function MobileBuyBar({ course }: { course: CourseDetail }) {
  const t = useTranslations('course')
  const v = useVariant(course)
  if (v.kind === 'teacher') return null
  return (
    <div className="sticky bottom-0 z-20 flex items-center justify-between gap-3 border-t-2 border-ink bg-bg px-4 py-2.5 lg:hidden">
      {v.kind === 'enrolled' ? (
        <>
          <b className="text-xl">{t('percentDone', { n: v.enrollment.progressPercent })}</b>
          <ButtonLink
            variant="primary"
            href={`/learn/${course.slug}${v.enrollment.lastNodeId ? `/${v.enrollment.lastNodeId}` : ''}`}
          >
            {t('resume')}
          </ButtonLink>
        </>
      ) : v.kind === 'unavailable' ? (
        <b className="text-base">{t('notOnSale')}</b>
      ) : (
        <>
          <Price amount={course.price} className="text-xl font-extrabold" />
          <ButtonLink variant="primary" href={checkoutHref(course.slug, v.anonymous)}>
            {Number(course.price) ? t('buyNow') : t('enrollFree')}
          </ButtonLink>
        </>
      )}
    </div>
  )
}

/** Brief §2.6 rule 3: teachers and admins looking at the public page see a way back to their own area. */
export function PreviewBanner({ course }: { course: Pick<CourseDetail, 'id'> }) {
  const t = useTranslations('preview')
  const { user } = useSession()
  const isAdmin = user?.role === 'PLATFORM_ADMIN'
  if (!user || (!isAdmin && !courseRole(user, course.id))) return null
  return (
    <Banner
      tone="warning"
      actions={
        <ButtonLink
          size="sm"
          variant="dark"
          href={isAdmin ? `/admin/courses/${course.id}` : `/studio/courses/${course.id}`}
        >
          {isAdmin ? t('backAdmin') : t('backStudio')}
        </ButtonLink>
      }
    >
      {t('banner')}
    </Banner>
  )
}
