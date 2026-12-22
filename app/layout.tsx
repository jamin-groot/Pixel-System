import type { Metadata, Viewport } from 'next'
import { Cal_Sans, Geist, Geist_Mono, Pixelify_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { site } from '@/lib/docs'
import '@/components/pixel/pixel.css'
import './site.css'

const display = Cal_Sans({ subsets: ['latin'], weight: '400', variable: '--f-display' })
const text = Geist({ subsets: ['latin'], variable: '--f-text' })
const press = Pixelify_Sans({ subsets: ['latin'], variable: '--f-press' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--f-mono' })

export const metadata: Metadata = { title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` }, description: 'Pixel-art React components for building dashboards and apps, made to be copied into your project.' }

// Lets the page reach the screen edges; the components keep clear of notches and home bars themselves.
export const viewport: Viewport = { viewportFit: 'cover', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f6f6fb' }, { media: '(prefers-color-scheme: dark)', color: '#0b0d18' }] }

const theme = `try{var t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${press.variable} ${mono.variable}`} suppressHydrationWarning>
      <body><script dangerouslySetInnerHTML={{ __html: theme }} />{children}</body>
    </html>
  )
}
