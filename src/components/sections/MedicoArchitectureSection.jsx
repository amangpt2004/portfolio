import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Section } from '../layout/Section'
import { Container } from '../layout/Container'
import { CornerHeading } from '../ui/CornerHeading'
import { Badge } from '../ui/Badge'
import { FadeIn } from '../animations/FadeIn'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { MEDICO_ARCHITECTURE_NODES } from '../../data/portfolioData'
import { cn } from '../../lib/utils'
import { FunctionalPipeline3D } from '../3d/FunctionalPipeline3D'
import {
  User,
  Smartphone,
  Heart,
  Cpu,
  Activity,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Lock,
  Server,
  Zap,
  Radio,
  Sparkles,
  ExternalLink,
} from 'lucide-react'

const NODE_EXTENDED_SPECS = {
  user: {
    step: '01',
    layer: 'Client Layer',
    phase: 'Touch & Sensing Input',
    pipelineRole: 'Patient Touchpoint & Optical Capture',
    ingestion: 'Fingertip lens contact, scheduled dose confirmations, step goals, and Water Protocol logging.',
    dispatches: 'Raw 30 FPS optical frames to CameraX analyzer and UI interaction events to ViewModels.',
    runtimeContext: 'Touch-First Jetpack Compose UI (Material 3)',
    storagePolicy: 'Zero cloud transit without confirmation; biometric frames processed strictly in volatile memory.',
    faultTolerance: 'Local fallback guidance if camera lens coverage or illumination is suboptimal.',
  },
  'android-app': {
    step: '02',
    layer: 'Core Engine',
    phase: 'Client Orchestration',
    pipelineRole: 'Offline-First Application Engine & UDF State',
    ingestion: 'User medication routines, prescription scans, hardware sensor streams, and Room DB queries.',
    dispatches: 'Unidirectional state updates, exact AlarmManager notifications, and Room DAO transactions.',
    runtimeContext: 'Kotlin, Jetpack Compose, MVVM, Hilt, Coroutines & Flow',
    storagePolicy: '100% offline persistence in Room DB; zero cloud dependency for on-time medication alarms.',
    faultTolerance: 'Survives Android Doze mode and manufacturer battery restrictions via foreground services.',
  },
  'ppg-sensor': {
    step: '03',
    layer: 'Sensor Layer',
    phase: 'Photoplethysmography Analysis',
    pipelineRole: 'Micro-Vascular Optical Signal Processing',
    ingestion: 'CameraX video stream illuminated by LED flash, isolating capillary bed red-channel variations.',
    dispatches: 'Arterial pulse waveform telemetry, systolic peak intervals, and calculated 72 BPM estimate.',
    runtimeContext: 'CameraX ImageAnalysis (30 FPS) & Local Signal Filtering',
    storagePolicy: 'Pulse records logged in Room DB daily vitals table; raw video frames discarded immediately.',
    faultTolerance: 'Mobile sensing demonstration; non-diagnostic wellness measurement, not a certified medical device.',
  },
  'ai-engine': {
    step: '04',
    layer: 'Inference Layer',
    phase: 'Conversational Guidance',
    pipelineRole: 'Contextual Health Companion & Drug Guidance',
    ingestion: 'Natural voice input (Android SpeechRecognizer) or typed queries via Ask Medico interface.',
    dispatches: 'Sub-second token streaming of lifestyle suggestions, dose timing explanations, and dietary tips.',
    runtimeContext: 'Groq (Llama 3) & Google Gemini APIs with Structured Health Prompts',
    storagePolicy: 'Session history cached locally; clinical safety guardrails enforce non-prescriptive disclaimers.',
    faultTolerance: 'Graceful offline state if network drops; full core reminder and vitals features remain functional.',
  },
  'water-protocol': {
    step: '05',
    layer: 'Adherence Layer',
    phase: 'Behavioral Adherence Tracking',
    pipelineRole: 'Adaptive Hydration & Movement Engine',
    ingestion: 'Hardware step-counter sensor events, bottle barcode scans, and contextual mode toggles.',
    dispatches: 'Calculated distance (km), active calorie burn (kcal), and adaptive hydration volume goals (2.5L).',
    runtimeContext: 'Android SensorManager Step Counter & Context State Dispatcher',
    storagePolicy: 'Hourly water intake logs and daily step milestones persisted in local Room tables.',
    faultTolerance: 'Recalculates targets dynamically across Normal, Work, Workout, Hot Day, and Recovery modes.',
  },
  caregiver: {
    step: '06',
    layer: 'Recipient Layer',
    phase: 'Care Circle Synchronization',
    pipelineRole: 'Escalation & Family Assurance Bridge',
    ingestion: 'Unconfirmed medication timeouts, missed dose logs, and critical adherence milestone events.',
    dispatches: 'Priority push notifications and status summaries dispatched to designated family caregiver channels.',
    runtimeContext: 'Asynchronous Cloud Sync & Notification Channels',
    storagePolicy: 'Syncs encrypted adherence records upon connectivity; preserves historical compliance logs.',
    faultTolerance: 'Retries with exponential backoff; local notifications always ring patient device first.',
  },
}

