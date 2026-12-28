import { ScoreRing } from '@/components/ui/ScoreRing'

const QUICK_CARDS = [
  { label: 'Evaluate a project', count: '1 / 2', icon: 'M12 22V12m0 0 10-3.5M12 12 2 8.5M12 2l10 6.5v7L12 22 2 15.5v-7z' },
  { label: 'Review a take-home', count: '1 / 2', icon: 'M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5' },
  { label: 'Practice system design', count: '1 / 2', icon: 'M3 4h7v5H3zM14 4h7v5h-7zM8.5 15h7v5h-7zM6.5 9v3h11V9M12 12v3' },
]

const RECENT_REVIEWS = [
  ['URL shortener', 'System design · Strong hire', '86'],
  ['Orders API take-home', 'Take-home · Hire', '78'],
  ['Orders API platform', 'Project · Dec 22', '84'],
]

export function PreviewOverview() {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">Career cockpit</p>
          <h3 className="mt-1 font-display text-2xl font-light tracking-tight text-white md:text-3xl">Welcome back, Alex</h3>
        </div>
        <p className="hidden text-xs text-muted-light sm:block">
          Backend <span className="mx-1.5 text-muted">/</span> Senior
        </p>
      </div>

      <div className="rounded-2xl border border-white/[0.07] bg-surface-900/40 p-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <ScoreRing score={84} size="md" caption="Ready" />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Interview readiness</p>
              <p className="mt-1 max-w-[180px] text-xs leading-relaxed text-muted-light">
                Reviews, profile and practice coverage across all three tracks.
              </p>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-4 sm:gap-6">
            {[
              ['Avg', '82'],
              ['Best', '86'],
              ['Reviews', '3/6'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-[10px] uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1 font-display text-2xl font-light text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {QUICK_CARDS.map((item) => (
          <div key={item.label} className="rounded-xl border border-white/[0.07] bg-surface-900/40 p-3.5">
            <div className="flex items-center justify-between">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 text-muted">
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              <span className="text-[10px] text-muted">{item.count}</span>
            </div>
            <p className="mt-3 text-xs font-medium leading-snug text-white">{item.label}</p>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.07] bg-surface-900/40">
        {RECENT_REVIEWS.map(([title, meta, score]) => (
          <li key={title} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-white">{title}</p>
              <p className="mt-0.5 text-[10px] text-muted">{meta}</p>
            </div>
            <span className="font-display text-lg font-light text-white">{score}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
