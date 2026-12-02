import { Suspense } from 'react'
import { RequireArea } from '@/components/auth/require-area'
import { PageSkeleton } from '@/components/ui/display'
import { PageBody } from '@/components/kit/sections'

// Signed-in app screens render in the browser after the session loads; no instant-navigation shell to validate.
export const instant = false

export default function LearnHomeLayout({ children }: { children: React.ReactNode }) {
  const fallback = (
    <PageBody>
      <PageSkeleton />
    </PageBody>
  )
  return (
    <Suspense fallback={fallback}>
      <RequireArea area="account" fallback={fallback}>
        {children}
      </RequireArea>
    </Suspense>
  )
}
