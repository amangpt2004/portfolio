import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { FadeIn } from '../animations/FadeIn'
import { GlassCard } from '../ui/Card'
import { Interactive360DeviceExperience } from '../3d/Interactive360DeviceExperience'
import { MEDICO_CHAPTERS } from '../../data/medicoChaptersData'
import { cn } from '../../lib/utils'
import {
  Smartphone,
  Heart,
  Cpu,
  ChevronDown,
  Layers,
  Sparkles,
} from 'lucide-react'

export function DeviceExperienceSection() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [selectedChapterTrigger, setSelectedChapterTrigger] = useState(null)
  const triggerCounterRef = useRef(0)

  const activeChapter = MEDICO_CHAPTERS[activeChapterIndex] || MEDICO_CHAPTERS[0]

  const handleRibbonChapterClick = (idx) => {
    setActiveChapterIndex(idx)
    triggerCounterRef.current += 1
    setSelectedChapterTrigger({ index: idx, id: triggerCounterRef.current })
  }

  return (
    <Section
      id="device-360"
      spacing="default"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <Container size="xl">
        {/* Section Header */}
        <FadeIn direction="up" className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <CornerHeading>360° Interactive Device Prototype</CornerHeading>
            <span className="text-[11px] font-mono text-[var(--brand-primary)] px-2 py-0.5 rounded bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)]">
              12 Synchronized Video Chapters
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight mb-2 font-heading">
            POCO F6 Hardware &amp; Live Medico Application
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
            Drag to orbit in full 360°, switch between front display and rear 50MP + PPG camera array, and watch the continuous looping walkthrough across all 12 synchronized native Android app chapters.
          </p>

          {/* Compact Hardware Identity Badges */}
          <div className="flex flex-wrap items-center gap-2 mt-4 text-xs text-[var(--text-secondary)]">
            <span className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              1.5K Flow AMOLED
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              Rear 30 FPS CameraX PPG
            </span>
            <span className="px-2.5 py-1 rounded-md bg-[var(--bg-subtle)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
              Snapdragon 8s Gen 3
            </span>
          </div>
        </FadeIn>

        {/* 12-FEATURE INTERACTIVE SELECTION RIBBON */}
        <FadeIn direction="up" delay={0.05}>
          <div className="mb-4 overflow-x-auto no-scrollbar pb-1">
            <div className="flex items-center gap-1 min-w-max p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
              {MEDICO_CHAPTERS.map((chap, idx) => {
                const isActive = idx === activeChapterIndex
                return (
                  <button
                    key={chap.id}
                    onClick={() => handleRibbonChapterClick(idx)}
                    type="button"
                    className={cn(
                      'relative z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-colors duration-150 select-none cursor-pointer',
                      isActive
                        ? 'text-[var(--brand-primary)] font-semibold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeDeviceRibbonPill"
                        className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--brand-sage-border)] shadow-sm -z-10"
                        transition={{ type: 'spring', stiffness: 450, damping: 32, mass: 0.65 }}
                      />
                    )}
                    <span className="font-mono text-[10px] text-[var(--text-dim)]">{chap.number}</span>
                    <span className="tracking-tight whitespace-nowrap">{chap.name}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </FadeIn>

        {/* 360 DEVICE VIEWPORT CONTAINER */}
        <FadeIn direction="up" delay={0.08}>
          <div className="w-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[#09090B]">
            <Interactive360DeviceExperience
              activeChapterIndex={activeChapterIndex}
              onChapterChange={setActiveChapterIndex}
              selectedChapterTrigger={selectedChapterTrigger}
            />
          </div>
        </FadeIn>

        {/* ACTIVE FEATURE ARCHITECTURAL SPECIFICATIONS */}
        <FadeIn direction="up" delay={0.12} className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-6 h-6 rounded-md bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] text-[var(--brand-primary)] font-mono text-xs font-bold">
                    {activeChapter.number}
                  </span>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[var(--text-primary)] font-heading">
                      {activeChapter.name}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">
                      {activeChapter.subtitle}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--brand-primary)] bg-[var(--brand-sage-light)] px-2.5 py-0.5 rounded border border-[var(--brand-sage-border)]">
                  <Sparkles className="w-3 h-3" />
                  <span>{activeChapter.category}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeChapter.specs?.map((spec, sIdx) => (
                  <GlassCard
                    key={sIdx}
                    className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-left shadow-none"
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <Layers className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--brand-primary)] font-semibold">
                        {spec.label}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {spec.value}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="text-center mt-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors"
            >
              <span>Interested in working together? Get in touch</span>
              <ChevronDown className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
            </a>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
