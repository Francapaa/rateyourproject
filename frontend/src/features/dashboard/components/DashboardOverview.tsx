import Link from 'next/link'
import type { ProfileData } from '@/types/profile'
import type { CareerSummary } from '../lib/career-summary'
import { ActivityFeed } from './ActivityFeed'
import { QuickActions } from './QuickActions'
import { ReadinessCard } from './ReadinessCard'

interface DashboardOverviewProps {
  summary: CareerSummary
  profile: ProfileData | null
}

export function DashboardOverview({ summary, profile }: DashboardOverviewProps) {
  const displayName = profile?.name?.trim()
  const firstName = displayName ? displayName.split(/\s+/)[0] : 'there'

  return (
    <div className="space-y-10">
      <header className="animate-rise flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">Career cockpit</p>
          <h1 className="mt-3 font-display text-4xl font-light tracking-tight text-white md:text-5xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-light">
            Practice the three things interviews actually test: your projects, take-homes, and system design.
          </p>
        </div>
        {summary.profileConfigured && profile && (
          <p className="text-sm capitalize text-muted-light">
            <span className="text-white">{profile.role.replace('-', ' ')}</span>
            <span className="mx-2 text-muted">/</span>
            {profile.seniority.replace('-', ' ')}
          </p>
        )}
      </header>

      {!summary.profileConfigured && (
        <div className="animate-rise flex flex-col gap-4 rounded-2xl border border-accent/20 bg-accent/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-lg font-light text-white">Calibrate your reviews</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-light">
              Pick your target role and seniority so every score reflects the job you want.
            </p>
          </div>
          <Link
            href="/profile"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-normal text-surface-950 transition-colors duration-300 hover:bg-accent-light"
          >
            Set up profile
          </Link>
        </div>
      )}

      <ReadinessCard summary={summary} />

      <section>
        <div className="animate-rise mb-4 flex items-baseline justify-between [animation-delay:60ms]">
          <h2 className="font-display text-xl font-light tracking-tight text-white">Start a review</h2>
          <span className="text-xs text-muted">2 reviews per track</span>
        </div>
        <QuickActions summary={summary} />
      </section>

      <section>
        <div className="animate-rise mb-4 flex items-baseline justify-between [animation-delay:100ms]">
          <h2 className="font-display text-xl font-light tracking-tight text-white">Recent reviews</h2>
          {summary.counts.total > 0 && (
            <span className="text-xs text-muted">{summary.counts.total} {summary.counts.total === 1 ? 'review' : 'reviews'}</span>
          )}
        </div>
        <ActivityFeed items={summary.activity} />
      </section>
    </div>
  )
}
