'use client'

import { useRef, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import { ProgressPanel } from '@/components/ui/ProgressPanel'
import { ExcalidrawCanvas } from './ExcalidrawCanvas'
import { useSystemDesignEvaluation } from '../hooks/use-system-design-evaluation'
import { DESIGN_PROMPTS } from '../constants/system-design.constants'

interface SystemDesignWorkspaceProps {
  role: string
  seniority: string
}

export function SystemDesignWorkspace({ role, seniority }: SystemDesignWorkspaceProps) {
  const router = useRouter()
  const elementsRef = useRef<readonly ExcalidrawElement[]>([])
  const { progress, message, error: evaluationError, isLoading, submit } = useSystemDesignEvaluation()
  const [title, setTitle] = useState('')
  const [brief, setBrief] = useState('')
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)

  function applyPrompt(prompt: (typeof DESIGN_PROMPTS)[number]) {
    setSelectedPrompt(prompt.id)
    setBrief(prompt.brief)
    if (!title.trim()) setTitle(prompt.title)
    setFormError(null)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (brief.trim().length < 10) {
      setFormError('Add a system design prompt or pick one of the presets.')
      return
    }
    const elements = elementsRef.current.filter((element) => !element.isDeleted)
    if (elements.length === 0) {
      setFormError('Draw at least one component, note, or connection on the canvas.')
      return
    }
    setFormError(null)
    const result = await submit({ title: title.trim(), brief: brief.trim(), elements })
    if (result) router.push(`/system-design/${result.id}`)
  }

  const shownError = formError ?? evaluationError

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Step 01</p>
          <h2 className="mt-1.5 font-display text-lg font-semibold text-white">Pick a prompt</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {DESIGN_PROMPTS.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                disabled={isLoading}
                aria-pressed={selectedPrompt === prompt.id}
                onClick={() => applyPrompt(prompt)}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-3 py-2.5 text-left text-xs font-semibold text-muted-light transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:border-accent/30 hover:text-white aria-pressed:border-accent/50 aria-pressed:bg-accent/10 aria-pressed:text-accent-light disabled:opacity-50"
              >
                {prompt.title}
              </button>
            ))}
          </div>
        </section>

        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl [animation-delay:70ms]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Step 02</p>
          <h2 className="mt-1.5 font-display text-lg font-semibold text-white">The brief</h2>
          <label htmlFor="design-title" className="mt-4 mb-2 block text-sm font-medium text-muted-light">
            Title <span className="text-muted">(optional)</span>
          </label>
          <input
            id="design-title"
            type="text"
            value={title}
            disabled={isLoading}
            maxLength={120}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. Ticketmaster system design"
            className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 text-sm text-white placeholder:text-muted transition-colors duration-300 focus:border-accent/50 focus-visible:outline-none disabled:opacity-50"
          />
          <label htmlFor="design-brief" className="mt-4 mb-2 block text-sm font-medium text-muted-light">
            Prompt or requirements
          </label>
          <textarea
            id="design-brief"
            value={brief}
            disabled={isLoading}
            rows={7}
            onChange={(event) => {
              setBrief(event.target.value)
              setSelectedPrompt(null)
              setFormError(null)
            }}
            placeholder="Describe what you need to design, the scale, and the key requirements…"
            className="w-full resize-y rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-muted transition-colors duration-300 focus:border-accent/50 focus-visible:outline-none disabled:opacity-50"
          />
        </section>

        <section className="animate-rise rounded-3xl border border-white/[0.08] bg-surface-900/60 p-5 shadow-card backdrop-blur-xl [animation-delay:140ms]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Step 03</p>
          <h2 className="mt-1.5 font-display text-lg font-semibold text-white">Submit for review</h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-light">
            Draw components as shapes, label them, and connect them with arrows. The reviewer only sees what is on the canvas.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-muted-light">
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{role.replace('-', ' ')}</span>
            <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 capitalize">{seniority.replace('-', ' ')}</span>
          </div>
          {shownError && !isLoading && (
            <p role="alert" className="animate-fade-in mt-4 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] px-3 py-2.5 text-sm text-rose-300">
              {shownError}
            </p>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-surface-950 transition-all duration-300 ease-spring hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-glow focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isLoading ? 'Evaluating…' : 'Evaluate design'}
          </button>
          <p className="mt-3 text-center text-[11px] text-muted">Up to 2 system design reviews per account.</p>
        </section>
      </aside>

      <section className="animate-rise relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-900/60 shadow-card backdrop-blur-xl [animation-delay:100ms]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
          <div>
            <h2 className="font-display text-sm font-semibold text-white">Architecture canvas</h2>
            <p className="text-xs text-muted-light">Use shapes for services and arrows for data flow.</p>
          </div>
          <span className="hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-muted-light sm:inline-flex">
            Excalidraw
          </span>
        </div>
        <ExcalidrawCanvas
          heightClass="h-[660px]"
          onChange={(elements) => {
            elementsRef.current = elements
          }}
        />
        {isLoading && (
          <div className="absolute inset-x-0 bottom-0 top-[61px] z-10 flex items-center justify-center bg-surface-950/70 p-6 backdrop-blur-md">
            <div className="w-full max-w-md">
              <ProgressPanel progress={progress} message={message} title="Running the system design interview" />
            </div>
          </div>
        )}
      </section>
    </form>
  )
}
