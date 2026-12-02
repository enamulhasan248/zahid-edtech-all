'use client'

import { useTranslations } from 'next-intl'
import { useState, type ReactNode } from 'react'
import type { ProgressNode } from '@/lib/api/endpoints/learning'
import { Link } from '@/i18n/navigation'
import { Icon } from '@/components/ui/icon'
import { OutlineTree } from '@/components/kit/outline-tree'

/** Prototype `E.sh.learn`: dark top bar, collapsible outline sidebar (drawer on phone), scrolling content. */
export function LearnShell({
  title,
  slug,
  tree,
  currentId,
  percent,
  mode,
  backHref,
  backLabel,
  banner,
  onLocked,
  children,
}: {
  title: string
  slug: string
  tree: ProgressNode[]
  currentId?: string
  percent?: number
  /** learn = enrolled student or teacher preview; preview = visitor free preview (locked rows). */
  mode: 'learn' | 'preview'
  backHref: string
  backLabel: string
  banner?: ReactNode
  onLocked?: () => void
  children: ReactNode
}) {
  const t = useTranslations('learn')
  const [open, setOpen] = useState(true)
  const [drawer, setDrawer] = useState(false)
  return (
    <div className="flex min-h-dvh flex-col bg-bg">
      {banner}
      <header className="flex items-center gap-4 bg-ink px-5 py-2.5 text-white">
        <Link
          href={backHref}
          className="flex items-center gap-1.5 text-[13px] font-bold whitespace-nowrap hover:underline"
        >
          <Icon name="back" size={16} />
          <span className="hidden sm:inline">{backLabel}</span>
        </Link>
        <div className="min-w-0 flex-1 truncate text-sm font-bold">{title}</div>
        {percent != null && (
          <div
            className="hidden w-[200px] items-center gap-2 sm:flex"
            aria-label={t('progress', { n: Math.round(percent) })}
          >
            <div className="h-2 flex-1 bg-[#555]">
              <div className="h-full bg-mint" style={{ width: `${Math.round(percent)}%` }} />
            </div>
            <span className="text-xs font-bold">{Math.round(percent)}%</span>
          </div>
        )}
      </header>
      <div className="flex min-h-0 flex-1 flex-col sm:flex-row">
        <aside
          className={`shrink-0 border-ink bg-white transition-[width] sm:border-r-2 ${open ? 'sm:w-[300px]' : 'sm:w-12'}`}
        >
          <button
            type="button"
            aria-expanded={open}
            className="hidden w-full items-center gap-2.5 border-b-2 border-ink px-3.5 py-3 font-bold sm:flex"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name="menu" />
            {open && t('outline')}
          </button>
          <button
            type="button"
            aria-expanded={drawer}
            className="flex w-full items-center gap-2.5 border-b-2 border-ink px-3.5 py-3 font-bold sm:hidden"
            onClick={() => setDrawer((o) => !o)}
          >
            <Icon name="menu" />
            {drawer ? t('hideOutline') : t('showOutline')}
          </button>
          <nav
            aria-label={t('outline')}
            className={`${drawer ? 'block' : 'hidden'} max-h-[calc(100dvh-110px)] overflow-y-auto p-3 sm:sticky sm:top-0 ${open ? 'sm:block' : 'sm:hidden'}`}
          >
            <OutlineTree
              nodes={tree}
              mode={mode}
              slug={slug}
              currentId={currentId}
              onLocked={onLocked}
            />
          </nav>
        </aside>
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
