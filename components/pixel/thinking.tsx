'use client'
import { useEffect, useState } from 'react'
import { clock, useClock } from './motion'

export type ThinkingState = 'thinking' | 'searching' | 'working' | 'listening' | 'writing' | 'solving'
export type ThinkingProps = {
  /** What is going on. Each has its own pattern of light. */
  state?: ThinkingState
  /** sm sits inside a line of text and has fewer dots, md stands by itself. */
  size?: 'sm' | 'md'
  /** The words beside it. A list takes turns and stays on the last one. */
  label?: string | string[]
  /** Shows how long it has been. */
  timer?: boolean
  /** When it began, in milliseconds. Otherwise it counts from when it appeared. */
  since?: number
  /** Settles into a tick. Change the label to match. */
  done?: boolean
}

// Where each dot is in its cycle, from 0 to 1, and how long one cycle takes.
const patterns: Record<ThinkingState, [ms: number, at: (x: number, y: number, mid: number) => number]> = {
  thinking: [1700, (x, y, m) => Math.hypot(x - m, y - m) / (m * 2.4)], // rings spread from the middle
  searching: [1500, (x, y, m) => (x + y * .25) / (m * 2.8)], // a beam sweeps across
  working: [1200, (x, y, m) => (Math.atan2(y - m, x - m) / Math.PI + 1) / 2], // light goes round
  listening: [1000, (x, y, m) => Math.abs(y - m) / (m * 3) + ((x * 5) % 7) / 9], // columns rise and fall
  writing: [2100, (x, y, m) => (y * (m * 2 + 1) + x) / ((m * 2 + 1) ** 2 * 1.2)], // line by line
  solving: [1400, (x, y) => ((x * 37 + y * 101 + x * y * 13) % 17) / 17], // tries everything
}
const tick = [[1, 3], [2, 4], [3, 3], [4, 2], [5, 1]]

export function Thinking({ state = 'thinking', size = 'md', label, timer, since, done }: ThinkingProps) {
  const words = typeof label === 'string' ? [label] : label ?? []
  const [turn, setTurn] = useState(0)
  const ms = useClock(!done && !!timer, since)
  const now = Math.min(turn, words.length - 1)
  useEffect(() => {
    if (done || turn >= words.length - 1) return
    const t = setTimeout(() => setTurn(turn + 1), 2200)
    return () => clearTimeout(t)
  }, [done, turn, words.length])

  const n = size === 'sm' ? 5 : 7, mid = (n - 1) / 2, scale = size === 'sm' ? 3 : 5, dot = size === 'sm' ? 2 / 3 : .8, // whole screen pixels, with one between
     [long, at] = patterns[state]
  const text = done ? words[words.length - 1] : words[now]
  return (
    <span className="px-thinking" data-size={size} data-done={done || undefined}>
      <svg width={n * scale} height={n * scale} viewBox={`0 0 ${n} ${n}`} fill="currentColor" shapeRendering="crispEdges" role={text ? undefined : 'img'} aria-label={text ? undefined : done ? 'Done' : state[0].toUpperCase() + state.slice(1)} aria-hidden={text ? true : undefined}>
        {done
          ? <g className="px-tick" transform={size === 'sm' ? 'translate(-.5 -.5)' : undefined}>{(size === 'sm' ? tick.slice(1) : tick).map(([x, y], i) => <rect key={x} x={size === 'sm' ? x - .5 : x} y={y + (size === 'sm' ? .5 : 1)} width={1} height={1} style={{ animationDelay: `${i * 45}ms` }} />)}</g>
          : <g key={state}>{Array.from({ length: n * n }, (_, i) => [i % n, Math.floor(i / n)]).filter(([x, y]) => Math.hypot(x - mid, y - mid) <= mid + .35).map(([x, y]) => {
            const p = at(x, y, mid) % 1
            return <rect key={`${x}-${y}`} x={x} y={y} width={dot} height={dot} style={{ opacity: +(1 - p * .85).toFixed(2), animationDuration: `${long}ms`, animationDelay: `${Math.round((p - 1) * long)}ms` }} />
          })}</g>}
      </svg>
      {text && <span role="status" className="px-thinking-text"><span key={text} data-live={!done || undefined}>{text}</span></span>}
      {timer && ms !== null && <span className="px-thinking-time" aria-hidden>{clock(ms)}</span>}
    </span>
  )
}
