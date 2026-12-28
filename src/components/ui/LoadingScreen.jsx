import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * Exact 1:1 port of SanskarGupta.dev src/components/ui/loading-screen.tsx
 * Uses /loader.mp4 on #0a0a0a with w-64 max-w-[80vw], 2725ms duration,
 * and upward curtain exit (duration 1.1s, ease [0.76, 0, 0.24, 1]).
 */
function LoadingOverlay({ onSkip }) {
  const videoRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const root = document.documentElement
    const rootOverflow = root.style.overflow
    const bodyOverflow = document.body.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onSkip?.()
      }
    }
    window.addEventListener('keydown', onKey)

    return () => {
      root.style.overflow = rootOverflow
      document.body.style.overflow = bodyOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [onSkip])

  useEffect(() => {
    if (!videoRef.current) return
    videoRef.current.currentTime = 0
    if (reducedMotion) videoRef.current.pause()
    else void videoRef.current.play().catch(() => {})
  }, [reducedMotion])

  return (
    <motion.div
      data-site-loader=""
      role="status"
      aria-live="polite"
      aria-label="Loading page"
      onClick={onSkip}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0a] cursor-pointer"
      initial={false}
      exit={{ y: reducedMotion ? 0 : '-100%', opacity: reducedMotion ? 0 : 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onError={onSkip}
        className="w-64 max-w-[80vw] motion-reduce:hidden"
      >
        <source src="/loader.mp4" type="video/mp4" />
      </video>
      <span className="sr-only">Loading page</span>
    </motion.div>
  )
}

const LOADER_SEEN_KEY = 'portfolio:loader-seen'

export function LoadingScreen() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try {
      return sessionStorage.getItem(LOADER_SEEN_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) return
    try {
      sessionStorage.setItem(LOADER_SEEN_KEY, '1')
    } catch {
      // ignore storage errors
    }
    const timer = window.setTimeout(() => setVisible(false), 2725)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && <LoadingOverlay key="site-loader" onSkip={() => setVisible(false)} />}
    </AnimatePresence>
  )
}
