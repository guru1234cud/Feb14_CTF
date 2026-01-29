/**
 * Easing functions for scroll-driven animations
 * Prefer these over linear interpolation for natural motion
 */

export const easing = {
  // Smooth ease-in-out (good for most transitions)
  easeInOutCubic: (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
  },

  // Slow start, fast end (good for zoom effects)
  easeInQuart: (t: number): number => {
    return t * t * t * t
  },

  // Fast start, slow end (good for settling animations)
  easeOutQuart: (t: number): number => {
    return 1 - Math.pow(1 - t, 4)
  },

  // Overshoot effect (use sparingly)
  easeOutBack: (t: number): number => {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
  },
}

/**
 * Animation constants for scene breakpoints and configuration
 */
export const ANIMATION_CONFIG = {
  // Scene breakpoints (0-1 normalized scroll progress)
  SCENES: {
    CLOUDS: { start: 0, end: 0.2 },
    ZOOM: { start: 0.2, end: 0.35 },
    TITLE: { start: 0.35, end: 0.5 },
    DESCENT: { start: 0.5, end: 0.75 },
    LANDING: { start: 0.75, end: 1 },
  },

  // Parallax depth multipliers (higher = slower movement)
  PARALLAX_DEPTH: {
    background: 0.2,
    midground: 0.5,
    foreground: 0.8,
  },

  // Transition durations (in ms) for non-scroll animations
  DURATION: {
    textCrossfade: 400,
    formReveal: 600,
    leafFloat: 6000,
  },
} as const

/**
 * Clamp a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max)
}

/**
 * Linear interpolation between two values
 */
export const lerp = (start: number, end: number, t: number): number => {
  return start + (end - start) * t
}

/**
 * Map a value from one range to another
 */
export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number
): number => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin
}
