'use client'

import { motion, MotionValue, useTransform, cubicBezier } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ANIMATION_CONFIG } from '@/lib/animations'

interface Scene4Props {
  scrollYProgress: MotionValue<number>
}

/**
 * Scene 4: Atmospheric Descent (50-75% scroll)
 * Features:
 * - Title "The 7 Stages of Love" shrinks and moves to top-right (becomes sticky nav)
 * - Multi-layer parallax: clouds part, landscape rises
 * - Pink pastoral scene with tree silhouettes fades in
 * - Different scroll speeds for depth illusion
 */
export const Scene4Descent = ({ scrollYProgress }: Scene4Props) => {
  const prefersReducedMotion = useReducedMotion()
  const { start, end } = ANIMATION_CONFIG.SCENES.DESCENT

  // Scene visibility
  const sceneOpacity = useTransform(
    scrollYProgress,
    [start - 0.02, start, end + 0.05],
    [0, 1, 1]
  )

  // Parallax layers - background moves slower, foreground faster
  const backgroundY = useTransform(
    scrollYProgress,
    [start, end],
    prefersReducedMotion ? [0, 0] : [200, -100]
  )

  const midgroundY = useTransform(
    scrollYProgress,
    [start, end],
    prefersReducedMotion ? [0, 0] : [300, -250]
  )

  const foregroundY = useTransform(
    scrollYProgress,
    [start, end],
    prefersReducedMotion ? [0, 0] : [400, -400]
  )

  // Landscape opacity - fades in as we descend
  const landscapeOpacity = useTransform(
    scrollYProgress,
    [start + 0.1, start + 0.2],
    [0, 1]
  )

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0"
    >
      {/* Background layer - sky */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 bg-gradient-to-b from-[#FFD4D9] to-cotton-candy"
      />

      {/* Midground layer - clouds parting */}
      <motion.div
        style={{ y: midgroundY, opacity: 0.3 }}
        className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent"
      />

      {/* Landscape layer - foreground */}
      <motion.div
        style={{ y: foregroundY, opacity: landscapeOpacity }}
        className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-b from-cotton-candy/80 to-garnet/40"
      >
        {/* Tree silhouettes placeholder - will be replaced with actual images */}
        <div className="absolute bottom-0 left-1/4 w-24 h-48 bg-garnet/60 rounded-t-full" />
        <div className="absolute bottom-0 right-1/3 w-32 h-64 bg-garnet/50 rounded-t-full" />
      </motion.div>

      {/* Grain overlay */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
