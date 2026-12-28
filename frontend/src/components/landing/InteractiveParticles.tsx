'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  baseX: number
  baseY: number
  depth: number
  size: number
  alpha: number
  phase: number
}

function createParticles(width: number, height: number): Particle[] {
  const spacing = 68
  const columns = Math.ceil(width / spacing) + 2
  const rows = Math.ceil(height / spacing) + 2
  const particles: Particle[] = []

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const seed = (row * 31 + column * 17) % 11
      particles.push({
        baseX: (column - 1) * spacing + spacing / 2 + ((seed % 3) - 1) * 10,
        baseY: (row - 1) * spacing + spacing / 2 + ((seed % 5) - 2) * 8,
        depth: 0.45 + ((row * 7 + column * 13) % 9) / 10,
        size: 1.6 + (seed % 4) * 0.35,
        alpha: 0.05 + (seed % 5) * 0.018,
        phase: (row * 0.7 + column * 1.3) % (Math.PI * 2),
      })
    }
  }
  return particles
}

export function InteractiveParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let particles: Particle[] = []
    let frame = 0

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0, clientX: -9999, clientY: -9999, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = createParticles(width, height)
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      const rect = canvas.getBoundingClientRect()

      for (const particle of particles) {
        const driftX = reducedMotion ? 0 : Math.sin(time * 0.00035 + particle.phase) * 4
        const driftY = reducedMotion ? 0 : Math.cos(time * 0.00028 + particle.phase) * 4
        const x = particle.baseX + pointer.x * 34 * particle.depth + driftX
        const y = particle.baseY + pointer.y * 34 * particle.depth + driftY

        let alpha = particle.alpha
        if (pointer.active && !reducedMotion) {
          const pointerX = pointer.clientX - rect.left
          const pointerY = pointer.clientY - rect.top
          const distance = Math.hypot(x - pointerX, y - pointerY)
          if (distance < 180) alpha += (1 - distance / 180) * 0.18
        }

        const size = particle.size
        context.strokeStyle = `rgba(212, 168, 83, ${alpha})`
        context.lineWidth = 1
        context.beginPath()
        context.moveTo(x - size, y)
        context.lineTo(x + size, y)
        context.moveTo(x, y - size)
        context.lineTo(x, y + size)
        context.stroke()
      }
    }

    const animate = (time: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.06
      pointer.y += (pointer.targetY - pointer.y) * 0.06
      draw(time)
      frame = requestAnimationFrame(animate)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointer.active = true
      pointer.clientX = event.clientX
      pointer.clientY = event.clientY
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const handlePointerLeave = () => {
      pointer.active = false
      pointer.targetX = 0
      pointer.targetY = 0
      pointer.clientX = -9999
      pointer.clientY = -9999
    }

    resize()
    if (reducedMotion) {
      draw(0)
    } else {
      frame = requestAnimationFrame(animate)
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      document.addEventListener('pointerleave', handlePointerLeave)
    }

    const observer = new ResizeObserver(() => {
      resize()
      if (reducedMotion) draw(0)
    })
    observer.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
