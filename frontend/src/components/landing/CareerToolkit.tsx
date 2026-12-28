import Link from 'next/link'

const TOOLS = [
  {
    title: 'Project reviews',
    description: 'Paste a public GitHub repo or upload a ZIP. Get a six-dimension hireability score, a shareable scorecard, and concrete improvements.',
    points: ['Architecture & code quality', 'Testing, docs & product idea', 'Shareable PNG scorecard'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
        <path d="M12 22V12m0 0 10-3.5M12 12 2 8.5" />
      </svg>
    ),
  },
  {
    title: 'Take-home reviews',
    description: 'Upload the assignment brief and your solution. A tech lead reviews it for strengths, gaps, and the questions an interviewer will ask next.',
    points: ['Assignment .md + solution', 'Markdown, ZIP, or GitHub', 'Prioritized feedback & next steps'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path strokeLinecap="round" d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    ),
  },
  {
    title: 'System design',
    description: 'Sketch the architecture in Excalidraw against a real interview prompt. Get staff-engineer feedback on scale, reliability, and tradeoffs.',
    points: ['Built-in Excalidraw canvas', 'Prompt presets or your own brief', 'Covered gaps & follow-up questions'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
        <rect x="3" y="4" width="7" height="5" rx="1.5" />
        <rect x="14" y="4" width="7" height="5" rx="1.5" />
        <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
        <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
      </svg>
    ),
  },
]

export function CareerToolkit() {
  return (
    <section id="toolkit" className="relative py-24 md:py-32 bg-surface-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <span className="text-xs text-accent font-body tracking-[0.2em] uppercase">Career kit</span>
          <h2 className="mt-4 font-display font-light text-3xl md:text-4xl lg:text-5xl tracking-tight text-balance">
            Everything interviewers test.
          </h2>
          <p className="mt-4 text-muted max-w-2xl mx-auto leading-relaxed">
            One workspace for the three signals that decide offers: your projects, your take-homes, and your system design thinking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOOLS.map((tool) => (
            <article
              key={tool.title}
              className="group relative flex flex-col rounded-2xl border border-surface-700/50 bg-surface-900 p-8 transition-all duration-500 ease-spring hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-surface-700/70 bg-surface-800 text-accent transition-all duration-500 ease-spring group-hover:scale-105 group-hover:border-accent/30 group-hover:bg-accent/10">
                {tool.icon}
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{tool.title}</h3>
              <p className="text-muted-light text-sm leading-relaxed mb-6">{tool.description}</p>
              <ul className="mt-auto space-y-2.5">
                {tool.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm text-muted-light">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          All three tracks feed one <span className="text-accent-light">interview readiness score</span> in your dashboard.{' '}
          <Link href="/blog" className="text-white underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/50">
            Read the career blog
          </Link>
        </p>
      </div>
    </section>
  )
}
