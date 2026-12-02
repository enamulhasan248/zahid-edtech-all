import { Suspense } from 'react'
import { PageSkeleton } from '@/components/ui/display'
import { AccountShell } from '@/components/shells/account-shell'

// Signed-in app screens render in the browser after the session loads; no instant-navigation shell to validate.
export const instant = false

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="p-8">
          <PageSkeleton />
        </div>
      }
    >
      <AccountShell>{children}</AccountShell>
    </Suspense>
  )
}
