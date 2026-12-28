import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { PERSONAL_INFO } from '../../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import {
  Search,
  Sparkles,
  Smartphone,
  Layers,
  Heart,
  Briefcase,
  GraduationCap,
  Mail,
  MousePointer2,
  FileText,
  Moon,
  Sun,
  Command,
  CornerDownLeft,
} from 'lucide-react'

export function CommandPalette({ open, onOpenChange, onOpenResume, onToggleTheme, isDark }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const wasOpenRef = useRef(false)
  const previousFocusRef = useRef(null)
  const { scrollTo } = useSmoothScroll()

  const closePalette = useCallback(() => {
    setQuery('')
    setSelectedIndex(0)
    onOpenChange?.(false)
  }, [onOpenChange])

  const commands = useMemo(() => [
    {
      id: 'nav-about',
      category: 'Navigation',
      title: 'About & Profile',
      subtitle: 'Introduction, rotating role, live IST clock & profile photo',
      icon: Sparkles,
      action: () => scrollTo('#about'),
    },
    {
      id: 'nav-skills',
      category: 'Navigation',
      title: 'My Skills',
      subtitle: 'Kotlin, Compose, Room, CameraX, Architecture & Tools',
      icon: Layers,
      action: () => scrollTo('#skills'),
    },
    {
      id: 'nav-experience',
      category: 'Navigation',
      title: 'Work Experience',
      subtitle: 'Internships and freelance engineering roles',
      icon: Briefcase,
      action: () => scrollTo('#experience'),
    },
    {
      id: 'nav-github',
      category: 'Navigation',
      title: 'GitHub Contributions',
      subtitle: 'Contribution activity calendar for @amangpt2004',
      icon: GithubIcon,
      action: () => scrollTo('#github'),
    },
    {
      id: 'nav-education',
      category: 'Navigation',
      title: 'Education',
      subtitle: 'B.Tech CSE (AIML) • KMCLU Lucknow • 2023 – 2027 (Expected)',
      icon: GraduationCap,
      action: () => scrollTo('#education'),
    },
    {
      id: 'nav-projects',
      category: 'Navigation',
      title: 'Featured Projects',
      subtitle: 'Medico Reminder, Studdy-Buddy AI, FaceQuest',
      icon: Layers,
      action: () => scrollTo('#projects'),
    },
    {
      id: 'nav-medico',
      category: 'Navigation',
      title: 'Medico Reminder Showcase',
      subtitle: 'Flagship offline-first Android medicine application',
      icon: Heart,
      action: () => scrollTo('#medico'),
    },
    {
      id: 'nav-device-360',
      category: 'Navigation',
      title: 'Medico Video Showcase (360°)',
      subtitle: 'Interactive 3D POCO F6 video walkthrough across 12 chapters',
      icon: Smartphone,
      action: () => scrollTo('#device-360'),
    },
    {
      id: 'nav-contact',
      category: 'Navigation',
      title: 'Get in Touch',
      subtitle: 'Email directly or prepare an inquiry draft',
      icon: Mail,
      action: () => scrollTo('#contact'),
    },
    {
      id: 'action-swarm',
      category: 'Actions',
      title: 'Launch Cursor Swarm Rebuild',
      subtitle: 'Multiplayer cursors rebuild & tour this portfolio live',
      icon: MousePointer2,
      action: () => window.dispatchEvent(new CustomEvent('swarm:toggle')),
    },
    {
      id: 'action-resume',
      category: 'Actions',
      title: 'View Digital Resume',
      subtitle: 'Interactive modal with PDF download',
      icon: FileText,
      action: () => onOpenResume?.(),
    },
    {
      id: 'action-theme',
      category: 'Actions',
      title: isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme',
      subtitle: 'Toggle obsidian dark and crisp light themes',
      icon: isDark ? Sun : Moon,
      action: (e) => onToggleTheme?.(e),
    },
    {
      id: 'link-github',
      category: 'External',
      title: 'GitHub Repositories',
      subtitle: 'github.com/amangpt2004',
      icon: GithubIcon,
      action: () => window.open(PERSONAL_INFO.github, '_blank', 'noreferrer'),
    },
    {
      id: 'link-linkedin',
      category: 'External',
      title: 'LinkedIn Network',
      subtitle: 'linkedin.com/in/aman-gupta-2361b242a',
      icon: LinkedinIcon,
      action: () => window.open(PERSONAL_INFO.linkedin, '_blank', 'noreferrer'),
    },
  ], [scrollTo, onOpenResume, onToggleTheme, isDark])

  const filtered = useMemo(() => {
    if (!query.trim()) return commands
    const q = query.toLowerCase()
    return commands.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    )
  }, [commands, query])

  const safeSelectedIndex = selectedIndex < filtered.length ? selectedIndex : 0

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) {
          closePalette()
        } else {
          onOpenChange?.(true)
        }
      } else if (e.key === 'Escape' && open) {
        e.preventDefault()
        closePalette()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onOpenChange, closePalette])

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null
      wasOpenRef.current = true
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    }
    if (!open && wasOpenRef.current) {
      wasOpenRef.current = false
      const prev = previousFocusRef.current
      previousFocusRef.current = null
      if (prev && typeof prev.focus === 'function') {
        requestAnimationFrame(() => prev.focus())
      }
    }
  }, [open])

  const executeCommand = (cmd, e) => {
    closePalette()
    cmd.action(e)
  }

  const scrollActiveIntoView = (index) => {
    const el = listRef.current?.children[index]
    if (el) {
      el.scrollIntoView({ block: 'nearest' })
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      closePalette()
      return
    }
    if (filtered.length === 0) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = (safeSelectedIndex + 1) % filtered.length
      setSelectedIndex(next)
      scrollActiveIntoView(next)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev = (safeSelectedIndex - 1 + filtered.length) % filtered.length
      setSelectedIndex(prev)
      scrollActiveIntoView(prev)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const cmd = filtered[safeSelectedIndex]
      if (cmd) executeCommand(cmd, e)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="command-palette-root"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] flex items-start justify-center pt-16 sm:pt-24 px-4"
        >
          {/* Backdrop */}
          <div
            onClick={closePalette}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          {/* Palette Dialog */}
          <motion.div
            initial={{ scale: 0.97, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-[var(--shadow-modal)] overflow-hidden z-10 flex flex-col"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
              <Search className="w-4 h-4 text-[var(--brand-primary)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="command-palette-listbox"
                aria-activedescendant={filtered[safeSelectedIndex] ? `cmd-option-${filtered[safeSelectedIndex].id}` : undefined}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search sections, actions, or links..."
                className="w-full bg-transparent text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-dim)] outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Command Results List */}
            <div
              id="command-palette-listbox"
              role="listbox"
              aria-label="Available commands"
              ref={listRef}
              className="max-h-[360px] overflow-y-auto p-2 space-y-1"
            >
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--text-muted)] font-mono">
                  No matching destinations found for &quot;{query}&quot;
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const isSelected = safeSelectedIndex === idx
                  const Icon = cmd.icon

                  return (
                    <button
                      key={cmd.id}
                      id={`cmd-option-${cmd.id}`}
                      role="option"
                      aria-selected={isSelected}
                      type="button"
                      onClick={(e) => executeCommand(cmd, e)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full px-3 py-2 rounded-lg text-left flex items-center justify-between gap-3 transition-colors duration-100 cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--brand-sage-light)] text-[var(--brand-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0 text-left">
                          <span className="block text-xs font-semibold leading-tight font-heading truncate">
                            {cmd.title}
                          </span>
                          <span className="block text-[11px] text-[var(--text-muted)] leading-tight truncate">
                            {cmd.subtitle}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] text-[var(--text-dim)] border border-[var(--border-subtle)]">
                          {cmd.category}
                        </span>
                        {isSelected && (
                          <CornerDownLeft className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                        )}
                      </div>
                    </button>
                  )
                })
              )}
            </div>

            {/* Bottom Keyboard Hint Bar */}
            <div className="px-4 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="px-1 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">↑</span>
                  <span className="px-1 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">↓</span>
                  <span>Navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="px-1 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)]">↵</span>
                  <span>Select</span>
                </span>
              </div>
              <span className="flex items-center gap-1">
                <Command className="w-3 h-3" />
                <span>K to toggle</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
