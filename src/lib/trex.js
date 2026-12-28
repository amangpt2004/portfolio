export const trexVariants = [
  { id: 'teal', label: 'Teal', color: '#00adb5', eye: '#09090b', accent: '#67e8f9' },
  { id: 'emerald', label: 'Emerald', color: '#10b981', eye: '#09090b', accent: '#6ee7b7' },
  { id: 'classic', label: 'Classic', color: '#a1a1aa', eye: '#09090b', accent: '#f4f4f5' },
  { id: 'amber', label: 'Amber', color: '#f59e0b', eye: '#09090b', accent: '#fde68a' },
  { id: 'crimson', label: 'Crimson', color: '#f43f5e', eye: '#09090b', accent: '#fda4af' },
]

// Authentic 20x20 pixel-art T-Rex SVG frames (facing right)
function buildTRexSvg(variant, pose = 'idle', blink = false) {
  const { color, eye, accent } =
    trexVariants.find((v) => v.id === variant) || trexVariants[0]

  const isSleep = pose === 'sleep'
  const headY = isSleep ? 4 : 0
  const eyeY = isSleep ? 6 : 2

  const body = `
    <!-- Head & Jaw -->
    <rect x="10" y="${headY}" width="7" height="1" fill="${color}"/>
    <rect x="9" y="${headY + 1}" width="9" height="4" fill="${color}"/>
    <rect x="10" y="${headY + 5}" width="6" height="1" fill="${color}"/>
    <rect x="14" y="${headY + 4}" width="4" height="1" fill="${eye}" fill-opacity="0.25"/>
    <!-- Highlight ridge -->
    <rect x="11" y="${headY}" width="5" height="1" fill="${accent}" fill-opacity="0.55"/>
    <!-- Eye -->
    ${
      isSleep || blink
        ? `<rect x="11" y="${eyeY + 1}" width="2" height="1" fill="${eye}"/>`
        : `<rect x="11" y="${eyeY}" width="1" height="1" fill="${eye}"/><rect x="12" y="${eyeY}" width="1" height="1" fill="#ffffff" fill-opacity="0.8"/>`
    }
    <!-- Neck & Torso -->
    <rect x="8" y="6" width="5" height="2" fill="${color}"/>
    <rect x="6" y="8" width="8" height="4" fill="${color}"/>
    <rect x="5" y="10" width="9" height="4" fill="${color}"/>
    <!-- Belly highlight -->
    <rect x="10" y="9" width="2" height="4" fill="${accent}" fill-opacity="0.35"/>
    <!-- Tiny T-Rex arm -->
    <rect x="14" y="9" width="2" height="1" fill="${color}"/>
    <rect x="15" y="10" width="1" height="1" fill="${color}"/>
    <!-- Tail -->
    <rect x="3" y="10" width="3" height="3" fill="${color}"/>
    <rect x="1" y="9" width="3" height="3" fill="${color}"/>
    <rect x="0" y="7" width="2" height="3" fill="${color}"/>
  `

  let legs
  if (pose === 'runA') {
    legs = `
      <!-- Left leg planted -->
      <rect x="6" y="14" width="3" height="3" fill="${color}"/>
      <rect x="6" y="17" width="2" height="2" fill="${color}"/>
      <rect x="6" y="19" width="3" height="1" fill="${color}"/>
      <!-- Right leg lifted -->
      <rect x="11" y="14" width="3" height="2" fill="${color}"/>
      <rect x="12" y="16" width="3" height="1" fill="${color}"/>
    `
  } else if (pose === 'runB') {
    legs = `
      <!-- Left leg lifted -->
      <rect x="5" y="14" width="3" height="2" fill="${color}"/>
      <rect x="4" y="16" width="3" height="1" fill="${color}"/>
      <!-- Right leg planted -->
      <rect x="10" y="14" width="3" height="3" fill="${color}"/>
      <rect x="11" y="17" width="2" height="2" fill="${color}"/>
      <rect x="11" y="19" width="3" height="1" fill="${color}"/>
    `
  } else if (pose === 'sleep') {
    legs = `
      <!-- Tucked resting legs -->
      <rect x="5" y="14" width="4" height="2" fill="${color}"/>
      <rect x="6" y="16" width="4" height="1" fill="${color}"/>
      <rect x="10" y="14" width="4" height="2" fill="${color}"/>
      <rect x="11" y="16" width="4" height="1" fill="${color}"/>
    `
  } else if (pose === 'alert') {
    legs = `
      <!-- Alert hop -->
      <rect x="6" y="14" width="2" height="3" fill="${color}"/>
      <rect x="6" y="17" width="3" height="1" fill="${color}"/>
      <rect x="11" y="14" width="2" height="3" fill="${color}"/>
      <rect x="11" y="17" width="3" height="1" fill="${color}"/>
    `
  } else {
    legs = `
      <!-- Idle planted -->
      <rect x="6" y="14" width="3" height="3" fill="${color}"/>
      <rect x="6" y="17" width="2" height="2" fill="${color}"/>
      <rect x="6" y="19" width="3" height="1" fill="${color}"/>
      <rect x="11" y="14" width="3" height="3" fill="${color}"/>
      <rect x="11" y="17" width="2" height="2" fill="${color}"/>
      <rect x="11" y="19" width="3" height="1" fill="${color}"/>
    `
  }

  return `<svg viewBox="0 0 20 20" width="100%" height="100%" shape-rendering="crispEdges" aria-hidden="true">${body}${legs}</svg>`
}

