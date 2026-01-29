import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const gresya = localFont({
  src: './fonts/Gresya.otf',
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'The 7 Stages of Love | Valentine CTF 2026',
  description: 'Journey through the ethereal stages of love in this Valentine\'s Day Capture The Flag competition.',
  openGraph: {
    title: 'The 7 Stages of Love | Valentine CTF',
    description: 'A romantic journey through cybersecurity challenges',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${gresya.variable}`}>
      <body className="font-body">
        {children}
      </body>
    </html>
  )
}
