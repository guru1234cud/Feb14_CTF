'use client'

import { motion, MotionValue, useTransform, cubicBezier } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ANIMATION_CONFIG } from '@/lib/animations'

interface SharedTitleProps {
    scrollYProgress: MotionValue<number>
}

/**
 * Shared Title Component
 * Animates across Scene 3 and Scene 4 (35-65% scroll)
 * - Fades in and scales up in Scene 3
 * - Moves upward and fades out in Scene 4
 */
export const SharedTitle = ({ scrollYProgress }: SharedTitleProps) => {
    const prefersReducedMotion = useReducedMotion()
    const scene3Start = ANIMATION_CONFIG.SCENES.TITLE.start
    const scene3End = ANIMATION_CONFIG.SCENES.TITLE.end
    const scene4Start = ANIMATION_CONFIG.SCENES.DESCENT.start
    const scene4Mid = scene4Start + 0.15

    // Overall visibility - appears in Scene 3, disappears in Scene 4
    const titleOpacity = useTransform(
        scrollYProgress,
        [scene3Start, scene3Start + 0.05, scene4Start + 0.08, scene4Mid],
        [0, 1, 0.3, 0],
        { ease: cubicBezier(0.33, 0.1, 0.3, 1) }
    )

    // Scale animation - grows in Scene 3, shrinks in Scene 4
    const titleScale = useTransform(
        scrollYProgress,
        [scene3Start, scene3Start + 0.05, scene3End, scene4Mid],
        [0.8, 1, 1, 0.4],
        { ease: cubicBezier(0.25, 0.46, 0.45, 0.94) }
    )

    // Y position - subtle entry, then dramatic upward movement
    const titleY = useTransform(
        scrollYProgress,
        [scene3Start, scene3Start + 0.05, scene3End - 0.05, scene4Mid],
        prefersReducedMotion
            ? [0, 0, 0, 0]
            : [20, 0, -100, typeof window !== 'undefined' ? -window.innerHeight * 0.45 : -300],
        { ease: cubicBezier(0.33, 0.1, 0.3, 1) }
    )

    return (
        <motion.div
            style={{
                opacity: titleOpacity,
                scale: titleScale,
                y: titleY
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 will-animate z-20 pointer-events-none"
        >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-dusty-white leading-none whitespace-nowrap">
                The 7 Stages of Love
            </h1>
        </motion.div>
    )
}
