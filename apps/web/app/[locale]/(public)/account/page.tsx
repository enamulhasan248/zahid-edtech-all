'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { myCourses } from '@/lib/api/endpoints/learning'
import { ButtonLink, TextLink } from '@/components/ui/button'
import { EmptyState, Label, PageHeader, StatusBadge } from '@/components/ui/display'
import { QueryView } from '@/components/ui/query-view'
import { CardGrid, CourseCard, TeacherLine } from '@/components/kit/course-bits'
import { ownedProps } from '@/features/catalog/use-owned'

/** W1-21: continue card, enrolled courses with progress, refunded = access ended. */
export default function MyLearningPage() {
  const t = useTranslations('account')
  const q = useQuery({ queryKey: ['learning', 'myCourses'], queryFn: myCourses })
  return (
    <>
      <PageHeader title={t('myLearning')} />
      <QueryView query={q}>
        {(list) => {
          const active = list.filter((e) => e.status === 'ACTIVE' && e.course)
          const ended = list.filter((e) => e.status !== 'ACTIVE' && e.course)
          const last =
            active.find((e) => e.progressPercent < 100 && e.lastAccessedAt) ??
            active.find((e) => e.progressPercent < 100)
          if (!list.length)
            return (
              <EmptyState
                title={t('emptyTitle')}
                body={t('emptyBody')}
                action={
                  <ButtonLink variant="primary" href="/courses">
                    {t('browse')}
                  </ButtonLink>
                }
              />
            )
          return (
            <>
              {last?.course && (
                <div className="flex flex-wrap items-center gap-4 bg-ink p-6 text-white">
                  <div className="flex flex-1 flex-col gap-1">
                    <Label className="!text-yellow">{t('continueWhere')}</Label>
                    <h2 className="text-lg text-white sm:text-[22px]">{last.course.title}</h2>
                    <span className="text-[13px] opacity-80">
                      {t('progressLine', { done: last.lessonsDone, total: last.lessonsTotal })}
                    </span>
                  </div>
                  <ButtonLink
                    variant="primary"
                    trailing="arrow"
                    href={ownedProps(last, last.course.slug).href!}
                  >
                    {t('resume')}
                  </ButtonLink>
                </div>
              )}
              {active.length > 0 && (
                <CardGrid>
                  {active.map((e) => (
                    <CourseCard
                      key={e.courseId}
                      course={e.course!}
                      {...ownedProps(e, e.course!.slug)}
                    />
                  ))}
                </CardGrid>
              )}
              {ended.map((e) => (
                <div key={e.courseId} className="flex flex-col gap-2 bg-surface p-5">
                  <div>
                    <StatusBadge status="REVOKED" />
                  </div>
                  <h3 className="text-base">{e.course!.title}</h3>
                  <TeacherLine teachers={e.course!.teachers} />
                  <p className="text-[13px] text-muted">{t('endedBody')}</p>
                  <TextLink href="/account/orders">{t('viewOrders')}</TextLink>
                </div>
              ))}
            </>
          )
        }}
      </QueryView>
    </>
  )
}
