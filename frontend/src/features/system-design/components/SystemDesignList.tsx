import Link from 'next/link'
import { ScoreRing } from '@/components/ui/ScoreRing'
import { VerdictBadge } from '@/components/ui/VerdictBadge'
import { formatShortDate } from '@/lib/format-date'
import type { SystemDesignEvaluation } from '../types/system-design.types'

interface SystemDesignListProps {
  items: SystemDesignEvaluation[]
}

const DELAY_CLASSES = ['', '[animation-delay:70ms]', '[animation-delay:140ms]']

export function SystemDesignList({ items }: SystemDesignListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item, index) => (
        <Link
          key={item.id}
          href={`/system-design/${item.id}`}
          className={`group animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl transition-all duration-500 ease-spring hover:-translate-y-0.5 hover:border-white/[0.14] hover:shadow-card-hover ${DELAY_CLASSES[index] ?? ''}`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <VerdictBadge verdict={item.verdict} />
              <h3 className="mt-3 truncate font-display text-lg font-semibold text-white transition-colors duration-300 group-hover:text-accent-light">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-muted-light">{formatShortDate(item.created_at)}</p>
            </div>
            <ScoreRing score={item.score} size="sm" />
          </div>
          <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-muted-light">{item.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-muted">
            <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 capitalize">{item.role.replace('-', ' ')}</span>
            <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 capitalize">{item.seniority.replace('-', ' ')}</span>
          </div>
        </Link>
      ))}
    </div>
  )
}
