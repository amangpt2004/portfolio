import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { buttonVariants } from '../ui/buttonVariants'
import { FadeIn } from '../animations/FadeIn'
import { GithubIcon } from '../ui/BrandIcons'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSectionProgress } from '../../premium/premium'
import { MEDICO_SHOWCASE } from '../../data/portfolioData'
import {
  Sparkles,
  Calendar,
  Bot,
  CheckCircle2,
  Heart,
  Activity,
  ChevronRight,
  Cpu,
  Radio,
  ShieldCheck,
  ArrowDown,
  Smartphone,
  ExternalLink,
} from 'lucide-react'

const MEDICO_GITHUB_URL = 'https://github.com/amangpt2004/medico-reminder'

// Stage-Specific Technical Annotations
const STAGE_METADATA = [
  {
    top: 'KOTLIN • JETPACK COMPOSE',
    bottom: 'ROOM DB LOCAL ALARM ENGINE',
    engine: 'OFFLINE-FIRST',
  },
  {
    top: 'SPEECH RECOGNIZER • GEMINI API',
    bottom: 'AI HEALTH BUDDY • ACTIVE',
    engine: 'AI ENGINE',
  },
  {
    top: 'HARDWARE STEP SENSOR • ROOM DB',
    bottom: 'WATER PROTOCOL • 2.5L GAUGE',
    engine: 'ADHERENCE',
  },
  {
    top: 'CAMERAX 30 FPS • RED CHANNEL',
    bottom: 'REAL-TIME PPG SENSOR • 72 BPM',
    engine: 'OPTICAL SENSING',
  },
]

// Photoplethysmography (PPG) / Arterial Pulse Waveform Visualizer
function PpgWaveform({ reducedMotion = false }) {
  return (
    <div className="relative w-full h-14 rounded-lg bg-[var(--status-error-bg)] border border-[var(--status-error-border)] px-3 py-1 flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(244,63,94,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,63,94,0.06)_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />

      <svg className="w-full h-9 overflow-visible" viewBox="0 0 400 36" preserveAspectRatio="none">
        <path
          d="M 0,18 L 30,18 L 40,16 L 45,20 L 50,18 L 75,18 L 84,4 L 89,32 L 94,10 L 99,22 L 104,18 L 135,18 L 145,16 L 150,20 L 155,18 L 180,18 L 189,4 L 194,32 L 199,10 L 204,22 L 209,18 L 240,18 L 250,16 L 255,20 L 260,18 L 285,18 L 294,4 L 299,32 L 304,10 L 309,22 L 314,18 L 345,18 L 355,16 L 360,20 L 365,18 L 400,18"
          fill="none"
          stroke="rgba(225, 29, 72, 0.28)"
          strokeWidth="1.5"
        />
        <motion.path
          d="M 0,18 L 30,18 L 40,16 L 45,20 L 50,18 L 75,18 L 84,4 L 89,32 L 94,10 L 99,22 L 104,18 L 135,18 L 145,16 L 150,20 L 155,18 L 180,18 L 189,4 L 194,32 L 199,10 L 204,22 L 209,18 L 240,18 L 250,16 L 255,20 L 260,18 L 285,18 L 294,4 L 299,32 L 304,10 L 309,22 L 314,18 L 345,18 L 355,16 L 360,20 L 365,18 L 400,18"
          fill="none"
          stroke="#E11D48"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={
            reducedMotion
              ? {}
              : {
                  strokeDasharray: ['8, 120', '120, 0'],
                  strokeDashoffset: [0, -400],
                }
          }
          transition={
            reducedMotion
              ? {}
              : {
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'linear',
                }
          }
        />
      </svg>

      <div className="absolute right-2.5 flex items-center gap-1.5 bg-[var(--bg-card)] border border-[var(--status-error-border)] px-2 py-0.5 rounded text-[11px] font-mono text-[var(--status-error-text)] shadow-sm">
        <span
          className={`w-1.5 h-1.5 rounded-full bg-rose-500 ${reducedMotion ? '' : 'animate-ping'}`}
        />
        <span className="font-bold">72 BPM</span>
        <span className="text-[10px] opacity-80">PPG SYNC</span>
      </div>
    </div>
  )
}

