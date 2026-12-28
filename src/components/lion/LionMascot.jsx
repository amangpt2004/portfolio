import { useEffect, useRef, useState } from 'react'

/**
 * Interactive Lion Mascot replacing SanskarGupta.dev's SmoothMascot inside ProfilePicture.
 * - Uses photorealistic lion-mascot.jpg with smooth RAF cursor-tracking 3D tilt,
 *   dynamic lighting sheen, and subtle parallax — zero React state updates on pointermove.
 * - Clicking/booping triggers the exact reference SQUASH keyframe animation + subtle reaction flash.
 * - Fully respects prefers-reduced-motion and pauses tracking while flipped to the real photo.
 */
const SQUASH_FRAMES = [
  { transform: 'scale(1, 1)', easing: 'ease-in' },
  { transform: 'scale(1.09, 0.88)', offset: 0.18, easing: 'ease-out' },
  { transform: 'scale(0.96, 1.07)', offset: 0.45, easing: 'ease-in-out' },
  { transform: 'scale(1.02, 0.98)', offset: 0.72, easing: 'ease-in-out' },
  { transform: 'scale(1, 1)' },
]

export function LionMascot({ tracking = true, label = 'Aman lion mascot', className = '' }) {
  const buttonRef = useRef(null)
  const squashRef = useRef(null)
  const imgWrapRef = useRef(null)
  const sheenRef = useRef(null)
  const animRef = useRef(null)
  const timerRef = useRef(null)
  const [booped, setBooped] = useState(false)

  useEffect(() => {
    const imgWrap = imgWrapRef.current
    const sheen = sheenRef.current
    if (!imgWrap || !tracking) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let enabled = finePointer.matches && !reducedMotion.matches

    let targetRx = 0
    let targetRy = 0
    let targetTx = 0
    let targetTy = 0
    let curRx = 0
    let curRy = 0
    let curTx = 0
    let curTy = 0
    let frame = 0

    const apply = () => {
      imgWrap.style.transform = `perspective(700px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg) translate3d(${curTx.toFixed(2)}px, ${curTy.toFixed(2)}px, 0) scale(1.06)`
      if (sheen) {
        const sx = 50 + curRy * 2.8
        const sy = 45 - curRx * 2.8
        sheen.style.background = `radial-gradient(circle at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(255, 232, 185, 0.22) 0%, transparent 56%)`
      }
    }

    const tick = () => {
      frame = 0
      const ease = 0.14
      curRx += (targetRx - curRx) * ease
      curRy += (targetRy - curRy) * ease
      curTx += (targetTx - curTx) * ease
      curTy += (targetTy - curTy) * ease
      apply()
      if (
        Math.abs(targetRx - curRx) > 0.04 ||
        Math.abs(targetRy - curRy) > 0.04 ||
        Math.abs(targetTx - curTx) > 0.04 ||
        Math.abs(targetTy - curTy) > 0.04
      ) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    const wake = () => {
      if (!frame && enabled && !document.hidden) {
        frame = window.requestAnimationFrame(tick)
      }
    }

    const onPointerMove = (e) => {
      if (!enabled || e.pointerType === 'touch') return
      const btn = buttonRef.current
      if (!btn) return
      const rect = btn.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 240)))
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 240)))
      targetRy = nx * 11
      targetRx = -ny * 9
      targetTx = nx * 7
      targetTy = ny * 5
      wake()
    }

    const relax = () => {
      targetRx = 0
      targetRy = 0
      targetTx = 0
      targetTy = 0
      wake()
    }

    const onPrefChange = () => {
      enabled = finePointer.matches && !reducedMotion.matches
      if (!enabled) {
        window.cancelAnimationFrame(frame)
        frame = 0
        curRx = curRy = curTx = curTy = 0
        targetRx = targetRy = targetTx = targetTy = 0
        imgWrap.style.transform = 'scale(1.03)'
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', relax)
    window.addEventListener('blur', relax)
    finePointer.addEventListener?.('change', onPrefChange)
    reducedMotion.addEventListener?.('change', onPrefChange)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', relax)
      window.removeEventListener('blur', relax)
      finePointer.removeEventListener?.('change', onPrefChange)
      reducedMotion.removeEventListener?.('change', onPrefChange)
    }
  }, [tracking])

  useEffect(() => {
    return () => {
      window.clearTimeout(timerRef.current)
      animRef.current?.cancel()
    }
  }, [])

  const handleBoop = () => {
    window.clearTimeout(timerRef.current)
    setBooped(true)
    timerRef.current = window.setTimeout(() => setBooped(false), 650)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    animRef.current?.cancel()
    animRef.current =
      squashRef.current?.animate(SQUASH_FRAMES, { duration: 420, easing: 'linear' }) ?? null
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      disabled={!tracking}
      onClick={handleBoop}
      aria-label={`Boop the ${label}`}
      title="Move cursor to guide the lion • Click to interact"
      className={`relative block size-full overflow-hidden rounded-md bg-[#09090B] p-0 border-0 cursor-pointer select-none ${className}`}
    >
      <span
        ref={squashRef}
        className="relative block size-full"
        style={{ transformOrigin: '50% 78%' }}
      >
        <span
          ref={imgWrapRef}
          className="absolute inset-0 block will-change-transform"
          style={{ transform: 'scale(1.03)' }}
        >
          <img
            src="/assets/lion-mascot.jpg"
            alt="Regal lion mascot representing Aman Gupta"
            draggable={false}
            className="size-full object-cover object-center pointer-events-none select-none"
          />
        </span>

        {/* Subtle interactive gaze-tracking sheen */}
        <span
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        {/* Subtle blink accent ring when booped */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-md ring-2 ring-inset ring-[#00adb5] transition-opacity duration-300 ${
            booped ? 'opacity-80' : 'opacity-0'
          }`}
        />

        {/* Brief boop reaction badge — hidden at rest for clean editorial look */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-2 left-2 rounded-sm bg-black/70 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-zinc-100 backdrop-blur-sm transition-opacity duration-200 ${
            booped ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Roar
        </span>
      </span>
    </button>
  )
}
