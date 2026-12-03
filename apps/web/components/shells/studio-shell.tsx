'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useEffect, type ReactNode } from 'react'
import { myStudioCourses } from '@/lib/api/endpoints/studio'
import { useSession } from '@/lib/auth/session'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { Avatar, Tag } from '@/components/ui/display'
import { Icon, type IconName } from '@/components/ui/icon'
import { LanguageSwitcher } from '@/components/kit/language-switcher'

const NAV: [string, 'dashboard' | 'courses' | 'earnings' | 'guide' | 'account', IconName][] = [
  ['/studio', 'dashboard', 'home'],
  ['/studio/courses', 'courses', 'book'],
  ['/studio/earnings', 'earnings', 'coin'],
  ['/studio/help/uploads', 'guide', 'file'],
  ['/studio/account', 'account', 'user'],
]

/** Prototype `E.sh.studio`: dark side nav (top strip on phones), course switcher, role badge. */
export function StudioShell({ children }: { children: ReactNode }) {
  const t = useTranslations('studio.nav')
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useSession()
  const { id } = useParams<{ id?: string }>()
  const courses = useQuery({ queryKey: ['studio', 'courses'], queryFn: myStudioCourses })
  const active = NAV.filter(([href]) => pathname === href || pathname.startsWith(`${href}/`)).at(
    -1,
  )?.[0]
  const current = courses.data?.find((c) => c.id === id)
  // T-01: a temporary password must be replaced first (UX rule; the API does not block these calls).
  useEffect(() => {
    if (user?.mustChangePassword) router.replace('/first-login')
  }, [user, router])
  const role = current?.myRole ?? (user?.role === 'PLATFORM_ADMIN' ? 'PLATFORM_ADMIN' : 'TEACHER')
  return (
    <div className="flex min-h-dvh flex-col bg-bg sm:flex-row">
      <nav
        aria-label={t('label')}
        className="flex shrink-0 overflow-x-auto bg-ink text-white sm:w-16 sm:flex-col sm:py-4 lg:w-[220px]"
      >
        <Link href="/studio" className="hidden items-center gap-2 px-4 pb-5 sm:flex">
          <span className="flex size-[30px] shrink-0 items-center justify-center bg-red font-extrabold text-ink">
            S
          </span>
          <span className="hidden font-extrabold lg:inline">{t('studio')}</span>
        </Link>
        {NAV.map(([href, key, icon]) => (
          <Link
            key={href}
            href={href}
            title={t(key)}
            aria-current={href === active ? 'page' : undefined}
            className={`flex items-center gap-3 px-3.5 py-3 text-[13px] font-bold whitespace-nowrap sm:px-5 sm:text-sm ${href === active ? 'bg-yellow text-ink' : 'hover:bg-white/10'}`}
          >
            <Icon name={icon} />
            <span className="sm:hidden lg:inline">{t(key)}</span>
          </Link>
        ))}
        <Link
          href="/account"
          className="flex items-center gap-3 px-3.5 py-3 text-[13px] font-bold whitespace-nowrap hover:bg-white/10 sm:mt-auto sm:px-5 sm:text-sm"
        >
          <Icon name="eye" />
          <span className="sm:hidden lg:inline">{t('studentView')}</span>
        </Link>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-3 border-b-2 border-ink bg-bg px-5 py-2.5">
          <label className="flex min-w-0 items-center gap-2">
            <span className="sr-only">{t('switch')}</span>
            <select
              value={id ?? ''}
              onChange={(e) =>
                router.push(
                  e.target.value ? `/studio/courses/${e.target.value}` : '/studio/courses',
                )
              }
              className="w-40 rule bg-white px-2.5 py-2 text-sm sm:w-60"
            >
              <option value="">{t('allCourses')}</option>
              {courses.data?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </label>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline">
              <Tag color={role === 'TEACHER' ? 'bg-mint' : 'bg-yellow'}>{t(`role.${role}`)}</Tag>
            </span>
            <LanguageSwitcher />
            {user && (
              <Link href="/studio/account" aria-label={t('account')}>
                <Avatar name={user.fullName} url={user.avatarUrl} size={32} />
              </Link>
            )}
          </div>
        </header>
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
