interface VerdictBadgeProps {
  verdict: string
}

const VERDICTS: Record<string, { label: string; className: string }> = {
  strong_hire: { label: 'Strong hire', className: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' },
  hire: { label: 'Hire', className: 'border-accent/30 bg-accent/10 text-accent-light' },
  borderline: { label: 'Borderline', className: 'border-amber-400/30 bg-amber-400/10 text-amber-300' },
  no_hire: { label: 'Needs work', className: 'border-rose-400/30 bg-rose-400/10 text-rose-300' },
}

export function VerdictBadge({ verdict }: VerdictBadgeProps) {
  const meta = VERDICTS[verdict] ?? { label: verdict.replaceAll('_', ' '), className: 'border-white/10 bg-white/5 text-muted-light' }
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${meta.className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  )
}
