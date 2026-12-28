import { motion, useScroll, useSpring } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'

export function ScrollProgress({ className }) {
  const { scrollYProgress } = useScroll()
  const prefersReduced = useReducedMotion()

  // Spring-smoothed progress for buttery linear response
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  if (prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      className={cn('fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none bg-[var(--border-subtle)]/60 backdrop-blur-sm', className)}
    >
      <motion.div
        className="h-full bg-gradient-to-r from-[var(--brand-primary)] via-[#647849] to-[var(--brand-sage)] origin-left shadow-[0_0_8px_rgba(63,74,43,0.35)]"
        style={{ scaleX }}
      />
    </div>
  )
}
