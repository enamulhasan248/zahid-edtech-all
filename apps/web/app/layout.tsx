import type { Metadata } from 'next'
import { Archivo, Noto_Sans_Bengali } from 'next/font/google'
import './globals.css'

const archivo = Archivo({ subsets: ['latin'], variable: '--font-archivo' })
const bengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-bengali',
})

export const metadata: Metadata = {
  title: 'Shikhi',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${archivo.variable} ${bengali.variable}`}>
      <body>{children}</body>
    </html>
  )
}
