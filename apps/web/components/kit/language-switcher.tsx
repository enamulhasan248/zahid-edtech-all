'use client'

import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

const LABELS = { en: 'EN', bn: 'বাংলা' } as const

export function LanguageSwitcher() {
  const t = useTranslations('common')
  const current = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  return (
    <nav aria-label={t('language')} className="inline-flex shrink-0 rule bg-white">
      {routing.locales.map((locale) => {
        const active = locale === current
        return (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-current={active ? 'true' : undefined}
            // Keep the query (e.g. /search?q=) without useSearchParams, so the switcher prerenders.
            onClick={(e) => {
              if (!window.location.search) return
              e.preventDefault()
              const query = Object.fromEntries(new URLSearchParams(window.location.search))
              router.replace({ pathname, query }, { locale })
            }}
            className={`px-2.5 py-1.5 text-xs font-bold ${active ? 'bg-ink text-white' : 'hover:bg-hover'}`}
          >
            {LABELS[locale]}
          </Link>
        )
      })}
    </nav>
  )
}
