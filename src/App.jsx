import { useState, useEffect, lazy, Suspense } from 'react'
import { SmoothScrollProvider } from './context/SmoothScrollProvider'
import { MusicPlaybackProvider } from './context/MusicPlaybackContext'
import { ScrollProgress } from './premium/premium'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { PetCat } from './components/pet/PetCat'
import { MusicIsland } from './components/music/MusicIsland'
import { CommandPalette } from './components/ui/CommandPalette'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { FloatingSocialDock } from './components/layout/FloatingSocialDock'
import { HeroSection } from './components/sections/HeroSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { GitHubContributionsSection } from './components/sections/GitHubContributionsSection'
import { EducationSection } from './components/sections/EducationSection'
import { OtherProjectsSection } from './components/sections/OtherProjectsSection'
import { MedicoShowcaseSection } from './components/sections/MedicoShowcaseSection'
import { CtaSection } from './components/sections/CtaSection'
import { ResumeModal } from './components/sections/ResumeModal'
import { ProjectModal } from './components/sections/ProjectModal'

const DeviceExperienceSection = lazy(() =>
  import('./components/sections/DeviceExperienceSection').then((m) => ({
    default: m.DeviceExperienceSection,
  }))
)

function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true
    const saved = localStorage.getItem('theme')
    if (saved === 'light') return false
    if (saved === 'dark') return true
    return true
  })

  // Synchronize theme state with documentElement class and theme-color meta
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', isDark)
    root.style.colorScheme = isDark ? 'dark' : 'light'
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#09090B' : '#FFFFFF')
    }
  }, [isDark])

  // Theme toggle with circular reveal via View Transitions API (matching sanskar.dev)
  const handleToggleTheme = (e) => {
    const nextDark = !isDark

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsDark(nextDark)
      document.documentElement.classList.toggle('dark', nextDark)
      localStorage.setItem('theme', nextDark ? 'dark' : 'light')
      return
    }

    const rect = e?.currentTarget?.getBoundingClientRect?.()
    const hasValidRect = rect && rect.width > 0 && rect.height > 0
    const x = hasValidRect
      ? rect.left + rect.width / 2
      : typeof e?.clientX === 'number' && e.clientX > 0
      ? e.clientX
      : window.innerWidth / 2
    const y = hasValidRect
      ? rect.top + rect.height / 2
      : typeof e?.clientY === 'number' && e.clientY > 0
      ? e.clientY
      : window.innerHeight / 2

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    const transition = document.startViewTransition(() => {
      setIsDark(nextDark)
      document.documentElement.classList.toggle('dark', nextDark)
      localStorage.setItem('theme', nextDark ? 'dark' : 'light')
    })

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
      .catch(() => {
        // Transition may be skipped or interrupted by rapid toggles
      })
  }

  const handleOpenProjectModal = (project) => {
    setSelectedProject(project)
    setProjectModalOpen(true)
  }

  return (
    <div className="relative flex min-h-dvh flex-col bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-content"
        className="el-focus-styles pointer-events-none fixed inset-x-4 top-2 z-[100] mx-auto max-w-[57rem] rounded-sm border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-3 text-center text-sm text-[hsl(var(--ring))] opacity-0 transition-opacity focus-visible:pointer-events-auto focus-visible:opacity-100"
      >
        Skip to main content
      </a>

      {/* Exact sanskar.dev Navbar (with data-pet-home for mobile pet docking) */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      {/* Exact sanskar.dev section sequence + preserved Medico Reminder & Video Showcases */}
      <main id="main-content" className="relative z-10 flex-1 space-y-14 overflow-x-clip">
        <HeroSection />
        <SkillsSection />
        <ExperienceSection />
        <GitHubContributionsSection isDark={isDark} />
        <EducationSection />
        <OtherProjectsSection onOpenProjectModal={handleOpenProjectModal} />

        {/* PRESERVED: Medico Reminder Showcase */}
        <MedicoShowcaseSection />

        {/* PRESERVED: Medico Reminder Video Showcase (360° POCO F6) */}
        <ErrorBoundary
          fallback={
            <div className="mx-auto max-w-[57rem] px-4 py-12 text-center font-mono text-xs text-[hsl(var(--muted-foreground))]">
              Interactive 360° showcase unavailable right now. Please refresh to retry.
            </div>
          }
        >
          <Suspense
            fallback={
              <div className="flex w-full items-center justify-center py-16 font-mono text-xs text-[hsl(var(--muted-foreground))]">
                Initializing Medico Video Showcase...
              </div>
            }
          >
            <DeviceExperienceSection />
          </Suspense>
        </ErrorBoundary>

        <CtaSection />
      </main>

      {/* Modals & Command Palette */}
      <ResumeModal open={resumeOpen} onOpenChange={setResumeOpen} />
      <ProjectModal
        project={selectedProject}
        open={projectModalOpen}
        onOpenChange={setProjectModalOpen}
      />
      <CommandPalette
        open={commandPaletteOpen}
        onOpenChange={setCommandPaletteOpen}
        onOpenResume={() => setResumeOpen(true)}
        onToggleTheme={handleToggleTheme}
        isDark={isDark}
      />

      {/* Exact sanskar.dev Footer */}
      <Footer onOpenResume={() => setResumeOpen(true)} />

      {/* Exact sanskar.dev Floating Social Dock (data-pet-barrier) */}
      <FloatingSocialDock onOpenResume={() => setResumeOpen(true)} />

      {/* Floating navbar MusicIsland pill when scrolled past hero vinyl player */}
      <MusicIsland />
    </div>
  )
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <MusicPlaybackProvider>
        <ScrollProgress />
        <LoadingScreen />
        <PetCat />
        <PortfolioApp />
      </MusicPlaybackProvider>
    </SmoothScrollProvider>
  )
}
