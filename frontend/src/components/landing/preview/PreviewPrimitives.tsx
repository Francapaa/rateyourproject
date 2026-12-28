export type PreviewView = 'overview' | 'takehome' | 'system-design'

export const PREVIEW_NAV: { id: PreviewView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'takehome', label: 'Take-homes' },
  { id: 'system-design', label: 'System design' },
]

export const TAKE_HOME_BARS = [
  { label: 'Problem understanding', value: 86, width: 'w-[86%]' },
  { label: 'Solution quality', value: 80, width: 'w-[80%]' },
  { label: 'Code quality', value: 78, width: 'w-[78%]' },
  { label: 'Testing', value: 62, width: 'w-[62%]' },
  { label: 'Communication', value: 84, width: 'w-[84%]' },
  { label: 'Tradeoffs', value: 76, width: 'w-[76%]' },
]

export const DESIGN_BARS = [
  { label: 'Requirements', value: 88, width: 'w-[88%]' },
  { label: 'Scalability', value: 84, width: 'w-[84%]' },
  { label: 'Reliability', value: 82, width: 'w-[82%]' },
  { label: 'Data modeling', value: 86, width: 'w-[86%]' },
  { label: 'Tradeoffs', value: 90, width: 'w-[90%]' },
  { label: 'Communication', value: 84, width: 'w-[84%]' },
]

export function NavIcon({ id }: { id: PreviewView }) {
  if (id === 'overview') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    )
  }
  if (id === 'takehome') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
        <path strokeLinecap="round" d="M14 3v5h5M9 13h6M9 17h4" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-4 w-4">
      <rect x="3" y="4" width="7" height="5" rx="1.5" />
      <rect x="14" y="4" width="7" height="5" rx="1.5" />
      <rect x="8.5" y="15" width="7" height="5" rx="1.5" />
      <path strokeLinecap="round" d="M6.5 9v3h11V9M12 12v3" />
    </svg>
  )
}

export function MiniBar({ label, value, width }: { label: string; value: number; width: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[10px]">
        <span className="text-muted-light">{label}</span>
        <span className="font-medium text-white">{value}</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-white/[0.07]">
        <div className={`h-full rounded-full bg-accent ${width}`} />
      </div>
    </div>
  )
}

export function SeverityPill({ severity }: { severity: 'high' | 'medium' | 'low' }) {
  const styles = {
    high: 'border-rose-400/25 bg-rose-400/10 text-rose-300',
    medium: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
    low: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
  }
  return (
    <span className={`rounded-full border px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider ${styles[severity]}`}>
      {severity}
    </span>
  )
}
