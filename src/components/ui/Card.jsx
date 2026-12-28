import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export const Card = forwardRef(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-xl glass-card p-5 bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]',
      className
    )}
    {...props}
  >
    {children}
  </div>
))
Card.displayName = 'Card'

export const GlassCard = forwardRef(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-xl p-5 bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-hover)] transition-[border-color,box-shadow,background-color] duration-200 text-[var(--text-primary)]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
GlassCard.displayName = 'GlassCard'

export const CardHeader = ({ className, children, ...props }) => (
  <div className={cn('flex flex-col space-y-1.5 pb-3', className)} {...props}>
    {children}
  </div>
)

export const CardTitle = ({ className, children, ...props }) => (
  <h3 className={cn('text-lg font-bold tracking-tight text-[var(--text-primary)]', className)} {...props}>
    {children}
  </h3>
)

export const CardDescription = ({ className, children, ...props }) => (
  <p className={cn('text-sm text-[var(--text-muted)] leading-relaxed', className)} {...props}>
    {children}
  </p>
)

export const CardContent = ({ className, children, ...props }) => (
  <div className={cn('pt-0', className)} {...props}>
    {children}
  </div>
)

export const CardFooter = ({ className, children, ...props }) => (
  <div className={cn('flex items-center pt-3', className)} {...props}>
    {children}
  </div>
)
