'use client'

import { motion, MotionValue, useTransform, cubicBezier } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ANIMATION_CONFIG } from '@/lib/animations'

interface Scene2Props {
  scrollYProgress: MotionValue<number>
}

/**
 * Scene 2: Focal Zoom Transition (20-35% scroll)
 * Features:
 * - Text "Journey to Find Oneself" with isolated 'O'
 * - 'O' scales from 1x to 10x (portal effect)
 * - Surrounding text fades out
 * - Background blurs during transition
 */
export const Scene2Zoom = ({ scrollYProgress }: Scene2Props) => {
  const prefersReducedMotion = useReducedMotion()
  const { start, end } = ANIMATION_CONFIG.SCENES.ZOOM

  // Scene visibility
  const sceneOpacity = useTransform(
    scrollYProgress,
    [start - 0.02, start, end, end + 0.02],
    [0, 1, 1, 0]
  )

  // Zoom scale for the 'O' - mobile gets gentler zoom (3x vs 10x)
  const oScale = useTransform(
    scrollYProgress,
    [start, end],
    prefersReducedMotion ? [1, 1] : [1, 10],
    { ease: cubicBezier(0.55, 0.085, 0.68, 0.53) } // easeInQuad for acceleration
  )

  // Opacity for the 'O' (stays visible)
  const oOpacity = useTransform(
    scrollYProgress,
    [start, end - 0.05, end],
    [1, 1, 0]
  )

  // Surrounding text fades out as 'O' zooms
  const surroundingTextOpacity = useTransform(
    scrollYProgress,
    [start, start + 0.05, start + 0.1],
    [1, 0.5, 0]
  )

  // Background blur increases during zoom
  const blurAmount = useTransform(
    scrollYProgress,
    [start, end],
    [0, 20]
  )

  const blurFilter = useTransform(blurAmount, (v) => (v > 0 ? `blur(${v}px)` : 'none'))

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0 flex items-center justify-center"
    >
      {/* Blurred background layer */}
      <motion.div
        style={{
          filter: blurFilter
        }}
        className="absolute inset-0 bg-gradient-to-b from-cotton-candy/30 to-garnet/20"
      />

      {/* Text container */}
      <div className="relative z-10 text-center flex items-center justify-center">
        {/* Text before 'O' */}
        <motion.span
          style={{ opacity: surroundingTextOpacity }}
          className="text-4xl md:text-6xl font-display text-dusty-white will-animate"
        >
          Journey to Find
        </motion.span>

        {/* The 'O' - isolated for zoom effect */}
        <motion.span
          style={{
            scale: oScale,
            opacity: oOpacity,
            display: 'inline-block'
          }}
          className="text-4xl md:text-6xl font-display text-dusty-white will-animate origin-center mx-1"
        >
          O
        </motion.span>

        {/* Text after 'O' */}
        <motion.span
          style={{ opacity: surroundingTextOpacity }}
          className="text-4xl md:text-6xl font-display text-dusty-white will-animate"
        >
          neself
        </motion.span>
      </div>

      {/* Grain overlay */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
