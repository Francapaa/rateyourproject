import { STEPS } from '@/const/steps'
import { JsonLd } from '@/components/seo/JsonLd'

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to prepare for developer interviews with RateYourProject',
  description:
    'Four steps to evaluate your projects, review take-homes, practice system design, and track your interview readiness.',
  step: STEPS.map((step) => ({
    '@type': 'HowToStep',
    name: step.title,
    text: step.description,
  })),
}

const stepIcons = [
  <svg key="profile" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 4-7 8-7s8 3 8 7" strokeLinecap="round" />
  </svg>,
  <svg key="project" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
    <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
  </svg>,
  <svg key="takehome" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
    <path strokeLinecap="round" d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>,
  <svg key="design" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
    <rect x="3" y="4" width="7" height="5" rx="1.5" />
    <rect x="14" y="4" width="7" height="5" rx="1.5" />
    <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
    <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
  </svg>,
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-surface-950">
      <JsonLd data={howToSchema} />
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs text-accent font-body tracking-[0.2em] uppercase">
            Process
          </span>
          <h2 className="mt-4 font-display font-light text-3xl md:text-4xl lg:text-5xl tracking-tight text-balance">
            Four steps. One career kit.
          </h2>
          <p className="mt-4 text-muted max-w-2xl mx-auto leading-relaxed">
            Everything you need to practice the interviews that decide offers — and track your
            readiness in one dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <div
              key={step.number}
              className="group relative p-7 rounded-2xl bg-surface-900 border border-surface-700/50 transition-all duration-500 ease-spring hover:-translate-y-1 hover:border-accent/30 hover:bg-surface-800/80"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="text-accent/60 group-hover:text-accent transition-colors duration-300">
                  {stepIcons[i]}
                </div>
                <span className="font-display font-light text-4xl text-surface-700 group-hover:text-accent/20 transition-colors duration-300">
                  {step.number}
                </span>
              </div>

              <h3 className="font-display font-light text-xl tracking-tight mb-3">
                {step.title}
              </h3>
              <p className="text-muted-light text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
