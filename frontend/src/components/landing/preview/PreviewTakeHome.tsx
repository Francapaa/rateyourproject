import { ScoreRing } from '@/components/ui/ScoreRing'
import { MiniBar, SeverityPill, TAKE_HOME_BARS } from './PreviewPrimitives'

export function PreviewTakeHome() {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent-light">Hire</span>
          <span className="text-[10px] text-muted">Take-home review · backend / senior</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-light tracking-tight text-white md:text-3xl">Orders API take-home</h3>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="rounded-2xl border border-white/[0.07] bg-surface-900/40 p-4">
          <div className="flex items-center gap-4">
            <ScoreRing score={78} size="sm" />
            <p className="text-xs leading-relaxed text-muted-light">
              Clean API boundaries and idempotency, with testing and failure handling as the main gaps.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-surface-900/40 p-4">
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Score breakdown</p>
          <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
            {TAKE_HOME_BARS.map((bar) => (
              <MiniBar key={bar.label} {...bar} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.07] bg-surface-900/40 p-3.5">
          <SeverityPill severity="high" />
          <p className="mt-2 text-xs font-medium text-white">Testing is the biggest interview risk</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-light">
            Add integration tests for concurrent updates and webhook retries.
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-surface-900/40 p-3.5">
          <SeverityPill severity="medium" />
          <p className="mt-2 text-xs font-medium text-white">Explain the tradeoffs you made</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-light">
            Document why you chose a single relational store and what changes at 10x traffic.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-accent/15 bg-accent/[0.05] px-3.5 py-3">
        <span className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">Follow-up</span>
        <p className="text-[11px] leading-relaxed text-muted-light">
          How would you prevent double charges if the payment webhook fires twice?
        </p>
      </div>
    </div>
  )
}
