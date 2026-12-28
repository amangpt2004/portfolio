import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'

export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.03,
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <span className={className}>{text}</span>
  }

  const words = text.split(' ')

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay * i },
    }),
  }

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 140,
        mass: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      y: 12,
    },
  }

  return (
    <motion.span
      className={cn('inline-flex flex-wrap gap-x-1.5', className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <motion.span variants={child} key={index} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.span>
  )
}
