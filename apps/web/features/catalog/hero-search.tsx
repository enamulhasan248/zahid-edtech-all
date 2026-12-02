'use client'

import { useTranslations } from 'next-intl'
import { useRouter } from '@/i18n/navigation'
import { Button } from '@/components/ui/button'

/** Hero / search page query box: input joined to a dark button (prototype). */
export function HeroSearch({ initial = '', large }: { initial?: string; large?: boolean }) {
  const t = useTranslations('nav')
  const router = useRouter()
  return (
    <form
      role="search"
      className={`flex ${large ? 'max-w-[640px]' : 'max-w-[520px]'}`}
      onSubmit={(e) => {
        e.preventDefault()
        const q = new FormData(e.currentTarget).get('q')?.toString().trim()
        if (q) router.push({ pathname: '/search', query: { q } })
      }}
    >
      <label className="sr-only" htmlFor="hero-q">
        {t('search')}
      </label>
      <input
        id="hero-q"
        name="q"
        type="search"
        defaultValue={initial}
        placeholder={t('heroPlaceholder')}
        className="min-w-0 flex-1 rule border-r-0 bg-white px-3.5 py-[13px] text-[15px]"
      />
      <Button type="submit" variant="dark">
        {t('search')}
      </Button>
    </form>
  )
}
