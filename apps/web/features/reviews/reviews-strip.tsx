import { getTranslations } from 'next-intl/server'
import { cacheLife, cacheTag } from 'next/cache'
import { Suspense } from 'react'
import { listReviews, type Review } from '@/lib/api/endpoints/community'
import { buildFallback } from '@/lib/api/public'
import { Section } from '@/components/kit/sections'
import { ReviewCard } from './review-card'

async function featured(): Promise<Review[]> {
  'use cache'
  cacheLife({ stale: 60, revalidate: 600, expire: 3600 })
  cacheTag('catalog')
  return listReviews({ minRating: 4, pageSize: 3 }).then(
    (p) => p.items,
    (e) => buildFallback(e, []),
  )
}

async function Strip() {
  const t = await getTranslations('home')
  const reviews = await featured()
  if (!reviews.length) return null
  return (
    <Section top tone="bg-surface">
      <h2 className="text-2xl sm:text-[34px]">{t('reviewsTitle')}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <ReviewCard key={r.id} review={r} showCourse />
        ))}
      </div>
    </Section>
  )
}

/** W1-01 "What students say" (Brief Q3): latest 4–5 star reviews; hidden when there are none. */
export function ReviewsStrip() {
  return (
    <Suspense fallback={null}>
      <Strip />
    </Suspense>
  )
}