const NODE_ICONS = {
  User: User,
  Smartphone: Smartphone,
  Heart: Heart,
  Cpu: Cpu,
  Activity: Activity,
  ShieldCheck: ShieldCheck,
}

export function MedicoArchitectureSection() {
  const [selectedNodeId, setSelectedNodeId] = useState('android-app')
  const [hoveredNodeId, setHoveredNodeId] = useState(null)
  const [navHeight, setNavHeight] = useState(57)
  const { scrollTo } = useSmoothScroll()
  const tabListRef = useRef(null)

  useEffect(() => {
    const updateNavHeight = () => {
      if (typeof window !== 'undefined') {
        const cssVar = getComputedStyle(document.documentElement)
          .getPropertyValue('--navbar-height')
          .trim()
        if (cssVar) {
          const parsed = parseInt(cssVar, 10)
          if (!isNaN(parsed) && parsed > 0) {
            setNavHeight(parsed)
            return
          }
        }
        const header = document.querySelector('header')
        if (header) {
          const rect = header.getBoundingClientRect()
          if (rect.height > 0) {
            setNavHeight(Math.round(rect.height))
          }
        }
      }
    }

    updateNavHeight()
    window.addEventListener('resize', updateNavHeight, { passive: true })
    return () => window.removeEventListener('resize', updateNavHeight)
  }, [])

  const selectedIndex = MEDICO_ARCHITECTURE_NODES.findIndex(
    (node) => node.id === selectedNodeId
  )
  const safeIndex = selectedIndex >= 0 ? selectedIndex : 1
  const selectedNode = MEDICO_ARCHITECTURE_NODES[safeIndex]
  const selectedSpecs = NODE_EXTENDED_SPECS[selectedNode.id] || NODE_EXTENDED_SPECS['android-app']
  const SelectedIcon = NODE_ICONS[selectedNode.icon] || Server

  const handleSelectNode = useCallback((nodeId) => {
    setSelectedNodeId(nodeId)
  }, [])

  const handlePrevNode = useCallback(() => {
    const prevIdx = (safeIndex - 1 + MEDICO_ARCHITECTURE_NODES.length) % MEDICO_ARCHITECTURE_NODES.length
    setSelectedNodeId(MEDICO_ARCHITECTURE_NODES[prevIdx].id)
  }, [safeIndex])

  const handleNextNode = useCallback(() => {
    const nextIdx = (safeIndex + 1) % MEDICO_ARCHITECTURE_NODES.length
    setSelectedNodeId(MEDICO_ARCHITECTURE_NODES[nextIdx].id)
  }, [safeIndex])

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        handleNextNode()
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        handlePrevNode()
      } else if (e.key === 'Home') {
        e.preventDefault()
        setSelectedNodeId(MEDICO_ARCHITECTURE_NODES[0].id)
      } else if (e.key === 'End') {
        e.preventDefault()
        setSelectedNodeId(MEDICO_ARCHITECTURE_NODES[MEDICO_ARCHITECTURE_NODES.length - 1].id)
      }
    },
    [handleNextNode, handlePrevNode]
  )

  const stickyNavTop = navHeight + 16

  return (
    <Section
      id="architecture"
      spacing="default"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)] relative overflow-visible"
    >
      <Container size="xl" className="relative z-10">
        {/* Section Header */}
        <FadeIn direction="up" className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <CornerHeading>System Topology &amp; Architecture</CornerHeading>
            <span className="text-[11px] font-mono text-[var(--brand-primary)] px-2 py-0.5 rounded bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)]">
              6-Node Interactive Pipeline
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] tracking-tight mb-2 font-heading">
            End-to-End Mobile Pipeline
          </h3>

          <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-2xl">
            Inspect how Medico&apos;s reactive Android engine, optical PPG sensing logic, offline Room persistence, and AI clinical companion synchronize across each stage.
          </p>
        </FadeIn>

        {/* Interactive Architecture Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-8">
          {/* Left Column: Pipeline Sequence */}
          <div
            className="lg:col-span-5 lg:sticky self-start flex flex-col space-y-2.5 transition-[top] duration-200"
            style={{ top: `${stickyNavTop}px` }}
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--brand-primary)] font-semibold flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5" />
                Pipeline Sequence
              </span>
              <span className="text-[11px] font-mono text-[var(--text-dim)] bg-[var(--bg-subtle)] px-2 py-0.5 rounded border border-[var(--border-subtle)]">
                Node {safeIndex + 1} / {MEDICO_ARCHITECTURE_NODES.length}
              </span>
            </div>

            {/* Tablist Container */}
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Medico Architecture Pipeline Nodes"
              onKeyDown={handleKeyDown}
              className="relative flex flex-col space-y-1.5 rounded-xl p-2.5 bg-[var(--bg-card)] border border-[var(--border-subtle)]"
            >
              {MEDICO_ARCHITECTURE_NODES.map((node) => {
                const isSelected = selectedNodeId === node.id
                const isHovered = hoveredNodeId === node.id
                const isAnyHovered = Boolean(hoveredNodeId)
                const isDimmed = isAnyHovered && !isHovered
                const specs = NODE_EXTENDED_SPECS[node.id]
                const NodeIcon = NODE_ICONS[node.icon] || Server

                return (
                  <button
                    key={node.id}
                    id={`arch-tab-${node.id}`}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`arch-panel-${node.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectNode(node.id)}
                    onPointerEnter={() => setHoveredNodeId(node.id)}
                    onPointerLeave={() => setHoveredNodeId(null)}
                    className={cn(
                      'group relative w-full rounded-lg p-2.5 text-left transition-all duration-150 cursor-pointer flex items-center justify-between border min-h-[44px]',
                      isHovered
                        ? 'bg-[var(--brand-sage-light)] border-[var(--brand-primary)]'
                        : isSelected
                        ? 'bg-[var(--brand-sage-light)] border-[var(--brand-sage-border)]'
                        : 'bg-[var(--bg-subtle)]/50 border-[var(--border-subtle)] text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]',
                      isDimmed && 'opacity-50'
                    )}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={cn(
                          'w-7 h-7 rounded-md shrink-0 flex items-center justify-center font-mono text-xs font-bold transition-colors',
                          isSelected
                            ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                            : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        )}
                      >
                        <NodeIcon className="w-3.5 h-3.5" />
                      </div>

                      <div className="min-w-0 text-left">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              'text-xs font-semibold leading-snug truncate font-heading',
                              isSelected ? 'text-[var(--brand-primary)]' : 'text-[var(--text-primary)]'
                            )}
                          >
                            {node.title}
                          </span>
                          <span className="text-[10px] font-mono text-[var(--text-dim)] shrink-0 hidden sm:inline">
                            [{specs.step}]
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-[var(--text-muted)] block truncate">
                          {node.category} • {specs.phase}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={cn(
                        'w-3.5 h-3.5 shrink-0 ml-2 transition-transform',
                        isSelected ? 'text-[var(--brand-primary)] translate-x-0.5' : 'text-[var(--text-dim)]'
                      )}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right Column: Node Inspector Panel */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between px-1 mb-2.5">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--brand-primary)] font-semibold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                Technical Node Inspector
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrevNode}
                  className="p-1.5 rounded-md bg-[var(--bg-card)] hover:bg-[var(--brand-sage-light)] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors cursor-pointer"
                  aria-label="Previous architecture node"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextNode}
                  className="p-1.5 rounded-md bg-[var(--bg-card)] hover:bg-[var(--brand-sage-light)] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors cursor-pointer"
                  aria-label="Next architecture node"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                id={`arch-panel-${selectedNode.id}`}
                role="tabpanel"
                aria-labelledby={`arch-tab-${selectedNode.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border-subtle)] text-left space-y-5"
              >
                {/* Panel Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)] shrink-0">
                      <SelectedIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-[var(--text-primary)] font-heading tracking-tight">
                        {selectedNode.title}
                      </h4>
                      <span className="text-xs font-mono text-[var(--text-muted)] block">
                        {selectedSpecs.layer} • Step {selectedSpecs.step} of 06
                      </span>
                    </div>
                  </div>

                  <Badge variant="cyan" className="text-[11px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                    {selectedNode.status}
                  </Badge>
                </div>

                {/* Primary Responsibility Statement */}
                <div>
                  <span className="text-[10px] font-mono text-[var(--text-dim)] uppercase tracking-wider block mb-1">
                    Pipeline Role
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedNode.description}
                  </p>
                </div>

                {/* Functional 3D Layered System Architecture Visualization */}
                <FunctionalPipeline3D
                  selectedNodeId={selectedNode.id}
                  hoveredNodeId={hoveredNodeId}
                  onHoverNode={setHoveredNodeId}
                  onSelectNode={handleSelectNode}
                />

                {/* 2-Column Telemetry Flow Card */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                      <span className="text-[11px] font-mono text-[var(--brand-primary)] font-bold uppercase">
                        Inputs Ingested
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {selectedSpecs.ingestion}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)]" />
                      <span className="text-[11px] font-mono text-[var(--brand-primary)] font-bold uppercase">
                        Dispatched Actions
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {selectedSpecs.dispatches}
                    </p>
                  </div>
                </div>

                {/* Technical Runtime Specifications Table */}
                <div className="p-4 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] space-y-2 font-mono text-xs">
                  <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider font-semibold block">
                    Technical Specifications &amp; Invariants
                  </span>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1.5 border-b border-[var(--border-subtle)]">
                    <span className="text-[var(--text-muted)]">Core Stack:</span>
                    <strong className="text-[var(--brand-primary)] sm:text-right font-medium">
                      {selectedNode.tech}
                    </strong>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1.5 border-b border-[var(--border-subtle)]">
                    <span className="text-[var(--text-muted)]">Runtime Context:</span>
                    <strong className="text-[var(--text-primary)] sm:text-right font-medium">
                      {selectedSpecs.runtimeContext}
                    </strong>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-1.5 border-b border-[var(--border-subtle)]">
                    <span className="text-[var(--text-muted)]">Storage &amp; Privacy:</span>
                    <strong className="text-[var(--text-secondary)] sm:text-right font-medium">
                      {selectedSpecs.storagePolicy}
                    </strong>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pt-1">
                    <span className="text-[var(--text-muted)]">Fault Tolerance:</span>
                    <strong className="text-[var(--brand-primary)] sm:text-right font-medium">
                      {selectedSpecs.faultTolerance}
                    </strong>
                  </div>
                </div>

                {/* Panel Footer Anchor */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-dim)] border-t border-[var(--border-subtle)]">
                  <span className="flex items-center gap-1.5 text-[var(--brand-primary)] font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    Medico Android Architecture
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo('#medico')
                    }}
                    className="inline-flex items-center gap-1 text-xs text-[var(--brand-primary)] hover:underline cursor-pointer py-1"
                  >
                    <span>Jump to Screen Showcase</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Pillars: 3 Core Engineering Invariants */}
        <FadeIn direction="up" delay={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
            <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)] shrink-0">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-heading">Offline-First Resilience</h4>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Patient routines and exact dose reminders are stored locally in Room DB, executing reliably even offline or in Doze mode.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)] shrink-0">
                  <Heart className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-heading">Hardware Sensing Bus</h4>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                CameraX PPG pulse analysis and pedometer step tracking interface directly with phone hardware without external wearables.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-md bg-[var(--brand-sage-light)] border border-[var(--brand-sage-border)] flex items-center justify-center text-[var(--brand-primary)] shrink-0">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-sm font-bold text-[var(--text-primary)] font-heading">Safety-First Guardrails</h4>
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                AI Health Buddy operates with structured prompt boundaries prioritizing non-prescriptive guidance and non-diagnostic disclosures.
              </p>
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  )
}
