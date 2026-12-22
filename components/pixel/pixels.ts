'use client'
import { useEffect, useRef } from 'react'

export type Frame = { c: CanvasRenderingContext2D; cols: number; rows: number; /** Milliseconds since it started. */ t: number; /** True when someone asked for less motion: draw one good picture. */ still: boolean; /** Turns a token such as --px-accent into a colour. */ paint: (token: string) => string }

/** Four strengths and nothing between, so light falls off in steps. */
export const steps = (a: number) => Math.round(Math.max(0, Math.min(1, a)) * 4) / 4

/** A canvas of big square cells, redrawn 30 times a second while it can be seen. Return false from draw to stop. */
export function usePixels(cell: number, on: boolean, draw: (f: Frame) => boolean | void) {
  const ref = useRef<HTMLCanvasElement>(null), latest = useRef(draw), kick = useRef(() => {})
  useEffect(() => { latest.current = draw; kick.current() })
  useEffect(() => {
    const el = ref.current
    if (!on || !el) return
    const c = el.getContext('2d')!, calm = matchMedia('(prefers-reduced-motion: reduce)'), began = performance.now()
    let id = 0, last = 0, seen = true, colours = new Map<string, string>(), fresh = 0
    const paint = (token: string) => { let v = colours.get(token); if (!v) colours.set(token, v = getComputedStyle(el).getPropertyValue(token).trim() || '#888'); return v }
    function frame(now: number) {
      id = 0
      if (now - last < 32 && !calm.matches) { id = requestAnimationFrame(frame); return }
      last = now
      if (now - fresh > 400) { colours = new Map(); fresh = now } // the theme may have changed
      const cols = Math.max(1, Math.round(el!.clientWidth / cell)), rows = Math.max(1, Math.round(el!.clientHeight / cell))
      if (el!.width !== cols || el!.height !== rows) { el!.width = cols; el!.height = rows }
      c.clearRect(0, 0, cols, rows)
      const go = latest.current({ c, cols, rows, t: now - began, still: calm.matches, paint })
      c.globalAlpha = 1
      if (go !== false && seen && !calm.matches) id = requestAnimationFrame(frame)
    }
    const start = () => { if (!id) id = requestAnimationFrame(frame) }
    kick.current = start
    const size = new ResizeObserver(start), view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) start() })
    const theme = new MutationObserver(() => { fresh = 0; start() })
    size.observe(el); view.observe(el); theme.observe(document.documentElement, { attributeFilter: ['data-theme'] }); calm.addEventListener('change', start); start()
    return () => { cancelAnimationFrame(id); kick.current = () => {}; size.disconnect(); view.disconnect(); theme.disconnect(); calm.removeEventListener('change', start) }
  }, [cell, on])
  return ref
}
