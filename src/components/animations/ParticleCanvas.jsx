import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'

export function ParticleCanvas({ className }) {
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const particleCount = Math.min(width > 768 ? 26 : 14, 32)
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.5 + 0.8,
        alpha: Math.random() * 0.2 + 0.08,
      })
    }

    let targetMouseX = -1000
    let targetMouseY = -1000
    let currentMouseX = -1000
    let currentMouseY = -1000

    const handleMouseMove = (e) => {
      targetMouseX = e.clientX
      targetMouseY = e.clientY
      if (currentMouseX === -1000) {
        currentMouseX = e.clientX
        currentMouseY = e.clientY
      }
    }

    const handleMouseLeave = () => {
      targetMouseX = -1000
      targetMouseY = -1000
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseout', handleMouseLeave, { passive: true })

    let lastTime = performance.now()

    const render = (currentTime) => {
      const now = typeof currentTime === 'number' ? currentTime : performance.now()
      const deltaMs = Math.min(Math.max(now - lastTime, 0), 64)
      lastTime = now
      const deltaFactor = deltaMs / 16.6667

      // Smoothly lerp mouse pointer for fluid motion
      if (targetMouseX !== -1000) {
        currentMouseX += (targetMouseX - currentMouseX) * 0.12
        currentMouseY += (targetMouseY - currentMouseY) * 0.12
      } else {
        currentMouseX = -1000
        currentMouseY = -1000
      }

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        p.x += p.vx * deltaFactor
        p.y += p.vy * deltaFactor

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 191, 160, ${p.alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(168, 191, 160, ${0.1 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }

        if (currentMouseX !== -1000) {
          const mdx = p.x - currentMouseX
          const mdy = p.y - currentMouseY
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy)
          if (mDist < 130) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(currentMouseX, currentMouseY)
            ctx.strokeStyle = `rgba(168, 191, 160, ${0.16 * (1 - mDist / 130)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    animationFrameId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseout', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [prefersReduced])

  if (prefersReduced) return null

  return (
    <canvas
      ref={canvasRef}
      className={cn('fixed inset-0 pointer-events-none z-0 opacity-60', className)}
      aria-hidden="true"
    />
  )
}
