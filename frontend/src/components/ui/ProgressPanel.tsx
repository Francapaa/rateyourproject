interface ProgressPanelProps {
  progress: number
  message: string
  title?: string
}

export function ProgressPanel({ progress, message, title = 'Working on your review' }: ProgressPanelProps) {
  const clamped = Math.max(0, Math.min(100, progress))
  return (
    <div role="status" aria-live="polite" className="animate-scale-in rounded-2xl border border-white/[0.08] bg-surface-900/80 p-5 shadow-card backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white">{title}</p>
          <p className="mt-1 truncate text-xs text-muted-light">{message}</p>
        </div>
        <span className="font-display text-lg font-bold text-accent">{clamped}%</span>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-dark via-accent to-accent-light transition-[width] duration-700 ease-spring"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
