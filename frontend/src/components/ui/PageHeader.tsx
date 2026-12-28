import Link from 'next/link'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  description: string
  backHref?: string
  backLabel?: string
  action?: React.ReactNode
}

export function PageHeader({ eyebrow, title, description, backHref, backLabel = 'Back to dashboard', action }: PageHeaderProps) {
  return (
    <header className="animate-rise mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {backHref && (
          <Link
            href={backHref}
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-300 hover:text-accent focus-visible:outline-accent"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            {backLabel}
          </Link>
        )}
        {eyebrow && <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>}
        <h1 className="font-display text-4xl font-light tracking-tight text-white md:text-5xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-light">{description}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  )
}
