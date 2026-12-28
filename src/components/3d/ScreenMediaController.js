import * as THREE from 'three'

/**
 * ScreenMediaController
 * Continuous looping screen texture manager for the authentic Medico native Android screen recording.
 *
 * Playback Guarantees:
 * 1. Full 60.1s video runs continuously from start to end and loops automatically.
 * 2. Keeps the hidden <video> element attached to the container DOM so Chromium/Edge
 *    never throttles or stalls wrap-around looping on detached elements.
 * 3. Safe disposal for React StrictMode so unmounted instances never trigger fallback loads.
 */

export class ScreenMediaController {
  constructor({ hostElement = null, onTextureReady, onPlaybackStateChange, onTimeUpdate }) {
    this.hostElement = hostElement
    this.onTextureReady = onTextureReady
    this.onPlaybackStateChange = onPlaybackStateChange
    this.onTimeUpdate = onTimeUpdate
    this.videoElement = null
    this.videoTexture = null
    this.imageTextures = new Map()
    this.currentChapter = null
    this.playbackMode = 'showcase'
    this.isVideoActive = false
    this.isPlaying = false
    this.userPaused = false
    this.isVisible = false
    this.videoRequested = false
    this.disposed = false
    this.lastRecoveryAttempt = 0
    this.maxAnisotropy = 16
    this.textureLoader = new THREE.TextureLoader()

    this.initVideo()
  }

  initVideo() {
    const video = document.createElement('video')
    video.playsInline = true
    video.muted = true
    video.loop = true
    video.autoplay = true
    video.preload = 'none'
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    video.setAttribute('muted', '')
    video.setAttribute('loop', '')
    video.setAttribute('autoplay', '')
    video.setAttribute('aria-hidden', 'true')
    video.tabIndex = -1

    // Keep element attached to DOM (tiny transparent layer) for reliable Chromium/Edge looping
    video.style.position = 'absolute'
    video.style.width = '1px'
    video.style.height = '1px'
    video.style.opacity = '0.001'
    video.style.pointerEvents = 'none'
    video.style.bottom = '0'
    video.style.right = '0'
    video.style.overflow = 'hidden'
    if (this.hostElement) {
      this.hostElement.appendChild(video)
    }

    const primarySrc = '/assets/medico-showcase-recording.mp4'

    this.videoElement = video
    this.primarySrc = primarySrc

    video.onloadeddata = () => {
      if (this.disposed) return

      // Guard against creating duplicate VideoTextures when looping/seeking re-fires loadeddata
      if (!this.videoTexture) {
        this.videoTexture = new THREE.VideoTexture(video)
        this.videoTexture.colorSpace = THREE.SRGBColorSpace
        this.videoTexture.minFilter = THREE.LinearFilter
        this.videoTexture.magFilter = THREE.LinearFilter
        this.videoTexture.format = THREE.RGBAFormat
        this.videoTexture.generateMipmaps = false
        if (this.maxAnisotropy) {
          this.videoTexture.anisotropy = this.maxAnisotropy
        }
      }

      this.isVideoActive = true
      if (this.onTextureReady) {
        this.onTextureReady(this.videoTexture)
      }

      if (this.isVisible && !this.userPaused) {
        this.play()
      } else {
        this.notifyState()
      }
    }

    video.ontimeupdate = () => {
      if (this.disposed || !this.videoElement) return
      const duration = this.videoElement.duration || 60.1
      const currentTime = this.videoElement.currentTime

      if (this.onTimeUpdate) {
        this.onTimeUpdate({
          currentTime,
          duration,
          progress: duration ? currentTime / duration : 0,
          playbackMode: this.playbackMode,
        })
      }
    }

    video.onended = () => {
      if (this.disposed || !this.videoElement) return
      // Fallback loop safeguard if any browser ignores video.loop on a video texture
      if (!this.userPaused && this.isVisible) {
        this.videoElement.currentTime = 0
        this.play()
      } else {
        this.isPlaying = false
        this.notifyState()
      }
    }

    video.onplaying = () => {
      if (this.disposed) return
      this.isPlaying = true
      this.notifyState()
    }

    video.onpause = () => {
      if (this.disposed) return
      this.isPlaying = false
      this.notifyState()
    }

    video.onerror = () => {
      if (this.disposed) return
      this.isVideoActive = false
      this.notifyState()
    }
  }

  notifyState() {
    if (this.disposed || !this.onPlaybackStateChange) return
    this.onPlaybackStateChange({
      hasVideo: this.isVideoActive,
      isPlaying: this.isPlaying,
      currentTime: this.videoElement?.currentTime || 0,
      duration: this.videoElement?.duration || 60.1,
      playbackMode: this.playbackMode,
    })
  }

