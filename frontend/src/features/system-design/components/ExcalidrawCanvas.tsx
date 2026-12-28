'use client'

import '@excalidraw/excalidraw/index.css'
import dynamic from 'next/dynamic'
import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'

const Excalidraw = dynamic(async () => (await import('@excalidraw/excalidraw')).Excalidraw, {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-[#121212] text-sm text-muted-light">
      Loading canvas…
    </div>
  ),
})

interface ExcalidrawCanvasProps {
  onChange?: (elements: readonly ExcalidrawElement[]) => void
  initialElements?: ExcalidrawElement[]
  readOnly?: boolean
  heightClass?: string
}

export function ExcalidrawCanvas({ onChange, initialElements, readOnly = false, heightClass = 'h-[640px]' }: ExcalidrawCanvasProps) {
  return (
    <div className={`w-full overflow-hidden ${heightClass}`}>
      <Excalidraw
        theme="dark"
        viewModeEnabled={readOnly}
        onChange={(elements) => onChange?.(elements)}
        initialData={{
          elements: initialElements ?? [],
          appState: {
            theme: 'dark',
            viewModeEnabled: readOnly,
          },
        }}
        UIOptions={{
          welcomeScreen: false,
          canvasActions: {
            loadScene: false,
            saveToActiveFile: false,
          },
        }}
      />
    </div>
  )
}
