import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * Exact replica of SanskarGupta.dev LoadingScreen (curtain exit y: -100%, 1.1s [0.76, 0, 0.24, 1]),
 * featuring a photorealistic Lion emerging from pitch black (#0a0a0a).
 * Respects prefers-reduced-motion and supports click/Escape/programmatic skip.
 */
function LionLoadingOverlay({ onSkip }) {
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    const prevRootOverflow = root.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onSkip()
      }
    }
    window.addEventListener('keydown', handleKey)

    return () => {
      root.style.overflow = prevRootOverflow
      document.body.style.overflow = prevBodyOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onSkip])

  return (
    <motion.div
      data-site-loader=""
      role="status"
      aria-live="polite"
      aria-label="Loading Aman Gupta portfolio"
      onClick={onSkip}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black cursor-pointer select-none overflow-hidden"
      initial={false}
      exit={{ y: reducedMotion ? 0 : '-100%', opacity: reducedMotion ? 0 : 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.05, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Subtle radial spotlight behind the lion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(212, 162, 76, 0.08) 0%, rgba(0, 0, 0, 0) 44%)',
        }}
      />

      {/* Photorealistic lion reveal — seamless black-on-black feather */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-64 sm:w-72 md:w-80 aspect-square overflow-hidden"
        style={{
          maskImage: 'radial-gradient(circle at 50% 48%, black 38%, rgba(0,0,0,0.6) 58%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 48%, black 38%, rgba(0,0,0,0.6) 58%, transparent 80%)',
        }}
      >
        <img
          src="/assets/lion-intro.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
          style={{
            animation: reducedMotion ? 'none' : 'lion-breathe 2.6s ease-in-out infinite',
            filter: 'contrast(1.06) brightness(0.98)',
          }}
        />
        {/* Subtle rim sheen sweeping across the mane */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, transparent 35%, rgba(255, 224, 168, 0.18) 50%, transparent 65%)',
              animation: 'lion-sheen 2.1s ease-in-out 0.25s 1 both',
            }}
          />
        )}
      </motion.div>

      {/* Minimal monochrome identity + hairline progress bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-2 flex flex-col items-center gap-3"
      >
        <span className="font-ubuntu text-sm tracking-[0.28em] uppercase text-zinc-200 font-medium">
          Aman Gupta
        </span>
        <div className="h-[1.5px] w-32 overflow-hidden rounded-full bg-zinc-800">
          <motion.div
            className="h-full origin-left bg-[#00adb5]"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-zinc-500">
          Click or press Esc to skip
        </span>
      </motion.div>

      <span className="sr-only">Loading portfolio</span>
    </motion.div>
  )
}

export function LionLoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return true
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 2350)
    const onSkipEvent = () => setVisible(false)
    window.addEventListener('lion-loader:skip', onSkipEvent)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('lion-loader:skip', onSkipEvent)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <LionLoadingOverlay key="lion-site-loader" onSkip={() => setVisible(false)} />
      )}
    </AnimatePresence>
  )
}
