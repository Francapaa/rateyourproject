import type { ExcalidrawElement } from '@excalidraw/excalidraw/element/types'
import type { SystemDesignScene } from '../types/system-design.types'

export function extractSceneElements(scene: SystemDesignScene | undefined): ExcalidrawElement[] {
  const elements = scene?.elements
  if (!Array.isArray(elements)) return []
  return elements.filter((element): element is ExcalidrawElement => {
    if (typeof element !== 'object' || element === null) return false
    return typeof (element as { type?: unknown }).type === 'string'
  })
}
