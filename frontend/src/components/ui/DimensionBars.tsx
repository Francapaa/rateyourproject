'use client'

import { useEffect, useState } from 'react'

export interface DimensionAxis {
  key: string
  label: string
}

interface DimensionBarsProps {
  dimensions: Record<string, number>
  axes: readonly DimensionAxis[]
}

export function DimensionBars({ dimensions, axes }: DimensionBarsProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <dl className="space-y-4">
      {axes.map((axis, index) => {
        const value = Math.max(0, Math.min(100, dimensions[axis.key] ?? 0))
        const delayClass = ['', '[transition-delay:60ms]', '[transition-delay:120ms]', '[transition-delay:180ms]', '[transition-delay:240ms]', '[transition-delay:300ms]'][index] ?? ''
        return (
          <div key={axis.key}>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <dt className="text-sm text-muted-light">{axis.label}</dt>
              <dd className="font-display text-sm font-semibold text-white">{value}</dd>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={`h-full rounded-full bg-gradient-to-r from-accent-dark to-accent transition-[width] duration-1000 ease-spring ${delayClass}`}
                style={{ width: mounted ? `${value}%` : '0%' }}
              />
            </div>
          </div>
        )
      })}
    </dl>
  )
}
