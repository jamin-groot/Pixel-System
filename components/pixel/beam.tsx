'use client'
import type { ReactNode } from 'react'
import { useHold } from './motion'
import { steps, usePixels } from './pixels'

export type BeamProps = {
  children: ReactNode
  /** travel goes round the edge, breathe lights all of it, line sweeps along the bottom. */
  type?: 'travel' | 'breathe' | 'line'
  /** Fades in and out. */
  active?: boolean
  tone?: 'rainbow' | 'accent' | 'gold'
  /** The corner step of what is inside: 4 for Card, 3 for fields, 2 for small buttons. */
  step?: 2 | 3 | 4
  /** Milliseconds for one trip. */
  duration?: number
}
const tones = { rainbow: ['--px-chart-1', '--px-chart-3', '--px-red-hi', '--px-gold', '--px-leaf-hi', '--px-chart-1'], accent: ['--px-accent', '--px-cobalt-hi', '--px-accent'], gold: ['--px-gold', '--px-gold-lo', '--px-gold'] }

/** The cells of a stepped edge, clockwise from the top left. */
function edge(cols: number, rows: number) {
  const path: [number, number][] = []
  for (let x = 2; x < cols - 2; x++) path.push([x, 0])
  path.push([cols - 2, 1]); for (let y = 2; y < rows - 2; y++) path.push([cols - 1, y])
  path.push([cols - 2, rows - 2]); for (let x = cols - 3; x > 1; x--) path.push([x, rows - 1])
  path.push([1, rows - 2]); for (let y = rows - 3; y > 1; y--) path.push([0, y])
  path.push([1, 1]); return path
}

/** Pixels of light that ride the edge of whatever is inside. */
export function Beam({ children, type = 'travel', active = true, tone = 'rainbow', step = 4, duration = type === 'breathe' ? 2400 : 3200 }: BeamProps) {
  const held = useHold(active, true)
  const ref = usePixels(step, !!held, ({ c, cols, rows, t, still, paint }) => {
    if (cols < 6 || rows < 6) return
    const inks = tones[tone], now = still ? duration * .3 : t
    const dot = (x: number, y: number, a: number, at: number) => { const s = steps(a); if (!s) return; c.globalAlpha = s; c.fillStyle = paint(inks[Math.min(inks.length - 1, Math.floor(at * inks.length))]); c.fillRect(x, y, 1, 1) }
    if (type === 'line') {
      const wide = cols * .22, go = (1 - Math.cos((now / duration) * Math.PI * 2)) / 2, mid = 2 + go * (cols - 4)
      for (let x = 2; x < cols - 2; x++) {
        const a = 1 - Math.abs(x - mid) / wide; if (a <= 0) continue
        dot(x, rows - 1, a * 1.3, x / cols)
        for (let up = 1; up < 5; up++) if ((x + up) % 2 === 0) dot(x, rows - 1 - up, a * (1 - up / 5) * .8, x / cols)
      }
      return
    }
    const path = edge(cols, rows), n = path.length, inner = (x: number, y: number): [number, number] => [x === 0 ? 1 : x === cols - 1 ? cols - 2 : x, y === 0 ? 1 : y === rows - 1 ? rows - 2 : y]
    const head = ((now / duration) % 1) * n, tail = Math.min(n * .38, 90), breath = (1 - Math.cos((now / duration) * Math.PI * 2)) / 2
    path.forEach(([x, y], i) => {
      const back = (head - i + n) % n, a = type === 'breathe' ? .25 + breath * .75 : 1 - back / tail
      if (a <= 0) return
      dot(x, y, a, i / n)
      const [ix, iy] = inner(x, y); if ((ix !== x || iy !== y) && (x + y) % 2 === 0) dot(ix, iy, a * .55, i / n) // every other one, so the light thins out
    })
  })
  return <div className="px-beam" data-on={active || undefined}>{children}{held && <canvas ref={ref} aria-hidden />}</div>
}
