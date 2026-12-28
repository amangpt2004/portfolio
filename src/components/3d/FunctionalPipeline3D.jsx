import { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'
import {
  User,
  Smartphone,
  Heart,
  Cpu,
  Activity,
  ShieldCheck,
  Layers,
  ArrowRight,
} from 'lucide-react'

const PIPELINE_LAYERS = [
  {
    id: 'user',
    step: '01',
    layer: 'Client Layer',
    title: 'Patient Touchpoint',
    desc: 'Touch-first interactions & optical camera capture',
    icon: User,
  },
  {
    id: 'android-app',
    step: '02',
    layer: 'Core Engine',
    title: 'Android Native Client',
    desc: 'Room DB local persistence & exact AlarmManager',
    icon: Smartphone,
  },
  {
    id: 'ppg-sensor',
    step: '03',
    layer: 'Sensor Layer',
    title: 'PPG Heart Rate Engine',
    desc: 'CameraX 30 FPS optical micro-vascular analysis',
    icon: Heart,
  },
  {
    id: 'ai-engine',
    step: '04',
    layer: 'Inference Layer',
    title: 'AI Clinical Companion',
    desc: 'Groq & Gemini sub-second conversational guidance',
    icon: Cpu,
  },
  {
    id: 'water-protocol',
    step: '05',
    layer: 'Adherence Layer',
    title: 'Hydration & Steps Engine',
    desc: 'Pedometer sensor & multi-context Water Protocol',
    icon: Activity,
  },
  {
    id: 'caregiver',
    step: '06',
    layer: 'Recipient Layer',
    title: 'Care Circle Bridge',
    desc: 'Encrypted escalation alerts & compliance sync',
    icon: ShieldCheck,
  },
]

/**
 * FunctionalPipeline3D
 * Layered, interactive isometric 3D architectural system visualization
 * Grounded directly in Medico's verified engineering specs.
 */
export function FunctionalPipeline3D({
  selectedNodeId,
  hoveredNodeId = null,
  onHoverNode,
  onSelectNode,
  className,
}) {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef(null)
  const inView = useInView(containerRef, { margin: '0px 0px -15% 0px' })
  const [litNodeIndex, setLitNodeIndex] = useState(0)

  useEffect(() => {
    if (!inView || prefersReduced) return
    const timer = setInterval(() => {
      setLitNodeIndex((prev) => (prev + 1) % PIPELINE_LAYERS.length)
    }, 1400)
    return () => clearInterval(timer)
  }, [inView, prefersReduced])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 120, damping: 24 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24 })

  const rotateX = useTransform(springY, [-0.5, 0.5], ['10deg', '3deg'])
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e) => {
    if (prefersReduced || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const activeIndex = PIPELINE_LAYERS.findIndex((l) => l.id === selectedNodeId)
  const safeActiveIndex = activeIndex >= 0 ? activeIndex : 1

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'relative rounded-xl p-4 bg-[#0B0C10] border border-zinc-800 overflow-hidden [perspective:1000px]',
        className
      )}
    >
      {/* Visual Header */}
      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#00ADB5]" />
          <span className="text-[11px] font-mono font-semibold text-zinc-100 uppercase tracking-wider">
            3D Pipeline Stack
          </span>
        </div>
        <span className="text-[10px] font-mono text-[#00ADB5] bg-[#00ADB5]/10 px-2 py-0.5 rounded border border-[#00ADB5]/30">
          Tier 0{safeActiveIndex + 1} / 06
        </span>
      </div>

      {/* 3D Isometric / Layered Architecture Stack */}
      <motion.div
        style={{
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 py-1"
      >
        {PIPELINE_LAYERS.map((layer, idx) => {
          const isSelected = selectedNodeId === layer.id
          const isHovered = hoveredNodeId === layer.id
          const isAnyHovered = Boolean(hoveredNodeId)
          const isDimmed = isAnyHovered && !isHovered
          const isLit = isSelected || isHovered || (!isAnyHovered && litNodeIndex === idx)
          const LayerIcon = layer.icon
          const targetZ = prefersReduced ? 0 : isHovered ? 28 : isSelected ? 22 : inView ? idx * 5 - 10 : 0

          return (
            <motion.button
              key={layer.id}
              type="button"
              onClick={() => onSelectNode?.(layer.id)}
              onPointerEnter={() => onHoverNode?.(layer.id)}
              onPointerLeave={() => onHoverNode?.(null)}
              animate={{
                z: targetZ,
                scale: isHovered ? 1.02 : isSelected ? 1.01 : isDimmed ? 0.98 : 1,
                opacity: isDimmed ? 0.45 : 1,
              }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: 'preserve-3d' }}
              className={cn(
                'relative p-2.5 rounded-lg text-left transition-colors duration-200 cursor-pointer border flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00ADB5]',
                isHovered || isSelected
                  ? 'bg-[#00ADB5]/15 border-[#00ADB5]/70'
                  : isLit
                  ? 'bg-zinc-900 border-[#00ADB5]/35'
                  : 'bg-zinc-950/80 border-zinc-800 hover:border-zinc-700'
              )}
            >
              <div className="flex items-center justify-between w-full mb-1.5">
                <div className="flex items-center gap-1.5">
                  <div
                    className={cn(
                      'w-6 h-6 rounded flex items-center justify-center text-xs font-mono font-bold transition-colors',
                      isSelected || isLit
                        ? 'bg-[#00ADB5] text-zinc-950'
                        : 'bg-zinc-800 text-zinc-300'
                    )}
                  >
                    <LayerIcon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">
                    {layer.step}
                  </span>
                </div>

                {isSelected || isLit ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ADB5]" />
                ) : (
                  <ArrowRight className="w-3 h-3 text-zinc-600" />
                )}
              </div>

              <div>
                <span className="text-xs font-semibold block truncate leading-tight text-zinc-100">
                  {layer.title}
                </span>
                <span className="text-[10px] font-mono text-[#00ADB5] block mt-0.5 truncate">
                  {layer.layer}
                </span>
                <span className="text-[10px] text-zinc-400 block mt-1 line-clamp-2 leading-snug">
                  {layer.desc}
                </span>
              </div>
            </motion.button>
          )
        })}
      </motion.div>

      {/* Synchronized Data Flow Telemetry Bar */}
      <div className="mt-3 pt-2 border-t border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="flex items-center gap-1.5 text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ADB5]" />
          Active Layer: <strong className="text-[#00ADB5]">{PIPELINE_LAYERS[safeActiveIndex].title}</strong>
        </span>
        <span className="text-zinc-500 hidden sm:inline">
          Click any tier to inspect
        </span>
      </div>
    </div>
  )
}
