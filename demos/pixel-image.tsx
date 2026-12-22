'use client'
import { useEffect, useState } from 'react'
import { Button, PixelImage } from '@/components/pixel'

// Two small landscapes, so the demo needs no files.
const hills = (sky: string, sun: string, far: string, mid: string, near: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".8" stop-color="${sun}"/></linearGradient></defs><path fill="url(#s)" d="M0 0h640v480H0z"/><circle cx="430" cy="210" r="56" fill="#fff6d8"/><path fill="${far}" d="M0 300 130 190l90 80 120-130 150 150 80-60 70 60v190H0z"/><path fill="${mid}" d="M0 360q160-90 320-20t320-30v170H0z"/><path fill="${near}" d="M0 430q180-60 340-10t300-20v80H0z"/></svg>`)}`
const pictures = [hills('#3a55e6', '#ff9ec4', '#6b4fc9', '#3d3a9c', '#1b1f5e'), hills('#1f7f8f', '#ffd23f', '#d9734a', '#a94f35', '#4a2433')]

export default function Demo() {
  const [turn, setTurn] = useState(0)
  const [src, setSrc] = useState<string>()
  useEffect(() => {
    const t = setTimeout(() => setSrc(pictures[turn % 2]), 2200) // pretend it takes a while to make
    return () => clearTimeout(t)
  }, [turn])
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 20, width: '100%', maxWidth: 320 }}>
      <PixelImage src={src} alt="Evening sun over layered hills" ratio={4 / 3} />
      <Button size="sm" tone="paper" disabled={!src} onClick={() => { setSrc(undefined); setTurn(turn + 1) }}>Make another</Button>
    </div>
  )
}
