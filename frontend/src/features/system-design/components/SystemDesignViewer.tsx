'use client'

import { ExcalidrawCanvas } from './ExcalidrawCanvas'
import { extractSceneElements } from '../lib/scene'
import type { SystemDesignScene } from '../types/system-design.types'

interface SystemDesignViewerProps {
  scene?: SystemDesignScene
}

export function SystemDesignViewer({ scene }: SystemDesignViewerProps) {
  const elements = extractSceneElements(scene)

  return (
    <section className="animate-rise overflow-hidden rounded-3xl border border-white/[0.08] bg-surface-900/60 shadow-card [animation-delay:120ms]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
        <div>
          <h2 className="font-display text-sm font-semibold text-white">Submitted diagram</h2>
          <p className="text-xs text-muted-light">{elements.length} elements — read-only view</p>
        </div>
      </div>
      {elements.length > 0 ? (
        <ExcalidrawCanvas initialElements={elements} readOnly heightClass="h-[480px]" />
      ) : (
        <p className="px-5 py-10 text-center text-sm text-muted-light">This design has no saved diagram elements.</p>
      )}
    </section>
  )
}
