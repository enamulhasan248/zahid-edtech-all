'use client'

import { useTranslations } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { switcherViews } from '@/lib/auth/permissions'
import { useSession } from '@/lib/auth/session'
import { ButtonLink } from '@/components/ui/button'
import { Avatar } from '@/components/ui/display'
import { Icon } from '@/components/ui/icon'
import { Menu, menuItemClass } from '@/components/ui/menu'
import { inputClass } from '@/components/ui/form'
import { LanguageSwitcher } from '@/components/kit/language-switcher'
import { Logo } from '@/components/kit/course-bits'

const VIEW_HREF = { admin: '/admin', studio: '/studio', student: '/account' } as const

/** Prototype `AvMenuC`: 3 variants (student / teacher / admin) via the view switcher. */
export function AvatarMenu() {
  const t = useTranslations('nav')
  const { user, logout } = useSession()
  const router = useRouter()
  if (!user) return null
  return (
    <Menu
      label={t('accountMenu')}
      trigger={
        <>
          <Avatar name={user.fullName} url={user.avatarUrl} size={34} />
          <Icon name="down" size={14} />
        </>
      }
    >
      <div className="border-b-2 border-ink px-3.5 py-3">
        <div className="text-sm font-bold">{user.fullName}</div>
        <div className="text-xs text-muted">{t(`role.${user.role}`)}</div>
      </div>
      {switcherViews(user).map((v) => (
        <Link key={v} href={VIEW_HREF[v]} className={`${menuItemClass} bg-yellow font-bold`}>
          {t(`view.${v}`)}
        </Link>
      ))}
      <Link href="/account" className={menuItemClass}>
        {t('myLearning')}
      </Link>
      <Link href="/account/orders" className={menuItemClass}>
        {t('orders')}
      </Link>
      <Link href="/account/profile" className={menuItemClass}>
        {t('profile')}
      </Link>
      <button
        type="button"
        className={menuItemClass}
        onClick={async () => {
          await logout()
          router.push('/')
        }}
      >
        {t('logout')}
      </button>
    </Menu>
  )
}

export function SearchBox({ className }: { className?: string }) {
  const t = useTranslations('nav')
  const router = useRouter()
  return (
    <form
      role="search"
      className={`relative ${className ?? ''}`}
      onSubmit={(e) => {
        e.preventDefault()
        const q = new FormData(e.currentTarget).get('q')?.toString().trim()
        if (q) router.push({ pathname: '/search', query: { q } })
      }}
    >
      <label htmlFor="site-search" className="sr-only">
        {t('search')}
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        placeholder={t('searchPlaceholder')}
        className={`${inputClass()} py-[7px] pl-[34px]`}
      />
      <Icon name="search" size={15} className="absolute top-[11px] left-2.5" />
    </form>
  )
}

export function PublicHeader() {
  const t = useTranslations('nav')
  const { status } = useSession()
  const pathname = usePathname()
  const links = [
    { href: '/courses', label: t('courses') },
    { href: '/teachers', label: t('teachers') },
  ]
  return (
    <header className="sticky top-0 z-30 flex print:hidden items-center gap-2.5 border-b-2 border-ink bg-bg px-4 py-2.5 sm:gap-[22px] sm:px-8 sm:py-3">
      <Logo />
      <nav aria-label={t('main')} className="hidden items-center gap-5 lg:flex">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={pathname.startsWith(l.href) ? 'page' : undefined}
            className="text-sm font-bold decoration-[3px] underline-offset-[6px] hover:underline aria-[current=page]:underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <SearchBox className="hidden flex-[0_1_240px] lg:block" />
      <div className="flex-1" />
      <LanguageSwitcher />
      {status === 'authenticated' ? (
        <AvatarMenu />
      ) : status === 'anonymous' ? (
        <div className="flex gap-2">
          <ButtonLink size="sm" href={{ pathname: '/login', query: { returnTo: pathname } }}>
            {t('login')}
          </ButtonLink>
          <ButtonLink
            size="sm"
            variant="primary"
            href="/register"
            className="hidden sm:inline-flex"
          >
            {t('signup')}
          </ButtonLink>
        </div>
      ) : (
        <div className="h-[34px] w-[70px]" aria-hidden />
      )}
      <div className="lg:hidden">
        <Menu label={t('menu')} trigger={<Icon name="menu" size={24} />} width="w-[230px]">
          {[
            ...links,
            { href: '/search', label: t('search') },
            { href: '/about', label: t('about') },
          ].map((l) => (
            <Link key={l.href} href={l.href} className={`${menuItemClass} font-bold`}>
              {l.label}
            </Link>
          ))}
        </Menu>
      </div>
    </header>
  )
}

export function Footer() {
  const t = useTranslations('footer')
  const c = useTranslations('common')
  const groups = [
    {
      title: t('company'),
      links: [
        ['/about', t('about')],
        ['/contact', t('contact')],
      ],
    },
    {
      title: t('legal'),
      links: [
        ['/terms', t('terms')],
        ['/privacy', t('privacy')],
        ['/refund-policy', t('refund')],
      ],
    },
  ] as const
  return (
    <footer className="mt-auto bg-ink print:hidden px-4 py-8 text-white sm:px-8 sm:py-12">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-7">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2.5">
            <div className="text-2xl font-extrabold">{c('brand')}</div>
            <p className="text-[13px] opacity-80">{c('tagline')}</p>
          </div>
          {groups.map((g) => (
            <div key={g.title} className="flex flex-col gap-2">
              <div className="text-[11px] font-bold tracking-widest text-yellow uppercase">
                {g.title}
              </div>
              {g.links.map(([href, label]) => (
                <Link key={href} href={href} className="text-sm hover:underline">
                  {label}
                </Link>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-2">
            <div className="text-[11px] font-bold tracking-widest text-yellow uppercase">
              {t('follow')}
            </div>
            {(['Facebook', 'YouTube', 'Instagram'] as const).map((s) => (
              <a
                key={s}
                href={`https://www.${s.toLowerCase()}.com/`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm hover:underline"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        <div className="border-t border-[#555]" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs opacity-70">{t('copyright')}</span>
        </div>
      </div>
    </footer>
  )
}
