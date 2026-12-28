import { useContext } from 'react'
import { SmoothScrollContext } from '../context/SmoothScrollContext'

/**
 * Hook to access the Lenis instance and scroll helpers.
 */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
