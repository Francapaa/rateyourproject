'use client'

import { useState } from 'react'
import { NavIcon, PREVIEW_NAV, type PreviewView } from './preview/PreviewPrimitives'
import { PreviewOverview } from './preview/PreviewOverview'
import { PreviewTakeHome } from './preview/PreviewTakeHome'
import { PreviewSystemDesign } from './preview/PreviewSystemDesign'

function viewPath(view: PreviewView): string {
  if (view === 'overview') return 'dashboard'
  if (view === 'takehome') return 'take-homes/takehome-preview'
  return 'system-design/design-preview'
}

export function DashboardPreview() {
  const [view, setView] = useState<PreviewView>('overview')

  return (
    <div id="preview" className="relative mx-auto w-full scroll-mt-24">
      <div className="pointer-events-none absolute -inset-x-8 -top-8 h-32 rounded-full bg-accent/[0.07] blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0d0d0f] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.12]" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-2 rounded-md border border-white/[0.06] bg-black/30 px-3 py-1 text-[10px] text-muted sm:text-[11px]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3 w-3 shrink-0">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 018 0v3" />
            </svg>
            <span className="truncate">app.rateyourproject.com/{viewPath(view)}</span>
          </div>
          <div className="hidden items-center gap-1.5 text-[10px] uppercase tracking-wider text-muted sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Interactive
          </div>
        </div>

        <div className="grid md:grid-cols-[188px_minmax(0,1fr)]">
          <aside className="hidden flex-col border-r border-white/[0.06] p-3 md:flex">
            <div className="mb-5 flex items-center gap-2 px-2 pt-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 text-accent">
                <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5" />
              </svg>
              <span className="font-display text-xs font-medium tracking-tight text-white">RateYourProject</span>
            </div>
            <div className="flex flex-col gap-1">
              {PREVIEW_NAV.map((item) => {
                const active = view === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(item.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs font-medium transition-colors duration-300 ${
                      active ? 'bg-white/[0.07] text-white' : 'text-muted-light hover:bg-white/[0.035] hover:text-white'
                    }`}
                  >
                    <span className={active ? 'text-accent' : 'text-muted'}>
                      <NavIcon id={item.id} />
                    </span>
                    {item.label}
                  </button>
                )
              })}
            </div>
            <div className="mt-auto flex items-center gap-2 border-t border-white/[0.06] px-2 pt-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/[0.07] text-[9px] font-medium text-muted-light">A</span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium text-white">Alex Rivera</p>
                <p className="truncate text-[9px] text-muted">alex@example.com</p>
              </div>
            </div>
          </aside>

          <div className="min-w-0 p-4 md:p-6">
            <div className="mb-4 flex items-center gap-1.5 md:hidden">
              {PREVIEW_NAV.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  aria-pressed={view === item.id}
                  className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-300 ${
                    view === item.id ? 'bg-white/[0.08] text-white' : 'text-muted-light hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div key={view} role="region" aria-label="Interactive dashboard preview" className="animate-fade-in">
              {view === 'overview' && <PreviewOverview />}
              {view === 'takehome' && <PreviewTakeHome />}
              {view === 'system-design' && <PreviewSystemDesign />}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-3.5 w-3.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 4l5 5-5 5M20 9H9a5 5 0 000 10h3" />
        </svg>
        Interactive preview — click Overview, Take-homes, or System design to explore.
      </p>
    </div>
  )
}
