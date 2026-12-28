import { cn } from '../../lib/utils'

export function Container({
  className,
  size = 'xl',
  children,
  ...props
}) {
  const sizeMap = {
    sm: 'max-w-2xl',
    md: 'max-w-3xl',
    lg: 'max-w-[57rem]',
    xl: 'max-w-[57rem]',
    '2xl': 'max-w-[57rem]',
    full: 'max-w-full',
  }

  return (
    <div
      className={cn('mx-auto w-full px-4', sizeMap[size] || sizeMap.xl, className)}
      {...props}
    >
      {children}
    </div>
  )
}
