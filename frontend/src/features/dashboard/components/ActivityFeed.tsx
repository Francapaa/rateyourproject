import Link from 'next/link'
import { formatShortDate } from '@/lib/format-date'
import type { CareerActivity } from '../lib/career-summary'

interface ActivityFeedProps {
  items: CareerActivity[]
}

const KIND_META: Record<CareerActivity['kind'], { label: string; icon: React.ReactNode }> = {
  project: {
    label: 'Project',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
        <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
      </svg>
    ),
  },
  take_home: {
    label: 'Take-home',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path strokeLinecap="round" d="M14 3v5h5" />
      </svg>
    ),
  },
  system_design: {
    label: 'System design',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
        <rect x="3" y="4" width="7" height="5" rx="1.5" />
        <rect x="14" y="4" width="7" height="5" rx="1.5" />
        <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
        <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
      </svg>
    ),
  },
}

function verdictLabel(verdict: string): string {
  return verdict.replaceAll('_', ' ')
}

export function ActivityFeed({ items }: ActivityFeedProps) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/[0.09] px-6 py-12 text-center">
        <h3 className="font-display text-lg font-light text-white">No reviews yet</h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-light">
          Your project reviews, take-home feedback, and system design sessions will show up here.
        </p>
      </div>
    )
  }

  return (
    <ul className="divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-surface-900/40">
      {items.map((item) => {
        const meta = KIND_META[item.kind]
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              className="group flex items-center gap-4 px-4 py-4 transition-colors duration-300 hover:bg-white/[0.025]"
            >
              <span className="shrink-0 text-muted transition-colors duration-300 group-hover:text-accent-light">
                {meta.icon}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{item.title}</p>
                <p className="mt-0.5 text-xs capitalize text-muted">
                  {meta.label} · {item.verdict ? `${verdictLabel(item.verdict)} · ` : ''}
                  {formatShortDate(item.createdAt)}
                </p>
              </div>
              <span className="font-display text-xl font-light text-white">{item.score}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
