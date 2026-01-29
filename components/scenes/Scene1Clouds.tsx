'use client'

import { motion, MotionValue, useTransform } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ANIMATION_CONFIG } from '@/lib/animations'

interface Scene1Props {
  scrollYProgress: MotionValue<number>
}

/**
 * Scene 1: Ethereal Introduction (0-20% scroll)
 * Features:
 * - Romantic sky gradient background
 * - Three-stage text crossfade: "A Cybercom Product" → "Made with Love ❤️" → "Journey to Find Oneself"
 * - Grain overlay for oil painting effect
 */
export const Scene1Clouds = ({ scrollYProgress }: Scene1Props) => {
  const prefersReducedMotion = useReducedMotion()
  const { start, end } = ANIMATION_CONFIG.SCENES.CLOUDS

  // Text crossfade sequence - three stages
  // Stage 1: "A Cybercom Product" (visible from start, fades at 6%)
  const text1Opacity = useTransform(
    scrollYProgress,
    [start, start + 0.06, start + 0.08],
    [1, 1, 0]
  )

  // Stage 2: "Made with Love " (fades in at 8%, visible until 16%, fades at 18%)
  const text2Opacity = useTransform(
    scrollYProgress,
    [start + 0.08, start + 0.1, start + 0.16, start + 0.18],
    [0, 1, 1, 0]
  )

  // Stage 3: "Journey to Find Oneself" (fades in at 18%, stays visible)
  const text3Opacity = useTransform(
    scrollYProgress,
    [start + 0.18, start + 0.2],
    [0, 1]
  )

  // Overall scene fade out at the end
  const sceneOpacity = useTransform(
    scrollYProgress,
    [end - 0.05, end],
    [1, 0]
  )

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0 flex items-center justify-center"
    >


      {/* Text sequence - all positioned absolutely to enable smooth crossfade */}
      <div className="relative z-10 text-center w-full px-4">
        <motion.h1
          style={{ opacity: text1Opacity }}
          className="absolute inset-0 flex items-center justify-center text-10xl md:text-9xl font-display text-dusty-white will-animate"
        >
          Cybercom Presents
        </motion.h1>

        <motion.h1
          style={{ opacity: text2Opacity }}
          className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-display text-dusty-white will-animate"
        >
          Made with Love
        </motion.h1>

        <motion.h1
          style={{ opacity: text3Opacity }}
          className="absolute inset-0 flex items-center justify-center text-4xl md:text-6xl font-display text-dusty-white will-animate"
        >
          Journey to Find Oneself
        </motion.h1>
      </div>

      {/* Grain overlay for oil painting effect */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
