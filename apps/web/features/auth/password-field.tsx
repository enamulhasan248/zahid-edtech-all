'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { TextField } from '@/components/ui/form'

const BAR = ['bg-red', 'bg-orange', 'bg-yellow', 'bg-mint']

/** Prototype strength meter. Advisory only: the API decides (≥ 10 chars, not a common password). */
export function strength(pw: string) {
  return Math.min(
    4,
    (pw.length >= 10 ? 1 : 0) +
      (/[A-Z]/.test(pw) ? 1 : 0) +
      (/\d/.test(pw) ? 1 : 0) +
      (/[^\w\s]/.test(pw) ? 1 : 0),
  )
}

export function PasswordField({
  name = 'password',
  label,
  error,
  meter = true,
  autoComplete = 'new-password',
}: {
  name?: string
  label: string
  error?: string | null
  meter?: boolean
  autoComplete?: string
}) {
  const t = useTranslations('auth')
  const [value, setValue] = useState('')
  const score = strength(value)
  return (
    <div className="flex flex-col gap-1.5">
      <TextField
        name={name}
        type="password"
        label={label}
        required
        minLength={10}
        maxLength={128}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        error={error}
        hint={
          meter
            ? `${t('passwordRule')} · ${t(`strength.${score as 0 | 1 | 2 | 3 | 4}`)}`
            : undefined
        }
      />
      {meter && (
        <div className="flex gap-1" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 transition-colors ${i < score ? BAR[score - 1] : 'bg-[#d9d6d5]'}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/** API field code → message (TOO_SHORT, TOO_LONG, TOO_COMMON; INVALID = same as the current password). */
export function usePasswordError() {
  const t = useTranslations('auth.passwordErrors')
  return (code: string | undefined) =>
    !code
      ? null
      : code === 'TOO_COMMON' || code === 'TOO_LONG' || code === 'INVALID'
        ? t(code)
        : t('TOO_SHORT')
}
