import type { ComponentProps, ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { Icon, type IconName } from './icon'

// Prototype `btn`: flush-left label, 2px ink border, radius 0; hover darkens (.eb).
type Variant = 'primary' | 'dark' | 'outline' | 'danger' | 'ghost'
interface Look {
  variant?: Variant
  size?: 'sm' | 'md'
  full?: boolean
  icon?: IconName
  /** Trailing icon (prototype `t`: arrow). */
  trailing?: IconName
}

const VARIANTS: Record<Variant, string> = {
  primary: 'border-ink bg-red text-ink',
  dark: 'border-ink bg-ink text-white',
  outline: 'border-ink bg-transparent text-ink',
  danger: 'border-error bg-error text-white',
  ghost: 'border-transparent bg-transparent text-ink underline underline-offset-4',
}

export function buttonClass({ variant = 'outline', size = 'md', full }: Look = {}) {
  return [
    'inline-flex items-center justify-start gap-2.5 border-2 text-left font-bold hover:brightness-[.92] disabled:hover:brightness-100',
    size === 'sm' ? 'px-3 py-1.5 text-[13px]' : 'px-[18px] py-[11px] text-sm',
    VARIANTS[variant],
    full ? 'w-full' : '',
  ].join(' ')
}

function Inner({ icon, trailing, children }: Look & { children?: ReactNode }) {
  return (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {trailing && <Icon name={trailing} size={16} />}
    </>
  )
}

export function Button({
  variant,
  size,
  full,
  icon,
  trailing,
  pending,
  className,
  children,
  type = 'button',
  ...rest
}: Look & ComponentProps<'button'> & { pending?: boolean }) {
  return (
    <button
      type={type}
      className={`${buttonClass({ variant, size, full })} ${className ?? ''}`}
      aria-busy={pending || undefined}
      disabled={rest.disabled || pending}
      {...rest}
    >
      <Inner icon={icon} trailing={trailing}>
        {children}
      </Inner>
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  full,
  icon,
  trailing,
  className,
  children,
  ...rest
}: Look & ComponentProps<typeof Link>) {
  return (
    <Link className={`${buttonClass({ variant, size, full })} ${className ?? ''}`} {...rest}>
      <Inner icon={icon} trailing={trailing}>
        {children}
      </Inner>
    </Link>
  )
}

/** Inline text link (prototype `lk`). */
export function TextLink({ className, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={`font-semibold text-link underline-offset-[3px] hover:text-error ${className ?? ''}`}
      {...rest}
    />
  )
}
