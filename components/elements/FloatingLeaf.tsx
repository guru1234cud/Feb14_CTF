'use client'

import { motion } from 'framer-motion'

interface FloatingLeafProps {
  delay?: number
  startY?: number
}

/**
 * Floating leaf component with continuous drift animation
 * Moves from left to right across the viewport with rotation and vertical oscillation
 */
export const FloatingLeaf = ({ delay = 0, startY = 25 }: FloatingLeafProps) => {
  return (
    <motion.div
      initial={{ x: -100, y: 0, rotate: 0 }}
      animate={{
        x: 'calc(100vw + 100px)',
        y: [0, -50, 0, -30, 0], // Vertical oscillation
        rotate: [0, 360, 720] // Double rotation during drift
      }}
      transition={{
        duration: 20,
        delay,
        repeat: Infinity,
        ease: 'linear'
      }}
      className="absolute w-8 h-8 opacity-60"
      style={{ top: `${startY}%` }}
    >
      {/* Leaf emoji - can be replaced with SVG for more control */}
      <span className="text-2xl">🍂</span>
    </motion.div>
  )
}
