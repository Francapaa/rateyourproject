import { DimensionBars } from '@/components/ui/DimensionBars'
import { FeedbackCards } from '@/components/ui/FeedbackCards'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { VerdictBadge } from '@/components/ui/VerdictBadge'
import { formatShortDate } from '@/lib/format-date'
import { TAKE_HOME_DIMENSIONS } from '../constants/take-home.constants'
import type { TakeHomeEvaluation } from '../types/take-home.types'

interface TakeHomeResultProps {
  evaluation: TakeHomeEvaluation
}

export function TakeHomeResult({ evaluation }: TakeHomeResultProps) {
  return (
    <div className="space-y-6">
      <section className="animate-rise relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-900/70 p-6 shadow-card backdrop-blur-xl md:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <VerdictBadge verdict={evaluation.verdict} />
              <span className="text-xs text-muted-light">{formatShortDate(evaluation.created_at)}</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-white md:text-4xl">{evaluation.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-light">{evaluation.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] text-muted-light">
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{evaluation.role.replace('-', ' ')}</span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{evaluation.seniority.replace('-', ' ')}</span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">{evaluation.assignment_name}</span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1">{evaluation.solution_name}</span>
            </div>
          </div>
          <ScoreRing score={evaluation.score} size="lg" />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:60ms]">
          <h3 className="font-display text-base font-semibold text-white">Score breakdown</h3>
          <div className="mt-5">
            <DimensionBars dimensions={evaluation.dimensions} axes={TAKE_HOME_DIMENSIONS} />
          </div>
        </section>

        <div className="grid gap-6">
          <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:120ms]">
            <h3 className="font-display text-base font-semibold text-emerald-300">What went well</h3>
            <ul className="mt-4 space-y-2.5">
              {evaluation.strengths.map((item, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-light">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:180ms]">
            <h3 className="font-display text-base font-semibold text-amber-300">What to improve</h3>
            <ul className="mt-4 space-y-2.5">
              {evaluation.gaps.map((item, index) => (
                <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-light">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:240ms]">
        <h3 className="mb-5 font-display text-base font-semibold text-white">Tech lead feedback</h3>
        <FeedbackCards items={evaluation.feedback} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:300ms]">
          <h3 className="font-display text-base font-semibold text-white">Likely follow-up questions</h3>
          <ol className="mt-4 space-y-3">
            {evaluation.follow_up_questions.map((question, index) => (
              <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-light">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-[11px] font-semibold text-accent">
                  {index + 1}
                </span>
                {question}
              </li>
            ))}
          </ol>
        </section>
        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-6 shadow-card [animation-delay:360ms]">
          <h3 className="font-display text-base font-semibold text-white">Next steps</h3>
          <ol className="mt-4 space-y-3">
            {evaluation.next_steps.map((step, index) => (
              <li key={index} className="flex gap-3 text-sm leading-relaxed text-muted-light">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/25 bg-accent/10 text-[11px] font-semibold text-accent">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}
