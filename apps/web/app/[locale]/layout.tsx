import type { Metadata } from 'next'
import { Archivo, Noto_Sans_Bengali } from 'next/font/google'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { Providers } from '@/components/providers'
import { routing } from '@/i18n/routing'
import '../globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })
const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-bengali',
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('common')
  return {
    title: { default: t('brand'), template: `%s · ${t('brand')}` },
    description: t('tagline'),
  }
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations('common')

  return (
    <html lang={locale} className={`${archivo.variable} ${bengali.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only bg-ink px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          {t('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
