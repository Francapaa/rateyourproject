export interface FeedbackItem {
  severity: string
  title: string
  detail: string
  suggestion: string
}

interface FeedbackCardsProps {
  items: FeedbackItem[]
}

const SEVERITY_STYLES: Record<string, string> = {
  high: 'border-rose-400/30 bg-rose-400/10 text-rose-300',
  medium: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  low: 'border-sky-400/30 bg-sky-400/10 text-sky-300',
}

const DELAY_CLASSES = ['', '[animation-delay:60ms]', '[animation-delay:120ms]', '[animation-delay:180ms]', '[animation-delay:240ms]', '[animation-delay:300ms]']

export function FeedbackCards({ items }: FeedbackCardsProps) {
  if (items.length === 0) return null

  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li
          key={`${item.title}-${index}`}
          className={`animate-rise rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-colors duration-300 hover:border-white/[0.12] hover:bg-white/[0.04] ${DELAY_CLASSES[index] ?? ''}`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${SEVERITY_STYLES[item.severity] ?? SEVERITY_STYLES.medium}`}>
              {item.severity}
            </span>
            <h4 className="text-sm font-semibold text-white">{item.title}</h4>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted-light">{item.detail}</p>
          {item.suggestion && (
            <p className="mt-2.5 rounded-xl border border-accent/15 bg-accent/[0.06] px-3 py-2 text-sm leading-relaxed text-accent-light">
              {item.suggestion}
            </p>
          )}
        </li>
      ))}
    </ol>
  )
}