export function getTRexPreviewSvg(variant) {
  return buildTRexSvg(variant, 'idle', false)
}

/**
 * Animated pixel-art T-Rex dinosaur pointer follower.
 * Mirrors sanskar.dev's oneko mechanics:
 * - Chases the mouse pointer smoothly with 2-frame running legs and directional flip
 * - Alert hop when waking up to chase
 * - Sleeping crouch with floating Zzz when idle or double-clicked
 * - Drag-to-move, right-click or Enter to pick color theme, double-click or Space to sleep
 * - Avoids [data-pet-barrier] (floating bottom dock)
 * - Docks neatly beside [data-pet-home] logo on mobile/touch viewports
 */
export function startTRex() {
  if (document.getElementById('trex-pet')) return () => {}

  let animationFrame = 0
  let drag = null
  let longPressTimer
  let paused = false
  let manualSleep = false
  let docked = false
  let variant = 'teal'

  const dockQuery = matchMedia('(max-width: 1024px), (hover: none), (pointer: coarse)')

  try {
    const saved = JSON.parse(localStorage.getItem('trex:variant') || 'null')
    if (trexVariants.some((v) => v.id === saved)) variant = saved
  } catch {
    // ignore storage errors
  }

  const SIZE = 40
  const dinoEl = document.createElement('div')
  dinoEl.id = 'trex-pet'
  dinoEl.setAttribute('role', 'button')
  dinoEl.setAttribute(
    'aria-label',
    'T-Rex companion: drag to move, Enter to choose color, Space to sleep'
  )
  dinoEl.setAttribute('aria-haspopup', 'dialog')
  dinoEl.tabIndex = 0
  dinoEl.title = 'T-Rex! Drag to move • Right-click for color • Double-click to sleep'

  Object.assign(dinoEl.style, {
    position: 'fixed',
    left: '0px',
    top: '0px',
    width: `${SIZE}px`,
    height: `${SIZE}px`,
    zIndex: '45',
    cursor: 'grab',
    touchAction: 'none',
    userSelect: 'none',
    willChange: 'transform',
    filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.35))',
  })

  const spriteWrap = document.createElement('div')
  Object.assign(spriteWrap.style, {
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    transformOrigin: '50% 85%',
    transition: 'transform 80ms ease-out',
  })
  dinoEl.appendChild(spriteWrap)

  const zzzEl = document.createElement('span')
  zzzEl.textContent = 'z'
  zzzEl.setAttribute('aria-hidden', 'true')
  Object.assign(zzzEl.style, {
    position: 'absolute',
    top: '-8px',
    right: '-2px',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    fontWeight: '700',
    color: '#00adb5',
    pointerEvents: 'none',
    display: 'none',
    animation: 'trex-zzz 1.6s ease-in-out infinite',
  })
  dinoEl.appendChild(zzzEl)

  let posX = 72
  let posY = 140
  let mouseX = 72
  let mouseY = 140
  let facing = 1 // 1 = right, -1 = left
  let frameTick = 0
  let idleTicks = 0
  let alertTicks = 0
  let lastPoseKey = ''
  let sleeping = false
  let lastFrameTs = 0

  function emitState() {
    dinoEl.dataset.variant = variant
    dinoEl.dataset.sleeping = String(docked || sleeping)
    window.dispatchEvent(
      new CustomEvent('trex:state', {
        detail: { variant, sleeping: docked || sleeping, docked },
      })
    )
  }

  function openPicker() {
    window.dispatchEvent(new CustomEvent('trex:open-picker'))
  }

  function setPose(pose, blink = false) {
    const key = `${variant}:${pose}:${blink}`
    if (key === lastPoseKey) return
    lastPoseKey = key
    spriteWrap.innerHTML = buildTRexSvg(variant, pose, blink)
    const isZzz = pose === 'sleep'
    zzzEl.style.display = isZzz ? 'block' : 'none'
    zzzEl.style.color = (trexVariants.find((v) => v.id === variant) || trexVariants[0]).accent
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
      const clearance = SIZE / 2 + 8
      if (x > left - clearance && x < right + clearance && y > top - clearance) {
        y = top - clearance
      }
    }
    return { x, y }
  }

  function paint(hopY = 0) {
    if (docked) {
      dinoEl.style.transform = `translate3d(0px, ${hopY.toFixed(1)}px, 0)`
    } else {
      dinoEl.style.transform = `translate3d(${(posX - SIZE / 2).toFixed(1)}px, ${(posY - SIZE / 2 + hopY).toFixed(1)}px, 0)`
    }
    spriteWrap.style.transform = `scaleX(${facing})`
  }

  function syncDock() {
    const home = document.querySelector('[data-pet-home]')
    const next = dockQuery.matches
    if (next && !home) {
      dinoEl.style.visibility = 'hidden'
      return
    }
    if (next === docked && (!next || dinoEl.parentElement === home)) return
    cancelDrag()
    docked = next
    dinoEl.style.visibility = ''
    dinoEl.dataset.docked = String(docked)
    if (docked) {
      dinoEl.style.position = 'absolute'
      dinoEl.style.left = 'calc(100% + 6px)'
      dinoEl.style.top = '3px'
      dinoEl.style.width = '34px'
      dinoEl.style.height = '34px'
      dinoEl.style.zIndex = '1'
      dinoEl.style.cursor = 'pointer'
      sleeping = true
      facing = 1
      home.appendChild(dinoEl)
      setPose('sleep', false)
      paint(0)
    } else {
      dinoEl.style.position = 'fixed'
      dinoEl.style.left = '0px'
      dinoEl.style.top = '0px'
      dinoEl.style.width = `${SIZE}px`
      dinoEl.style.height = `${SIZE}px`
      dinoEl.style.zIndex = '45'
      dinoEl.style.cursor = 'grab'
      sleeping = manualSleep
      document.body.appendChild(dinoEl)
      posX = Math.min(Math.max(SIZE / 2 + 4, posX), Math.max(SIZE / 2 + 4, window.innerWidth - SIZE / 2 - 4))
      posY = Math.min(Math.max(SIZE / 2 + 4, posY), Math.max(SIZE / 2 + 4, window.innerHeight - SIZE / 2 - 4))
      setPose(sleeping ? 'sleep' : 'idle', false)
      paint(0)
    }
    emitState()
  }

  function step() {
    frameTick += 1
    if (dockQuery.matches && (!docked || dinoEl.parentElement !== document.querySelector('[data-pet-home]'))) {
      syncDock()
    }
    if (paused || drag) return
    if (docked) {
      setPose('sleep', false)
      paint(Math.sin(frameTick * 0.25) * 0.8)
      return
    }
    if (manualSleep) {
      sleeping = true
      setPose('sleep', false)
      paint(Math.sin(frameTick * 0.2) * 0.6)
      return
    }

    const safe = avoidBarriers(mouseX, mouseY)
    const dx = safe.x - posX
    const dy = safe.y - posY
    const dist = Math.hypot(dx, dy)

    if (dist < 56) {
      idleTicks += 1
      if (idleTicks > 180) {
        sleeping = true
        setPose('sleep', false)
        paint(Math.sin(frameTick * 0.2) * 0.6)
      } else {
        const blink = idleTicks % 32 === 0
        setPose('idle', blink)
        paint(0)
      }
      return
    }

    if (idleTicks > 4 || sleeping) {
      sleeping = false
      idleTicks = 0
      alertTicks = 3
    }

    if (alertTicks > 0) {
      alertTicks -= 1
      if (Math.abs(dx) > 4) facing = dx >= 0 ? 1 : -1
      setPose('alert', false)
      paint(-5)
      return
    }

    const speed = Math.min(18, Math.max(10, dist * 0.08))
    posX += (dx / dist) * speed
    posY += (dy / dist) * speed

    if (Math.abs(dx) > 4) facing = dx >= 0 ? 1 : -1

    const clamped = avoidBarriers(
      Math.min(Math.max(SIZE / 2 + 4, posX), window.innerWidth - SIZE / 2 - 4),
      Math.min(Math.max(SIZE / 2 + 4, posY), window.innerHeight - SIZE / 2 - 4)
    )
    posX = clamped.x
    posY = clamped.y

    const runPose = frameTick % 2 === 0 ? 'runA' : 'runB'
    setPose(runPose, false)
    paint(frameTick % 2 === 0 ? -1.5 : 0.5)
  }

  function loop(ts) {
    if (!dinoEl.isConnected) return
    if (!lastFrameTs) lastFrameTs = ts
    if (ts - lastFrameTs >= 95) {
      lastFrameTs = ts
      step()
    }
    animationFrame = window.requestAnimationFrame(loop)
  }

  function cancelDrag() {
    window.clearTimeout(longPressTimer)
    if (drag) {
      try {
        dinoEl.releasePointerCapture?.(drag.id)
      } catch {
        // ignore
      }
    }
    drag = null
    dinoEl.style.cursor = docked ? 'pointer' : 'grab'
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
    dinoEl.dataset.pointerFocus = 'true'
    dinoEl.focus({ preventScroll: true })
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, startX: posX, startY: posY, lastX: e.clientX }
    dinoEl.setPointerCapture?.(e.pointerId)
    dinoEl.style.cursor = 'grabbing'
    setPose('alert', false)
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
        Math.min(Math.max(SIZE / 2 + 4, drag.startX + dx), window.innerWidth - SIZE / 2 - 4),
        Math.min(Math.max(SIZE / 2 + 4, drag.startY + dy), window.innerHeight - SIZE / 2 - 4)
      )
      posX = clamped.x
      posY = clamped.y
      paint(-2)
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
    idleTicks = 0
    setPose(sleeping ? 'sleep' : 'alert', false)
    paint(sleeping ? 0 : -4)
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
    if (!trexVariants.some((v) => v.id === e.detail)) return
    variant = e.detail
    try {
      localStorage.setItem('trex:variant', JSON.stringify(variant))
    } catch {
      // ignore
    }
    lastPoseKey = ''
    setPose(sleeping ? 'sleep' : 'idle', false)
    emitState()
  }

  function onRandom() {
    try {
      localStorage.removeItem('trex:variant')
    } catch {
      // ignore
    }
    variant = trexVariants[Math.floor(Math.random() * trexVariants.length)].id
    lastPoseKey = ''
    setPose(sleeping ? 'sleep' : 'idle', false)
    emitState()
  }

  function onPause(e) {
    paused = Boolean(e.detail)
    if (paused) cancelDrag()
  }

  function onKeyboardFocus() {
    delete dinoEl.dataset.pointerFocus
  }

  function onResize() {
    if (docked) return
    posX = Math.min(Math.max(SIZE / 2 + 4, posX), Math.max(SIZE / 2 + 4, window.innerWidth - SIZE / 2 - 4))
    posY = Math.min(Math.max(SIZE / 2 + 4, posY), Math.max(SIZE / 2 + 4, window.innerHeight - SIZE / 2 - 4))
    paint(0)
  }

  document.body.appendChild(dinoEl)
  syncDock()
  setPose('idle', false)
  paint(0)
  emitState()

  dockQuery.addEventListener?.('change', syncDock)
  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerup', onPointerUp)
  document.addEventListener('pointercancel', onPointerUp)
  document.addEventListener('keydown', onKeyboardFocus, true)
  window.addEventListener('resize', onResize, { passive: true })
  window.addEventListener('blur', cancelDrag)
  dinoEl.addEventListener('pointerdown', onPointerDown)
  dinoEl.addEventListener('contextmenu', onContextMenu)
  dinoEl.addEventListener('dblclick', toggleSleep)
  dinoEl.addEventListener('keydown', onKeyDown)
  window.addEventListener('trex:set-variant', onVariant)
  window.addEventListener('trex:random', onRandom)
  window.addEventListener('trex:toggle-sleep', toggleSleep)
  window.addEventListener('trex:pause', onPause)

  animationFrame = window.requestAnimationFrame(loop)

  return () => {
    window.cancelAnimationFrame(animationFrame)
    cancelDrag()
    dockQuery.removeEventListener?.('change', syncDock)
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerup', onPointerUp)
    document.removeEventListener('pointercancel', onPointerUp)
    document.removeEventListener('keydown', onKeyboardFocus, true)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('blur', cancelDrag)
    window.removeEventListener('trex:set-variant', onVariant)
    window.removeEventListener('trex:random', onRandom)
    window.removeEventListener('trex:toggle-sleep', toggleSleep)
    window.removeEventListener('trex:pause', onPause)
    dinoEl.remove()
  }
}
