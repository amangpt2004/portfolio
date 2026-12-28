import { useEffect, useRef, useState } from 'react'
import { MousePointer2 } from 'lucide-react'
import styles from './swarm-cursors.module.css'

let engineLoading = null

function loadEngine() {
  if (window.__swarmRebuild) return Promise.resolve()
  if (!engineLoading) {
    engineLoading = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = '/vendor/swarm-rebuild.js'
      script.async = true
      script.onload = () => {
        if (window.__swarmRebuild) {
          resolve()
        } else {
          script.remove()
          engineLoading = null
          reject(new Error('Swarm unavailable'))
        }
      }
      script.onerror = () => {
        script.remove()
        engineLoading = null
        reject(new Error('Swarm unavailable'))
      }
      document.body.appendChild(script)
    })
  }
  return engineLoading
}

/**
 * Exact port of SanskarGupta.dev src/components/swarm-cursors.tsx
 * Launches the multiplayer cursor swarm rebuilding & touring animation (/vendor/swarm-rebuild.js).
 */
export function SwarmCursors() {
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(false)
  const [hasTried, setHasTried] = useState(false)
  const [attention, setAttention] = useState(false)
  const mounted = useRef(false)
  const pending = useRef(false)
  const buttonRef = useRef(null)

  useEffect(() => {
    mounted.current = true
    const onState = (event) => {
      const running = Boolean(event.detail?.active)
      setActive(running)
      if (!running) buttonRef.current?.focus({ preventScroll: true })
    }
    const onExternalToggle = () => {
      buttonRef.current?.click()
    }
    window.addEventListener('swarm:state', onState)
    window.addEventListener('swarm:toggle', onExternalToggle)
    return () => {
      mounted.current = false
      window.removeEventListener('swarm:state', onState)
      window.removeEventListener('swarm:toggle', onExternalToggle)
      window.__swarmRebuild?.stop?.(false)
    }
  }, [])

  useEffect(() => {
    document.documentElement.toggleAttribute('data-swarm-active', loading || active)
    return () => document.documentElement.removeAttribute('data-swarm-active')
  }, [loading, active])

  useEffect(() => {
    if (hasTried) return
    try {
      if (localStorage.getItem('portfolio:swarm-used') === 'true') return
    } catch {
      // Attention still works when storage is unavailable
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let endTimer
    let repeatTimer
    const invite = () => {
      if (preference.matches) return
      setAttention(true)
      window.clearTimeout(endTimer)
      endTimer = window.setTimeout(() => setAttention(false), 2000)
    }
    // Let the initial loader finish before the first invitation pulse
    const initialTimer = window.setTimeout(() => {
      invite()
      repeatTimer = window.setInterval(invite, 10000)
    }, 4000)
    return () => {
      window.clearTimeout(initialTimer)
      window.clearTimeout(endTimer)
      window.clearInterval(repeatTimer)
    }
  }, [hasTried])

  async function toggle() {
    if (pending.current) return
    if (active) {
      window.__swarmRebuild?.stop?.(false)
      return
    }
    setHasTried(true)
    setAttention(false)
    try {
      localStorage.setItem('portfolio:swarm-used', 'true')
    } catch {
      // ignore storage errors
    }
    pending.current = true
    setLoading(true)
    try {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      await Promise.all([
        loadEngine(),
        new Promise((resolve) => window.setTimeout(resolve, reduced ? 0 : 480)),
      ])
      if (mounted.current) window.__swarmRebuild?.start?.()
    } catch {
      // Graceful no-op if script fails to load
    } finally {
      pending.current = false
      if (mounted.current) setLoading(false)
    }
  }

  return (
    <button
      ref={buttonRef}
      data-swarm-ignore=""
      data-attention={attention || undefined}
      data-releasing={loading || undefined}
      type="button"
      onClick={toggle}
      disabled={loading}
      aria-busy={loading}
      aria-pressed={active}
      aria-label={active ? 'Stop cursor swarm' : 'Rebuild this page with cursor swarm'}
      title="Rebuild this page with cursor swarm"
      className={`${styles.trigger} z-40 flex size-10 cursor-pointer items-center justify-center rounded-full bg-transparent text-[hsl(var(--muted-foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] disabled:cursor-wait`}
    >
      <span aria-hidden="true" className={styles.cage}>
        <MousePointer2 className={styles.pointer} />
        <MousePointer2 className={styles.follower} />
        <MousePointer2 className={styles.last} />
      </span>
    </button>
  )
}
