import Link from 'next/link'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { AnimatedNumber } from '@/components/ui/AnimatedNumber'
import type { CareerSummary } from '../lib/career-summary'

interface ReadinessCardProps {
  summary: CareerSummary
}

export function ReadinessCard({ summary }: ReadinessCardProps) {
  return (
    <section className="animate-rise rounded-3xl border border-white/[0.07] bg-surface-900/40 p-6 md:p-8">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
        <div className="flex items-center gap-6">
          <ScoreRing score={summary.readiness} size="lg" caption="Ready" />
          <div className="max-w-[220px]">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">Interview readiness</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-light">
              {summary.counts.total === 0
                ? 'Run your first review to get a readiness score across the three interview tracks.'
                : 'Blends your review scores with profile calibration and practice coverage.'}
            </p>
          </div>
        </div>

        <div className="hidden h-20 w-px bg-white/[0.06] lg:block" />

        <dl className="grid flex-1 grid-cols-3 gap-6">
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Avg score</dt>
            <dd className="mt-2 font-display text-3xl font-light tracking-tight text-white">
              <AnimatedNumber value={summary.averageScore} />
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Best score</dt>
            <dd className="mt-2 font-display text-3xl font-light tracking-tight text-white">
              <AnimatedNumber value={summary.bestScore} />
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Reviews</dt>
            <dd className="mt-2 font-display text-3xl font-light tracking-tight text-white">
              <AnimatedNumber value={summary.counts.total} />
              <span className="ml-1 text-base text-muted">/ 6</span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">Next step</p>
          <h3 className="mt-1.5 font-display text-xl font-light tracking-tight text-white">{summary.nextAction.title}</h3>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-light">{summary.nextAction.description}</p>
        </div>
        <Link
          href={summary.nextAction.href}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-accent px-4 py-2.5 text-sm font-normal text-surface-950 transition-colors duration-300 hover:bg-accent-light focus-visible:outline-white sm:self-auto"
        >
          {summary.nextAction.cta}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 transition-transform duration-300 ease-spring group-hover:translate-x-0.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
