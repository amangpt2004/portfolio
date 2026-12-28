import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MapPin, Timer } from 'lucide-react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { MusicPlayer } from '../music/MusicPlayer'
import { SwarmCursors } from '../swarm/SwarmCursors'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { PERSONAL_INFO } from '../../data/portfolioData'

const istFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})

function ProfileHeadline({ prefersReduced }) {
  const [index, setIndex] = useState(0)
  const [now, setNow] = useState(() => istFormatter.format(new Date()))

  useEffect(() => {
    if (prefersReduced) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((curr) => (curr + 1) % PERSONAL_INFO.roles.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [prefersReduced])

  useEffect(() => {
    const timer = window.setInterval(() => setNow(istFormatter.format(new Date())), 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div data-profile-headline="">
      <span className="sr-only">{PERSONAL_INFO.roles.join(', ')}</span>
      <div aria-hidden="true" className="mt-1 h-5 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={prefersReduced ? 0 : index}
            initial={prefersReduced ? false : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={prefersReduced ? undefined : { y: -12, opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.3, ease: 'easeOut' }}
            className="truncate font-mono text-[13px] leading-5 text-[hsl(var(--muted-foreground))]"
          >
            {PERSONAL_INFO.roles[prefersReduced ? 0 : index]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] leading-5 text-[hsl(var(--muted-foreground))]">
        <span className="inline-flex items-center gap-1">
          <MapPin aria-hidden="true" size={12} className="shrink-0" />
          {PERSONAL_INFO.location}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span
          className="inline-flex items-center gap-1"
          title="Current time in India (IST, UTC+05:30)"
        >
          <Timer aria-hidden="true" size={12} className="shrink-0" />
          <time className="inline-block min-w-[11ch] tabular-nums">{now}</time>
        </span>
      </div>
    </div>
  )
}

/**
 * Exact replica of SanskarGupta.dev src/components/about-section.tsx + profile-picture.tsx + listening-widget.tsx.
 * Preserves Aman Gupta's real profile picture upfront inside the -rotate-3 #00adb5-backed card,
 * with the live vinyl MusicPlayer directly underneath.
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll()
  const prefersReduced = useReducedMotion()

  return (
    <Section id="about" spacing="none" className="bg-[hsl(var(--background))] pt-4 pb-2 sm:pt-6">
      <Container size="xl">
        <div className="grid min-w-0 gap-8 sm:gap-4 md:grid-cols-3">
          {/* Left Column (2/3) — Exact SanskarGupta.dev AboutSection copy rhythm */}
          <div className="order-2 min-w-0 space-y-3 sm:order-1 md:col-span-2">
            <div>
              <h1 className="font-ubuntu text-lg font-semibold sm:text-xl text-[hsl(var(--foreground))]">
                {PERSONAL_INFO.name}{' '}
                <span className="font-normal text-teal-700 dark:text-[#00adb5]">
                  aka Ashwani
                </span>
              </h1>
              <ProfileHeadline prefersReduced={prefersReduced} />
            </div>

            <p className="text-base font-normal text-[hsl(var(--muted-foreground))] font-sans leading-relaxed">
              <span>Product-focused Software &amp; Application Developer</span> specializing in Android,
              Full-Stack &amp; AI systems. I turn ideas into{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">
                offline-resilient, production-ready applications
              </span>{' '}
              with clean MVVM architecture and modern UI/UX.
            </p>

            <p className="text-base font-normal text-[hsl(var(--muted-foreground))] font-sans leading-relaxed">
              Lead Developer &amp; Architect of{' '}
              <a
                href="#medico"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#medico')
                }}
                className="text-teal-700 dark:text-[#00adb5] hover:underline"
              >
                Medico Reminder
              </a>{' '}
              &mdash; featuring <span className="text-teal-700 dark:text-[#00adb5]">Kotlin, Jetpack Compose, Room DB</span>,{' '}
              CameraX OCR prescription scanning,{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">15-minute missed-dose FCM family alerts</span>,{' '}
              real-time <span className="text-teal-700 dark:text-[#00adb5]">PPG camera heart-rate sensing</span>, and
              a Groq/Gemini AI Health Companion.{' '}
              <a
                href="#device-360"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#device-360')
                }}
                className="text-teal-700 dark:text-[#00adb5] hover:underline"
              >
                Watch 360&deg; demo &rarr;
              </a>
            </p>

            <p className="text-base font-normal text-[hsl(var(--muted-foreground))] font-sans leading-relaxed">
              Built <span className="text-teal-700 dark:text-[#00adb5]">Studdy-Buddy AI</span> with{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">Next.js 15, Gemini AI, and Stripe</span>, and{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">FaceQuest</span> via{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">Python, OpenCV</span>, and PostgreSQL. Previously
              interned at <span className="text-teal-700 dark:text-[#00adb5]">NEMI</span> (cutting GCP audit time by{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">40%</span>) and{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">Oasis InfoByte</span> (reducing API calls by{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">35%</span> via Room caching).
            </p>

            <p className="text-base font-normal text-[hsl(var(--muted-foreground))] font-sans leading-relaxed">
              Senior Undergraduate (4th Year){' '}
              <span className="text-teal-700 dark:text-[#00adb5]">B.Tech CSE (AI &amp; ML)</span> at KMCLU Lucknow{' '}
              <span className="text-teal-700 dark:text-[#00adb5]">(2023&ndash;2027 Expected)</span>. Head down,
              code up, goal clear.
            </p>

            <p className="text-base font-normal text-[hsl(var(--muted-foreground))] font-sans leading-relaxed sm:!mt-4">
              <span className="text-teal-700 dark:text-[#00adb5]">Open to Work:</span> Full-Time,
              Freelance, or Collabs.{' '}
              <a
                href="#contact"
                aria-label="Let's talk"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('#contact')
                }}
                className="el-focus-styles text-[hsl(var(--ring))] hover:underline"
              >
                Let&apos;s talk.
              </a>
            </p>
          </div>

          {/* Right Column (1/3) — Exact SanskarGupta.dev ProfilePicture + Vinyl MusicPlayer */}
          <div className="order-1 min-w-0 space-y-6 sm:order-2 max-w-[260px] mx-auto md:max-w-none w-full">
            <div className="relative aspect-square" data-profile-picture="">
              <div className="absolute inset-0 -z-0 rounded-md bg-[#00adb5]" />
              <div className="relative size-full -rotate-3 overflow-hidden rounded-md bg-[hsl(var(--background))] shadow-md">
                <img
                  src="/assets/profile.webp"
                  alt="Aman Gupta"
                  className="pointer-events-none select-none size-full object-cover object-top"
                />
              </div>
              <SwarmCursors />
            </div>

            <MusicPlayer />
          </div>
        </div>
      </Container>
    </Section>
  )
}
