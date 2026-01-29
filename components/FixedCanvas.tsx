'use client'

import { ReactNode, useEffect } from 'react'
import { motion, MotionValue, useTransform, useMotionValue, useSpring } from 'framer-motion'

interface FixedCanvasProps {
  children: ReactNode
  scrollYProgress: MotionValue<number>
}

/**
 * Fixed viewport container for all scroll-driven animations
 * Stays in place while content inside transforms based on scroll
 */
export const FixedCanvas = ({ children, scrollYProgress }: FixedCanvasProps) => {
  // 1. Mouse Interaction (+/- 20px)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Map coordinates to +/- 20px range
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40

      mouseX.set(x)
      mouseY.set(y)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  // 2. Smoothing Config
  const springConfig = { stiffness: 40, damping: 20, mass: 1 }

  // 3. Motion Values
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  // Scroll Parallax: Smooth first, then transform to units
  const smoothScrollProgress = useSpring(scrollYProgress, springConfig)
  // Maps 0-1 progress to -20vh movement
  // height is 120vh, viewport is 100vh. Overflow is 20vh. moving to -20vh aligns bottom.
  const scrollY = useTransform(smoothScrollProgress, [0, 1], ['0vh', '-20vh'])

  return (
    <div className="fixed inset-0 w-full h-screen overflow-hidden">
      <div className="relative w-full h-full">
        {/* Global Background Image */}
        <div className="absolute inset-0 z-0 bg-black pointer-events-none overflow-hidden">
          {/* Outer layer handles Scroll Parallax & Scale */}
          {/* Height set to 120% per user request: top aligned at start, bottom aligned at end */}
          <motion.div
            className="absolute top-0 left-0 w-full h-[120vh]"
            style={{ y: scrollY, scale: 1.1 }}
          >
            {/* Inner layer handles Mouse Parallax */}
            <motion.div
              className="w-full h-full bg-cover bg-no-repeat"
              style={{
                backgroundImage: "url('/images/bg-desk.webp')",
                backgroundPosition: 'top center',
                x: smoothMouseX,
                y: smoothMouseY,
              }}
            />
          </motion.div>
        </div>
        {children}
      </div>
    </div>
  )
}
