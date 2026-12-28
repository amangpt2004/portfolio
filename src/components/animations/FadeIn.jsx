import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASINGS, DURATIONS } from '../../design-system/motion'
import { cn } from '../../lib/utils'

export function FadeIn({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = DURATIONS.reveal,
  distance = 18,
  viewport = { once: true, margin: '-35px' },
  subtleScale = false,
  ...props
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className} {...props}>{children}</div>
  }

  const directionOffsets = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  }

  const offset = directionOffsets[direction] || directionOffsets.up

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...offset,
        ...(subtleScale ? { scale: 0.985 } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        ...(subtleScale ? { scale: 1 } : {}),
      }}
      viewport={viewport}
      transition={{
        duration,
        delay,
        ease: EASINGS.premium,
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
