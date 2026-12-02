import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { teachers } from '@/lib/api/public'
import { PageSkeleton } from '@/components/ui/display'
import { Section } from '@/components/kit/sections'
import { TeacherGrid } from '@/features/catalog/teacher-grid'

export async function generateMetadata() {
  const t = await getTranslations('teachers')
  return { title: t('title') }
}

async function List() {
  return <TeacherGrid teachers={await teachers()} />
}

export default async function TeachersPage() {
  const t = await getTranslations('teachers')
  return (
    <Section>
      <h1 className="text-[32px] sm:text-[44px]">{t('title')}</h1>
      <Suspense fallback={<PageSkeleton />}>
        <List />
      </Suspense>
    </Section>
  )
}
