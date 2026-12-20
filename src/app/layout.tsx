import type { Metadata, Viewport } from 'next'
import { Inter, Montserrat, Space_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { introGate } from '@/components/intro/shared'
import { MotionSettings } from '@/components/portfolio/MotionSettings'
import { SmoothScroll } from '@/components/SmoothScroll'
import { SoundToggle } from '@/components/sound/SoundToggle'
import { site } from '@/data/site'
import './globals.css'

// Montserrat and Inter are variable fonts: one file each covers every weight.
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceMono = Space_Mono({ subsets: ['latin'], weight: '400', variable: '--font-space-mono', display: 'swap', preload: false })

export const metadata: Metadata = {
  title: { default: `${site.fullName}, ${site.role}`, template: `%s, ${site.fullName}` },
  description: site.description,
  openGraph: { type: 'profile', title: `${site.fullName}, ${site.role}`, description: site.description },
  robots: site.indexable ? undefined : { index: false, follow: false },
}

export const viewport: Viewport = { themeColor: '#0b1013' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The script below sets an attribute on <html> before React starts.
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${inter.variable} ${spaceMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body>
        <SmoothScroll />
        <SoundToggle />
        <MotionSettings>{children}</MotionSettings>
      </body>
    </html>
  )
}
