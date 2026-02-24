// src/utils/motion.ts
// Antigravity UI Motion System — 2026
// Centralized motion tokens for consistent spatial choreography

/**
 * Motion Token System
 * 
 * TEMPOS: Timing categories for different interaction types
 * DEPTH: Layer-based scroll speed multipliers for parallax depth
 * DRIFT: Spatial displacement values for entrance animations
 * OPACITY: Standard opacity stages for depth perception
 */

export const MOTION = {
  // === TEMPOS ===
  // Duration + easing for different motion contexts
  tempo: {
    /** Micro interactions: hovers, clicks, toggles */
    snappy: { duration: 0.15, ease: 'power2.out' },
    /** Content blocks, section reveals */
    floaty: { duration: 0.8, ease: 'power2.inOut' },
    /** Hero-level or major state transitions */
    elastic: { duration: 1.2, ease: 'elastic.out(1, 0.5)' },
    /** Scroll-linked motion (no easing, linear scrub) */
    scrub: { duration: 0, ease: 'none' },
  },

  // === DEPTH LAYERS ===
  // Scroll speed multipliers for parallax depth perception
  // Lower = slower (further away), Higher = faster (closer)
  depth: {
    /** L0: Background glow, ambient gradients */
    L0_ambient: 0.25,
    /** L1: Large decorative titles, wallpaper text */
    L1_decorative: 0.55,
    /** L2: Content cards, text blocks (baseline) */
    L2_content: 1.0,
    /** L3: Navigation, floating UI accents */
    L3_foreground: 1.15,
  },

  // === SPATIAL DRIFT VALUES ===
  // Pixel displacement for entrance animations
  drift: {
    /** Subtle ambient micro-drift */
    subtle: 12,
    /** Standard content entrance */
    medium: 24,
    /** Section reveals, major elements */
    large: 40,
  },

  // === OPACITY STAGES ===
  // Standard opacity values for depth layers
  opacity: {
    /** Resting ambient elements (nearly invisible) */
    resting: 0.06,
    /** Ambient background elements */
    ambient: 0.08,
    /** Decorative elements (visible but subdued) */
    decorative: 0.12,
    /** Active/focused elements */
    active: 0.75,
    /** Full visibility */
    full: 1.0,
  },

  // === SCRUB VALUES ===
  // ScrollTrigger scrub smoothing (lower = tighter, higher = looser)
  scrub: {
    tight: 0.2,
    normal: 0.4,
    loose: 0.6,
  },
} as const;

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
};

/**
 * Get depth-adjusted Y delta for scroll-linked motion
 * @param scrollDelta - Base scroll amount
 * @param layer - Depth layer key
 */
export const getDepthY = (
  scrollDelta: number,
  layer: keyof typeof MOTION.depth
): number => {
  return scrollDelta * MOTION.depth[layer];
};

export default MOTION;
