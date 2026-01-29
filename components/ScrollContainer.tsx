'use client'

import { ReactNode } from 'react'

interface ScrollContainerProps {
  children: ReactNode
  height?: string // Total scroll height (default: 500vh)
}

/**
 * Wrapper component that defines the total scrollable height
 * All parallax content lives within this container
 */
export const ScrollContainer = ({
  children,
  height = '500vh'
}: ScrollContainerProps) => {
  return (
    <div
      style={{ height }}
      className="relative w-full"
    >
      {children}
    </div>
  )
}
