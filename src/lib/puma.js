export const pumaVariants = [
  { id: 'tawny', label: 'Tawny Puma', filter: 'none' },
  { id: 'panther', label: 'Black Panther', filter: 'grayscale(1) brightness(0.45) contrast(1.45)' },
  { id: 'snow', label: 'Snow Cougar', filter: 'grayscale(0.75) brightness(1.32) contrast(1.06)' },
  { id: 'amber', label: 'Amber Gold', filter: 'saturate(1.4) brightness(1.06) contrast(1.08)' },
  { id: 'silver', label: 'Silver Mist', filter: 'grayscale(1) brightness(1.08) contrast(1.1)' },
]

export const PUMA_SPRITES = {
  'walk-a': '/assets/puma/walk-a.webp',
  'walk-b': '/assets/puma/walk-b.webp',
  sit: '/assets/puma/sit.webp',
  sleep: '/assets/puma/sleep.webp',
}

/**
 * Photorealistic Puma (Mountain Lion) cursor & scroll follower.
 * Balanced size: 72x50px desktop (sleek & crisp, never too big or small) / 46x32px mobile docked.
 */
export function startPuma() {
  if (document.getElementById('puma-pet')) return () => {}

  // Preload all 4 transparent sprites for zero-flicker transitions
  Object.values(PUMA_SPRITES).forEach((src) => {
    const pre = new Image()
    pre.src = src
  })

  let rafId = 0
  let drag = null
  let longPressTimer
  let paused = false
  let manualSleep = false
  let docked = false
  let variant = 'tawny'

  const dockQuery = matchMedia('(max-width: 1024px), (hover: none), (pointer: coarse)')

  try {
    const saved = JSON.parse(localStorage.getItem('puma:variant') || 'null')
    if (pumaVariants.some((v) => v.id === saved)) variant = saved
  } catch {
    // ignore storage errors
  }

  const SIZE_W = 72
  const SIZE_H = 50

  const el = document.createElement('div')
  el.id = 'puma-pet'
  el.setAttribute('role', 'button')
  el.setAttribute(
    'aria-label',
    'Puma companion: drag to move, Enter to choose coat, Space to sleep'
  )
  el.setAttribute('aria-haspopup', 'dialog')
  el.tabIndex = 0
  el.title = 'Puma • Drag to move • Right-click for coat • Double-click to sleep'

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

  // Soft ground contact shadow beneath paws
  const shadow = document.createElement('div')
  Object.assign(shadow.style, {
    position: 'absolute',
    left: '16%',
    right: '16%',
    bottom: '0px',
    height: '6px',
    borderRadius: '9999px',
    background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.14) 58%, transparent 78%)',
    pointerEvents: 'none',
    transformOrigin: 'center center',
    transition: 'transform 160ms ease, opacity 160ms ease',
  })
  el.appendChild(shadow)

  // Stacked transparent sprites (zero-flicker pose switching)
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
  Object.entries(PUMA_SPRITES).forEach(([key, src]) => {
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
    right: '10px',
    fontFamily: 'var(--font-ubuntu)',
    fontSize: '11px',
    fontWeight: '600',
    color: '#00adb5',
    pointerEvents: 'none',
    display: 'none',
    textShadow: '0 1px 4px rgba(0,0,0,0.45)',
    animation: 'puma-zzz 2.1s ease-in-out infinite',
  })
  el.appendChild(zzzEl)

  let posX = 104
  let posY = 152
  let velX = 0
  let velY = 0
  let mouseX = 104
  let mouseY = 152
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
    return (pumaVariants.find((v) => v.id === variant) || pumaVariants[0]).filter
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
      new CustomEvent('puma:state', {
        detail: { variant, sleeping: docked || sleeping, docked },
      })
    )
  }

  function openPicker() {
    window.dispatchEvent(new CustomEvent('puma:open-picker'))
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
      shadow.style.transform = 'scaleX(0.9)'
      return
    }
    el.style.transform = `translate3d(${(posX - SIZE_W / 2).toFixed(1)}px, ${(posY - SIZE_H / 2 + bobY).toFixed(1)}px, 0)`
    spriteWrap.style.transform = `scaleX(${(facing * scaleX).toFixed(3)}) scaleY(${scaleY.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`
    shadow.style.transform = `translateY(${(-bobY * 0.6).toFixed(1)}px) scaleX(${shadowScale.toFixed(2)})`
    shadow.style.opacity = bobY < -3.5 ? '0.42' : '0.84'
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
      el.style.top = '4px'
      el.style.width = '46px'
      el.style.height = '32px'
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

    // Scroll-reactive graceful leap/dash
    if (scrollTimer > 0) {
      scrollTimer -= dt
      sleeping = false
      idleSeconds = 0
      const down = scrollVel > 0
      const driftY = Math.max(-210, Math.min(210, scrollVel * 1.35)) * dt
      const clamped = avoidBarriers(
        posX,
        Math.min(Math.max(SIZE_H / 2 + 6, posY + driftY), window.innerHeight - SIZE_H / 2 - 6)
      )
      posY = clamped.y
      strideDist += Math.abs(driftY) + dt * 120
      if (strideDist > 22) {
        strideDist = 0
        strideFrame = 1 - strideFrame
      }
      setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')
      paint(strideFrame === 0 ? -2.2 : 0.4, down ? 6.5 : -7.5, 1.04, 0.97, 0.84)
      scrollVel *= 0.88
      rafId = window.requestAnimationFrame(tick)
      return
    }

    const target = avoidBarriers(mouseX, mouseY)
    const dx = target.x - posX
    const dy = target.y - posY
    const dist = Math.hypot(dx, dy)

    // Real big-cat stalking pursuit with natural velocity easing
    if (dist > 64) {
      sleeping = false
      idleSeconds = 0
      const desiredSpeed = Math.min(350, Math.max(92, dist * 1.75))
      const dvx = (dx / dist) * desiredSpeed
      const dvy = (dy / dist) * desiredSpeed
      const accel = 1 - Math.exp(-9.0 * dt)
      velX += (dvx - velX) * accel
      velY += (dvy - velY) * accel

      const nextPos = avoidBarriers(
        Math.min(Math.max(SIZE_W / 2 + 4, posX + velX * dt), window.innerWidth - SIZE_W / 2 - 4),
        Math.min(Math.max(SIZE_H / 2 + 4, posY + velY * dt), window.innerHeight - SIZE_H / 2 - 4)
      )
      posX = nextPos.x
      posY = nextPos.y

      if (Math.abs(velX) > 10) facing = velX >= 0 ? 1 : -1

      const moveSpeed = Math.hypot(velX, velY)
      strideDist += moveSpeed * dt
      const strideThreshold = moveSpeed > 190 ? 24 : 19
      if (strideDist >= strideThreshold) {
        strideDist = 0
        strideFrame = 1 - strideFrame
      }
      setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')

      const sprint = Math.min(1, moveSpeed / 260)
      const phase = strideDist / strideThreshold
      const bob = Math.sin(phase * Math.PI) * (-2.4 - sprint * 2.0)
      const tilt = Math.max(-5.5, Math.min(5.5, (velY / 270) * 5.5))
      paint(bob, tilt, 1 + sprint * 0.055, 1 - sprint * 0.03, 0.9 + bob * 0.03)
    } else {
      // Smooth glide to halt -> regal sit -> curled sleep
      const damping = Math.exp(-10.5 * dt)
      velX *= damping
      velY *= damping
      posX += velX * dt
      posY += velY * dt

      const residual = Math.hypot(velX, velY)
      if (residual > 24) {
        strideDist += residual * dt
        if (strideDist >= 19) {
          strideDist = 0
          strideFrame = 1 - strideFrame
        }
        setPose(strideFrame === 0 ? 'walk-a' : 'walk-b')
        paint(-0.7, 0, 1, 1, 0.95)
      } else {
        idleSeconds += dt
        if (idleSeconds > 10) {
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
      scrollVel = Math.max(-180, Math.min(180, delta * 2.1))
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
      paint(-3.5, Math.max(-10, Math.min(10, dx * 0.06)), 1, 1.02, 0.72)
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
    if (!pumaVariants.some((v) => v.id === e.detail)) return
    variant = e.detail
    try {
      localStorage.setItem('puma:variant', JSON.stringify(variant))
    } catch {
      // ignore
    }
    applyFilter()
    emitState()
  }

  function onRandom() {
    try {
      localStorage.removeItem('puma:variant')
    } catch {
      // ignore
    }
    variant = pumaVariants[Math.floor(Math.random() * pumaVariants.length)].id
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
  window.addEventListener('puma:set-variant', onVariant)
  window.addEventListener('puma:random', onRandom)
  window.addEventListener('puma:toggle-sleep', toggleSleep)
  window.addEventListener('puma:pause', onPause)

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
    window.removeEventListener('puma:set-variant', onVariant)
    window.removeEventListener('puma:random', onRandom)
    window.removeEventListener('puma:toggle-sleep', toggleSleep)
    window.removeEventListener('puma:pause', onPause)
    el.remove()
  }
}
