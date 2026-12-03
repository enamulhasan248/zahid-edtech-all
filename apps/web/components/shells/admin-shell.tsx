'use client'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useState, type ReactNode } from 'react'
import { overview } from '@/lib/api/endpoints/admin'
import { useSession } from '@/lib/auth/session'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { Avatar } from '@/components/ui/display'
import { inputClass } from '@/components/ui/form'
import { Icon, type IconName } from '@/components/ui/icon'
import { LanguageSwitcher } from '@/components/kit/language-switcher'

type Item = [href: string, key: string, icon: IconName]
const GROUPS: [string, Item[]][] = [
  ['overview', [['/admin', 'dashboard', 'home']]],
  [
    'people',
    [
      ['/admin/users', 'users', 'users'],
      ['/admin/teachers/new', 'createTeacher', 'plus'],
    ],
  ],
  [
    'courses',
    [
      ['/admin/courses', 'courses', 'book'],
      ['/admin/deleted', 'deleted', 'trash'],
      ['/admin/enrollments', 'enrollments', 'check'],
    ],
  ],
  [
    'money',
    [
      ['/admin/orders', 'orders', 'coin'],
      ['/admin/payments', 'payments', 'alert'],
      ['/admin/refunds', 'refunds', 'back'],
      ['/admin/coupons', 'coupons', 'star'],
      ['/admin/revenue-shares', 'shares', 'chart'],
      ['/admin/payouts', 'payouts', 'coin'],
      ['/admin/ledger', 'ledger', 'file'],
    ],
  ],
  [
    'analytics',
    [
      ['/admin/analytics', 'analyticsOverview', 'chart'],
      ['/admin/analytics/acquisition', 'acquisition', 'globe'],
      ['/admin/analytics/courses', 'coursePerformance', 'book'],
      ['/admin/analytics/sales', 'sales', 'coin'],
      ['/admin/analytics/engagement', 'engagement', 'users'],
    ],
  ],
  [
    'system',
    [
      ['/admin/settings', 'settings', 'cog'],
      ['/admin/audit', 'audit', 'file'],
      ['/admin/jobs', 'jobs', 'clock'],
      ['/admin/monitoring', 'monitoring', 'shield'],
      ['/admin/account', 'account', 'user'],
    ],
  ],
]
const ALL = GROUPS.flatMap(([, items]) => items.map(([href]) => href))

/** Prototype `E.sh.admin`: grouped dark side nav (menu on phones), global search, alerts, avatar. */
export function AdminShell({ children }: { children: ReactNode }) {
  const t = useTranslations('admin.nav')
  const pathname = usePathname()
  const router = useRouter()
  const { user } = useSession()
  const [open, setOpen] = useState(false)
  const alerts = useQuery({
    queryKey: ['admin', 'overview', 'alerts'],
    queryFn: () => overview({}),
    staleTime: 60_000,
  })
  const count = alerts.data
    ? alerts.data.needsAttention.paymentsToReview + alerts.data.needsAttention.stuckPayments
    : 0
  const active = ALL.filter((h) => pathname === h || pathname.startsWith(`${h}/`)).sort(
    (a, b) => b.length - a.length,
  )[0]
  const nav = (
    <div className="flex flex-col pb-4">
      {GROUPS.map(([group, items]) => (
        <div key={group}>
          <div className="px-5 pt-3.5 pb-1 text-[11px] font-bold tracking-widest text-yellow uppercase lg:block">
            {t(`group.${group as 'overview'}`)}
          </div>
          {items.map(([href, key, icon]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={href === active ? 'page' : undefined}
              className={`flex items-center gap-3 px-5 py-[9px] text-[13px] font-bold ${href === active ? 'bg-yellow text-ink' : 'hover:bg-white/10'}`}
            >
              <Icon name={icon} size={16} />
              {t(key as 'dashboard')}
            </Link>
          ))}
        </div>
      ))}
    </div>
  )
  return (
    <div className="flex min-h-dvh flex-col bg-bg sm:flex-row">
      <nav aria-label={t('label')} className="shrink-0 bg-ink text-white sm:w-[230px]">
        <div className="hidden px-5 pt-4 pb-2 text-lg font-extrabold sm:block">{t('console')}</div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center gap-2.5 px-4 py-3 font-bold sm:hidden"
        >
          <Icon name={open ? 'x' : 'menu'} size={20} />
          {t('menu')}
        </button>
        <div className={`${open ? 'block' : 'hidden'} sm:block`}>{nav}</div>
      </nav>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b-2 border-ink px-5 py-2.5">
          <form
            role="search"
            className="relative max-w-[460px] flex-1"
            onSubmit={(e) => {
              e.preventDefault()
              const q = new FormData(e.currentTarget).get('q')?.toString().trim()
              if (q)
                router.push({
                  pathname: /^ord-/i.test(q) ? '/admin/orders' : '/admin/users',
                  query: { q },
                })
            }}
          >
            <label htmlFor="admin-q" className="sr-only">
              {t('search')}
            </label>
            <input
              id="admin-q"
              name="q"
              type="search"
              placeholder={t('searchPlaceholder')}
              className={`${inputClass()} py-2 pl-[34px]`}
            />
            <Icon name="search" size={15} className="absolute top-[11px] left-2.5" />
          </form>
          <div className="flex-1" />
          <Link href="/admin/payments" className="relative" aria-label={t('alerts', { n: count })}>
            <Icon name="bell" size={22} />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-2 border-2 border-ink bg-red px-1 text-[10px] font-extrabold">
                {count}
              </span>
            )}
          </Link>
          <LanguageSwitcher />
          {user && (
            <Link href="/admin/account" aria-label={t('account')}>
              <Avatar name={user.fullName} url={user.avatarUrl} size={32} />
            </Link>
          )}
        </header>
        <main
          id="main"
          className="mx-auto flex w-full min-w-0 flex-1 flex-col gap-5 px-4 py-5 sm:px-8 sm:py-7"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
