'use client'

import type { UseQueryResult } from '@tanstack/react-query'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { isApiError } from '@/lib/api/errors'
import { useErrorMessage } from '@/lib/api/use-error-message'
import { ErrorState, PageSkeleton } from './display'

/**
 * Base states for one query (Brief §2.5): skeleton while loading, error + retry, 404/403 → not-found page
 * (D-011: hidden things look missing), then the data.
 */
export function QueryView<T>({
  query,
  children,
  loading,
}: {
  query: UseQueryResult<T>
  children: (data: T) => ReactNode
  loading?: ReactNode
}) {
  const message = useErrorMessage()
  if (query.isPending) return <>{loading ?? <PageSkeleton />}</>
  if (query.isError) {
    if (isApiError(query.error) && (query.error.status === 404 || query.error.status === 403))
      notFound()
    return <ErrorState message={message(query.error)} onRetry={() => query.refetch()} />
  }
  return <>{children(query.data)}</>
}
