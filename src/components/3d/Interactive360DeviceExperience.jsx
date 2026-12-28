import { useEffect, useRef, useState, useCallback } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence, animate } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../lib/utils'
import { MEDICO_CHAPTERS, MEDICO_DEVICE_SPECS } from '../../data/medicoChaptersData'
import { createPocoF6Device } from './PocoF6DeviceMesh'
import { ScreenMediaController } from './ScreenMediaController'
import {
  RotateCcw,
  Play,
  Pause,
  Heart,
  Film,
} from 'lucide-react'

export function Interactive360DeviceExperience({
  activeChapterIndex = 0,
  onChapterChange,
  selectedChapterTrigger = null,
  className,
}) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const [hasInteracted, setHasInteracted] = useState(false)
  const [playbackMode, setPlaybackMode] = useState('showcase') // 'showcase' | 'chapter'
  const [activePerspective, setActivePerspective] = useState('front')
  const [playbackState, setPlaybackState] = useState({
    hasVideo: false,
    isPlaying: false,
    duration: 60.1,
    currentTime: 0,
    playbackMode: 'showcase',
  })
  const [isFrontFacing, setIsFrontFacing] = useState(true)

  const [webglSupported] = useState(() => {
    if (typeof window === 'undefined') return true
    try {
      const c = document.createElement('canvas')
      return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
    } catch {
      return false
    }
  })

  // Three.js instances (CREATED ONCE, NEVER RECREATED ON STATE CHANGES)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const deviceMeshRefs = useRef(null)
  const mediaControllerRef = useRef(null)
  const animFrameIdRef = useRef(null)
  const isVisibleRef = useRef(true)

  // Stable references for callbacks to prevent WebGL teardown
  const onChapterChangeRef = useRef(onChapterChange)
  useEffect(() => {
    onChapterChangeRef.current = onChapterChange
  }, [onChapterChange])

  const activeChapterIndexRef = useRef(activeChapterIndex)
  useEffect(() => {
    activeChapterIndexRef.current = activeChapterIndex
  }, [activeChapterIndex])

  const lastUserTriggerIdRef = useRef(null)
  const lastFrontFacingRef = useRef(true)
  const inertiaAnimRef = useRef(null)
  const [contextLost, setContextLost] = useState(false)

  const stopInertia = useCallback(() => {
    if (inertiaAnimRef.current) {
      inertiaAnimRef.current.stop()
      inertiaAnimRef.current = null
    }
  }, [])

  // Central orbital physics & cinematic motion state
  const orbitState = useRef({
    rotX: 0.02,
    rotY: 0.0,
    targetRotX: 0.02,
    targetRotY: 0.0,
    velX: 0,
    velY: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    idleTimer: 0,
    isTransitioning: false,
    transitionProgress: 1.0,
    transitionStartRotX: 0.02,
    transitionStartRotY: 0.0,
    transitionTargetRotX: 0.02,
    transitionTargetRotY: 0.0,
  })

  // Trigger smooth cinematic transition to a chapter's optimal presentation angle
  const triggerCinematicTransition = useCallback((targetAngleX, targetAngleY) => {
    stopInertia()
    const orb = orbitState.current
    orb.isTransitioning = true
    orb.transitionProgress = 0.0
    orb.transitionStartRotX = orb.rotX
    orb.transitionStartRotY = orb.rotY
    orb.transitionTargetRotX = targetAngleX

    // Find the shortest angular rotation path for Y
    const currentY = orb.rotY
    const targetY = targetAngleY
    const twoPi = Math.PI * 2
    const diff = ((targetY - currentY) % twoPi + twoPi * 1.5) % twoPi - Math.PI
    orb.transitionTargetRotY = currentY + diff

    orb.velX = 0
    orb.velY = 0
    orb.idleTimer = 0
  }, [stopInertia])

  // Explicit user selection of a feature chapter: jump to timestamp & keep playing continuously
  const executeUserChapterSelection = useCallback(
    (index) => {
      const validIndex = (index + MEDICO_CHAPTERS.length) % MEDICO_CHAPTERS.length
      setHasInteracted(true)
      setPlaybackMode('showcase')

      if (onChapterChangeRef.current) {
        onChapterChangeRef.current(validIndex)
      }

      const chapter = MEDICO_CHAPTERS[validIndex]
      if (chapter) {
        const targetX = chapter.preferredRotation?.x ?? 0.04
        const targetY = chapter.preferredRotation?.y ?? 0.0
        triggerCinematicTransition(targetX, targetY)

        // Seek to chapter start and keep playing seamlessly through all remaining chapters
        mediaControllerRef.current?.selectChapter(chapter)
      }
    },
    [triggerCinematicTransition]
  )

  // Switch back to continuous full showcase walkthrough from start
  const handlePlayShowcase = useCallback(() => {
    setPlaybackMode('showcase')
    setActivePerspective('front')
    setHasInteracted(true)
    triggerCinematicTransition(0.02, 0.0)
    mediaControllerRef.current?.playShowcase()
  }, [triggerCinematicTransition])

  // React to explicit user chapter selection trigger from the external ribbon
  useEffect(() => {
    if (
      selectedChapterTrigger &&
      selectedChapterTrigger.id !== lastUserTriggerIdRef.current
    ) {
      lastUserTriggerIdRef.current = selectedChapterTrigger.id
      executeUserChapterSelection(selectedChapterTrigger.index)
    }
  }, [selectedChapterTrigger, executeUserChapterSelection])

  // Quick preset angles (Display front, 3/4 perspective, rear camera)
  const handleSetAngle = useCallback(
    (yAngle, xAngle = 0.02) => {
      triggerCinematicTransition(xAngle, yAngle)
      setHasInteracted(true)
    },
    [triggerCinematicTransition]
  )

  // WebGL Lifecycle: INITIALIZED ONCE ON MOUNT, DESTROYED ONCE ON UNMOUNT
  useEffect(() => {
    if (prefersReduced || !webglSupported) return

    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    let width = container.clientWidth
    let height = container.clientHeight

    // 1. Scene
    const scene = new THREE.Scene()
    sceneRef.current = scene

    // 2. Camera with cinematic focal length (36° FOV - professional product photography)
    const fov = 36
    const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 100)
    cameraRef.current = camera

    // Dynamic framing safety calculation (fills open viewport cleanly while clearing top bar)
    const updateCameraDistance = () => {
      if (!camera || !container) return
      const cw = container.clientWidth || 1
      const ch = container.clientHeight || 1
      const aspect = cw / ch
      const phoneH = MEDICO_DEVICE_SPECS.dimensions.height // 5.22
      const phoneW = MEDICO_DEVICE_SPECS.dimensions.width // 2.42

      const vFovRad = THREE.MathUtils.degToRad(camera.fov)
      const distV = (phoneH / 2 / Math.tan(vFovRad / 2)) * 1.16
      const hFovRad = 2 * Math.atan(Math.tan(vFovRad / 2) * aspect)
      const distH = (phoneW / 2 / Math.tan(hFovRad / 2)) * 1.28

      const safeDistance = Math.max(distV, distH, 8.2)
      camera.position.set(0, 0.14, safeDistance)
      camera.lookAt(0, 0.14, 0)
    }

    updateCameraDistance()

    // 3. Renderer with True-Native High-DPI Clarity & sRGB Gamma
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setSize(width, height, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    rendererRef.current = renderer

    const onContextLost = (e) => {
      e.preventDefault()
      setContextLost(true)
    }
    const onContextRestored = () => {
      setContextLost(false)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)
    canvas.addEventListener('webglcontextrestored', onContextRestored)

    // 4. Luxury Dark Studio Lighting Rig (Controlled product photography lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95)
    scene.add(ambientLight)

    // Key Light (Main soft box - top right front)
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2)
    keyLight.position.set(4.0, 6.0, 5.0)
    scene.add(keyLight)

    // Fill Light (Neutral sculpting fill - left side)
    const fillLight = new THREE.DirectionalLight(0xf1f5f9, 0.85)
    fillLight.position.set(-5.0, 2.0, 4.0)
    scene.add(fillLight)

    // Studio Rim Light (Pure white edge light from behind, catches dark titanium bevels)
    const rimLight = new THREE.DirectionalLight(0xffffff, 2.4)
    rimLight.position.set(0, 4.5, -5.5)
    scene.add(rimLight)

    // Subtle Ground Bounce (Warm dark bounce from floor)
    const groundBounce = new THREE.DirectionalLight(0x10b981, 0.35)
    groundBounce.position.set(0, -5.0, 2.0)
    scene.add(groundBounce)

    // 5. Ground Contact Shadow Disc (Anchors the phone physically in studio space)
    const createShadowTexture = () => {
      const shadowCanvas = document.createElement('canvas')
      shadowCanvas.width = 256
      shadowCanvas.height = 256
      const ctx = shadowCanvas.getContext('2d')
      const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
      grad.addColorStop(0, 'rgba(0, 0, 0, 0.70)')
      grad.addColorStop(0.35, 'rgba(0, 0, 0, 0.40)')
      grad.addColorStop(0.70, 'rgba(0, 0, 0, 0.10)')
      grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 256, 256)
      return new THREE.CanvasTexture(shadowCanvas)
    }

    const shadowGeo = new THREE.PlaneGeometry(3.6, 1.8)
    const shadowMat = new THREE.MeshBasicMaterial({
      map: createShadowTexture(),
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat)
    shadowMesh.rotation.x = -Math.PI / 2
    shadowMesh.position.set(0, -2.72, 0)
    scene.add(shadowMesh)

    // 6. Authentic POCO F6 3D Mesh (Optical-bonded glass, 20:9 native AMOLED aspect)
    const deviceMesh = createPocoF6Device({
      width: MEDICO_DEVICE_SPECS.dimensions.width,
      height: MEDICO_DEVICE_SPECS.dimensions.height,
      depth: MEDICO_DEVICE_SPECS.dimensions.depth,
    })
    scene.add(deviceMesh.group)
    deviceMeshRefs.current = deviceMesh

    // 7. Screen Media Controller (Continuous looping showcase, DOM-attached video for reliability)
    const mediaController = new ScreenMediaController({
      hostElement: container,
      onTextureReady: (texture) => {
        if (deviceMesh.screenMaterial) {
          deviceMesh.screenMaterial.map = texture
          deviceMesh.screenMaterial.needsUpdate = true
        }
      },
      onPlaybackStateChange: (state) => {
        setPlaybackState((prev) => ({ ...prev, ...state }))
        if (state.playbackMode) {
          setPlaybackMode(state.playbackMode)
        }
      },
      onTimeUpdate: ({ currentTime }) => {
        // Continuously sync active chapter highlight as the single full video loops
        if (onChapterChangeRef.current) {
          const chIdx = MEDICO_CHAPTERS.findIndex(
            (ch) => currentTime >= ch.videoTime.start && currentTime < ch.videoTime.end
          )
          if (chIdx !== -1 && chIdx !== activeChapterIndexRef.current) {
            onChapterChangeRef.current(chIdx)
          }
        }
      },
    })

    mediaController.setMaxAnisotropy(renderer.capabilities.getMaxAnisotropy())
    mediaControllerRef.current = mediaController

    // 8. Visibility Observer: lazy-load video near viewport & pause when off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
        mediaController?.setVisible(entry.isIntersecting)
      },
      { threshold: 0.01, rootMargin: '300px 0px' }
    )
    observer.observe(container)

    // 9. Resize Handler + ResizeObserver (prevents stretched/narrowed aspect when layout shifts)
    const handleResize = () => {
      if (!container || !renderer || !camera) return
      width = container.clientWidth || 1
      height = container.clientHeight || 1
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
      updateCameraDistance()
    }
    window.addEventListener('resize', handleResize)
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null
    if (resizeObserver) resizeObserver.observe(container)

    // 10. Frame-Synced High-Performance Render Loop with Smooth Cinematic Damping
    const clock = new THREE.Clock()

    const renderLoop = () => {
      animFrameIdRef.current = requestAnimationFrame(renderLoop)

      if (!isVisibleRef.current) return

      const delta = Math.min(clock.getDelta(), 0.1)
      const elapsedTime = clock.getElapsedTime()
      const orb = orbitState.current

      // Inertia & Damping when user is not dragging
      if (!orb.isDragging) {
        if (orb.isTransitioning) {
          // Smooth quartic ease-out cinematic transition to feature presentation angle
          orb.transitionProgress += delta / 0.75
          if (orb.transitionProgress >= 1.0) {
            orb.transitionProgress = 1.0
            orb.isTransitioning = false
            orb.targetRotX = orb.transitionTargetRotX
            orb.targetRotY = orb.transitionTargetRotY
          } else {
            const t = orb.transitionProgress
            const ease = 1 - Math.pow(1 - t, 4)
            orb.targetRotX =
              orb.transitionStartRotX +
              (orb.transitionTargetRotX - orb.transitionStartRotX) * ease
            orb.targetRotY =
              orb.transitionStartRotY +
              (orb.transitionTargetRotY - orb.transitionStartRotY) * ease
          }
        } else {
          // Velocity deceleration with refined inertia
          orb.targetRotY += orb.velY
          orb.targetRotX += orb.velX
          orb.velX *= 0.90
          orb.velY *= 0.90

          // Idle Cinematic Breathing Movement:
          // Pauses immediately during user interaction; resumes after 2.5s stillness
          orb.idleTimer++
          if (orb.idleTimer > 150) {
            const idleTime = (orb.idleTimer - 150) * 0.016
            // Subtle, controlled breathing (~1.4° oscillation)
            orb.targetRotY += Math.sin(idleTime * 0.45) * 0.0008
            orb.targetRotX = 0.04 + Math.cos(idleTime * 0.35) * 0.012
          }
        }
      }

      // Clamp vertical tilt to natural product viewing range (-25° to +25°)
      orb.targetRotX = Math.max(-0.44, Math.min(0.44, orb.targetRotX))

      // Frame-rate independent smooth damping
      const smoothFactor = orb.isDragging ? 0.22 : 0.10
      orb.rotX += (orb.targetRotX - orb.rotX) * smoothFactor
      orb.rotY += (orb.targetRotY - orb.rotY) * smoothFactor

      // Apply to POCO F6 Device Group (Everything moves as a single solid physical unit)
      if (deviceMesh.group) {
        deviceMesh.group.rotation.x = orb.rotX
        deviceMesh.group.rotation.y = orb.rotY

        // Track front-facing state for UI legibility (only update React state on crossing)
        const normalizedY = ((orb.rotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
        const isFront = normalizedY < Math.PI * 0.45 || normalizedY > Math.PI * 1.55
        if (isFront !== lastFrontFacingRef.current) {
          lastFrontFacingRef.current = isFront
          setIsFrontFacing(isFront)
        }
      }

      // Ground shadow tracks phone rotation
      shadowMesh.rotation.z = orb.rotY * 0.25

      // PPG Biological Pulse Simulation (72 BPM = 1.2 Hz)
      const pulsePhase = (elapsedTime * 1.2 * Math.PI * 2) % (Math.PI * 2)
      const systolic =
        Math.pow(Math.sin(pulsePhase), 16) +
        0.35 * Math.pow(Math.sin(pulsePhase - 0.25), 24)

      if (deviceMesh.ppgLight) {
        deviceMesh.ppgLight.intensity = 1.0 + systolic * 2.8
      }
      if (deviceMesh.ppgDiodeMat) {
        deviceMesh.ppgDiodeMat.emissiveIntensity = 1.0 + systolic * 2.4
      }

      // Video texture update & playback bounds check
      mediaController.update()

      // Render Three.js Scene
      renderer.render(scene, camera)
    }

    renderLoop()

    return () => {
      cancelAnimationFrame(animFrameIdRef.current)
      stopInertia()
      window.removeEventListener('resize', handleResize)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      canvas.removeEventListener('webglcontextrestored', onContextRestored)
      resizeObserver?.disconnect()
      observer.disconnect()
      mediaController.dispose()
      renderer.dispose()
      scene.clear()
    }
  }, [prefersReduced, webglSupported, stopInertia]) // STRICTLY EMPTY of layout/state props: initialized once on mount

  // Drag Gesture Handlers for 3D Phone Orbit (Pointer Events cover mouse, pen, and touch uniformly)
  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return
    stopInertia()
    const orb = orbitState.current
    orb.isDragging = true
    orb.isTransitioning = false
    orb.lastPointerX = e.clientX ?? 0
    orb.lastPointerY = e.clientY ?? 0
    orb.velX = 0
    orb.velY = 0
    orb.idleTimer = 0
    setHasInteracted(true)
  }

  const handlePointerMove = (e) => {
    const orb = orbitState.current
    if (!orb.isDragging) return

    const clientX = e.clientX ?? 0
    const clientY = e.clientY ?? 0

    const deltaX = clientX - orb.lastPointerX
    const deltaY = clientY - orb.lastPointerY

    orb.lastPointerX = clientX
    orb.lastPointerY = clientY

    const sens = 0.0050
    orb.velY = deltaX * sens
    orb.velX = deltaY * sens

    orb.targetRotY += orb.velY
    orb.targetRotX += orb.velX
  }

  const handlePointerUp = () => {
    const orb = orbitState.current
    if (!orb.isDragging) return
    orb.isDragging = false

    if (Math.abs(orb.velY) > 0.0005 || Math.abs(orb.velX) > 0.0005) {
      const startVelY = orb.velY
      const startVelX = orb.velX
      stopInertia()
      inertiaAnimRef.current = animate(1, 0, {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          if (!orb.isDragging && !orb.isTransitioning) {
            orb.targetRotY += startVelY * latest * 0.8
            orb.targetRotX += startVelX * latest * 0.8
          }
        },
        onComplete: () => {
          inertiaAnimRef.current = null
        },
      })
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full aspect-[4/5] sm:aspect-[16/10] md:aspect-[16/9] min-h-[540px] sm:min-h-[620px] max-h-[760px] rounded-xl overflow-hidden select-none bg-[#09090B]',
        className
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      style={{ touchAction: 'pan-y' }}
    >
      {/* Three.js Canvas */}
      {webglSupported && !prefersReduced && !contextLost ? (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Interactive 3D POCO F6 device displaying Medico Reminder app walkthrough. Drag to rotate 360 degrees."
          className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing z-0"
        />
      ) : (
        /* Accessible 2D Fallback Mockup using EXACT SAME REAL VIDEO */
        <div className="absolute inset-0 flex items-center justify-center pt-14 pb-6 px-4 z-0">
          <div className="relative h-full max-h-[580px] aspect-[864/1936] rounded-[2.2rem] p-2 border-4 border-zinc-800 bg-[#070b09] shadow-2xl overflow-hidden">
            <video
              src="/assets/medico-showcase-recording.mp4"
              poster="/assets/medico-reminder-home.webp"
              className="w-full h-full object-cover rounded-[1.5rem]"
              autoPlay={!prefersReduced}
              controls={prefersReduced}
              muted
              loop
              playsInline
            />
          </div>
        </div>
      )}

      {/* TOP HEADER CONTROLS BAR */}
      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none z-20">
        {/* Device Identity Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-[11px] text-zinc-300 pointer-events-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ADB5]" />
          <span className="font-semibold text-white tracking-tight">{MEDICO_DEVICE_SPECS.name}</span>
          <span className="hidden sm:inline text-zinc-600">·</span>
          <span className="hidden sm:inline text-zinc-400">Obsidian</span>
        </div>

        {/* Viewport Action Controls: Showcase / Perspective / Playback */}
        <div className="flex items-center gap-1 p-1 rounded-md bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-[11px] font-sans text-zinc-300 pointer-events-auto max-w-full overflow-x-auto no-scrollbar">
          {/* Main Showcase Toggle */}
          <button
            type="button"
            onClick={handlePlayShowcase}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors select-none cursor-pointer shrink-0',
              playbackMode === 'showcase'
                ? 'bg-[#00ADB5]/20 text-[#2DD4BF] border border-[#00ADB5]/40'
                : 'text-zinc-400 hover:text-white'
            )}
            title="Play complete continuous Medico showcase walkthrough"
          >
            <Film className="w-3 h-3 text-[#00ADB5]" />
            <span>Showcase</span>
          </button>

          <div className="w-[1px] h-3 bg-zinc-800 mx-0.5 shrink-0" />

          {/* Quick Perspective Views */}
          <div className="flex items-center gap-0.5 shrink-0">
            {[
              { id: 'front', label: 'Display', angle: 0, xAngle: 0.02 },
              { id: 'angle', label: '3/4', angle: -0.48, xAngle: 0.06 },
              { id: 'rear', label: 'Rear PPG', angle: Math.PI, xAngle: 0.04 },
            ].map((p) => {
              const isSelected = activePerspective === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActivePerspective(p.id)
                    handleSetAngle(p.angle, p.xAngle)
                  }}
                  className={cn(
                    'relative px-2 py-1 rounded text-[11px] transition-colors duration-150 select-none cursor-pointer whitespace-nowrap',
                    isSelected ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                  )}
                  title={`${p.label} View`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activePerspectivePill"
                      className="absolute inset-0 rounded bg-zinc-800 border border-zinc-700 -z-10"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span>{p.label}</span>
                </button>
              )
            })}
          </div>

          <div className="w-[1px] h-3 bg-zinc-800 mx-0.5 shrink-0" />

          {/* Video Play/Pause toggle */}
          {playbackState.hasVideo && (
            <button
              type="button"
              onClick={() => mediaControllerRef.current?.togglePlayback()}
              className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
              aria-label={playbackState.isPlaying ? 'Pause Video' : 'Play Video'}
              title={playbackState.isPlaying ? 'Pause Video' : 'Play Video'}
            >
              {playbackState.isPlaying ? (
                <Pause className="w-3.5 h-3.5 text-[#00ADB5]" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          {/* Quick Reset */}
          <button
            type="button"
            onClick={() => {
              setActivePerspective('front')
              handleSetAngle(0)
            }}
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
            aria-label="Reset 3D View"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* REAR CAMERA ARRAY BANNER (When phone is turned to back) */}
      <AnimatePresence>
        {!isFrontFacing && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="absolute top-14 sm:top-16 left-1/2 -translate-x-1/2 px-3 py-1 rounded-md bg-zinc-950/90 backdrop-blur-md border border-rose-500/35 text-[11px] font-mono text-rose-300 flex items-center gap-1.5 pointer-events-none z-20 whitespace-nowrap max-w-[92%] truncate"
          >
            <Heart className="w-3 h-3 text-rose-400 shrink-0" />
            <span className="truncate">Rear Array · 50MP IMX882 + CameraX PPG Sensor</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* RESTRAINED INTERACTIVE HINT */}
      {!hasInteracted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-md bg-zinc-950/85 backdrop-blur-md border border-zinc-800 text-[11px] font-mono text-zinc-300 pointer-events-none z-20 flex items-center gap-1.5 whitespace-nowrap"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ADB5]" />
          <span>Drag to explore 360°</span>
        </motion.div>
      )}
    </div>
  )
}
