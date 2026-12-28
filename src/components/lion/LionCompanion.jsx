import { useEffect } from 'react'

/**
 * Lion Companion — replicates SanskarGupta.dev's PetCat + oneko.js architecture:
 * - Follows the user's pointer smoothly via requestAnimationFrame & direct DOM transform
 *   (zero continuous React state updates).
 * - Flips direction smoothly based on travel vector, adds subtle stride bob while moving,
 *   sleeps gently when idle/double-clicked, and shows a tiny animated Zzz while asleep.
 * - Avoids [data-pet-barrier] (floating dock) and docks neatly beside [data-pet-home] logo
 *   on <= 1024px or touch devices.
 * - Supports drag-to-move, double-click sleep/wake, Enter/Space keyboard controls.
 * - Completely disabled under prefers-reduced-motion: reduce.
 */
export function LionCompanion() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (document.getElementById('lion-companion')) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const dockQuery = window.matchMedia('(max-width: 1024px), (hover: none), (pointer: coarse)')
    let cleanupFn = null

    const start = () => {
      if (reducedMotion.matches || document.getElementById('lion-companion')) return

      const el = document.createElement('div')
      el.id = 'lion-companion'
      el.setAttribute('data-swarm-ignore', '')
      el.setAttribute('role', 'button')
      el.setAttribute(
        'aria-label',
        'Lion companion: drag to move, double-click or press Space to sleep or wake'
      )
      el.tabIndex = 0
      el.title = 'Lion companion • Drag to move • Double-click to sleep'

      const SIZE = 34
      Object.assign(el.style, {
        position: 'fixed',
        left: '0px',
        top: '0px',
        width: `${SIZE}px`,
        height: `${SIZE}px`,
        zIndex: '30',
        borderRadius: '9999px',
        cursor: 'grab',
        touchAction: 'none',
        userSelect: 'none',
        pointerEvents: 'auto',
        willChange: 'transform',
        background: '#09090b',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
        opacity: '0.92',
        overflow: 'visible',
      })

      const avatar = document.createElement('div')
      Object.assign(avatar.style, {
        width: '100%',
        height: '100%',
        borderRadius: '9999px',
        overflow: 'hidden',
        backgroundImage: 'url(/assets/lion-companion.jpg)',
        backgroundSize: '126%',
        backgroundPosition: '54% 46%',
        backgroundRepeat: 'no-repeat',
        transition: 'transform 140ms ease, filter 220ms ease',
        pointerEvents: 'none',
      })
      el.appendChild(avatar)

      const zzz = document.createElement('span')
      zzz.textContent = 'z'
      zzz.setAttribute('aria-hidden', 'true')
      Object.assign(zzz.style, {
        position: 'absolute',
        top: '-6px',
        right: '-4px',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        fontWeight: '700',
        color: '#00adb5',
        pointerEvents: 'none',
        opacity: '0',
        display: 'none',
        animation: 'lion-zzz 1.8s ease-in-out infinite',
      })
      el.appendChild(zzz)

      document.body.appendChild(el)

      let posX = 48
      let posY = 96
      let targetX = 48
      let targetY = 96
      let facing = 1 // 1 = right (native image orientation), -1 = left
      let docked = false
      let sleeping = false
      let idleFrames = 0
      let stridePhase = 0
      let drag = null
      let rafId = 0
      let lastTs = 0

      const avoidControls = (x, y) => {
        for (const dock of document.querySelectorAll('[data-pet-barrier]')) {
          const b = dock.getBoundingClientRect()
          if (!b.width || !b.height) continue
          const clearance = SIZE / 2 + 8
          if (x > b.left - clearance && x < b.right + clearance && y > b.top - clearance) {
            y = b.top - clearance
          }
        }
        return { x, y }
      }

      const paint = (bob = 0, tilt = 0) => {
        if (docked) {
          el.style.transform = `translate3d(0px, ${bob.toFixed(1)}px, 0)`
        } else {
          el.style.transform = `translate3d(${(posX - SIZE / 2).toFixed(1)}px, ${(posY - SIZE / 2 + bob).toFixed(1)}px, 0)`
        }
        avatar.style.transform = `scaleX(${facing}) rotate(${tilt.toFixed(1)}deg)`
        avatar.style.filter = sleeping ? 'grayscale(0.75) brightness(0.72)' : 'grayscale(0) brightness(1)'
        zzz.style.display = sleeping ? 'block' : 'none'
        zzz.style.opacity = sleeping ? '1' : '0'
      }

      const syncDock = () => {
        const home = document.querySelector('[data-pet-home]')
        const next = dockQuery.matches
        if (next && !home) {
          el.style.visibility = 'hidden'
          return
        }
        if (next === docked && (!next || el.parentElement === home)) return
        drag = null
        docked = next
        el.dataset.docked = String(docked)
        el.style.visibility = 'visible'
        if (docked) {
          el.style.position = 'absolute'
          el.style.left = 'calc(100% + 8px)'
          el.style.top = '1px'
          el.style.width = '34px'
          el.style.height = '34px'
          el.style.zIndex = '1'
          el.style.cursor = 'pointer'
          sleeping = true
          facing = 1
          home.appendChild(el)
        } else {
          el.style.position = 'fixed'
          el.style.left = '0px'
          el.style.top = '0px'
          el.style.width = `${SIZE}px`
          el.style.height = `${SIZE}px`
          el.style.zIndex = '35'
          el.style.cursor = 'grab'
          sleeping = false
          document.body.appendChild(el)
          posX = Math.min(Math.max(SIZE, posX), Math.max(SIZE, window.innerWidth - SIZE))
          posY = Math.min(Math.max(SIZE, posY), Math.max(SIZE, window.innerHeight - SIZE))
        }
        paint()
      }

      const tick = (ts) => {
        if (!el.isConnected) return
        const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016
        lastTs = ts

        if (dockQuery.matches && (!docked || el.parentElement !== document.querySelector('[data-pet-home]'))) {
          syncDock()
        }

        if (!drag && !docked && !sleeping) {
          const safe = avoidControls(targetX, targetY)
          const dx = safe.x - posX
          const dy = safe.y - posY
          const dist = Math.hypot(dx, dy)

          if (dist > 56) {
            idleFrames = 0
            const speed = Math.min(260, Math.max(95, dist * 2.1))
            const step = Math.min(dist - 48, speed * dt)
            posX += (dx / dist) * step
            posY += (dy / dist) * step

            if (Math.abs(dx) > 6) facing = dx >= 0 ? 1 : -1
            stridePhase += dt * (speed / 16)
            const bob = Math.sin(stridePhase) * 2.6
            const tilt = Math.sin(stridePhase) * 4.5

            const clamped = avoidControls(
              Math.min(Math.max(SIZE / 2 + 4, posX), window.innerWidth - SIZE / 2 - 4),
              Math.min(Math.max(SIZE / 2 + 4, posY), window.innerHeight - SIZE / 2 - 4)
            )
            posX = clamped.x
            posY = clamped.y
            paint(bob, tilt)
          } else {
            idleFrames += 1
            if (idleFrames > 600) {
              sleeping = true
              paint(0, 0)
            } else {
              paint(Math.sin(ts * 0.0025) * 1.1, 0)
            }
          }
        } else if (sleeping && !drag) {
          paint(Math.sin(ts * 0.0018) * 0.8, 0)
        }

        rafId = window.requestAnimationFrame(tick)
      }

      const onPointerMove = (e) => {
        if (drag && e.pointerId === drag.id) {
          posX = Math.min(Math.max(SIZE / 2 + 4, drag.startPetX + (e.clientX - drag.startX)), window.innerWidth - SIZE / 2 - 4)
          posY = Math.min(Math.max(SIZE / 2 + 4, drag.startPetY + (e.clientY - drag.startY)), window.innerHeight - SIZE / 2 - 4)
          if (Math.abs(e.clientX - drag.lastX) > 1) facing = e.clientX >= drag.lastX ? 1 : -1
          drag.lastX = e.clientX
          paint(0, 0)
          return
        }
        if (docked || e.pointerType === 'touch') return
        // Keep a polite offset behind the pointer so it never obstructs clicks or reading
        targetX = e.clientX - 24
        targetY = e.clientY + 24
        if (idleFrames > 500 && !el.dataset.manualSleep) {
          sleeping = false
          idleFrames = 0
        }
      }

      const onPointerDown = (e) => {
        if (e.button !== 0 || !e.isPrimary) return
        if (docked) {
          sleeping = !sleeping
          paint()
          return
        }
        e.preventDefault()
        el.dataset.pointerFocus = 'true'
        el.focus({ preventScroll: true })
        drag = {
          id: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          lastX: e.clientX,
          startPetX: posX,
          startPetY: posY,
        }
        el.setPointerCapture?.(e.pointerId)
        el.style.cursor = 'grabbing'
      }

      const onPointerUp = (e) => {
        if (!drag || e.pointerId !== drag.id) return
        try {
          el.releasePointerCapture?.(drag.id)
        } catch {
          // ignore
        }
        targetX = posX
        targetY = posY
        drag = null
        el.style.cursor = docked ? 'pointer' : 'grab'
      }

      const toggleSleep = () => {
        sleeping = !sleeping
        if (sleeping) el.dataset.manualSleep = 'true'
        else delete el.dataset.manualSleep
        idleFrames = 0
        paint(0, 0)
      }

      const onKeyDown = (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          toggleSleep()
        }
      }

      const onResize = () => {
        if (docked) return
        posX = Math.min(Math.max(SIZE / 2 + 4, posX), Math.max(SIZE / 2 + 4, window.innerWidth - SIZE / 2 - 4))
        posY = Math.min(Math.max(SIZE / 2 + 4, posY), Math.max(SIZE / 2 + 4, window.innerHeight - SIZE / 2 - 4))
        paint()
      }

      const onKeyboardFocus = () => delete el.dataset.pointerFocus

      syncDock()
      el.addEventListener('pointerdown', onPointerDown)
      el.addEventListener('dblclick', toggleSleep)
      el.addEventListener('keydown', onKeyDown)
      document.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('pointerup', onPointerUp)
      document.addEventListener('pointercancel', onPointerUp)
      document.addEventListener('keydown', onKeyboardFocus, true)
      window.addEventListener('resize', onResize, { passive: true })
      dockQuery.addEventListener?.('change', syncDock)

      rafId = window.requestAnimationFrame(tick)

      cleanupFn = () => {
        window.cancelAnimationFrame(rafId)
        el.removeEventListener('pointerdown', onPointerDown)
        el.removeEventListener('dblclick', toggleSleep)
        el.removeEventListener('keydown', onKeyDown)
        document.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('pointerup', onPointerUp)
        document.removeEventListener('pointercancel', onPointerUp)
        document.removeEventListener('keydown', onKeyboardFocus, true)
        window.removeEventListener('resize', onResize)
        dockQuery.removeEventListener?.('change', syncDock)
        el.remove()
      }
    }

    const syncMotion = () => {
      if (reducedMotion.matches) {
        cleanupFn?.()
        cleanupFn = null
      } else {
        start()
      }
    }

    syncMotion()
    reducedMotion.addEventListener?.('change', syncMotion)

    return () => {
      reducedMotion.removeEventListener?.('change', syncMotion)
      cleanupFn?.()
      cleanupFn = null
    }
  }, [])

  return null
}
