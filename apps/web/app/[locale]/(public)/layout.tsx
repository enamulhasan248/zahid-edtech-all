import { Suspense } from 'react'
import { Footer, PublicHeader } from '@/components/shells/public-header'
import { CookieNotice } from '@/components/shells/cookie-notice'

/** Public shell (Brief §2.1): header, page, footer. */
export default function PublicLayout({ children }: LayoutProps<'/[locale]'>) {
  return (
    <>
      <Suspense fallback={<div className="h-[60px] border-b-2 border-ink" />}>
        <PublicHeader />
      </Suspense>
      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
      <Footer />
      <CookieNotice />
    </>
  )
}
