export const tigerVariants = [
  { id: 'white', label: 'Snow White', filter: 'none' },
  { id: 'frost', label: 'Arctic Frost', filter: 'hue-rotate(178deg) saturate(1.15) brightness(1.04) contrast(1.06)' },
  { id: 'silver', label: 'Silver Mist', filter: 'grayscale(1) contrast(1.08) brightness(1.02)' },
  { id: 'golden', label: 'Golden Rare', filter: 'sepia(0.55) saturate(1.35) brightness(1.02) contrast(1.05)' },
  { id: 'obsidian', label: 'Night Shadow', filter: 'grayscale(0.85) brightness(0.62) contrast(1.35)' },
]

export const TIGER_SPRITES = {
  'walk-a': '/assets/tiger/walk-a.webp',
  'walk-b': '/assets/tiger/walk-b.webp',
  sit: '/assets/tiger/sit.webp',
  sleep: '/assets/tiger/sleep.webp',
}

/**
 * Photorealistic White Siberian Tiger cursor & scroll follower.
 * Uses 4 high-resolution alpha-transparent WebP poses (walk-a, walk-b, sit, sleep)
 * driven by smooth 60 FPS velocity/damping physics:
 * - Stride-synced prowling walk & sprint with realistic weight-shift bob
 * - Natural directional flip & smooth deceleration into sit -> curled sleep
 * - Scroll-reactive leap/dash tilt that settles smoothly when scrolling stops
 * - Ground contact shadow that responds to height/state
 * - Drag-to-move, double-click/Space sleep-wake, right-click/Enter coat picker
 * - Avoids bottom dock ([data-pet-barrier]) & docks sleeping beside avatar ([data-pet-home])
 */
