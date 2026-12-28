import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui/PageHeader'
import { TAKE_HOME_LIMIT, TakeHomeList, getTakeHomes } from '@/features/take-homes'

export const metadata: Metadata = {
  title: 'Take-homes',
  description: 'Get your take-home assignments reviewed like a tech lead.',
  robots: { index: false, follow: false },
}

const newButtonClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow focus-visible:outline-white'

export default async function TakeHomesPage() {
  const takeHomes = await getTakeHomes()
  const atLimit = takeHomes.length >= TAKE_HOME_LIMIT

  return (
    <div>
      <PageHeader
        eyebrow="Take-home reviews"
        title="Take-homes"
        description="Upload the assignment and your solution. A tech lead reviews your work and gives you the feedback an interviewer would keep to themselves."
        action={
          !atLimit ? (
            <Link href="/take-homes/new" className={newButtonClass}>
              New review
            </Link>
          ) : undefined
        }
      />

      <div className="animate-rise mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-surface-900/50 px-4 py-3 text-sm [animation-delay:60ms]">
        <span className="text-muted-light">
          <span className="font-semibold text-white">{takeHomes.length}</span> of {TAKE_HOME_LIMIT} take-home review slots used
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {Array.from({ length: TAKE_HOME_LIMIT }).map((_, index) => (
            <span
              key={index}
              className={`h-1.5 w-10 rounded-full transition-colors duration-500 ${index < takeHomes.length ? 'bg-accent' : 'bg-white/[0.08]'}`}
            />
          ))}
        </div>
      </div>

      {atLimit && (
        <div className="animate-rise mb-6 rounded-3xl border border-amber-400/20 bg-amber-400/[0.06] px-5 py-4 text-sm leading-relaxed text-amber-200/90 [animation-delay:100ms]">
          You have reached the limit of {TAKE_HOME_LIMIT} take-home reviews. Revisit your feedback and follow-up questions before the next assignment.
        </div>
      )}

      {takeHomes.length > 0 ? (
        <TakeHomeList items={takeHomes} />
      ) : (
        <div className="animate-rise rounded-3xl border border-dashed border-white/[0.1] bg-white/[0.015] px-6 py-16 text-center [animation-delay:140ms]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] text-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
              <path strokeLinecap="round" d="M14 3v5h5M9 13h6M9 17h4" />
            </svg>
          </div>
          <h2 className="mt-4 font-display text-lg font-semibold text-white">No take-homes reviewed yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-light">
            Got a take-home from a company? Upload the brief and your solution to see strengths, gaps, and follow-up questions.
          </p>
          <Link href="/take-homes/new" className={`mt-5 ${newButtonClass}`}>
            Review a take-home
          </Link>
        </div>
      )}
    </div>
  )
}
