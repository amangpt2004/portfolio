import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASINGS, DURATIONS } from '../../design-system/motion'
import { cn } from '../../lib/utils'

/**
 * AnimatedReveal - 21st.dev / shadcn style entrance reveal primitive
 * Powered by Motion v13 ('motion/react')
 * Strict accessibility: automatically bypasses transforms when prefers-reduced-motion is active.
 */
export function AnimatedReveal({
  children,
  className,
  variant = 'up',
  delay = 0,
  duration = DURATIONS.reveal,
  distance = 18,
  viewport = { once: true, margin: '-35px' },
  ...props
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className} {...props}>{children}</div>
  }

  const variantsMap = {
    up: {
      hidden: { opacity: 0, y: distance },
      visible: { opacity: 1, y: 0 },
    },
    down: {
      hidden: { opacity: 0, y: -distance },
      visible: { opacity: 1, y: 0 },
    },
    left: {
      hidden: { opacity: 0, x: distance },
      visible: { opacity: 1, x: 0 },
    },
    right: {
      hidden: { opacity: 0, x: -distance },
      visible: { opacity: 1, x: 0 },
    },
    fade: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.97 },
      visible: { opacity: 1, scale: 1 },
    },
  }

  const selectedVariant = variantsMap[variant] || variantsMap.up

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={selectedVariant}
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
