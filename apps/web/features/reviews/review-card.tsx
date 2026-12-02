import { useTranslations } from 'next-intl'
import type { Review } from '@/lib/api/endpoints/community'
import { Link } from '@/i18n/navigation'
import { Avatar } from '@/components/ui/display'

export function Stars({ value, label }: { value: number; label: string }) {
  const n = Math.round(value)
  return (
    <span role="img" aria-label={label} className="font-extrabold tracking-[2px]">
      {'★'.repeat(n)}
      {'☆'.repeat(5 - n)}
    </span>
  )
}

export function ReviewCard({ review, showCourse }: { review: Review; showCourse?: boolean }) {
  const t = useTranslations('reviews')
  return (
    <figure className="flex flex-col gap-2.5 rule bg-white p-5">
      <Stars value={review.rating} label={t('stars', { n: review.rating })} />
      {review.body && <blockquote className="text-sm">{review.body}</blockquote>}
      <figcaption className="flex items-center gap-2.5">
        <Avatar name={review.author.fullName} size={34} />
        <span className="text-[13px]">
          <b>{review.author.fullName}</b>
          {showCourse && (
            <>
              {' · '}
              <Link href={`/courses/${review.course.slug}`} className="text-muted underline">
                {review.course.title}
              </Link>
            </>
          )}
        </span>
      </figcaption>
    </figure>
  )
}
