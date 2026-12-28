/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'

const TRACKS = [
  { title: 'La Campanella ( 1826 )', artist: 'Niccolò Paganini', videoId: '6ruHDWSNvB8' },
  { title: 'Alla Turca (Sonata No. 11)', artist: 'Mozart · Tzvi Erez', videoId: 'SQh1zztmpEk' },
  { title: 'Passacaglia', artist: 'Handel / Halvorsen', videoId: 'ApCL2GomTD4' },
  { title: 'Ishq Mubarak', artist: 'Arijit Singh', videoId: 'V1oczq_8L0E' },
  { title: 'Reflections', artist: 'The Neighbourhood', videoId: 'GJNdR_MKuDM' },
  { title: 'Lights All Around You', artist: 'Grabbitz', videoId: 'vy-xswpt7rM' },
  { title: 'This Town', artist: 'Niall Horan', videoId: 'xW6YaL_gggk' },
  { title: 'Maine Khud Ko', artist: 'Mustafa Zahid', videoId: 'xrCAIMx3V90' },
  { title: 'Uska Hi Banana', artist: 'Arijit Singh', videoId: 'q-RP99S_qK0' },
  { title: 'Ishq', artist: 'Faheem Abdullah, Rauhan Malik', videoId: 'hHuG7FIKgtc' },
]

function shufflePlaylist(items) {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}

function loadYouTubeApi() {
  return new Promise((resolve, reject) => {
    if (window.YT?.Player) {
      resolve()
      return
    }
    if (!document.getElementById('yt-iframe-api')) {
      const tag = document.createElement('script')
      tag.id = 'yt-iframe-api'
      tag.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(tag)
    }
    const previous = window.onYouTubeIframeAPIReady
    const poll = window.setInterval(() => {
      if (window.YT?.Player) {
        window.clearInterval(poll)
        window.clearTimeout(timeout)
        resolve()
      }
    }, 200)
    const timeout = window.setTimeout(() => {
      window.clearInterval(poll)
      reject(new Error('Music is unavailable'))
    }, 15000)
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      window.clearInterval(poll)
      window.clearTimeout(timeout)
      resolve()
    }
  })
}

export function formatMusicTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

const MusicContext = createContext(null)

/**
 * Exact port of SanskarGupta.dev src/providers/music-playback.tsx
 * Powers both the inline Hero vinyl MusicPlayer and the floating navbar MusicIsland.
 */
