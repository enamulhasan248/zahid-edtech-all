import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { catalog, teachers } from '@/lib/api/public'
import type { CourseSummary, TeacherProfile } from '@/lib/api/types'
import { Link } from '@/i18n/navigation'
import { ButtonLink } from '@/components/ui/button'
import { Avatar, EmptyState, Label, Skeleton } from '@/components/ui/display'
import { Icon, type IconName } from '@/components/ui/icon'
import { CardGrid, CourseCard } from '@/components/kit/course-bits'
import { Faq, Section, Steps } from '@/components/kit/sections'
import { ContinueBar } from '@/features/learn/continue-bar'
import { HeroSearch } from '@/features/catalog/hero-search'
import { ReviewsStrip } from '@/features/reviews/reviews-strip'

export async function generateMetadata() {
  const t = await getTranslations('home')
  return { title: { absolute: t('metaTitle') }, description: t('heroBody') }
}

export default function Home() {
  return (
    <>
      <ContinueBar />
      <Hero />
      <Suspense fallback={<GridFallback />}>
        <Courses />
      </Suspense>
      <HowItWorks />
      <Suspense fallback={null}>
        <Teachers />
      </Suspense>
      <ReviewsStrip />
      <Trust />
      <HomeFaq />
      <SignupBanner />
    </>
  )
}

function Hero() {
  const t = useTranslations('home')
  return (
    <Section>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <Label>{t('eyebrow')}</Label>
          <h1 className="text-[38px] leading-none sm:text-[64px]">{t('heroTitle')}</h1>
          <p className="max-w-[520px] text-lg">{t('heroBody')}</p>
          <HeroSearch />
          <div className="flex flex-wrap gap-2.5">
            <ButtonLink href="/courses" variant="primary" trailing="arrow">
              {t('browse')}
            </ButtonLink>
            <ButtonLink href="#how" variant="ghost">
              {t('howLink')}
            </ButtonLink>
          </div>
        </div>
        <div className="relative h-[280px] sm:h-[420px]" aria-hidden>
          <div className="absolute top-0 left-0 h-[55%] w-[58%] rule bg-yellow p-4 text-[110px] leading-none font-extrabold">
            Aa
          </div>
          <div className="absolute top-[8%] right-0 flex h-[42%] w-[38%] items-end rule bg-blue p-3">
            <Avatar name="Shikhi" size={64} />
          </div>
          <div className="absolute bottom-0 left-[14%] h-[38%] w-[40%] rule bg-mint p-3 text-[90px] leading-none font-extrabold">
            ক
          </div>
          <div className="absolute right-[4%] bottom-[6%] flex h-[34%] w-[34%] items-end rule bg-red p-3.5 text-3xl font-extrabold">
            ∑
          </div>
        </div>
      </div>
    </Section>
  )
}

function GridFallback() {
  return (
    <Section top>
      <CardGrid>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} lines={6} />
        ))}
      </CardGrid>
    </Section>
  )
}

async function Courses() {
  const t = await getTranslations('home')
  const courses: CourseSummary[] = await catalog()
  return (
    <Section top>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl sm:text-[34px]">{t('coursesTitle')}</h2>
          <p className="text-[13px] text-muted">{t('coursesSub')}</p>
        </div>
        <ButtonLink href="/courses" trailing="arrow">
          {t('viewAll')}
        </ButtonLink>
      </div>
      {courses.length ? (
        <CardGrid>
          {courses.slice(0, 6).map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </CardGrid>
      ) : (
        <EmptyState title={t('emptyTitle')} body={t('emptyBody')} />
      )}
    </Section>
  )
}

function HowItWorks() {
  const t = useTranslations('home')
  return (
    <Section top tone="bg-surface" id="how">
      <h2 className="text-2xl sm:text-[34px]">{t('howTitle')}</h2>
      <Steps
        steps={[
          [t('step1'), t('step1Body')],
          [t('step2'), t('step2Body')],
          [t('step3'), t('step3Body')],
        ]}
      />
    </Section>
  )
}

async function Teachers() {
  const t = await getTranslations('home')
  const list: TeacherProfile[] = await teachers()
  if (!list.length) return null
  return (
    <Section top>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-2xl sm:text-[34px]">{t('teachersTitle')}</h2>
        <ButtonLink href="/teachers" trailing="arrow">
          {t('allTeachers')}
        </ButtonLink>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {list.slice(0, 5).map((x, i) => (
          <li
            key={x.id}
            className={`flex flex-col gap-2 px-4 py-2 ${i ? 'lg:border-l-2 lg:border-ink' : ''}`}
          >
            <Link href={`/teachers/${x.id}`} className="flex flex-col gap-2 hover:underline">
              <Avatar name={x.fullName} url={x.avatarUrl} size={72} />
              <b>{x.fullName}</b>
            </Link>
            {x.headline && <p className="text-xs text-muted">{x.headline}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Trust() {
  const t = useTranslations('home')
  const items: [IconName, string, string, string][] = [
    ['lock', t('trust1'), t('trust1Body'), 'bg-yellow'],
    ['clock', t('trust2'), t('trust2Body'), 'bg-red'],
    ['back', t('trust3'), t('trust3Body'), 'bg-blue'],
  ]
  return (
    <section className="grid grid-cols-1 border-t-2 border-ink lg:grid-cols-3">
      {items.map(([icon, title, body, bg]) => (
        <div key={title} className={`flex items-start gap-3.5 px-6 py-5 ${bg}`}>
          <Icon name={icon} size={26} />
          <div>
            <h3 className="text-base">{title}</h3>
            <p className="text-[13px]">{body}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

function HomeFaq() {
  const t = useTranslations('home')
  return (
    <Section narrow>
      <h2 className="text-2xl sm:text-[34px]">{t('faqTitle')}</h2>
      <Faq
        items={[
          [t('faq1'), t('faq1Body')],
          [t('faq2'), t('faq2Body')],
          [t('faq3'), t('faq3Body')],
          [t('faq4'), t('faq4Body')],
        ]}
      />
    </Section>
  )
}

function SignupBanner() {
  const t = useTranslations('home')
  return (
    <Section top tone="bg-red">
      <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <h2 className="text-[32px] sm:text-5xl">{t('ctaTitle')}</h2>
          <p className="text-[17px]">{t('ctaBody')}</p>
        </div>
        <div className="flex flex-wrap gap-2.5 lg:justify-end">
          <ButtonLink href="/register" variant="dark">
            {t('signup')}
          </ButtonLink>
          <ButtonLink href="/courses">{t('browse')}</ButtonLink>
        </div>
      </div>
    </Section>
  )
}
