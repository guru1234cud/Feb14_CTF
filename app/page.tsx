'use client'

import { ScrollContainer } from '@/components/ScrollContainer'
import { FixedCanvas } from '@/components/FixedCanvas'
import { Scene1Clouds } from '@/components/scenes/Scene1Clouds'
import { Scene2Zoom } from '@/components/scenes/Scene2Zoom'
import { Scene3Title } from '@/components/scenes/Scene3Title'
import { Scene4Descent } from '@/components/scenes/Scene4Descent'
import { Scene5Landing } from '@/components/scenes/Scene5Landing'
import { SharedTitle } from '@/components/scenes/SharedTitle'

import { useScrollProgress } from '@/hooks/useScrollProgress'

/**
 * Main landing page for Valentine's Day CTF 2026
 * Features a 5-act parallax scroll experience:
 * - Scene 1 (0-20%): Ethereal clouds with text crossfade
 * - Scene 2 (20-35%): Zoom into 'O' portal effect
 * - Scene 3 (35-50%): Title reveal with floating leaves
 * - Scene 4 (50-75%): Atmospheric descent with parallax
 * - Scene 5 (75-100%): Landing page with registration CTA
 */
export default function Home() {
  const { containerRef, scrollYProgress } = useScrollProgress()

  return (
    <main className="relative">
      <ScrollContainer height="500vh">
        <div ref={containerRef} className="w-full h-full">
          <FixedCanvas scrollYProgress={scrollYProgress}>
            {/* Scene 1: Ethereal Introduction */}
            <Scene1Clouds scrollYProgress={scrollYProgress} />

            {/* Scene 2: Portal Zoom */}
            <Scene2Zoom scrollYProgress={scrollYProgress} />

            {/* Scene 3: Title Revelation */}
            <Scene3Title scrollYProgress={scrollYProgress} />

            {/* Scene 4: Atmospheric Descent */}
            <Scene4Descent scrollYProgress={scrollYProgress} />

            {/* Shared Title: Animates across Scene 3 & 4 */}
            <SharedTitle scrollYProgress={scrollYProgress} />



            {/* Scene 5: Landing & Registration */}
            <Scene5Landing scrollYProgress={scrollYProgress} />
          </FixedCanvas>
        </div>
      </ScrollContainer>
    </main>
  )
}
