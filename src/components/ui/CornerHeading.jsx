import { cn } from '../../lib/utils'

/**
 * Exact replica of SanskarGupta.dev src/components/ui/corner-heading.tsx
 */
export function CornerHeading({ children, className, as: Tag = 'h2' }) {
  return (
    <Tag
      className={cn(
        'relative my-3 inline-block rounded-sm bg-[hsl(var(--muted))] px-3 py-1 text-base font-medium text-[hsl(var(--foreground))] font-ubuntu',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 size-2 rounded-tl-sm border-l-2 border-t-2 border-[hsl(var(--muted-foreground))]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 size-2 rounded-tr-sm border-r-2 border-t-2 border-[hsl(var(--muted-foreground))]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 size-2 rounded-bl-sm border-b-2 border-l-2 border-[hsl(var(--muted-foreground))]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 size-2 rounded-br-sm border-b-2 border-r-2 border-[hsl(var(--muted-foreground))]"
      />
      {children}
    </Tag>
  )
}
