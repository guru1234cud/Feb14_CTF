'use client'

import { useScroll, useTransform, MotionValue } from 'framer-motion'
import { useRef, RefObject } from 'react'

interface ScrollProgress {
  containerRef: RefObject<HTMLDivElement>
  scrollYProgress: MotionValue<number>
}

/**
 * Main scroll progress hook
 * Returns a ref to attach to the scroll container and the scroll progress value (0-1)
 */
export const useScrollProgress = (): ScrollProgress => {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })

  return { containerRef, scrollYProgress }
}

/**
 * Helper to create scene-specific progress
 * Maps overall scroll progress to a specific scene's 0-1 range
 *
 * @param scrollYProgress - The main scroll progress MotionValue
 * @param startPercent - Scene start (0-1)
 * @param endPercent - Scene end (0-1)
 * @returns MotionValue that goes from 0 to 1 during the scene's scroll range
 */
export const useSceneProgress = (
  scrollYProgress: MotionValue<number>,
  startPercent: number,
  endPercent: number
): MotionValue<number> => {
  return useTransform(
    scrollYProgress,
    [startPercent, endPercent],
    [0, 1]
  )
}
