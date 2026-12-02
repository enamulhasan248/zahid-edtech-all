'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { getCourse } from '@/lib/api/endpoints/catalog'
import { certificate } from '@/lib/api/endpoints/community'
import { useFormat } from '@/lib/format/use-format'
import { Button, ButtonLink } from '@/components/ui/button'
import { QueryView } from '@/components/ui/query-view'
import { Section } from '@/components/kit/sections'

/** W1-22 completion certificate (Brief Q7, NEW): print or save as PDF from the browser. */
export default function CertificatePage() {
  const t = useTranslations('certificate')
  const c = useTranslations('common')
  const f = useFormat()
  const { slug } = useParams<{ slug: string }>()
  const q = useQuery({
    queryKey: ['certificate', slug],
    queryFn: async () => certificate((await getCourse(slug)).id),
  })
  return (
    <Section narrow>
      <QueryView query={q}>
        {(x) => (
          <>
            <div className="flex flex-wrap gap-2 print:hidden">
              <Button icon="dl" variant="primary" onClick={() => window.print()}>
                {t('print')}
              </Button>
              <ButtonLink href={`/learn/${slug}`}>{t('back')}</ButtonLink>
            </div>
            <article className="relative flex flex-col items-start gap-5 overflow-hidden border-[6px] border-ink bg-white p-8 sm:p-14 print:break-inside-avoid">
              <div aria-hidden className="absolute -top-10 -right-10 size-40 rule bg-yellow" />
              <div aria-hidden className="absolute -bottom-12 left-1/3 size-28 rule bg-mint" />
              <div className="flex items-center gap-2">
                <span className="flex size-[30px] items-center justify-center rule bg-red font-extrabold">
                  {c('brandMark')}
                </span>
                <span className="text-xl font-extrabold">{c('brand')}</span>
              </div>
              <p className="text-[11px] font-bold tracking-widest text-muted uppercase">
                {t('label')}
              </p>
              <p className="text-sm">{t('certifies')}</p>
              <h1 className="text-4xl sm:text-5xl">{x.studentName}</h1>
              <p className="text-sm">{t('completed')}</p>
              <h2 className="text-2xl sm:text-3xl">{x.courseTitle}</h2>
              {x.teachers.length > 0 && (
                <p className="text-sm">{t('taughtBy', { names: x.teachers.join(', ') })}</p>
              )}
              <div className="relative mt-4 flex w-full flex-wrap justify-between gap-4 border-t-2 border-ink pt-4 text-xs">
                <span>{t('date', { date: f.date(x.completedAt) })}</span>
                <span className="font-mono">{t('number', { no: x.certificateNo })}</span>
              </div>
            </article>
          </>
        )}
      </QueryView>
    </Section>
  )
}
