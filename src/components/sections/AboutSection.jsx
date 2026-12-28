import { useState } from 'react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { Badge } from '../ui/Badge'
import { FadeIn } from '../animations/FadeIn'
import { ABOUT_PILLARS, PERSONAL_INFO } from '../../data/portfolioData'
import { Code, HeartHandshake, GraduationCap, CheckCircle2, Target } from 'lucide-react'

const PILLAR_ICONS = {
  build: Code,
  solve: HeartHandshake,
  learn: GraduationCap,
}

export function AboutSection() {
  const [activePillar, setActivePillar] = useState('build')

  return (
    <Section id="about" spacing="sm" className="bg-[var(--bg-base)]">
      <Container size="xl">
        <FadeIn direction="up" className="mb-4">
          <CornerHeading>Engineering Approach</CornerHeading>
          <p className="mt-1 text-sm text-[var(--text-muted)] max-w-2xl">
            Combining native Android architecture with practical AI systems—prioritizing offline reliability, type safety, and clear user ergonomics.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Code
            const isSelected = activePillar === pillar.id

            return (
              <button
                key={pillar.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActivePillar(pillar.id)}
                className={`text-left p-4 rounded-md border-[1.5px] border-dashed transition-colors cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[var(--brand-sage-light)] border-[var(--brand-sage-border)]'
                    : 'bg-transparent border-[var(--text-dim)]/35 hover:border-[var(--text-dim)]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                        isSelected
                          ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-transparent'
                          : 'bg-[var(--bg-subtle)] text-[var(--brand-primary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-dim)]">
                      {pillar.badge}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[var(--brand-primary)]">
                    {pillar.title}
                  </span>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mt-0.5 mb-1.5 font-heading">
                    {pillar.subtitle}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-[var(--border-subtle)] flex items-center gap-1.5 text-[11px] font-mono text-[var(--brand-primary)]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{pillar.metrics}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Restored Developer Story Narrative */}
        <FadeIn direction="up" delay={0.08} className="mb-5">
          <div className="rounded-md p-5 sm:p-6 bg-transparent border-[1.5px] border-dashed border-[var(--text-dim)]/35 text-left">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-3 flex flex-row md:flex-col items-center gap-3 md:text-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-subtle)] shrink-0">
                  <img
                    src="/assets/profile.webp"
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top select-none"
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="block text-sm font-bold text-[var(--text-primary)] font-heading">
                    {PERSONAL_INFO.name}
                  </span>
                  <span className="block text-[11px] text-[var(--text-muted)] font-mono">
                    {PERSONAL_INFO.title}
                  </span>
                </div>
              </div>

              <div className="md:col-span-9 space-y-2.5">
                <Badge variant="cyan" className="text-[11px] font-mono">
                  <Target className="w-3 h-3" />
                  <span>The Developer Story</span>
                </Badge>

                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)] tracking-tight font-heading">
                  Bridging Native Android Precision with Intelligent AI
                </h3>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  As a 4th-year B.Tech CSE (AIML) student at KMCLU Lucknow, my focus extends beyond theoretical models to practical application execution. When developing{' '}
                  <strong className="text-[var(--brand-primary)] font-semibold">Medico Reminder</strong>, I witnessed firsthand how crucial offline reliability and proactive tracking are when daily wellness is involved. This drove the architectural choice of Kotlin Jetpack Compose paired with local Room persistence, on-device OCR medicine scanning, real-time PPG camera heart rate sensing, and conversational AI assistance.
                </p>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Whether architecting reactive Android interfaces with MVVM and Hilt, containerized Python/FastAPI microservices, or modern web platforms, I emphasize clean separation of concerns, reliable state, and tactile user experiences.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Compact Technical Profile Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
          <div className="p-3 rounded-md bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
            <span className="text-[10px] text-[var(--text-dim)] uppercase block">Focus</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">Android + AI</span>
            <span className="block text-[11px] text-[var(--text-muted)] font-sans mt-0.5">Compose &amp; CameraX</span>
          </div>

          <div className="p-3 rounded-md bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
            <span className="text-[10px] text-[var(--text-dim)] uppercase block">Education</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">B.Tech CSE (AIML)</span>
            <span className="block text-[11px] text-[var(--text-muted)] font-sans mt-0.5">KMCLU Lucknow • 2023 – 2027 (Expected)</span>
          </div>

          <div className="p-3 rounded-md bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
            <span className="text-[10px] text-[var(--text-dim)] uppercase block">Architecture</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">MVVM / Clean</span>
            <span className="block text-[11px] text-[var(--text-muted)] font-sans mt-0.5">Flow, Hilt &amp; Room</span>
          </div>

          <div className="p-3 rounded-md bg-[var(--bg-subtle)]/60 border border-[var(--border-subtle)]">
            <span className="text-[10px] text-[var(--text-dim)] uppercase block">Persistence</span>
            <span className="text-sm font-bold text-[var(--text-primary)]">Offline-First</span>
            <span className="block text-[11px] text-[var(--text-muted)] font-sans mt-0.5">Local Room SQLite</span>
          </div>
        </div>
      </Container>
    </Section>
  )
}
