import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchFromApiServer } from '@/lib/api-server'
import type { ProfileData } from '@/types/profile'
import { PageHeader } from '@/components/ui/PageHeader'
import { TAKE_HOME_LIMIT, TakeHomeUploader, getTakeHomes } from '@/features/take-homes'

export const metadata: Metadata = {
  title: 'New take-home review',
  description: 'Upload a take-home assignment and your solution for a tech-lead review.',
  robots: { index: false, follow: false },
}

export default async function NewTakeHomePage() {
  const [profile, takeHomes] = await Promise.all([
    fetchFromApiServer<ProfileData>('/api/auth/me'),
    getTakeHomes(),
  ])
  const atLimit = takeHomes.length >= TAKE_HOME_LIMIT

  if (atLimit) {
    return (
      <div>
        <PageHeader
          eyebrow="Take-home reviews"
          title="Limit reached"
          description={`You have used both of your take-home review slots (${TAKE_HOME_LIMIT}/${TAKE_HOME_LIMIT}).`}
          backHref="/take-homes"
          backLabel="Back to take-homes"
        />
        <div className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card">
          <p className="text-sm leading-relaxed text-muted-light">
            Revisit the feedback from your previous reviews, practice the follow-up questions, and come back to new reviews when more slots are available.
          </p>
          <Link
            href="/take-homes"
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light"
          >
            View your take-homes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow="New review"
        title="Review a take-home"
        description="Drop the assignment brief and your solution. We evaluate them as a tech lead hiring for your target role."
        backHref="/take-homes"
        backLabel="Back to take-homes"
      />
      <TakeHomeUploader
        defaultRole={profile?.role || 'generalist'}
        defaultSeniority={profile?.seniority || 'mid-level'}
      />
    </div>
  )
}
