/**
 * Design System Motion Specification
 * Unified Motion language powered by Motion v13 ('motion/react')
 * Follows UI/UX Pro Max principles: Subtle, Fast, Controlled, Purposeful.
 */

// ============================================================================
// 1. EASING CURVES (Cubic-Bezier & Spring Easing Presets)
// ============================================================================
export const EASINGS = {
  // Apple/Linear-style premium deceleration curve (default for entrances & modals)
  premium: [0.16, 1, 0.3, 1],
  // Ultra-smooth gentle reveal curve
  gentle: [0.22, 1, 0.36, 1],
  // Standard UI ease-out for quick feedback
  outExpo: [0.19, 1, 0.22, 1],
  // Smooth natural ease for content flows
  smooth: [0.25, 0.1, 0.25, 1],
  // Anticipatory exit curve
  inExpo: [0.7, 0, 0.84, 0],
  // Physical spring configurations
  springGentle: { type: 'spring', stiffness: 120, damping: 22, mass: 0.9 },
  springSnappy: { type: 'spring', stiffness: 280, damping: 26, mass: 0.75 },
  springBouncy: { type: 'spring', stiffness: 360, damping: 24, mass: 0.6 },
  springTactile: { type: 'spring', stiffness: 420, damping: 26, mass: 0.6 },
  springPill: { type: 'spring', stiffness: 450, damping: 35, mass: 0.7 },
  springModal: { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 },
}

// ============================================================================
// 2. STANDARD DURATIONS (In Seconds for Motion)
// ============================================================================
export const DURATIONS = {
  micro: 0.16,     // Toggles, micro-interactions, icons
  fast: 0.26,      // Tooltips, badges, buttons, active states
  normal: 0.38,    // Cards, dropdowns, tab transitions, dialogs
  reveal: 0.55,    // Viewport section entrances, bento items
  slow: 0.72,      // Hero headlines, complex layout morphs
}

// ============================================================================
// 3. REUSABLE MOTION VARIANTS
// ============================================================================

/**
 * Standard Viewport Entrance Variants (Fade + Directional Slide)
 */
export const revealVariants = {
  up: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATIONS.reveal, ease: EASINGS.premium },
    },
  },
  down: {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: DURATIONS.reveal, ease: EASINGS.premium },
    },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: DURATIONS.reveal, ease: EASINGS.smooth },
    },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: DURATIONS.reveal, ease: EASINGS.premium },
    },
  },
}

/**
 * Stagger Container Variants for Lists, Grids, and Bento Cards
 */
export const staggerContainerVariants = (staggerChildren = 0.08, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
})

/**
 * Stagger Child Item Variants
 */
export const staggerItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.premium,
    },
  },
}

/**
 * Interactive Card Hover Physics (Restrained, no excessive 3D)
 */
export const cardHoverVariants = {
  idle: { y: 0, scale: 1 },
  hover: {
    y: -3,
    scale: 1.005,
    transition: { duration: DURATIONS.fast, ease: EASINGS.premium },
  },
  tap: {
    y: 0,
    scale: 0.99,
    transition: { duration: DURATIONS.micro, ease: EASINGS.outExpo },
  },
}

/**
 * Image Showcase Transitions (0.98 -> 1 scale, gentle opacity)
 */
export const imageShowcaseVariants = {
  enter: {
    opacity: 0,
    scale: 0.98,
    y: 8,
  },
  center: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.premium,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: -8,
    transition: {
      duration: DURATIONS.fast,
      ease: EASINGS.premium,
    },
  },
}

/**
 * Seamless Crossfade Variants (for toggling between views e.g. Portrait / Mockup)
 */
export const crossfadeVariants = {
  initial: { opacity: 0, scale: 0.97, filter: 'blur(3px)' },
  animate: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: DURATIONS.normal,
      ease: EASINGS.premium,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    filter: 'blur(2px)',
    transition: {
      duration: DURATIONS.fast,
      ease: EASINGS.premium,
    },
  },
}

/**
 * Text Word / Character Stagger Reveal
 */
export const textStaggerVariants = {
  container: (stagger = 0.03, delay = 0) => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }),
  word: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 140,
        damping: 18,
      },
    },
  },
}
