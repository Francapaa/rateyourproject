'use client'

import { useEffect, useState } from 'react'
import { AnimatedNumber } from './AnimatedNumber'

interface ScoreRingProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  caption?: string
}

const sizeMap = {
  sm: { box: 'w-12 h-12', radius: 20, stroke: 6, text: 'text-xs' },
  md: { box: 'w-20 h-20', radius: 34, stroke: 8, text: 'text-lg' },
  lg: { box: 'w-32 h-32', radius: 54, stroke: 9, text: 'text-3xl' },
}

export function ScoreRing({ score, size = 'md', caption = 'Score' }: ScoreRingProps) {
  const [progress, setProgress] = useState(0)
  const dimensions = sizeMap[size]
  const normalized = Math.max(0, Math.min(100, score))
  const radius = dimensions.radius
  const circumference = 2 * Math.PI * radius
  const center = 64

  useEffect(() => {
    const frame = requestAnimationFrame(() => setProgress(normalized))
    return () => cancelAnimationFrame(frame)
  }, [normalized])

  return (
    <div className={`relative ${dimensions.box} shrink-0`}>
      <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
        <circle cx={center} cy={center} r={radius} fill="none" stroke="currentColor" strokeWidth={dimensions.stroke} className="text-white/[0.07]" />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={dimensions.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (progress / 100) * circumference}
          className="text-accent transition-[stroke-dashoffset] duration-1000 ease-spring"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <AnimatedNumber value={normalized} className={`font-display font-light text-white ${dimensions.text}`} />
        {size !== 'sm' && <span className="text-[9px] uppercase tracking-[0.18em] text-muted">{caption}</span>}
      </div>
    </div>
  )
}
