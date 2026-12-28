import { useEffect, useId, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowUp, Download, FileText, Mail, PanelBottomClose } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'
import { PERSONAL_INFO } from '../../data/portfolioData'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { cn } from '../../lib/utils'

function DockIcon({ mouseX, item }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduced = useReducedMotion()

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect()
    return val - (bounds?.x ?? 0) - (bounds?.width ?? 0) / 2
  })

  const size = useSpring(useTransform(distance, [-140, 0, 140], [40, 68, 40]), {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  })
  const iconSize = useSpring(useTransform(distance, [-140, 0, 140], [18, 30, 18]), {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  })

  const sharedClass =
    'relative flex shrink-0 items-center justify-center rounded-full border border-white/25 dark:border-white/12 bg-white/45 dark:bg-white/10 text-[hsl(var(--foreground)/0.82)] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_8px_rgba(0,0,0,0.12)] backdrop-blur-md transition-colors hover:bg-white/70 dark:hover:bg-white/20 hover:text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] motion-reduce:!size-10 cursor-pointer'

  const inner = (
    <>
      <AnimatePresence>
        {(hovered || focused) && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: reduced ? 0 : 6, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 0, x: '-50%' }}
            transition={{ duration: reduced ? 0 : 0.12 }}
            className="pointer-events-none absolute -top-9 left-1/2 whitespace-nowrap rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--popover))] px-2 py-1 text-xs text-[hsl(var(--popover-foreground))] shadow-sm"
          >
            {item.title}
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        style={{ width: reduced ? 18 : iconSize, height: reduced ? 18 : iconSize }}
        className="flex items-center justify-center motion-reduce:!size-[18px] [&_svg]:size-full"
      >
        {item.icon}
      </motion.span>
    </>
  )

  if (item.onClick && !item.href) {
    return (
      <motion.button
        ref={ref}
        type="button"
        aria-label={item.title}
        onClick={item.onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ width: reduced ? 40 : size, height: reduced ? 40 : size }}
        className={sharedClass}
      >
        {inner}
      </motion.button>
    )
  }

  return (
    <motion.a
      ref={ref}
      href={item.href}
      download={item.download}
      aria-label={item.title}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{ width: reduced ? 40 : size, height: reduced ? 40 : size }}
      className={sharedClass}
    >
      {inner}
    </motion.a>
  )
}

/**
 * Exact replica of SanskarGupta.dev HomeSocialDock + FloatingDock.
 * Marked with data-pet-barrier so the Lion companion stays above it.
 */
export function FloatingSocialDock({ onOpenResume }) {
  const { scrollTo } = useSmoothScroll()
  const mouseX = useMotionValue(Infinity)
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const toggleRef = useRef(null)
  const menuId = useId()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onOutside = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('keydown', onEsc)
    return () => {
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('keydown', onEsc)
    }
  }, [open])

  const items = [
    {
      title: 'GitHub',
      icon: <GithubIcon />,
      href: PERSONAL_INFO.github,
      external: true,
    },
    {
      title: 'LinkedIn',
      icon: <LinkedinIcon />,
      href: PERSONAL_INFO.linkedin,
      external: true,
    },
    {
      title: 'Email',
      icon: <Mail />,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    PERSONAL_INFO.resumeUrl
      ? {
          title: 'Download Resume',
          icon: <Download />,
          href: PERSONAL_INFO.resumeUrl,
          download: 'Aman_Gupta.pdf',
        }
      : {
          title: 'View Resume',
          icon: <FileText />,
          onClick: () => onOpenResume?.(),
        },
    {
      title: 'Back to top',
      icon: <ArrowUp />,
      onClick: () => scrollTo('#about'),
    },
  ]

  return (
    <nav
      aria-label="Social links and resume"
      data-swarm-ignore=""
      className="pointer-events-none fixed inset-x-4 z-40 md:inset-x-0"
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Desktop spring-magnifying dock — iOS Liquid Glass */}
      <motion.div
        data-pet-barrier=""
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="pointer-events-auto mx-auto hidden h-16 w-fit items-end gap-3 rounded-2xl border border-black/10 dark:border-white/20 bg-white/30 dark:bg-zinc-900/30 px-4 pb-3 shadow-[0_12px_36px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-[1.8] md:flex"
      >
        {items.map((item) => (
          <DockIcon key={item.title} mouseX={mouseX} item={item} />
        ))}
      </motion.div>

      {/* Mobile collapsible dock — iOS Liquid Glass */}
      <div ref={rootRef} className="pointer-events-auto relative ml-auto block w-fit md:hidden">
        <AnimatePresence>
          {open && (
            <motion.div
              id={menuId}
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduced ? 0 : 8 }}
              transition={{ duration: reduced ? 0 : 0.15 }}
              className="absolute bottom-full right-0 mb-3 flex max-h-[calc(100dvh-7rem)] flex-col gap-2 overflow-y-auto rounded-full border border-black/10 dark:border-white/20 bg-white/35 dark:bg-zinc-900/35 p-2 shadow-[0_12px_32px_rgba(0,0,0,0.24),inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-2xl backdrop-saturate-[1.8]"
            >
              {items.map((item) =>
                item.onClick && !item.href ? (
                  <button
                    key={item.title}
                    type="button"
                    aria-label={item.title}
                    title={item.title}
                    onClick={() => {
                      setOpen(false)
                      item.onClick()
                    }}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 dark:border-white/12 bg-white/45 dark:bg-white/10 text-[hsl(var(--foreground)/0.85)] backdrop-blur-md transition-colors hover:bg-white/70 dark:hover:bg-white/20 hover:text-[hsl(var(--foreground))]"
                  >
                    <span className="size-4 [&_svg]:size-full">{item.icon}</span>
                  </button>
                ) : (
                  <a
                    key={item.title}
                    href={item.href}
                    download={item.download}
                    aria-label={item.title}
                    title={item.title}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setOpen(false)}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 dark:border-white/12 bg-white/45 dark:bg-white/10 text-[hsl(var(--foreground)/0.85)] backdrop-blur-md transition-colors hover:bg-white/70 dark:hover:bg-white/20 hover:text-[hsl(var(--foreground))]"
                  >
                    <span className="size-4 [&_svg]:size-full">{item.icon}</span>
                  </a>
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close social links' : 'Open social links'}
          aria-expanded={open}
          aria-controls={menuId}
          className="flex size-11 items-center justify-center rounded-full border border-black/10 dark:border-white/20 bg-white/35 dark:bg-zinc-900/35 text-[hsl(var(--foreground)/0.85)] shadow-[0_8px_24px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.5)] backdrop-blur-2xl backdrop-saturate-[1.8] transition-colors hover:bg-white/55 dark:hover:bg-zinc-900/50 hover:text-[hsl(var(--foreground))]"
        >
          <PanelBottomClose className={cn('size-5 transition-transform', open && 'rotate-180')} />
        </button>
      </div>
    </nav>
  )
}
