import { forwardRef } from 'react'
import { motion } from 'motion/react'
import { cn } from '../../lib/utils'
import { buttonVariants } from './buttonVariants'

export const Button = forwardRef(
  ({ className, variant, size, children, asMotion = false, ...props }, ref) => {
    if (asMotion) {
      return (
        <motion.button
          ref={ref}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15 }}
          className={cn(buttonVariants({ variant, size, className }))}
          {...props}
        >
          {children}
        </motion.button>
      )
    }

    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
