import { useEffect, useRef } from 'react'

/**
 * Subtle Lion-Themed Mouse Cursor Follower.
 * - Matches reference restraint: keeps native cursor completely intact and never obstructs text, links, or buttons.
 * - Pure DOM transform updates inside requestAnimationFrame — ZERO React state updates on pointermove.
 * - Disabled automatically on touch/coarse-pointer devices and prefers-reduced-motion: reduce.
 */
export function LionCursor() {
  const ringRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const ring = ringRef.current
    if (!ring) return

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let enabled = finePointer.matches && !reducedMotion.matches
    let visible = false
    let mode = 'idle' // 'idle' | 'interactive' | 'text'
    let tx = -100
    let ty = -100
    let cx = -100
    let cy = -100
    let rafId = 0

    const applyMode = (next) => {
      if (mode === next) return
      mode = next
      if (mode === 'interactive') {
        ring.style.width = '38px'
        ring.style.height = '38px'
        ring.style.marginLeft = '-19px'
        ring.style.marginTop = '-19px'
        ring.style.borderColor = 'hsl(var(--ring))'
        ring.style.backgroundColor = 'rgba(0, 173, 181, 0.08)'
      } else if (mode === 'text') {
        ring.style.width = '18px'
        ring.style.height = '18px'
        ring.style.marginLeft = '-9px'
        ring.style.marginTop = '-9px'
        ring.style.borderColor = 'hsl(var(--muted-foreground) / 0.5)'
        ring.style.backgroundColor = 'transparent'
      } else {
        ring.style.width = '28px'
        ring.style.height = '28px'
        ring.style.marginLeft = '-14px'
        ring.style.marginTop = '-14px'
        ring.style.borderColor = 'hsl(var(--foreground) / 0.28)'
        ring.style.backgroundColor = 'transparent'
      }
    }

    const tick = () => {
      rafId = 0
      const ease = 0.22
      cx += (tx - cx) * ease
      cy += (ty - cy) * ease
      ring.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
      if (Math.abs(tx - cx) > 0.25 || Math.abs(ty - cy) > 0.25) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const wake = () => {
      if (!rafId && enabled && !document.hidden) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const onPointerMove = (e) => {
      if (!enabled || e.pointerType === 'touch') return
      if (!visible) {
        visible = true
        cx = e.clientX
        cy = e.clientY
        ring.style.opacity = '1'
      }
      tx = e.clientX
      ty = e.clientY
      wake()
    }

    const onPointerOver = (e) => {
      if (!enabled || e.pointerType === 'touch') return
      const target = e.target
      if (target?.closest?.('input, textarea, [contenteditable="true"]')) {
        applyMode('text')
      } else if (target?.closest?.('a, button, [role="button"], [role="tab"]')) {
        applyMode('interactive')
      } else {
        applyMode('idle')
      }
    }

    const hide = () => {
      visible = false
      ring.style.opacity = '0'
    }

    const onPrefChange = () => {
      enabled = finePointer.matches && !reducedMotion.matches
      if (!enabled) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
        hide()
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    finePointer.addEventListener?.('change', onPrefChange)
    reducedMotion.addEventListener?.('change', onPrefChange)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      finePointer.removeEventListener?.('change', onPrefChange)
      reducedMotion.removeEventListener?.('change', onPrefChange)
    }
  }, [])

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[55] rounded-full border transition-[width,height,margin,border-color,background-color,opacity] duration-150 ease-out opacity-0 motion-reduce:hidden"
      style={{
        width: '28px',
        height: '28px',
        marginLeft: '-14px',
        marginTop: '-14px',
        borderColor: 'hsl(var(--foreground) / 0.28)',
        willChange: 'transform',
      }}
    >
      {/* Tiny refined lion mane-crest notch at top edge */}
      <svg
        viewBox="0 0 12 12"
        className="absolute -top-[5px] left-1/2 -translate-x-1/2 size-2.5 text-[#00adb5]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6 0.8 7.5 3.6 10.6 3.2 8.7 5.7 9.8 8.6 6 7.4 2.2 8.6 3.3 5.7 1.4 3.2 4.5 3.6Z" />
      </svg>
    </div>
  )
}
