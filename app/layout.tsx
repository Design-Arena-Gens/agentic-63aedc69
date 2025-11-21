import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '4K Hyperrealistic AI Image Generator',
  description: 'Generate stunning 4K hyperrealistic images with custom aspect ratios',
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
