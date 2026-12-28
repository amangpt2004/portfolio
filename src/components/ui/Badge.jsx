import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

/* Neutral reference-aligned badges (zero unnecessary teal/green fills) */
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-[3px] transition-colors select-none',
  {
    variants: {
      variant: {
        default: 'bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))]',
        primary: 'bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] border border-transparent',
        cyan: 'bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))]',
        glass: 'bg-[hsl(var(--muted))] text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]',
        glow: 'bg-[hsl(var(--muted))] text-[hsl(var(--foreground))] border border-[hsl(var(--border))] font-semibold',
        success: 'bg-green-500/10 text-green-700 dark:text-green-400 border border-green-500/20',
        warning: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20',
        outline: 'bg-transparent text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export function Badge({ className, variant, children, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props}>
      {children}
    </span>
  )
}
