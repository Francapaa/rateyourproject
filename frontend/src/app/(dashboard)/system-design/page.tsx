import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/PageHeader'
import { SYSTEM_DESIGN_LIMIT, SystemDesignList, getSystemDesigns } from '@/features/system-design'

export const metadata: Metadata = {
  title: 'System design',
  description: 'Practice system design interviews with Excalidraw and get staff-engineer feedback.',
  robots: { index: false, follow: false },
}

const newButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow focus-visible:outline-white'

export default async function SystemDesignPage() {
  const designs = await getSystemDesigns()
  const atLimit = designs.length >= SYSTEM_DESIGN_LIMIT

  return (
    <div>
      <PageHeader
        eyebrow="System design practice"
        title="System design"
        description="Sketch architecture in Excalidraw, submit the diagram with a design brief, and get interviewer-style feedback on what is strong and what is missing."
        action={
          !atLimit ? (
            <Link href="/system-design/new" className={newButtonClass}>
              New design
            </Link>
          ) : undefined
        }
      />

      <div className="animate-rise mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-surface-900/50 px-4 py-3 text-sm [animation-delay:60ms]">
        <span className="text-muted-light">
          <span className="font-semibold text-white">{designs.length}</span> of {SYSTEM_DESIGN_LIMIT} system design slots used
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: SYSTEM_DESIGN_LIMIT }).map((_, index) => (
            <span
              key={index}
              className={`h-1.5 w-10 rounded-full transition-colors duration-500 ${index < designs.length ? 'bg-accent' : 'bg-white/[0.08]'}`}
            />
          ))}
        </div>
      </div>

      {atLimit && (
        <div className="animate-rise mb-6 rounded-3xl border border-amber-400/20 bg-amber-400/[0.06] px-5 py-4 text-sm leading-relaxed text-amber-200/90 [animation-delay:100ms]">
          You have reached the limit of {SYSTEM_DESIGN_LIMIT} system design reviews. Review your diagrams and the interviewer feedback before your next interview.
        </div>
      )}

      {designs.length > 0 ? (
        <SystemDesignList items={designs} />
      ) : (
        <div className="animate-rise rounded-3xl border border-dashed border-white/[0.1] bg-white/[0.015] px-6 py-16 text-center [animation-delay:140ms]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
              <rect x="3" y="4" width="7" height="5" rx="1.5" />
              <rect x="14" y="4" width="7" height="5" rx="1.5" />
              <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
              <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
            </svg>
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-white">No system designs yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-light">
            Pick a prompt like a URL shortener or real-time chat, draw your architecture, and get feedback on scalability, reliability, and tradeoffs.
          </p>
          <Link href="/system-design/new" className={`mt-5 ${newButtonClass}`}>
            Start a design
          </Link>
        </div>
      )}
    </div>
  )
}
