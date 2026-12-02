import { getTranslations } from 'next-intl/server'
import { LanguageSwitcher } from '@/components/kit/language-switcher'

export default async function Home() {
  const t = await getTranslations('common')
  return (
    <main id="main" className="p-8">
      <LanguageSwitcher />
      <h1 className="mt-6 text-5xl">{t('brand')}</h1>
      <p className="text-muted">{t('tagline')}</p>
    </main>
  )
}