export function startSiberianTiger() {
  if (document.getElementById('tiger-pet')) return () => {}

  // Preload all 4 sprites immediately for zero-flicker transitions
  Object.values(TIGER_SPRITES).forEach((src) => {
    const pre = new Image()
    pre.src = src
  })

  let rafId = 0
  let drag = null
  let longPressTimer
  let paused = false
  let manualSleep = false
  let docked = false
  let variant = 'white'

  const dockQuery = matchMedia('(max-width: 1024px), (hover: none), (pointer: coarse)')

  try {
    const saved = JSON.parse(localStorage.getItem('tiger:variant') || 'null')
    if (tigerVariants.some((v) => v.id === saved)) variant = saved
  } catch {
    // ignore storage errors
  }

  const SIZE_W = 92
  const SIZE_H = 64

  const el = document.createElement('div')
  el.id = 'tiger-pet'
  el.setAttribute('role', 'button')
  el.setAttribute(
    'aria-label',
    'White Siberian Tiger companion: drag to move, Enter to choose coat, Space to sleep'
  )
  el.setAttribute('aria-haspopup', 'dialog')
  el.tabIndex = 0
  el.title = 'White Siberian Tiger • Drag to move • Right-click for coat • Double-click to sleep'

  Object.assign(el.style, {
    position: 'fixed',
    left: '0px',
    top: '0px',
    width: `${SIZE_W}px`,
    height: `${SIZE_H}px`,
    zIndex: '45',
    cursor: 'grab',
    touchAction: 'none',
    userSelect: 'none',
    willChange: 'transform',
    overflow: 'visible',
  })

  // Realistic soft contact shadow beneath paws
  const shadow = document.createElement('div')
  Object.assign(shadow.style, {
    position: 'absolute',
    left: '14%',
    right: '14%',
    bottom: '0px',
    height: '8px',
    borderRadius: '9999px',
    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.48) 0%, rgba(0,0,0,0.16) 55%, transparent 75%)',
    pointerEvents: 'none',
    transformOrigin: 'center center',
    transition: 'transform 160ms ease, opacity 160ms ease',
  })
  el.appendChild(shadow)

  // Stacked sprite frames (instant zero-flicker visibility toggle!)
  const spriteWrap = document.createElement('div')
  Object.assign(spriteWrap.style, {
    position: 'relative',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    transformOrigin: '50% 90%',
    willChange: 'transform',
  })
  el.appendChild(spriteWrap)

  const frameEls = {}
  Object.entries(TIGER_SPRITES).forEach(([key, src]) => {
    const img = document.createElement('img')
    img.src = src
    img.alt = ''
    img.draggable = false
    img.setAttribute('aria-hidden', 'true')
    Object.assign(img.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      objectFit: 'contain',
      objectPosition: 'center bottom',
      opacity: key === 'sit' ? '1' : '0',
      pointerEvents: 'none',
      userSelect: 'none',
      willChange: 'opacity, filter',
      filter: 'none',
    })
    spriteWrap.appendChild(img)
    frameEls[key] = img
  })

  const zzzEl = document.createElement('span')
  zzzEl.textContent = 'z'
  zzzEl.setAttribute('aria-hidden', 'true')
  Object.assign(zzzEl.style, {
    position: 'absolute',
    top: '8px',
    right: '14px',
    fontFamily: 'var(--font-ubuntu)',
    fontSize: '12px',
    fontWeight: '600',
    color: '#00adb5',
    pointerEvents: 'none',
    display: 'none',
    textShadow: '0 1px 4px rgba(0,0,0,0.45)',
    animation: 'tiger-zzz 2.1s ease-in-out infinite',
  })
  el.appendChild(zzzEl)

  let posX = 110
  let posY = 160
  let velX = 0
  let velY = 0
  let mouseX = 110
  let mouseY = 160
  let facing = 1 // 1 = right, -1 = left
  let activePose = 'sit'
  let strideDist = 0
  let strideFrame = 0
  let idleSeconds = 0
  let sleeping = false
  let lastTs = 0

  let lastScrollY = window.scrollY
  let scrollVel = 0
  let scrollTimer = 0

  function getFilter() {
    return (tigerVariants.find((v) => v.id === variant) || tigerVariants[0]).filter
  }

  function applyFilter() {
    const f = getFilter()
    Object.values(frameEls).forEach((img) => {
      img.style.filter = f
    })
  }

  function setPose(pose) {
    if (pose === activePose) return
    activePose = pose
    Object.entries(frameEls).forEach(([key, img]) => {
      img.style.opacity = key === pose ? '1' : '0'
    })
    zzzEl.style.display = pose === 'sleep' ? 'block' : 'none'
  }

  function emitState() {
    el.dataset.variant = variant
    el.dataset.sleeping = String(docked || sleeping)
    window.dispatchEvent(
      new CustomEvent('tiger:state', {
        detail: { variant, sleeping: docked || sleeping, docked },
      })
    )
  }

  function openPicker() {
    window.dispatchEvent(new CustomEvent('tiger:open-picker'))
  }

  function avoidBarriers(x, y) {
    for (const dock of document.querySelectorAll('[data-pet-barrier]')) {
      const bounds = dock.getBoundingClientRect()
      if (!bounds.width || !bounds.height) continue
      let left = bounds.left
      let right = bounds.right
      let top = bounds.top
      for (const icon of dock.querySelectorAll('a, button')) {
        const b = icon.getBoundingClientRect()
        left = Math.min(left, b.left)
        right = Math.max(right, b.right)
        top = Math.min(top, b.top)
      }
      const clearanceY = SIZE_H / 2 + 6
      const clearanceX = SIZE_W / 2
      if (x > left - clearanceX && x < right + clearanceX && y > top - clearanceY) {
        y = top - clearanceY
      }
    }
    return { x, y }
  }

  function paint(bobY = 0, tiltDeg = 0, scaleX = 1, scaleY = 1, shadowScale = 1) {
    if (docked) {
      el.style.transform = `translate3d(0px, ${bobY.toFixed(1)}px, 0)`
      spriteWrap.style.transform = `scaleX(${facing}) scaleY(${scaleY.toFixed(3)})`
      shadow.style.transform = 'scaleX(0.95)'
      return
    }
    el.style.transform = `translate3d(${(posX - SIZE_W / 2).toFixed(1)}px, ${(posY - SIZE_H / 2 + bobY).toFixed(1)}px, 0)`
    spriteWrap.style.transform = `scaleX(${(facing * scaleX).toFixed(3)}) scaleY(${scaleY.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`
    shadow.style.transform = `translateY(${(-bobY * 0.6).toFixed(1)}px) scaleX(${shadowScale.toFixed(2)})`
    shadow.style.opacity = bobY < -4 ? '0.45' : '0.85'
  }

  function syncDock() {
    const home = document.querySelector('[data-pet-home]')
    const next = dockQuery.matches
    if (next && !home) {
      el.style.visibility = 'hidden'
      return
    }
    if (next === docked && (!next || el.parentElement === home)) return
    cancelDrag()
    docked = next
    el.style.visibility = ''
    el.dataset.docked = String(docked)
    if (docked) {
      el.style.position = 'absolute'
      el.style.left = 'calc(100% + 4px)'
      el.style.top = '0px'
      el.style.width = '58px'
      el.style.height = '40px'
      el.style.zIndex = '1'
      el.style.cursor = 'pointer'
      sleeping = true
      facing = 1
      home.appendChild(el)
      setPose('sleep')
      paint(0, 0, 1, 1, 0.9)
    } else {
      el.style.position = 'fixed'
      el.style.left = '0px'
      el.style.top = '0px'
      el.style.width = `${SIZE_W}px`
      el.style.height = `${SIZE_H}px`
      el.style.zIndex = '45'
      el.style.cursor = 'grab'
      sleeping = manualSleep
      document.body.appendChild(el)
      posX = Math.min(Math.max(SIZE_W / 2 + 4, posX), Math.max(SIZE_W / 2 + 4, window.innerWidth - SIZE_W / 2 - 4))
      posY = Math.min(Math.max(SIZE_H / 2 + 4, posY), Math.max(SIZE_H / 2 + 4, window.innerHeight - SIZE_H / 2 - 4))
      setPose(sleeping ? 'sleep' : 'sit')
      paint(0, 0, 1, 1, 1)
    }
    emitState()
  }

  function tick(ts) {
    if (!el.isConnected) return
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016
    lastTs = ts

    if (dockQuery.matches && (!docked || el.parentElement !== document.querySelector('[data-pet-home]'))) {
      syncDock()
    }

    if (paused || drag) {
      rafId = window.requestAnimationFrame(tick)
      return
    }

    const breath = Math.sin(ts * 0.0022)

    if (docked) {
      setPose('sleep')
      paint(0, 0, 1, 1 + breath * 0.025, 0.95)
      rafId = window.requestAnimationFrame(tick)
      return
    }

    if (manualSleep) {
      sleeping = true
      setPose('sleep')
      paint(0, 0, 1, 1 + breath * 0.028, 1.05)
      rafId = window.requestAnimationFrame(tick)
      return
    }

    // Smooth scroll reactivity: stride/lunge with scroll momentum
    if (scrollTimer > 0) {
      scrollTimer -= dt
      sleeping = false
      idleSeconds = 0
      const down = scrollVel > 0
      const driftY = Math.max(-220, Math.min(220, scrollVel * 1.4)) * dt
      const clamped = avoidBarriers(
        posX,
        Math.min(Math.max(SIZE_H / 2 + 6, posY + driftY), window.innerHeight - SIZE_H / 2 - 6)
      )
      posY = clamped.y
      strideDist += Math.abs(driftY) + dt * 115
      if (strideDist > 26) {
        strideDist = 0
        strideFrame = 1 - strideFrame
      }
      setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')
      const tilt = down ? 6.5 : -7.5
      const bob = strideFrame === 0 ? -2.2 : 0.4
      paint(bob, tilt, 1.03, 0.98, 0.85)
      scrollVel *= 0.88
      rafId = window.requestAnimationFrame(tick)
      return
    }

    const target = avoidBarriers(mouseX, mouseY)
    const dx = target.x - posX
    const dy = target.y - posY
    const dist = Math.hypot(dx, dy)

    // Smooth physics pursuit & natural deceleration into sit -> sleep
    if (dist > 74) {
      sleeping = false
      idleSeconds = 0
      const desiredSpeed = Math.min(340, Math.max(85, dist * 1.65))
      const dvx = (dx / dist) * desiredSpeed
      const dvy = (dy / dist) * desiredSpeed
      const accel = 1 - Math.exp(-8.5 * dt)
      velX += (dvx - velX) * accel
      velY += (dvy - velY) * accel

      const stepX = velX * dt
      const stepY = velY * dt
      const nextPos = avoidBarriers(
        Math.min(Math.max(SIZE_W / 2 + 4, posX + stepX), window.innerWidth - SIZE_W / 2 - 4),
        Math.min(Math.max(SIZE_H / 2 + 4, posY + stepY), window.innerHeight - SIZE_H / 2 - 4)
      )
      posX = nextPos.x
      posY = nextPos.y

      if (Math.abs(velX) > 12) facing = velX >= 0 ? 1 : -1

      const moveSpeed = Math.hypot(velX, velY)
      strideDist += moveSpeed * dt
      const strideThreshold = moveSpeed > 190 ? 28 : 22
      if (strideDist >= strideThreshold) {
        strideDist = 0
        strideFrame = 1 - strideFrame
      }
      setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')

      const sprintFactor = Math.min(1, moveSpeed / 260)
      const bob = Math.sin((strideDist / strideThreshold) * Math.PI) * (-2.6 - sprintFactor * 2.2)
      const tilt = Math.max(-5, Math.min(5, (velY / 280) * 5))
      paint(bob, tilt, 1 + sprintFactor * 0.04, 1 - sprintFactor * 0.025, 0.92 - bob * -0.02)
    } else {
      // Smooth glide to stop
      const damping = Math.exp(-10 * dt)
      velX *= damping
      velY *= damping
      posX += velX * dt
      posY += velY * dt

      const residual = Math.hypot(velX, velY)
      if (residual > 24) {
        strideDist += residual * dt
        if (strideDist >= 22) {
          strideDist = 0
          strideFrame = 1 - strideFrame
        }
        setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')
        paint(-0.8, 0, 1, 1, 0.95)
      } else {
        idleSeconds += dt
        if (idleSeconds > 11) {
          sleeping = true
          setPose('sleep')
          paint(0, 0, 1, 1 + breath * 0.026, 1.06)
        } else {
          sleeping = false
          setPose('sit')
          paint(0, 0, 1, 1 + breath * 0.018, 0.88)
        }
      }
    }

    rafId = window.requestAnimationFrame(tick)
  }

  function onScroll() {
    if (docked || paused || drag || manualSleep) {
      lastScrollY = window.scrollY
      return
    }
    const delta = window.scrollY - lastScrollY
    lastScrollY = window.scrollY
    if (Math.abs(delta) > 2) {
      scrollVel = Math.max(-180, Math.min(180, delta * 2.2))
      scrollTimer = 0.24
    }
  }

  function cancelDrag() {
    window.clearTimeout(longPressTimer)
    if (drag) {
      try {
        el.releasePointerCapture?.(drag.id)
      } catch {
        // ignore
      }
    }
    drag = null
    el.style.cursor = docked ? 'pointer' : 'grab'
  }

  function onPointerDown(e) {
    if (e.button !== 0 || !e.isPrimary || paused) return
    if (docked) {
      e.preventDefault()
      openPicker()
      return
    }
    e.preventDefault()
    cancelDrag()
    el.dataset.pointerFocus = 'true'
    el.focus({ preventScroll: true })
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: posX, startY: posY, lastX: e.clientX }
    velX = 0
    velY = 0
    el.setPointerCapture?.(e.pointerId)
    el.style.cursor = 'grabbing'
    setPose('walk-a')
    if (e.pointerType === 'touch') {
      longPressTimer = window.setTimeout(() => {
        cancelDrag()
        openPicker()
      }, 500)
    }
  }

  function onPointerMove(e) {
    if (drag && e.pointerId === drag.id) {
      const dx = e.clientX - drag.x
      const dy = e.clientY - drag.y
      if (Math.hypot(dx, dy) > 8) window.clearTimeout(longPressTimer)
      if (Math.abs(e.clientX - drag.lastX) > 1) facing = e.clientX >= drag.lastX ? 1 : -1
      drag.lastX = e.clientX
      const clamped = avoidBarriers(
        Math.min(Math.max(SIZE_W / 2 + 4, drag.startX + dx), window.innerWidth - SIZE_W / 2 - 4),
        Math.min(Math.max(SIZE_H / 2 + 4, drag.startY + dy), window.innerHeight - SIZE_H / 2 - 4)
      )
      posX = clamped.x
      posY = clamped.y
      paint(-4, Math.max(-10, Math.min(10, dx * 0.06)), 1, 1.02, 0.72)
      return
    }
    if (docked || e.pointerType === 'touch' || paused || manualSleep) return
    mouseX = e.clientX
    mouseY = e.clientY
  }

  function onPointerUp(e) {
    if (!drag || drag.id !== e.pointerId) return
    mouseX = posX
    mouseY = posY
    cancelDrag()
  }

  function onContextMenu(e) {
    e.preventDefault()
    cancelDrag()
    openPicker()
  }

  function toggleSleep() {
    if (docked) return
    manualSleep = !manualSleep
    sleeping = manualSleep
    idleSeconds = 0
    velX = 0
    velY = 0
    setPose(sleeping ? 'sleep' : 'sit')
    paint(0, 0, 1, 1, sleeping ? 1.05 : 0.88)
    emitState()
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      openPicker()
    } else if (e.key === ' ') {
      e.preventDefault()
      toggleSleep()
    }
  }

  function onVariant(e) {
    if (!tigerVariants.some((v) => v.id === e.detail)) return
    variant = e.detail
    try {
      localStorage.setItem('tiger:variant', JSON.stringify(variant))
    } catch {
      // ignore
    }
    applyFilter()
    emitState()
  }

  function onRandom() {
    try {
      localStorage.removeItem('tiger:variant')
    } catch {
      // ignore
    }
    variant = tigerVariants[Math.floor(Math.random() * tigerVariants.length)].id
    applyFilter()
    emitState()
  }

  function onPause(e) {
    paused = Boolean(e.detail)
    if (paused) cancelDrag()
  }

  function onKeyboardFocus() {
    delete el.dataset.pointerFocus
  }

  function onResize() {
    if (docked) return
    posX = Math.min(Math.max(SIZE_W / 2 + 4, posX), Math.max(SIZE_W / 2 + 4, window.innerWidth - SIZE_W / 2 - 4))
    posY = Math.min(Math.max(SIZE_H / 2 + 4, posY), Math.max(SIZE_H / 2 + 4, window.innerHeight - SIZE_H / 2 - 4))
    paint(0, 0, 1, 1, 0.9)
  }

  document.body.appendChild(el)
  applyFilter()
  syncDock()
  emitState()

  dockQuery.addEventListener?.('change', syncDock)
  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerup', onPointerUp)
  document.addEventListener('pointercancel', onPointerUp)
  document.addEventListener('keydown', onKeyboardFocus, true)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('blur', cancelDrag)
  el.addEventListener('pointerdown', onPointerDown)
  el.addEventListener('contextmenu', onContextMenu)
  el.addEventListener('dblclick', toggleSleep)
  el.addEventListener('keydown', onKeyDown)
  window.addEventListener('tiger:set-variant', onVariant)
  window.addEventListener('tiger:random', onRandom)
  window.addEventListener('tiger:toggle-sleep', toggleSleep)
  window.addEventListener('tiger:pause', onPause)

  rafId = window.requestAnimationFrame(tick)

  return () => {
    window.cancelAnimationFrame(rafId)
    cancelDrag()
    dockQuery.removeEventListener?.('change', syncDock)
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerup', onPointerUp)
    document.removeEventListener('pointercancel', onPointerUp)
    document.removeEventListener('keydown', onKeyboardFocus, true)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('blur', cancelDrag)
    window.removeEventListener('tiger:set-variant', onVariant)
    window.removeEventListener('tiger:random', onRandom)
    window.removeEventListener('tiger:toggle-sleep', toggleSleep)
    window.removeEventListener('tiger:pause', onPause)
    el.remove()
  }
}
