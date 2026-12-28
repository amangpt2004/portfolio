import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

export const Section = forwardRef(({
  className,
  id,
  children,
  spacing = 'default',
  ...props
}, ref) => {
  const spacingMap = {
    none: 'py-0',
    sm: 'py-6 sm:py-8',
    default: 'py-10 sm:py-14',
    lg: 'py-12 sm:py-16',
    hero: 'pt-20 pb-8 sm:pt-24 sm:pb-12',
  }

  return (
    <section
      ref={ref}
      id={id}
      className={cn('relative w-full overflow-x-clip', spacingMap[spacing] || spacingMap.default, className)}
      {...props}
    >
      {children}
    </section>
  )
})

Section.displayName = 'Section'