export function MusicPlaybackProvider({ children }) {
  const hostRef = useRef(null)
  const playerRef = useRef(null)
  const [tracks] = useState(() => {
    const queue = shufflePlaylist(TRACKS)
    try {
      const previous = localStorage.getItem('portfolio:last-first-song')
      if (queue[0].videoId === previous && queue.length > 1) {
        ;[queue[0], queue[1]] = [queue[1], queue[0]]
      }
      localStorage.setItem('portfolio:last-first-song', queue[0].videoId)
    } catch {
      // ignore storage errors
    }
    return queue
  })
  const queueRef = useRef(tracks)
  const indexRef = useRef(0)
  const autoplayPending = useRef(true)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasSession, setHasSession] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [ready, setReady] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [inlineVisible, setInlineVisible] = useState(true)
  const [prepared, setPrepared] = useState(true)

  const prepare = useCallback(() => setPrepared(true), [])

  useEffect(() => {
    if (!prepared) return
    let cancelled = false
    const controller = new AbortController()
    const hostEl = hostRef.current

    loadYouTubeApi()
      .then(async () => {
        if (cancelled || !hostRef.current || !window.YT) return
        const mount = document.createElement('iframe')
        const params = new URLSearchParams({
          enablejsapi: '1',
          autoplay: '0',
          controls: '0',
          disablekb: '1',
          playsinline: '1',
          rel: '0',
          origin: window.location.origin,
        })
        mount.src = `https://www.youtube.com/embed/${queueRef.current[indexRef.current].videoId}?${params}`
        mount.title = 'Music playback'
        mount.width = '200'
        mount.height = '200'
        mount.allow = 'autoplay; encrypted-media'
        mount.referrerPolicy = 'strict-origin-when-cross-origin'

        const loaded = new Promise((resolve, reject) => {
          const finish = (error) => {
            window.clearTimeout(timeout)
            mount.removeEventListener('load', onLoad)
            controller.signal.removeEventListener('abort', onAbort)
            if (error) reject(error)
            else resolve()
          }
          const onLoad = () => finish()
          const onAbort = () => finish(new Error('Cancelled'))
          const timeout = window.setTimeout(() => finish(new Error('Unavailable')), 15000)
          mount.addEventListener('load', onLoad, { once: true })
          controller.signal.addEventListener('abort', onAbort, { once: true })
        })

        hostRef.current.replaceChildren(mount)
        await loaded
        if (cancelled || !window.YT) return

        playerRef.current = new window.YT.Player(mount, {
          width: 200,
          height: 200,
          videoId: queueRef.current[indexRef.current].videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return
              setReady(true)
              if (autoplayPending.current) {
                playerRef.current?.playVideo?.()
              }
            },
            onAutoplayBlocked: () => {
              if (!cancelled && autoplayPending.current) setAutoplayBlocked(true)
            },
            onError: () => {
              if (!cancelled) {
                autoplayPending.current = false
                setAutoplayBlocked(false)
                setUnavailable(true)
                setIsPlaying(false)
              }
            },
            onStateChange: ({ data }) => {
              if (cancelled) return
              if (data === 1) {
                autoplayPending.current = false
                setAutoplayBlocked(false)
                setIsPlaying(true)
                setHasSession(true)
                setUnavailable(false)
              }
              if (data === 2 || data === 5 || data === -1) setIsPlaying(false)
              if (data === 0) {
                const next = (indexRef.current + 1) % queueRef.current.length
                indexRef.current = next
                setTrackIndex(next)
                setCurrentTime(0)
                setDuration(0)
                playerRef.current?.loadVideoById?.(queueRef.current[next].videoId)
              }
            },
          },
        })
      })
      .catch(() => {
        if (!cancelled) setUnavailable(true)
      })

    return () => {
      cancelled = true
      controller.abort()
      playerRef.current?.destroy?.()
      hostEl?.replaceChildren()
      playerRef.current = null
    }
  }, [prepared])

  useEffect(() => {
    if (!ready || !autoplayBlocked) return
    const retry = (event) => {
      if (!event.isTrusted || !autoplayPending.current) return
      if (
        event instanceof KeyboardEvent &&
        (event.metaKey || event.ctrlKey || event.altKey || event.key === 'Tab')
      ) {
        return
      }
      setAutoplayBlocked(false)
      playerRef.current?.playVideo?.()
    }
    document.addEventListener('click', retry)
    document.addEventListener('keydown', retry)
    return () => {
      document.removeEventListener('click', retry)
      document.removeEventListener('keydown', retry)
    }
  }, [ready, autoplayBlocked])

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      const player = playerRef.current
      if (!player) return
      setCurrentTime(player.getCurrentTime?.() || 0)
      setDuration(player.getDuration?.() || 0)
    }, 500)
    return () => window.clearInterval(timer)
  }, [isPlaying])

  const seekTo = useCallback(
    (seconds) => {
      if (!ready || !playerRef.current) return
      const target = Math.max(0, Math.min(duration || seconds, seconds))
      playerRef.current.seekTo?.(target, true)
      setCurrentTime(target)
    },
    [ready, duration]
  )

  const togglePlay = useCallback(() => {
    autoplayPending.current = false
    setAutoplayBlocked(false)
    if (!ready || !playerRef.current || unavailable) return
    if (isPlaying) {
      playerRef.current.pauseVideo?.()
      setIsPlaying(false)
    } else {
      setHasSession(true)
      playerRef.current.playVideo?.()
    }
  }, [ready, unavailable, isPlaying])

  const goToTrack = useCallback(
    (index) => {
      if (!ready || !playerRef.current) return
      const next = ((index % queueRef.current.length) + queueRef.current.length) % queueRef.current.length
      indexRef.current = next
      setTrackIndex(next)
      setCurrentTime(0)
      setDuration(0)
      setUnavailable(false)
      if (isPlaying) playerRef.current.loadVideoById?.(queueRef.current[next].videoId)
      else playerRef.current.cueVideoById?.(queueRef.current[next].videoId)
    },
    [ready, isPlaying]
  )

  const stop = useCallback(() => {
    autoplayPending.current = false
    setAutoplayBlocked(false)
    playerRef.current?.pauseVideo?.()
    playerRef.current?.seekTo?.(0, true)
    setIsPlaying(false)
    setHasSession(false)
    setCurrentTime(0)
  }, [])

  return (
    <MusicContext.Provider
      value={{
        track: tracks[trackIndex],
        trackIndex,
        isPlaying,
        hasSession,
        currentTime,
        duration,
        ready,
        unavailable,
        inlineVisible,
        prepare,
        togglePlay,
        goToTrack,
        seekTo,
        stop,
        setInlineVisible,
      }}
    >
      {children}
      <div
        className="pointer-events-none fixed bottom-0 left-0 h-[200px] w-[200px] overflow-hidden opacity-0"
        aria-hidden="true"
        ref={(node) => {
          node?.setAttribute('inert', '')
        }}
      >
        <div ref={hostRef} />
      </div>
    </MusicContext.Provider>
  )
}

export function useMusicPlayback() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error('useMusicPlayback requires MusicPlaybackProvider')
  return ctx
}
