'use client'

import { motion, MotionValue, useTransform, cubicBezier } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ANIMATION_CONFIG } from '@/lib/animations'
import { FloatingLeaf } from '@/components/elements/FloatingLeaf'

interface Scene3Props {
  scrollYProgress: MotionValue<number>
}

/**
 * Scene 3: Title Revelation (35-50% scroll)
 * Features:
 * - Main title "The 7 Stages of Love" fades in
 * - 10 floating leaves with staggered delays (infinite loop)
 * - Atmospheric depth with soft gradient
 */
export const Scene3Title = ({ scrollYProgress }: Scene3Props) => {
  const prefersReducedMotion = useReducedMotion()
  const { start, end } = ANIMATION_CONFIG.SCENES.TITLE

  // Scene visibility
  const sceneOpacity = useTransform(
    scrollYProgress,
    [start - 0.02, start, end, end + 0.02],
    [0, 1, 1, 0]
  )

  // Leaf count - reduce on mobile/reduced motion
  const leafCount = prefersReducedMotion ? 3 : 10

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFD4D9] via-cotton-candy to-[#D16B7A]" />

      {/* Floating leaves - only show if not reduced motion */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: leafCount }).map((_, i) => (
            <FloatingLeaf
              key={i}
              delay={i * 2}
              startY={10 + (i * 8) % 70} // Distribute vertically
            />
          ))}
        </div>
      )}

      {/* Grain overlay */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
