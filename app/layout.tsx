import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Accrue Flow - Digital Private Banking',
  description: 'Institutional-grade wealth management with modern clarity',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
