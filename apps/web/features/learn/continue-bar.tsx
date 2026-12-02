'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { myCourses } from '@/lib/api/endpoints/learning'
import { useSession } from '@/lib/auth/session'
import { ButtonLink } from '@/components/ui/button'

/** W1-01: signed-in students see their last course above the hero. */
export function ContinueBar() {
  const t = useTranslations('home')
  const { status } = useSession()
  const q = useQuery({
    queryKey: ['learning', 'myCourses'],
    queryFn: myCourses,
    enabled: status === 'authenticated',
  })
  const last = q.data?.find((e) => e.status === 'ACTIVE' && e.course && e.progressPercent < 100)
  if (!last?.course) return null
  const href = last.lastNodeId
    ? `/learn/${last.course.slug}/${last.lastNodeId}`
    : `/learn/${last.course.slug}`
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-ink px-4 py-2.5 text-white sm:px-8">
      <span className="text-[13px]">{t('continueBar', { course: last.course.title })}</span>
      <ButtonLink size="sm" variant="primary" href={href}>
        {t('resume')}
      </ButtonLink>
    </div>
  )
}
