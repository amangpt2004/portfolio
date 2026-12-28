import { useSyncExternalStore } from 'react'

const subscribe = (callback) => {
  if (typeof window === 'undefined') return () => {}
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

const getSnapshot = () => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

const getServerSnapshot = () => false

/**
 * Hook to detect and react to user prefers-reduced-motion setting.
 * @returns {boolean} Whether reduced motion is requested by the OS/browser.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
