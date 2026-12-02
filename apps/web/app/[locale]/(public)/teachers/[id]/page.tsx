import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { teacher } from '@/lib/api/public'
import { Avatar, PageSkeleton } from '@/components/ui/display'
import { CardGrid, CourseCard } from '@/components/kit/course-bits'
import { Section } from '@/components/kit/sections'

const UUID = /^[0-9a-f-]{36}$/

export async function generateMetadata({ params }: PageProps<'/[locale]/teachers/[id]'>) {
  const { id } = await params
  const data = UUID.test(id) ? await teacher(id) : null
  return data
    ? { title: data.teacher.fullName, description: data.teacher.headline ?? undefined }
    : {}
}

async function Profile({ params }: PageProps<'/[locale]/teachers/[id]'>) {
  const { id } = await params
  const data = UUID.test(id) ? await teacher(id) : null
  if (!data) notFound()
  const t = await getTranslations('teachers')
  const x = data.teacher
  return (
    <>
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_1fr]">
        <Avatar name={x.fullName} url={x.avatarUrl} size={140} />
        <div className="flex flex-col gap-2.5">
          <h1 className="text-3xl sm:text-[44px]">{x.fullName}</h1>
          {x.headline && <p className="text-base text-muted">{x.headline}</p>}
          {x.bio && <p className="max-w-2xl whitespace-pre-line">{x.bio}</p>}
        </div>
      </div>
      <h2 className="text-lg sm:text-[22px]">{t('coursesTaught')}</h2>
      <CardGrid>
        {data.courses.map((c) => (
          <CourseCard key={c.id} course={c} />
        ))}
      </CardGrid>
    </>
  )
}

export default function TeacherPage(props: PageProps<'/[locale]/teachers/[id]'>) {
  return (
    <Section>
      <Suspense fallback={<PageSkeleton />}>
        <Profile {...props} />
      </Suspense>
    </Section>
  )
}
