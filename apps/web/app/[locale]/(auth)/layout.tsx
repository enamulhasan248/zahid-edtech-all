import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { Avatar, PageSkeleton } from '@/components/ui/display'
import { LanguageSwitcher } from '@/components/kit/language-switcher'
import { Logo } from '@/components/kit/course-bits'

const SHAPES = [
  ['bg-red', 'left-[8%] top-[10%] size-[200px] text-[80px]', 'Aa'],
  ['bg-blue', 'left-[52%] top-[6%] size-[170px] text-[68px]', 'ক'],
  ['bg-mint', 'left-[16%] top-[52%] size-[190px] text-[76px]', '∑'],
  ['bg-orange', 'left-[56%] top-[46%] size-[150px] text-[60px]', '{ }'],
] as const

/** Prototype `E.sh.auth`: bare header, form column, yellow illustration panel on desktop. */
export default function AuthLayout({ children }: LayoutProps<'/[locale]'>) {
  const t = useTranslations('auth')
  return (
    <>
      <header className="flex items-center justify-between border-b-2 border-ink px-6 py-3.5">
        <Logo />
        <LanguageSwitcher />
      </header>
      <div className="flex min-h-0 flex-1">
        <main
          id="main"
          className="flex flex-1 items-center justify-center p-4 sm:p-10 lg:flex-[0_0_48%] lg:justify-start lg:px-[6%]"
        >
          <div className="flex w-full max-w-[460px] flex-col gap-4">
            <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
          </div>
        </main>
        <div
          aria-hidden
          className="relative hidden min-h-[560px] flex-1 overflow-hidden border-l-2 border-ink bg-yellow lg:block"
        >
          {SHAPES.map(([bg, pos, glyph]) => (
            <div
              key={glyph}
              className={`absolute flex items-center justify-center rule font-extrabold ${bg} ${pos}`}
            >
              {glyph}
            </div>
          ))}
          <div className="absolute top-[34%] left-[40%]">
            <Avatar name="Nusrat Jahan" size={72} />
          </div>
          <div className="absolute top-[72%] left-[66%]">
            <Avatar name="Tanvir Ahmed" size={56} />
          </div>
          <div className="absolute right-8 bottom-8 left-8 rule bg-white px-5 py-4">
            <div className="text-xl font-extrabold">{t('panelTitle')}</div>
            <div className="mt-1 text-[13px] text-muted">{t('panelBody')}</div>
          </div>
        </div>
      </div>
    </>
  )
}