  loadChapterImage(chapter) {
    if (this.imageTextures.has(chapter.id)) {
      return Promise.resolve(this.imageTextures.get(chapter.id))
    }

    const imgPath = chapter.screenImage || chapter.fallbackImage
    return new Promise((resolve) => {
      this.textureLoader.load(
        imgPath,
        (tex) => {
          tex.generateMipmaps = true
          tex.minFilter = THREE.LinearMipmapLinearFilter
          tex.magFilter = THREE.LinearFilter
          tex.colorSpace = THREE.SRGBColorSpace
          this.imageTextures.set(chapter.id, tex)
          resolve(tex)
        },
        undefined,
        () => {
          resolve(null)
        }
      )
    })
  }

  ensureVideoLoaded() {
    if (this.disposed || this.videoRequested || !this.videoElement) return
    this.videoRequested = true
    this.videoElement.preload = 'auto'
    this.videoElement.src = this.primarySrc
    this.videoElement.load()
  }

  setVisible(visible) {
    this.isVisible = visible
    if (visible) {
      this.ensureVideoLoaded()
    }
    if (!this.videoElement || !this.isVideoActive) return
    if (visible && !this.userPaused) {
      this.play()
    } else if (!visible && !this.videoElement.paused) {
      this.videoElement.pause()
    }
  }

  /**
   * Restart the full continuous looping showcase from the beginning.
   */
  playShowcase() {
    this.playbackMode = 'showcase'
    this.currentChapter = null
    this.userPaused = false
    if (this.videoElement) {
      this.videoElement.currentTime = 0
      this.play()
    }
  }

  /**
   * Jump to a chapter timestamp and continue playing through the rest of the loop.
   */
  async selectChapter(chapter) {
    this.playbackMode = 'showcase'
    this.currentChapter = chapter
    this.userPaused = false

    if (this.isVideoActive && this.videoElement && this.videoTexture) {
      const startTime = chapter?.videoTime?.start ?? 0
      this.videoElement.currentTime = startTime
      this.play()
      if (this.onTextureReady) {
        this.onTextureReady(this.videoTexture)
      }
    } else {
      const texture = await this.loadChapterImage(chapter)
      if (!this.disposed && texture && this.onTextureReady) {
        this.onTextureReady(texture)
      }
    }
  }

  seekTime(timeInSeconds) {
    if (!this.videoElement) return
    const duration = this.videoElement.duration || 60.1
    this.videoElement.currentTime = Math.max(0, Math.min(timeInSeconds, duration))
    if (!this.userPaused) {
      this.play()
    }
  }

  play() {
    if (this.disposed || !this.videoElement || !this.isVideoActive) return
    this.videoElement.loop = true
    this.isPlaying = true
    const playPromise = this.videoElement.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (this.disposed) return
          this.isPlaying = true
          this.notifyState()
        })
        .catch(() => {
          if (this.disposed) return
          this.isPlaying = false
          this.notifyState()
        })
    } else {
      this.notifyState()
    }
  }

  pause() {
    this.isPlaying = false
    if (this.videoElement && this.isVideoActive) {
      this.videoElement.pause()
    }
    this.notifyState()
  }

  togglePlayback() {
    if (this.isPlaying) {
      this.userPaused = true
      this.pause()
    } else {
      this.userPaused = false
      if (
        this.videoElement &&
        (this.videoElement.ended ||
          this.videoElement.currentTime >= (this.videoElement.duration || 60.1) - 0.5)
      ) {
        this.videoElement.currentTime = 0
      }
      this.play()
    }
  }

  setMaxAnisotropy(anisotropy) {
    this.maxAnisotropy = anisotropy
    if (this.videoTexture) {
      this.videoTexture.anisotropy = anisotropy
      this.videoTexture.needsUpdate = true
    }
  }

  getCurrentTime() {
    return this.videoElement?.currentTime || 0
  }

  getDuration() {
    return this.videoElement?.duration || 60.1
  }

  update() {
    if (this.disposed || !this.isVideoActive || !this.videoElement) return

    // Guard against browsers pausing at the loop seam
    const now = performance.now()
    if (
      !this.userPaused &&
      this.isVisible &&
      (this.videoElement.ended || (this.videoElement.paused && this.isPlaying)) &&
      now - this.lastRecoveryAttempt > 600
    ) {
      this.lastRecoveryAttempt = now
      if (this.videoElement.ended) {
        this.videoElement.currentTime = 0
      }
      this.videoElement.play().catch(() => {})
    }

    if (this.videoTexture && this.videoElement.readyState >= 2) {
      this.videoTexture.needsUpdate = true
    }
  }

  dispose() {
    this.disposed = true
    if (this.videoElement) {
      this.videoElement.onloadeddata = null
      this.videoElement.ontimeupdate = null
      this.videoElement.onended = null
      this.videoElement.onplaying = null
      this.videoElement.onpause = null
      this.videoElement.onerror = null
      this.videoElement.pause()
      this.videoElement.removeAttribute('src')
      this.videoElement.load()
      if (this.videoElement.parentNode) {
        this.videoElement.parentNode.removeChild(this.videoElement)
      }
      this.videoElement = null
    }
    if (this.videoTexture) {
      this.videoTexture.dispose()
      this.videoTexture = null
    }
    this.imageTextures.forEach((tex) => tex.dispose())
    this.imageTextures.clear()
  }
}
