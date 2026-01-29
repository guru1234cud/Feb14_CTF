'use client'

import { useState } from 'react'
import { motion, MotionValue, useTransform } from 'framer-motion'
import { ANIMATION_CONFIG } from '@/lib/animations'
import { RegistrationForm } from '@/components/RegistrationForm'

interface Scene5Props {
  scrollYProgress: MotionValue<number>
}

/**
 * Scene 5: Landing & Conversion (75-100% scroll)
 * Features:
 * - Full pink landscape visible
 * - Hero tree element in center
 * - "Register Now" CTA button
 * - Form reveal (inline expansion)
 * - Sticky nav visible at top-right
 */
export const Scene5Landing = ({ scrollYProgress }: Scene5Props) => {
  const [formVisible, setFormVisible] = useState(false)
  const { start } = ANIMATION_CONFIG.SCENES.LANDING

  // Scene visibility - fades in and stays
  const sceneOpacity = useTransform(
    scrollYProgress,
    [start - 0.05, start],
    [0, 1]
  )

  // CTA button fade in
  const ctaOpacity = useTransform(
    scrollYProgress,
    [start, start + 0.05],
    [0, 1]
  )

  return (
    <motion.div
      style={{ opacity: sceneOpacity }}
      className="absolute inset-0 flex flex-col items-center justify-center"
    >
      {/* Full landscape background */}
      <div className="absolute inset-0 bg-gradient-to-b from-cotton-candy via-[#D16B7A] to-garnet" />

      {/* Tree silhouettes - foreground */}
      <div className="absolute inset-0">
        {/* Hero tree - center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-96 bg-garnet/70 rounded-t-full" />
        {/* Side trees */}
        <div className="absolute bottom-0 left-1/4 w-32 h-64 bg-garnet/50 rounded-t-full" />
        <div className="absolute bottom-0 right-1/4 w-32 h-64 bg-garnet/50 rounded-t-full" />
      </div>

      {/* Content area */}
      <motion.div
        style={{ opacity: ctaOpacity }}
        className="relative z-10 flex flex-col items-center gap-8 px-4"
      >
        {/* Event description */}
        <div className="text-center max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-display text-dusty-white mb-4">
            Valentine's Day CTF 2026
          </h2>
          <p className="text-lg md:text-xl text-dusty-white/90 font-body">
            Journey through seven ethereal stages of love. Solve challenges, uncover secrets, and find yourself in this romantic cybersecurity adventure.
          </p>
        </div>

        {/* CTA Button or Form */}
        {!formVisible ? (
          <motion.button
            onClick={() => setFormVisible(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-garnet text-dusty-white text-xl font-display rounded-lg shadow-lg hover:bg-garnet/90 transition-colors"
          >
            Register Now
          </motion.button>
        ) : (
          <div className="w-full max-w-md">
            <RegistrationForm onClose={() => setFormVisible(false)} />
          </div>
        )}
      </motion.div>

      {/* Grain overlay */}
      <div className="absolute inset-0 oil-painting-overlay pointer-events-none" />
    </motion.div>
  )
}
