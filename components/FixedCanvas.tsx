'use client'

import { ReactNode } from 'react'

interface FixedCanvasProps {
  children: ReactNode
}

/**
 * Fixed viewport container for all scroll-driven animations
 * Stays in place while content inside transforms based on scroll
 */
export const FixedCanvas = ({ children }: FixedCanvasProps) => {
  return (
    <div className="fixed inset-0 w-full h-screen overflow-hidden">
      <div className="relative w-full h-full">
        {/* Global Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/bg-desk.webp')" }}
        />
        {children}
      </div>
    </div>
  )
}
