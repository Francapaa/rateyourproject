import { ScoreRing } from '@/components/ui/ScoreRing'
import { DESIGN_BARS, MiniBar, SeverityPill } from './PreviewPrimitives'

const DIAGRAM_NODES = [
  { x: 12, y: 64, w: 88, h: 42, label: 'Client' },
  { x: 142, y: 64, w: 118, h: 42, label: 'API Gateway' },
  { x: 312, y: 16, w: 96, h: 38, label: 'Cache' },
  { x: 312, y: 66, w: 96, h: 38, label: 'Postgres' },
  { x: 312, y: 116, w: 132, h: 38, label: 'Analytics Queue' },
]

export function PreviewSystemDesign() {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300">Strong hire</span>
          <span className="text-[10px] text-muted">System design review · URL shortener</span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-light tracking-tight text-white md:text-3xl">URL shortener</h3>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="rounded-2xl border border-white/[0.07] bg-surface-900/40 p-4">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Submitted diagram</p>
          <svg viewBox="0 0 540 170" role="img" aria-label="URL shortener architecture diagram" className="h-auto w-full">
            <defs>
              <marker id="preview-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#8a8a9a" />
              </marker>
            </defs>
            {DIAGRAM_NODES.map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
                <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 4} textAnchor="middle" fontSize="11" fill="#e8e8ec">
                  {node.label}
                </text>
              </g>
            ))}
            <line x1="100" y1="85" x2="142" y2="85" stroke="#8a8a9a" strokeWidth="1.5" markerEnd="url(#preview-arrow)" />
            <path d="M260 76 C 286 76, 286 35, 312 35" fill="none" stroke="#8a8a9a" strokeWidth="1.5" markerEnd="url(#preview-arrow)" />
            <line x1="260" y1="85" x2="312" y2="85" stroke="#8a8a9a" strokeWidth="1.5" markerEnd="url(#preview-arrow)" />
            <line x1="260" y1="94" x2="312" y2="135" stroke="#8a8a9a" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#preview-arrow)" />
          </svg>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-surface-900/40 p-4">
          <div className="mb-3 flex items-center gap-3">
            <ScoreRing score={86} size="sm" />
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">Overall</p>
              <p className="text-xs text-muted-light">Read/write split and caching are strong.</p>
            </div>
          </div>
          <div className="space-y-2.5">
            {DESIGN_BARS.map((bar) => (
              <MiniBar key={bar.label} {...bar} />
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.07] bg-surface-900/40 p-3.5">
          <SeverityPill severity="high" />
          <p className="mt-2 text-xs font-medium text-white">Show how short codes stay unique</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-light">
            Add a code generator and note how collisions are handled.
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-surface-900/40 p-3.5">
          <SeverityPill severity="medium" />
          <p className="mt-2 text-xs font-medium text-white">Add cache failure behavior</p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-light">
            Note stampede protection and what happens when the cache goes down.
          </p>
        </div>
      </div>
    </div>
  )
}
