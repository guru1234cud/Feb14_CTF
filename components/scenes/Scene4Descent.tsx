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



  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0"
    >


      {/* Grain overlay */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
