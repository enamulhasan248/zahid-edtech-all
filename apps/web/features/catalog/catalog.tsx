'use client'

import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { listCourses, listTeachers } from '@/lib/api/endpoints/catalog'
import type { CourseQuery } from '@/lib/api/types'
import { usePathname, useRouter } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/display'
import { SelectField } from '@/components/ui/form'
import { Pager } from '@/components/ui/table'
import { QueryView } from '@/components/ui/query-view'
import { CardGrid, CourseCard } from '@/components/kit/course-bits'
import { ownedProps, useOwned } from './use-owned'

const PAGE_SIZE = 12

/** W1-02: filters, sort and page live in the URL (shareable, back button works). */
export function Catalog() {
  const t = useTranslations('catalog')
  const c = useTranslations('common')
  const sp = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const [drawer, setDrawer] = useState(false)
  const owned = useOwned()

  const query: CourseQuery = {
    language: (sp.get('language') as CourseQuery['language']) || undefined,
    price: (sp.get('price') as CourseQuery['price']) || undefined,
    teacherId: sp.get('teacher') || undefined,
    sort: sp.get('sort') === 'price_asc' ? 'price_asc' : 'newest',
    page: Number(sp.get('page')) || 1,
    pageSize: PAGE_SIZE,
  }
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(sp)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    router.replace({ pathname, query: Object.fromEntries(next) }, { scroll: false })
  }
  const courses = useQuery({
    queryKey: ['catalog', 'courses', query],
    queryFn: () => listCourses(query),
    placeholderData: keepPreviousData,
  })
  const teachers = useQuery({
    queryKey: ['catalog', 'teachers'],
    queryFn: () => listTeachers({ pageSize: 100 }),
  })
  const filtered = !!(query.language || query.price || query.teacherId)

  const filters = (
    <>
      <SelectField
        label={t('language')}
        value={query.language ?? ''}
        onChange={(e) => set('language', e.target.value)}
        options={[
          ['', c('all')],
          ['en', c('languageName.en')],
          ['bn', c('languageName.bn')],
        ]}
      />
      <SelectField
        label={t('price')}
        value={query.price ?? ''}
        onChange={(e) => set('price', e.target.value)}
        options={[
          ['', c('all')],
          ['free', t('free')],
          ['paid', t('paid')],
        ]}
      />
      <SelectField
        label={t('teacher')}
        value={query.teacherId ?? ''}
        onChange={(e) => set('teacher', e.target.value)}
        options={[
          ['', c('all')],
          ...(teachers.data?.items ?? []).map((x) => [x.id, x.fullName] as const),
        ]}
      />
    </>
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-3">
        <Button
          size="sm"
          icon="menu"
          className="sm:hidden"
          aria-expanded={drawer}
          onClick={() => setDrawer((d) => !d)}
        >
          {c('filters')}
        </Button>
        <div
          className={`${drawer ? 'flex' : 'hidden'} w-full flex-col gap-3 sm:flex sm:w-auto sm:flex-row sm:items-end [&>*]:sm:w-44`}
        >
          {filters}
        </div>
        <div className="flex-1" />
        <SelectField
          wrap="w-44"
          label={t('sort')}
          value={query.sort}
          onChange={(e) => set('sort', e.target.value === 'newest' ? '' : e.target.value)}
          options={[
            ['newest', t('newest')],
            ['price_asc', t('priceLow')],
          ]}
        />
      </div>
      <QueryView query={courses}>
        {(page) => (
          <>
            <p className="text-[13px] font-bold text-muted" aria-live="polite">
              {t('count', { n: page.total })}
            </p>
            {page.items.length ? (
              <CardGrid>
                {page.items.map((x) => (
                  <CourseCard key={x.id} course={x} {...ownedProps(owned.get(x.id), x.slug)} />
                ))}
              </CardGrid>
            ) : (
              <EmptyState
                title={filtered ? t('zeroTitle') : t('emptyTitle')}
                body={filtered ? t('zeroBody') : t('emptyBody')}
                action={
                  filtered && (
                    <Button variant="primary" size="sm" onClick={() => router.replace(pathname)}>
                      {c('clearFilters')}
                    </Button>
                  )
                }
              />
            )}
            <Pager
              page={page.page}
              pageSize={page.pageSize}
              total={page.total}
              onPage={(p) => set('page', String(p))}
            />
          </>
        )}
      </QueryView>
    </div>
  )
}
