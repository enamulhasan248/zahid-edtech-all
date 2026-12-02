import type { ReactNode } from 'react'
import { Icon } from '@/components/ui/icon'

/** Prototype `sec`: full-width band with a centred column; `top` draws the 2px rule above. */
export function Section({
  children,
  top,
  tone,
  narrow,
  id,
  className,
}: {
  children: ReactNode
  top?: boolean
  tone?: string
  narrow?: boolean
  id?: string
  className?: string
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-4 py-8 sm:px-8 sm:py-14 ${top ? 'border-t-2 border-ink' : ''} ${tone ?? ''} ${className ?? ''}`}
    >
      <div className={`mx-auto flex flex-col gap-6 ${narrow ? 'max-w-[820px]' : 'max-w-[1180px]'}`}>
        {children}
      </div>
    </section>
  )
}

/** Prototype `pg`: page body inside app shells. */
export function PageBody({ children, narrow }: { children: ReactNode; narrow?: boolean }) {
  return (
    <div
      className={`mx-auto flex w-full flex-col gap-5 px-4 py-5 sm:px-8 sm:py-7 ${narrow ? 'max-w-3xl' : ''}`}
    >
      {children}
    </div>
  )
}

const STEP_COLORS = ['text-yellow', 'text-orange', 'text-red']

/** Prototype `steps`: big outlined numbers. */
export function Steps({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="grid grid-cols-1 lg:grid-cols-3">
      {steps.map(([title, body], i) => (
        <li key={title} className="border-t-2 border-ink pt-4 pr-5 pb-6">
          <div
            className={`text-[44px] font-extrabold [-webkit-text-stroke:2px_var(--color-ink)] ${STEP_COLORS[i % 3]}`}
            aria-hidden
          >
            0{i + 1}
          </div>
          <h3 className="mb-1.5 text-base">{title}</h3>
          <p className="text-sm text-muted">{body}</p>
        </li>
      ))}
    </ol>
  )
}

/** Prototype `acc` FAQ as native disclosure widgets. */
export function Faq({ items }: { items: [string, ReactNode][] }) {
  return (
    <div className="border-t-2 border-ink">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0} className="group border-b-2 border-ink">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 font-bold [&::-webkit-details-marker]:hidden">
            {q}
            <Icon name="down" className="group-open:rotate-180" />
          </summary>
          <div className="pb-4 text-[15px]">{a}</div>
        </details>
      ))}
    </div>
  )
}
