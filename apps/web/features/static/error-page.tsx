'use client'

import { useTranslations } from 'next-intl'
import { Suspense, type ReactNode } from 'react'
import { ButtonLink } from '@/components/ui/button'
import { Footer, PublicHeader } from '@/components/shells/public-header'

/** W1-30: one friendly line, home + catalog links. Studio/admin addresses show this same 404 (D-011). */
export function ErrorPage({
  code,
  title,
  body,
  action,
}: {
  code: string
  title: string
  body: string
  action?: ReactNode
}) {
  const t = useTranslations('common')
  return (
    <>
      <Suspense fallback={null}>
        <PublicHeader />
      </Suspense>
      <main
        id="main"
        className="flex flex-1 flex-col items-start gap-4 px-4 py-14 sm:px-8 sm:py-24"
      >
        <div className="mx-auto flex w-full max-w-[1180px] flex-col items-start gap-4">
          <div
            className="text-[96px] leading-none font-extrabold text-red [-webkit-text-stroke:2px_var(--color-ink)] sm:text-[160px]"
            aria-hidden
          >
            {code}
          </div>
          <h1 className="text-3xl sm:text-5xl">{title}</h1>
          <p className="max-w-xl text-lg text-muted">{body}</p>
          <div className="flex flex-wrap gap-2.5">
            {action}
            <ButtonLink href="/" variant="primary">
              {t('goHome')}
            </ButtonLink>
            <ButtonLink href="/courses">{t('browseCourses')}</ButtonLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function NotFoundPage() {
  const t = useTranslations('common')
  return <ErrorPage code="404" title={t('notFoundTitle')} body={t('notFoundBody')} />
}
