'use client'

import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'
import { ButtonLink } from '@/components/ui/button'
import { PageSkeleton, StatusBadge } from '@/components/ui/display'
import { LinkTabs } from '@/components/ui/tabs'
import { QueryView } from '@/components/ui/query-view'
import { PageBody } from '@/components/kit/sections'
import { useWorkspace } from '@/features/studio/use-workspace'

/** W2-05: course header + tabs. Course-admin tabs simply don't exist for a plain teacher (D-011). */
export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations('studio.ws')
  const { id, query, isAdmin } = useWorkspace()
  const base = `/studio/courses/${id}`
  return (
    <QueryView
      query={query}
      loading={
        <PageBody>
          <PageSkeleton />
        </PageBody>
      }
    >
      {(c) => (
        <>
          <div className="border-b-2 border-ink px-4 pt-4 sm:px-7 sm:pt-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1.5">
                <nav className="flex gap-1.5 text-xs text-muted">
                  <Link href="/studio/courses" className="hover:underline">
                    {t('myCourses')}
                  </Link>
                  <span aria-hidden>/</span>
                  <span className="font-bold text-ink">{c.title}</span>
                </nav>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-[22px] sm:text-[28px]">{c.title}</h1>
                  <StatusBadge status={c.status} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <ButtonLink size="sm" icon="eye" href={`/courses/${c.slug}`}>
                  {t('preview')}
                </ButtonLink>
                {isAdmin && c.status !== 'PUBLISHED' && (
                  <ButtonLink size="sm" variant="primary" href={`${base}/settings`}>
                    {t('publish')}
                  </ButtonLink>
                )}
              </div>
            </div>
            <div className="mt-4">
              <LinkTabs
                exact={false}
                label={t('tabs')}
                tabs={[
                  { href: base, label: t('overview') },
                  {
                    href: `${base}/content`,
                    label: t('content'),
                    match: [`${base}/lessons`, `${base}/quizzes`],
                  },
                  { href: `${base}/details`, label: t('details') },
                  { href: `${base}/students`, label: t('students') },
                  { href: `${base}/media`, label: t('media') },
                  { href: `${base}/deleted`, label: t('deleted') },
                  ...(isAdmin
                    ? [
                        { href: `${base}/team`, label: t('team') },
                        { href: `${base}/pricing`, label: t('pricing') },
                        { href: `${base}/history`, label: t('history') },
                        { href: `${base}/settings`, label: t('settings') },
                      ]
                    : []),
                ]}
              />
            </div>
          </div>
          <PageBody>{children}</PageBody>
        </>
      )}
    </QueryView>
  )
}
