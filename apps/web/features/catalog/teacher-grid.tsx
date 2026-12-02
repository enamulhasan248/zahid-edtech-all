'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import type { TeacherProfile } from '@/lib/api/types'
import { Link } from '@/i18n/navigation'
import { Avatar, EmptyState, Tag } from '@/components/ui/display'
import { TextField } from '@/components/ui/form'

/** W1-06: teacher cards with a name filter (launch has a handful of teachers, filtered in the browser). */
export function TeacherGrid({ teachers }: { teachers: TeacherProfile[] }) {
  const t = useTranslations('teachers')
  const [q, setQ] = useState('')
  const shown = teachers.filter((x) => x.fullName.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="flex flex-col gap-6">
      <TextField
        wrap="max-w-[360px]"
        label={t('searchLabel')}
        type="search"
        placeholder={t('searchPlaceholder')}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {shown.length ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((x) => (
            <li
              key={x.id}
              className="relative flex flex-col gap-2.5 rule bg-white p-5 hover:bg-hover"
            >
              <Avatar name={x.fullName} url={x.avatarUrl} size={80} />
              <h2 className="text-base">
                <Link href={`/teachers/${x.id}`} className="after:absolute after:inset-0">
                  {x.fullName}
                </Link>
              </h2>
              {x.headline && <p className="text-[13px] text-muted">{x.headline}</p>}
              <div>
                <Tag>{t('courseCount', { n: x.publishedCourseCount })}</Tag>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={t('none')} />
      )}
    </div>
  )
}
