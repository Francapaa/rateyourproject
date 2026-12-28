import Link from 'next/link'
import { DashboardPreview } from './DashboardPreview'
import { InteractiveParticles } from './InteractiveParticles'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-950 pt-28 pb-20 md:pt-36 md:pb-24">
      <InteractiveParticles />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface-950 via-transparent to-surface-950" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[520px] bg-accent/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="animate-rise inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-xs text-accent font-body tracking-wider uppercase">
            Interview prep, end to end
          </span>
        </div>

        <h1 className="animate-rise font-display font-extralight text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight text-balance [animation-delay:70ms]">
          From practice to your{' '}
          <span className="text-accent relative">
            next dev role
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-accent/30" />
          </span>
        </h1>

        <p className="animate-rise mt-6 md:mt-8 text-base md:text-lg text-muted max-w-2xl mx-auto leading-relaxed [animation-delay:140ms]">
          RateYourProject reviews your projects, take-home assignments, and system design diagrams
          the way real interviewers do. Get hireability scores, tech-lead feedback, and a clear
          readiness plan for your target role and seniority.
        </p>

        <div className="animate-rise mt-9 flex flex-col sm:flex-row gap-4 justify-center [animation-delay:210ms]">
          <Link
            href="/login"
            className="group relative px-8 py-4 bg-accent text-surface-950 font-body font-medium text-sm tracking-wide rounded-lg overflow-hidden transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow"
          >
            <span className="relative z-10">Start for free</span>
          </Link>

          <Link
            href="#how-it-works"
            className="px-8 py-4 border border-surface-600 text-muted-light font-body font-medium text-sm tracking-wide rounded-lg transition-all duration-300 hover:border-accent/40 hover:text-accent"
          >
            How it works
          </Link>
        </div>
      </div>

      <div className="animate-rise relative z-10 max-w-6xl mx-auto px-4 sm:px-6 mt-14 md:mt-20 [animation-delay:280ms]">
        <DashboardPreview />
      </div>
    </section>
  )
}
