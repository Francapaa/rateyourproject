'use client'

import { useEffect, useState } from 'react'

interface AnimatedNumberProps {
  value: number
  suffix?: string
  className?: string
}

export function AnimatedNumber({ value, suffix = '', className = '' }: AnimatedNumberProps) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }

    let frame = 0
    const start = performance.now()
    const duration = 700
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return (
    <span className={className}>
      {Math.round(display)}
      {suffix}
    </span>
  )
}
