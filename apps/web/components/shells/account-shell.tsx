'use client'

import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { Link, usePathname } from '@/i18n/navigation'
import { RequireArea } from '@/components/auth/require-area'
import { PageSkeleton } from '@/components/ui/display'
import { VerifyBanner } from '@/components/shells/verify-banner'

/** Prototype `E.sh.acct`: public header + My learning / Orders / Profile (side list on desktop, tabs below). */
export function AccountShell({ children }: { children: React.ReactNode }) {
  const t = useTranslations('nav')
  const pathname = usePathname()
  const tabs = [
    { href: '/account', label: t('myLearning') },
    { href: '/account/orders', label: t('orders') },
    { href: '/account/profile', label: t('profile') },
  ]
  const active = tabs
    .filter((x) => pathname === x.href || pathname.startsWith(`${x.href}/`))
    .at(-1)?.href
  return (
    <RequireArea
      area="account"
      fallback={
        <div className="p-8">
          <PageSkeleton />
        </div>
      }
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col lg:flex-row lg:gap-8 lg:px-8 lg:py-7">
        <nav
          aria-label={t('accountMenu')}
          className="flex shrink-0 overflow-x-auto border-b-2 border-ink lg:w-[200px] lg:flex-col lg:self-start lg:rule lg:bg-white print:hidden"
        >
          {tabs.map((x) => (
            <Link
              key={x.href}
              href={x.href}
              aria-current={x.href === active ? 'page' : undefined}
              className={`px-5 py-3 font-bold whitespace-nowrap lg:border-b lg:border-hairline lg:px-4 lg:py-[13px] lg:last:border-b-0 ${x.href === active ? 'bg-ink text-white' : 'hover:bg-hover'}`}
            >
              {x.label}
            </Link>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-5 p-4 lg:p-0">
          <div className="print:hidden">
            <VerifyBanner />
          </div>
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </div>
      </div>
    </RequireArea>
  )
}
