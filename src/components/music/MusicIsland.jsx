import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Pause, Play, SkipForward, X } from 'lucide-react'
import { formatMusicTime, useMusicPlayback } from '../../context/MusicPlaybackContext'
import styles from './music-island.module.css'

/**
 * Exact port of SanskarGupta.dev src/components/music-island.tsx
 * Floating pill player that appears in the navbar once you scroll past the hero vinyl player.
 */
export function MusicIsland() {
  const music = useMusicPlayback()
  const reducedMotion = useReducedMotion()
  const [position, setPosition] = useState({ left: 0, top: 10, inNavbar: false, ready: false })
  const [expanded, setExpanded] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [keyboardFocus, setKeyboardFocus] = useState(false)
  const [interaction, setInteraction] = useState(0)
  const compactButton = useRef(null)
  const playButton = useRef(null)

  const visible = music.hasSession && !music.inlineVisible

  useLayoutEffect(() => {
    let frame = 0
    let disposed = false
    const measure = () => {
      if (disposed) return
      const nav = document.querySelector('header nav')
      const rect = nav?.getBoundingClientRect()
      const canDockInNavbar = Boolean(
        rect && rect.top >= 0 && rect.bottom <= window.innerHeight && window.innerWidth >= 1024
      )
      setPosition({
        left: window.innerWidth / 2,
        top: canDockInNavbar && rect ? rect.top + (rect.height - 36) / 2 : rect ? rect.bottom + 8 : 10,
        inNavbar: canDockInNavbar,
        ready: true,
      })
    }
    const schedule = () => {
      if (disposed) return
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(measure)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    measure()
    return () => {
      disposed = true
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const [prevVisible, setPrevVisible] = useState(visible)
  const [prevVideoId, setPrevVideoId] = useState(music.track.videoId)

  if (visible !== prevVisible || music.track.videoId !== prevVideoId) {
    setPrevVisible(visible)
    setPrevVideoId(music.track.videoId)
    if (visible) {
      setExpanded(true)
    } else {
      setHovered(false)
      setKeyboardFocus(false)
    }
  }

  useEffect(() => {
    if (!visible || !expanded || hovered || keyboardFocus) return
    const timer = window.setTimeout(() => setExpanded(false), 2400)
    return () => window.clearTimeout(timer)
  }, [visible, expanded, hovered, keyboardFocus, interaction, music.track.videoId])

  const collapse = (restoreFocus = false) => {
    setKeyboardFocus(false)
    setExpanded(false)
    if (restoreFocus) window.requestAnimationFrame(() => compactButton.current?.focus())
  }

  const reveal = (keyboard = false, moveFocus = false) => {
    setExpanded(true)
    setInteraction((v) => v + 1)
    setKeyboardFocus(keyboard)
    if (keyboard && moveFocus) {
      window.requestAnimationFrame(() => playButton.current?.focus())
    }
  }

  const artwork = (
    <img
      src={`https://i.ytimg.com/vi/${music.track.videoId}/default.jpg`}
      alt=""
      width={24}
      height={24}
      className={styles.artwork}
    />
  )

  return (
    <div
      className="pointer-events-none fixed z-[65] max-w-[calc(100vw-24px)] -translate-x-1/2"
      style={{
        left: position.left,
        top: position.inNavbar ? position.top : 'calc(10px + env(safe-area-inset-top, 0px))',
      }}
    >
      <AnimatePresence>
        {visible && position.ready && (
          <motion.div
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.65, y: position.inNavbar ? 0 : -12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0, width: expanded ? 264 : 72 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.8, y: position.inNavbar ? 0 : -8 }
            }
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 230, damping: 25, mass: 0.9 }
            }
            role="region"
            aria-label="Music controls"
            className={styles.island}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                setHovered(true)
                setExpanded(true)
              }
            }}
            onPointerLeave={() => setHovered(false)}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && expanded) {
                e.preventDefault()
                collapse(true)
              }
            }}
          >
            {expanded ? (
              <div className={styles.body}>
                <button
                  type="button"
                  onClick={(e) => collapse(e.detail === 0)}
                  aria-label="Collapse music controls"
                  title={`${music.track.title} - ${music.track.artist}`}
                  className={styles.main}
                >
                  {artwork}
                  <span className={styles.label}>{music.track.title}</span>
                </button>
                <span className={styles.time} aria-hidden="true">
                  {formatMusicTime(music.currentTime)}
                </span>
                <button
                  ref={playButton}
                  type="button"
                  onClick={(e) => {
                    music.togglePlay()
                    reveal(e.detail === 0)
                  }}
                  disabled={!music.ready || music.unavailable}
                  aria-label={music.isPlaying ? 'Pause music' : 'Resume music'}
                  className={styles.action}
                >
                  {music.isPlaying ? (
                    <Pause size={13} fill="currentColor" aria-hidden="true" />
                  ) : (
                    <Play size={13} fill="currentColor" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    music.goToTrack(music.trackIndex + 1)
                    reveal(e.detail === 0)
                  }}
                  disabled={!music.ready}
                  aria-label="Next track"
                  className={styles.action}
                >
                  <SkipForward size={13} fill="currentColor" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={music.stop}
                  aria-label="Stop music"
                  className={styles.action}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                ref={compactButton}
                type="button"
                onClick={(e) => reveal(e.detail === 0, true)}
                aria-label={`Expand music controls: ${music.track.title}`}
                className={styles.compact}
              >
                {artwork}
                {music.isPlaying ? (
                  <span className={styles.equalizer} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <Pause size={13} fill="currentColor" aria-hidden="true" className="text-white/60" />
                )}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
