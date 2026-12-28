import Link from 'next/link'
import type { CareerSummary } from '../lib/career-summary'

interface QuickActionsProps {
  summary: CareerSummary
}

const ACTIONS = [
  {
    key: 'projects' as const,
    title: 'Evaluate a project',
    description: 'Score a GitHub repo or ZIP across six hireability dimensions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
        <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
      </svg>
    ),
  },
  {
    key: 'takeHomes' as const,
    title: 'Review a take-home',
    description: 'Get tech-lead feedback on a brief and your solution.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path strokeLinecap="round" d="M14 3v5h5" />
      </svg>
    ),
  },
  {
    key: 'designs' as const,
    title: 'Practice system design',
    description: 'Sketch an architecture in Excalidraw and get interviewer feedback.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-5 w-5">
        <rect x="3" y="4" width="7" height="5" rx="1.5" />
        <rect x="14" y="4" width="7" height="5" rx="1.5" />
        <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
        <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
      </svg>
    ),
  },
]

function actionHref(key: 'projects' | 'takeHomes' | 'designs', used: number, limit: number): string {
  const atLimit = used >= limit
  if (key === 'projects') return '/projects'
  if (key === 'takeHomes') return atLimit ? '/take-homes' : '/take-homes/new'
  return atLimit ? '/system-design' : '/system-design/new'
}

export function QuickActions({ summary }: QuickActionsProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {ACTIONS.map((action) => {
        const used = summary.counts[action.key]
        const limit = summary.limits[action.key]
        const atLimit = used >= limit
        return (
          <Link
            key={action.key}
            href={actionHref(action.key, used, limit)}
            className="group flex flex-col rounded-2xl border border-white/[0.07] bg-surface-900/40 p-5 transition-colors duration-300 hover:border-white/[0.14] hover:bg-surface-900/70"
          >
            <div className="flex items-center justify-between">
              <span className="text-muted transition-colors duration-300 group-hover:text-accent">{action.icon}</span>
              <span className="text-[11px] text-muted">{used} / {limit}</span>
            </div>
            <h3 className="mt-5 font-display text-xl font-light tracking-tight text-white">{action.title}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-light">{action.description}</p>
            <div className="mt-5 flex items-center justify-between">
              <div className="flex w-16 items-center gap-1.5" aria-hidden="true">
                {Array.from({ length: limit }).map((_, dot) => (
                  <span
                    key={dot}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${dot < used ? 'bg-accent' : 'bg-white/[0.09]'}`}
                  />
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-light transition-colors duration-300 group-hover:text-white">
                {atLimit ? 'View' : 'Start'}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5 transition-transform duration-300 ease-spring group-hover:translate-x-0.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
        )
      })}
    </section>
  )
}
