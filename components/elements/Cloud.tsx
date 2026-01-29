'use client'

interface CloudProps {
  opacity?: number
  className?: string
}

/**
 * Simple cloud SVG component for Scene 1
 * Designed with overlapping ellipses for a soft, organic cloud shape
 */
export const Cloud = ({ opacity = 1, className = '' }: CloudProps) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-full ${className}`}
      style={{ opacity }}
    >
      <ellipse cx="100" cy="60" rx="60" ry="30" fill="white" fillOpacity="0.8" />
      <ellipse cx="70" cy="50" rx="40" ry="25" fill="white" fillOpacity="0.9" />
      <ellipse cx="130" cy="50" rx="45" ry="28" fill="white" fillOpacity="0.85" />
      <ellipse cx="100" cy="40" rx="35" ry="20" fill="white" fillOpacity="0.95" />
    </svg>
  )
}