export function MedicoShowcaseSection() {
  const { scrollTo } = useSmoothScroll()
  const prefersReduced = useReducedMotion()

  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0.09)
  const [doseTaken, setDoseTaken] = useState(false)

  const [phoneTopOffset, setPhoneTopOffset] = useState(176)
  const [screenshotWidth, setScreenshotWidth] = useState(290)

  const sectionRef = useRef(null)
  const navRef = useRef(null)
  const storyContainerRef = useRef(null)
  const phoneContainerRef = useRef(null)
  const screenshotCardRef = useRef(null)
  const stageRefs = useRef([])

  // Subtle 3D Y tilt driven by scroll progress through the section
  const sectionProgress = useSectionProgress(sectionRef)
  const progressRotateY = useTransform(sectionProgress, [0, 0.5, 1], ['-2deg', '0deg', '2deg'])

  const y = useMotionValue(0)
  const mouseYSpring = useSpring(y, { stiffness: 90, damping: 24, mass: 0.85 })
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['1deg', '-1deg'])

  const smoothScrollScale = useSpring(scrollProgress, {
    stiffness: 220,
    damping: 28,
    restDelta: 0.001,
  })

  const handleMouseMove = (e) => {
    if (prefersReduced || !phoneContainerRef.current) return
    const rect = phoneContainerRef.current.getBoundingClientRect()
    const height = rect.height
    const mouseY = e.clientY - rect.top
    y.set(mouseY / height - 0.5)
  }

  const handleMouseLeave = () => {
    y.set(0)
  }

  // Preload images
  useEffect(() => {
    MEDICO_SHOWCASE.features.forEach((feat) => {
      if (feat.screen) {
        const img = new Image()
        img.src = feat.screen
      }
    })
  }, [])

  useEffect(() => {
    const updateDimensions = () => {
      const headerHeight =
        parseInt(
          getComputedStyle(document.documentElement).getPropertyValue('--navbar-height'),
          10
        ) || 64
      const navStickyTop = headerHeight + 6

      if (navRef.current) {
        const navRect = navRef.current.getBoundingClientRect()
        const navHeight = navRect.height || navRef.current.offsetHeight
        setPhoneTopOffset(Math.round(navStickyTop + navHeight + 16))
      }

      if (screenshotCardRef.current) {
        const w = screenshotCardRef.current.offsetWidth
        if (w > 0) setScreenshotWidth(w)
      }
    }

    updateDimensions()
    window.addEventListener('resize', updateDimensions, { passive: true })
    return () => window.removeEventListener('resize', updateDimensions)
  }, [activeStageIndex])

  useEffect(() => {
    let animationFrameId

    const updateActiveStage = () => {
      if (storyContainerRef.current) {
        const cRect = storyContainerRef.current.getBoundingClientRect()
        const totalDist = cRect.height - window.innerHeight
        if (totalDist > 0) {
          const scrolled = -cRect.top
          setScrollProgress(Math.max(0, Math.min(1, scrolled / totalDist)))
        }
      }

      const focalPoint = window.innerHeight * 0.45
      let currentIdx = 0
      for (let i = 0; i < stageRefs.current.length; i++) {
        const el = stageRefs.current[i]
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= focalPoint) {
          currentIdx = i
        }
      }
      setActiveStageIndex(currentIdx)
    }

    const onScroll = () => {
      cancelAnimationFrame(animationFrameId)
      animationFrameId = requestAnimationFrame(updateActiveStage)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    updateActiveStage()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const scrollToStage = useCallback(
    (targetStage) => {
      const el = stageRefs.current[targetStage]
      if (!el) return
      const safeScrollOffset = window.innerWidth >= 640 ? phoneTopOffset - 12 : 110
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = el.getBoundingClientRect().top
      const targetY = elementRect - bodyRect - safeScrollOffset
      scrollTo(targetY)
    },
    [scrollTo, phoneTopOffset]
  )

  const featureIcons = [Calendar, Bot, Activity, Heart]

  return (
    <Section
      ref={sectionRef}
      id="medico"
      spacing="none"
      className="border-t border-[var(--border-subtle)] relative overflow-visible bg-[var(--bg-base)] py-12 sm:py-16 scroll-mt-[calc(var(--navbar-height,57px)+16px)]"
    >
      <Container size="xl">
        {/* 1. FLAGSHIP SHOWCASE HEADER */}
        <FadeIn direction="up" className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <CornerHeading>Flagship Project — Medico Reminder</CornerHeading>
            <Badge variant="cyan" className="text-[11px] font-mono">
              Independent Flagship • Kotlin • MVVM • Hilt • Room • CameraX
            </Badge>
          </div>

          <div className="space-y-2.5 max-w-3xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight font-heading">
              Medicine Reminders, OCR Scanning, Lab Extraction &amp; AI Analysis
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {MEDICO_SHOWCASE.overview}
            </p>
          </div>

          {/* Action Links & Tech Stack Strip */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4">
            <a
              href={MEDICO_GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: 'sm', variant: 'primary' })}
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>View on GitHub</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            <Button size="sm" variant="secondary" onClick={() => scrollTo('#device-360')}>
              <Smartphone className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              <span>Interactive 360° Video Showcase</span>
            </Button>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-4">
            {MEDICO_SHOWCASE.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </FadeIn>

        {/* 4 Core Architectural Pillars */}
        <FadeIn direction="up" delay={0.08} className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {MEDICO_SHOWCASE.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-[var(--bg-card)] rounded-xl p-3.5 text-left border border-[var(--border-subtle)] hover:border-[var(--border-hover)] transition-colors"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-[var(--text-dim)] mb-1.5">
                <span className="flex items-center gap-1.5 text-[var(--brand-primary)] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                  0{idx + 1}
                </span>
                <span className="uppercase">Module</span>
              </div>

              <div className="text-base font-bold text-[var(--text-primary)] tracking-tight font-heading">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-[var(--brand-primary)] mt-0.5">
                {stat.label}
              </div>
              <div className="text-[11px] text-[var(--text-muted)] leading-snug mt-1">
                {stat.sub}
              </div>
            </div>
          ))}
        </FadeIn>

        {/* 2. STICKY SCREENSHOT STAGE NAVIGATOR */}
        <div ref={navRef} className="sticky top-[calc(var(--navbar-height,64px)+6px)] z-30 mb-8">
          <div className="p-2 rounded-xl bg-[var(--bg-nav)] border border-[var(--border-subtle)] backdrop-blur-md shadow-[var(--shadow-sm)]">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
              {/* 4 Screen Selector Pills */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-1 flex-1"
                role="tablist"
                aria-label="Medico Showcase Screens"
              >
                {MEDICO_SHOWCASE.features.map((feat, idx) => {
                  const isSelected = activeStageIndex === idx
                  const Icon = featureIcons[idx] || Sparkles

                  return (
                    <button
                      key={feat.id}
                      type="button"
                      role="tab"
                      id={`medico-stage-tab-${idx}`}
                      aria-selected={isSelected}
                      tabIndex={0}
                      onClick={() => scrollToStage(idx)}
                      className={`relative px-2.5 py-2 rounded-lg text-left transition-colors duration-150 flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? 'text-[var(--brand-primary)] font-semibold'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {isSelected && (
                        <motion.div
                          layoutId="activeShowcaseTab"
                          className="absolute inset-0 rounded-lg bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)]"
                          transition={{ type: 'spring', stiffness: 440, damping: 32, mass: 0.65 }}
                        />
                      )}
                      <div className="relative z-10 flex items-center gap-2 min-w-0 w-full">
                        <span
                          className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded shrink-0 ${
                            isSelected
                              ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                              : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                          }`}
                        >
                          {feat.screenNumber}
                        </span>

                        <div className="min-w-0 flex-1">
                          <span className="block text-xs font-semibold truncate leading-tight">
                            {feat.shortTitle}
                          </span>
                          <span className="text-[10px] text-[var(--text-dim)] truncate flex items-center gap-1">
                            <Icon className="w-2.5 h-2.5 text-[var(--brand-primary)] shrink-0" />
                            <span className="truncate">{feat.badge}</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Progress Indicator */}
              <div className="flex items-center justify-between sm:justify-end gap-2 px-2.5 pt-1.5 sm:pt-0 border-t sm:border-t-0 sm:border-l border-[var(--border-subtle)] shrink-0 whitespace-nowrap">
                <div className="font-mono text-xs flex items-center gap-1 text-[var(--text-secondary)] whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] shrink-0" />
                  <span className="text-[var(--text-muted)]">Screen</span>
                  <span className="text-[var(--brand-primary)] font-bold">
                    0{activeStageIndex + 1}
                  </span>
                  <span className="text-[var(--text-dim)]">/ 04</span>
                </div>

                <div className="font-mono text-[11px] text-[var(--brand-primary)] font-semibold px-2 py-0.5 rounded bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] tabular-nums shrink-0">
                  {Math.round(scrollProgress * 100)}%
                </div>
              </div>
            </div>

            <div className="w-full bg-[var(--bg-subtle)] h-1 rounded-full overflow-hidden mt-2">
              <motion.div
                className="h-full bg-[var(--brand-primary)] origin-left"
                style={{ scaleX: smoothScrollScale }}
              />
            </div>
          </div>
        </div>

        {/* 3. SEQUENTIAL STORY ARENA WITH STICKY PHONE FRAME */}
        <div
          ref={storyContainerRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12"
        >
          {/* Left Column: Stage Details & Features (7 Cols) */}
          <div className="order-2 lg:order-1 lg:col-span-7 space-y-16 sm:space-y-20">
            {MEDICO_SHOWCASE.features.map((feat, idx) => {
              const Icon = featureIcons[idx] || Sparkles
              const isCurrent = activeStageIndex === idx

              return (
                <div
                  key={feat.id}
                  id={`medico-stage-${idx}`}
                  ref={(el) => (stageRefs.current[idx] = el)}
                  className="space-y-4 text-left scroll-mt-44 sm:scroll-mt-48"
                >
                  {/* Stage Header Card */}
                  <div
                    className={`p-5 rounded-xl border transition-colors bg-[var(--bg-card)] ${
                      isCurrent
                        ? 'border-[var(--brand-sage-border)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]">
                          SCREEN {feat.screenNumber}
                        </span>
                        <span className="text-xs font-semibold text-[var(--brand-primary)] font-mono">
                          {feat.shortTitle}
                        </span>
                      </div>

                      <Badge variant="glass" className="text-[10px]">
                        {feat.badge}
                      </Badge>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-[var(--brand-sage-light)] text-[var(--brand-primary)] border border-[var(--brand-sage-border)]">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] tracking-tight mb-1 font-heading">
                          {feat.title}
                        </h3>
                        <p className="text-xs font-medium leading-snug mb-2 text-[var(--brand-primary)] font-mono">
                          {feat.screenSubtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* MOBILE-ONLY IN-LINE PHONE FRAME */}
                  <div className="lg:hidden my-4 flex flex-col items-center w-full">
                    <div className="w-full max-w-[260px] rounded-[30px] bg-[#141418] p-2 shadow-[var(--shadow-lg)] border border-[var(--border-hover)]">
                      <div className="relative rounded-[22px] overflow-hidden aspect-[9/19] bg-black">
                        <img
                          src={feat.screen}
                          alt={feat.alt || feat.title}
                          className="w-full h-full object-cover select-none"
                          loading="lazy"
                        />
                      </div>
                      <div className="mt-2 text-center text-[10px] font-mono text-zinc-400">
                        {STAGE_METADATA[idx].top} • {STAGE_METADATA[idx].bottom}
                      </div>
                    </div>
                  </div>

                  {/* STAGE 04 SPECIAL HIGHLIGHT: HEART RATE MONITOR PPG SENSOR */}
                  {idx === 3 && (
                    <div className="p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--status-error-border)] space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-[var(--status-error-bg)] border border-[var(--status-error-border)] flex items-center justify-center text-[var(--status-error-text)]">
                            <Heart className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--status-error-text)] block font-bold">
                              OPTICAL TELEMETRY
                            </span>
                            <h4 className="text-sm sm:text-base font-bold text-[var(--text-primary)] font-heading">
                              Real-Time PPG Camera Heart Rate Sensor Logic
                            </h4>
                          </div>
                        </div>

                        <Badge variant="outline" className="text-[10px] font-mono border-[var(--status-error-border)] text-[var(--status-error-text)]">
                          CameraX Optical Sensor
                        </Badge>
                      </div>

                      <PpgWaveform reducedMotion={prefersReduced} />

                      <div className="space-y-3 text-xs text-[var(--text-muted)]">
                        <div className="p-3 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                          <span className="text-[11px] font-mono font-bold text-[var(--status-error-text)] block mb-1">
                            PPG (Photoplethysmography) Camera-Based Sensing Logic
                          </span>
                          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                            The heart-rate monitoring functionality was implemented using{' '}
                            <strong className="text-[var(--text-primary)] font-semibold">
                              PPG (Photoplethysmography) camera-based sensing logic
                            </strong>
                            . By illuminating the user&apos;s fingertip with the smartphone camera flash, the sensing pipeline samples video frames via CameraX at 30 fps to analyze micro-vascular red-channel luminescence variations caused by arterial blood pulsation, extracting the inter-beat interval in real time without peripheral hardware.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                          <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                            <span className="text-[var(--status-error-text)] block font-semibold">Sensor</span>
                            <span className="text-[var(--text-primary)] font-medium">CameraX 30 FPS</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                            <span className="text-[var(--status-error-text)] block font-semibold">Algorithm</span>
                            <span className="text-[var(--text-primary)] font-medium">Peak Detection</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                            <span className="text-[var(--status-error-text)] block font-semibold">Telemetry</span>
                            <span className="text-[var(--text-primary)] font-medium">Red Channel</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                            <span className="text-[var(--status-error-text)] block font-semibold">Storage</span>
                            <span className="text-[var(--text-primary)] font-medium">Room Vitals DB</span>
                          </div>
                        </div>

                        <div className="p-2.5 rounded-lg bg-[var(--status-error-bg)] border border-[var(--status-error-border)] text-[11px] text-[var(--text-secondary)] leading-normal flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[var(--status-error-text)] shrink-0 mt-0.5" />
                          <span>
                            <strong>Non-Diagnostic Disclaimer:</strong> Native hardware-sensing implementation developed to explore mobile optical telemetry feasibility. Intended for wellness demonstration only; not a certified medical device and not for clinical diagnosis.
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Core Features Shown in this screen */}
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--brand-primary)] uppercase tracking-wider font-semibold">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>Key Capabilities</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {feat.featuresShown?.map((f, fIdx) => (
                        <div
                          key={fIdx}
                          className="p-3.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-hover)] transition-colors"
                        >
                          <h4 className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] mb-1 flex items-center gap-2 font-heading">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0" />
                            <span>{f.name}</span>
                          </h4>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed pl-5.5">
                            {f.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Implementation Details */}
                  <div className="p-4 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
                    <div className="flex items-center gap-2 mb-2.5 text-xs font-mono text-[var(--brand-primary)] uppercase tracking-wider font-semibold">
                      <Cpu className="w-3.5 h-3.5 shrink-0" />
                      <span>Technical Architecture</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {feat.technicalDetails?.map((t, tIdx) => (
                        <div
                          key={tIdx}
                          className="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)]"
                        >
                          <span className="text-[11px] font-mono text-[var(--brand-primary)] block font-semibold mb-0.5">
                            {t.label}
                          </span>
                          <span className="text-xs text-[var(--text-muted)] leading-relaxed block">
                            {t.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Tags & Next Screen Guide */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-1.5">
                      {feat.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--brand-sage-light)] text-[var(--brand-primary)] border border-[var(--border-subtle)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {idx < 3 && (
                      <button
                        type="button"
                        onClick={() => scrollToStage(idx + 1)}
                        className="text-xs font-mono text-[var(--brand-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer py-1 font-semibold"
                      >
                        <span>Next: Screen 0{idx + 2}</span>
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right Column: Sticky Android Phone Mockup (5 Cols on Desktop) */}
          <div
            className="order-1 lg:order-2 lg:col-span-5 hidden lg:block sticky self-start w-full transition-[top] duration-200"
            style={{ top: `${phoneTopOffset}px` }}
          >
            <div className="flex flex-col items-center justify-center relative w-full">
              {/* Top Annotation */}
              <div
                className="flex items-center justify-between px-1 mb-2 text-[10px] font-mono text-[var(--text-muted)] select-none"
                style={{ width: `${screenshotWidth}px`, maxWidth: '100%' }}
              >
                <span className="flex items-center gap-1.5 text-[var(--brand-primary)] font-semibold truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] shrink-0" />
                  <span className="truncate">{STAGE_METADATA[activeStageIndex].top}</span>
                </span>
                <span className="text-[var(--text-dim)] shrink-0 ml-2">
                  0{activeStageIndex + 1} / 04
                </span>
              </div>

              {/* Phone Frame */}
              <motion.div
                ref={phoneContainerRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX: prefersReduced ? 0 : rotateX,
                  rotateY: prefersReduced ? 0 : progressRotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative flex items-center justify-center"
              >
                <div
                  ref={screenshotCardRef}
                  className="relative rounded-[32px] p-2 bg-[#141418] shadow-[var(--shadow-lg)] border border-[var(--border-hover)]"
                  style={{
                    height: `clamp(360px, calc(100vh - ${phoneTopOffset + 72}px), 620px)`,
                    aspectRatio: '921 / 2048',
                  }}
                >
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-2.5 bg-black/70 rounded-full z-30 flex items-center justify-center pointer-events-none">
                    <div className="w-2 h-2 rounded-full bg-zinc-900 border border-zinc-700 mr-1.5" />
                    <div className="w-5 h-1 rounded-full bg-zinc-800" />
                  </div>

                  <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-black select-none">
                    {MEDICO_SHOWCASE.features.map((feat, fIdx) => (
                      <motion.img
                        key={feat.screen}
                        src={feat.screen}
                        alt={feat.alt || feat.title}
                        initial={false}
                        animate={{ opacity: activeStageIndex === fIdx ? 1 : 0 }}
                        transition={{ duration: prefersReduced ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                        className="select-none pointer-events-none"
                        loading="eager"
                        draggable={false}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Bottom Telemetry Dock */}
              <div
                className="mt-2.5 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]"
                style={{ width: `${screenshotWidth}px`, maxWidth: '100%' }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Radio className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0" />
                  <span className="font-semibold text-[var(--brand-primary)] truncate text-[11px]">
                    {STAGE_METADATA[activeStageIndex].bottom}
                  </span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--brand-sage-light)] text-[var(--brand-primary)] border border-[var(--brand-sage-border)] shrink-0">
                  {STAGE_METADATA[activeStageIndex].engine}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. LIVE INTERACTIVE PATIENT DOSE PROTOTYPE SANDBOX */}
        <FadeIn direction="up" delay={0.1} className="w-full mb-8">
          <div className="rounded-xl p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-subtle)] text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)]">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)] font-heading">
                    Live Dose Reminder Simulation Sandbox
                  </h3>
                  <span className="text-xs text-[var(--text-muted)]">
                    Interactive state demo illustrating Room DB persistence &amp; AlarmManager adherence updates.
                  </span>
                </div>
              </div>

              <Badge variant="cyan" className="font-mono text-[11px]">
                Interactive State Demo
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-5">
              {/* Adherence Gauge */}
              <div className="md:col-span-4 p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex items-center gap-4">
                <div className="relative w-14 h-14 shrink-0">
                  <svg className="w-14 h-14 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[var(--border-subtle)]"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-[var(--brand-primary)] transition-all duration-500 ease-out"
                      strokeDasharray={doseTaken ? '100, 100' : '94, 100'}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-[var(--brand-primary)]">
                    {doseTaken ? '100%' : '94%'}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase block">
                    Simulated Adherence
                  </span>
                  <strong className="text-sm text-[var(--text-primary)] block font-bold font-mono">
                    {doseTaken ? '100% Complete' : '94% On-Track'}
                  </strong>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {doseTaken ? '4/4 Doses Confirmed' : '3/4 Doses Confirmed'}
                  </span>
                </div>
              </div>

              {/* Dose Card & Action Trigger */}
              <div className="md:col-span-8 p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono text-[var(--brand-primary)] font-bold">
                      {doseTaken ? '[CONFIRMED DOSE]' : '[SCHEDULED DOSE]'}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-dim)]">• 8:00 AM Daily</span>
                  </div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    Metformin 500mg (Oral Tablet)
                  </div>
                  <div className="text-xs text-[var(--text-muted)] font-mono">
                    {doseTaken
                      ? 'Local State: Persisted to Room Database & queued for background sync'
                      : 'Notification Status: Exact AlarmManager alarm armed'}
                  </div>
                </div>

                <Button
                  size="sm"
                  variant={doseTaken ? 'secondary' : 'primary'}
                  onClick={() => setDoseTaken(!doseTaken)}
                  className="shrink-0"
                >
                  {doseTaken ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                      <span>Dose Logged (Undo)</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-3.5 h-3.5 fill-current" />
                      <span>Confirm Taken</span>
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Transition Bridge to 360 & System Architecture */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo('#device-360')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-sage-border)] text-xs font-mono text-[var(--brand-primary)] transition-colors cursor-pointer"
          >
            <span>Explore 360° Interactive POCO F6 Prototype</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </Container>
    </Section>
  )
}
