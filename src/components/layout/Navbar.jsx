import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, Search, X } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../ui/Dialog'
import { cn } from '../../lib/utils'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { PERSONAL_INFO } from '../../data/portfolioData'

/* Exact SVG Sun/Moon icons from SanskarGupta.dev src/components/ui/theme-icons/ */
function RefSunIcon({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z" />
    </svg>
  )
}

function RefMoonIcon({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true">
      <path d="M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z" />
    </svg>
  )
}

/* Reference-aligned compact nav items matching SanskarGupta.dev _nav-mock.ts */
const REF_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'medico', label: 'Medico', href: '#medico' },
  { id: 'device-360', label: 'Video Demo', href: '#device-360' },
  { id: 'resume', label: 'Resume', action: 'resume' },
]

export function Navbar({ onOpenResume, onOpenCommandPalette, isDark = true, onToggleTheme }) {
  const headerRef = useRef(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [photoLightboxOpen, setPhotoLightboxOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#about')
  const { scrollTo } = useSmoothScroll()

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        const h = Math.round(headerRef.current.getBoundingClientRect().height)
        if (h > 0) document.documentElement.style.setProperty('--navbar-height', `${h}px`)
      }
    }
    updateHeight()
    window.addEventListener('resize', updateHeight, { passive: true })
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`
            if (REF_NAV_ITEMS.some((n) => n.href === id)) {
              setActiveHref(id)
            }
          }
        })
      },
      { threshold: 0, rootMargin: '-22% 0px -68% 0px' }
    )
    const sections = document.querySelectorAll('section[id]')
    sections.forEach((s) => observer.observe(s))
    return () => sections.forEach((s) => observer.unobserve(s))
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileMenuOpen])

  const handleItemClick = (e, item) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    if (item.action === 'resume') {
      onOpenResume?.()
      return
    }
    if (item.href) {
      setActiveHref(item.href)
      scrollTo(item.href)
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-[hsl(var(--background)/0.94)] backdrop-blur-sm"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex w-full max-w-[57rem] items-center justify-between gap-2 px-4 py-3"
      >
        {/* Left: 40x40 Profile Avatar with data-pet-home for mobile pet docking */}
        <div
          className="relative isolate shrink-0 [&>button]:relative [&>button]:z-10 [&>button]:block [&>button]:bg-[hsl(var(--background))]"
          data-pet-home=""
        >
          <button
            type="button"
            onClick={() => setPhotoLightboxOpen(true)}
            aria-label={`View profile photo of ${PERSONAL_INFO.name}`}
            title={PERSONAL_INFO.name}
            className="el-focus-styles block size-10 overflow-hidden rounded-md border border-[hsl(var(--border))] shadow-sm cursor-pointer"
          >
            <img
              src="/assets/profile.webp"
              alt="Aman Gupta avatar"
              className="size-full object-cover object-top pointer-events-none select-none"
            />
          </button>
        </div>

        {/* Right: Desktop NavList + ⌘K Search + ThemeToggle + Mobile menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <ul
            role="list"
            className="hidden sm:flex sm:flex-row sm:items-center sm:gap-3 lg:gap-5"
          >
            {REF_NAV_ITEMS.map((item) => {
              const isActive = item.href && activeHref === item.href
              return (
                <li
                  key={item.id}
                  role="listitem"
                  className={cn(
                    'relative flex h-7 items-center rounded-md px-0 text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-[hsl(var(--ring))]'
                      : 'text-[hsl(var(--foreground))] hover:text-[hsl(var(--muted-foreground))]'
                  )}
                >
                  {item.action === 'resume' ? (
                    <button
                      type="button"
                      onClick={(e) => handleItemClick(e, item)}
                      className="el-focus-styles relative z-10 rounded-sm cursor-pointer bg-transparent border-0 p-0 text-sm font-medium text-inherit"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      onClick={(e) => handleItemClick(e, item)}
                      className="el-focus-styles relative z-10 rounded-sm"
                    >
                      {item.label}
                    </a>
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="pill-tab"
                      transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
                      className="absolute inset-x-0 top-1 hidden h-full items-end justify-center sm:flex pointer-events-none"
                    >
                      <span className="h-[3px] w-full rounded-t-full bg-[hsl(var(--ring))]" />
                    </motion.span>
                  )}
                </li>
              )
            })}
          </ul>

          {/* Exact Reference ⌘K Search Button */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search portfolio (Ctrl+K or Command+K)"
            data-command-search-trigger=""
            className="el-focus-styles inline-flex h-8 cursor-pointer items-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted)/0.4)] px-3 text-[hsl(var(--muted-foreground))] shadow-sm transition-colors hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--foreground))]"
            title="Open Command Palette (Ctrl+K)"
          >
            <Search aria-hidden="true" className="size-3.5" />
            <kbd aria-hidden="true" className="font-sans text-xs leading-none">
              {String.fromCharCode(0x2318)}K
            </kbd>
          </button>

          {/* Exact Reference ThemeToggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="el-focus-styles inline-flex size-9 cursor-pointer items-center justify-center rounded-md text-[hsl(var(--foreground))] transition-colors hover:bg-[hsl(var(--accent))] active:scale-95"
          >
            {isDark ? <RefMoonIcon className="size-4" /> : <RefSunIcon className="size-4" />}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="el-focus-styles inline-flex size-9 sm:hidden items-center justify-center rounded-md text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="sm:hidden border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-4 shadow-lg"
          >
            <ul role="list" className="flex flex-col gap-2">
              {REF_NAV_ITEMS.map((item) => {
                const isActive = item.href && activeHref === item.href
                return (
                  <li key={item.id}>
                    {item.action === 'resume' ? (
                      <button
                        type="button"
                        onClick={(e) => handleItemClick(e, item)}
                        className="w-full text-left flex h-9 items-center rounded-md px-3 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ) : (
                      <a
                        href={item.href}
                        onClick={(e) => handleItemClick(e, item)}
                        className={cn(
                          'flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'bg-[hsl(var(--ring))] text-white'
                            : 'text-[hsl(var(--foreground))] hover:bg-[hsl(var(--accent))]'
                        )}
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
            <div className="mt-4 flex items-center justify-between border-t border-[hsl(var(--border))] pt-3">
              <span className="text-sm text-[hsl(var(--muted-foreground))]">Theme</span>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label="Toggle theme"
                className="el-focus-styles inline-flex size-9 items-center justify-center rounded-md hover:bg-[hsl(var(--accent))]"
              >
                {isDark ? <RefMoonIcon className="size-4" /> : <RefSunIcon className="size-4" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Photo Lightbox */}
      <Dialog open={photoLightboxOpen} onOpenChange={setPhotoLightboxOpen}>
        <DialogContent className="max-w-sm p-5">
          <DialogHeader className="mb-3">
            <DialogTitle className="font-ubuntu text-lg font-semibold">
              {PERSONAL_INFO.name}
            </DialogTitle>
            <DialogDescription className="text-xs font-mono">
              {PERSONAL_INFO.title} · {PERSONAL_INFO.location}
            </DialogDescription>
          </DialogHeader>
          <div className="relative overflow-hidden rounded-md aspect-[4/5] bg-[hsl(var(--muted))] border border-[hsl(var(--border))]">
            <img
              src="/assets/profile.webp"
              alt={`Portrait of ${PERSONAL_INFO.name}`}
              className="size-full object-cover object-top select-none"
            />
          </div>
        </DialogContent>
      </Dialog>
    </header>
  )
}
