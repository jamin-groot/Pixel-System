'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { axis, pixelLine } from './raster'

export type ChartProps = {
  /** Says what is plotted. Screen readers hear it, so make it a full phrase. */
  label: string
  /** One row per point. Values start at zero: charts do not draw negative numbers. */
  data: { label: string; values: number[] }[]
  /** Names for the values in each row, in the same order. Up to four. */
  series: string[]
  format?: (value: number) => string
  /** Shorter version for the axis. */
  formatAxis?: (value: number) => string
  height?: number
}

const P = 3, TOP = 10, FOOT = 28
const paint = (i: number) => `var(--px-chart-${i + 1})`

function Frame({ label, data, series, format = String, formatAxis = format, height = 260, line, draw }: ChartProps & { line: boolean; draw: (o: { w: number; h: number; top: number; now: number | null }) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(640)
  const [now, setNow] = useState<number | null>(null)
  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setWidth(Math.max(200, Math.floor(e.contentRect.width))))
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])

  const { top, ticks } = axis(Math.max(...data.flatMap((d) => d.values)))
  const left = Math.max(...ticks.map((t) => formatAxis(t).length)) * 7 + 12
  const w = Math.floor((width - left) / P) * P, h = Math.floor((height - TOP - FOOT) / P) * P
  const n = data.length
  const middle = (i: number) => (line ? (n > 1 ? (i / (n - 1)) * (w - P) + P / 2 : w / 2) : ((i + 0.5) * w) / n)
  const every = Math.ceil(n / Math.max(2, Math.floor(w / (Math.max(...data.map((d) => d.label.length)) * 7 + (line ? 32 : 16)))))
  const at = now === null ? null : data[Math.min(now, n - 1)]

  function onMove(e: PointerEvent) {
    const x = e.clientX - box.current!.getBoundingClientRect().left - left
    const i = line ? Math.round((x / w) * (n - 1)) : Math.floor((x / w) * n)
    setNow(Math.max(0, Math.min(n - 1, i)))
  }
  function onKeyDown(e: KeyboardEvent) {
    const to = { ArrowRight: Math.min(n - 1, (now ?? -1) + 1), ArrowLeft: Math.max(0, (now ?? n) - 1), Home: 0, End: n - 1 }[e.key]
    if (to !== undefined) { e.preventDefault(); setNow(to) }
    if (e.key === 'Escape') setNow(null)
  }

  return (
    <figure className="px-chart">
      {series.length > 1 && <ul className="px-legend">{series.map((s, i) => <li key={s}><i data-line={line || undefined} style={{ background: paint(i) }} />{s}</li>)}</ul>}
      <div ref={box} className="px-chart-plot" style={{ height }} tabIndex={0} role="group" aria-label={`${label}. Use the arrow keys to read each value.`}
        onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setNow(null)} onKeyDown={onKeyDown} onBlur={() => setNow(null)}>
        <svg width={width} height={height} aria-hidden>
          <g transform={`translate(${left} ${TOP})`}>
            {ticks.map((t) => { const y = Math.round(h - (t / top) * h); return <g key={t}><path className="px-grid" d={`M0 ${y + 0.5}H${w}`} /><text x={-10} y={y + 4} textAnchor="end">{formatAxis(t)}</text></g> })}
            {data.map((d, i) => i % every === 0 && <text key={i} x={middle(i)} y={h + 22} textAnchor={line && i === 0 ? 'start' : line && i === n - 1 ? 'end' : 'middle'}>{d.label}</text>)}
            {line && now !== null && <path className="px-cross" d={`M${Math.round(middle(now)) + 0.5} 0V${h}`} />}
            {draw({ w, h, top, now })}
          </g>
        </svg>
        {at && (
          <div className="px-chart-tip" style={{ left: left + middle(Math.min(now!, n - 1)), transform: middle(now!) > w / 2 ? 'translateX(calc(-100% - 12px))' : 'translateX(12px)' }}>
            <span>{at.label}</span>
            {series.map((s, i) => <div key={s}><i style={{ background: paint(i) }} /><b>{format(at.values[i])}</b>{series.length > 1 && <span>{s}</span>}</div>)}
          </div>
        )}
        <span className="px-hidden" aria-live="polite">{at && `${at.label}: ${series.map((s, i) => `${s} ${format(at.values[i])}`).join(', ')}`}</span>
      </div>
      <details><summary>Show the numbers</summary>
        <div className="px-chart-data" tabIndex={0} role="region" aria-label={`${label}, as a table`}><table><thead><tr><th scope="col"><span className="px-hidden">Point</span></th>{series.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>{data.map((d, i) => <tr key={i}><th scope="row">{d.label}</th>{d.values.map((v, j) => <td key={j}>{format(v)}</td>)}</tr>)}</tbody></table></div>
      </details>
    </figure>
  )
}

export function LineChart(props: ChartProps) {
  const id = useId()
  const { data, series } = props
  return <Frame {...props} line draw={({ w, h, top, now }) => {
    const cols = w / P - 1, rows = h / P - 1
    const point = (i: number, s: number): [number, number] => [data.length > 1 ? Math.round((i / (data.length - 1)) * cols) : Math.round(cols / 2), rows - Math.round((data[i].values[s] / top) * rows)]
    return <>
      {series.length === 1 && <>
        <pattern id={id} width={P * 2} height={P * 2} patternUnits="userSpaceOnUse"><path d={`M0 0h${P}v${P}h-${P}zM${P} ${P}h${P}v${P}h-${P}z`} fill={paint(0)} /></pattern>
        <path d={`M0 ${h}${data.map((_, i) => { const [x, y] = point(i, 0); return `L${x * P + P / 2} ${y * P + P}` }).join('')}L${w} ${h}z`} fill={`url(#${id})`} opacity=".16" shapeRendering="crispEdges" />
      </>}
      {series.map((s, j) => <path key={s} d={pixelLine(data.map((_, i) => point(i, j)), P)} fill={paint(j)} shapeRendering="crispEdges" />)}
      {now !== null && series.map((s, j) => { const [x, y] = point(Math.min(now, data.length - 1), j); return <rect key={s} className="px-dot" x={x * P - 4} y={y * P - 4} width={11} height={11} fill={paint(j)} /> })}
    </>
  }} />
}

export function BarChart(props: ChartProps) {
  const { data, series } = props
  return <Frame {...props} line={false} draw={({ w, h, top, now }) => {
    const slot = w / data.length, many = series.length
    const bar = Math.max(3, Math.min(24, Math.floor((slot * 0.7) / many) - 2))
    return data.map((d, i) => <g key={i} opacity={now === null || now === i ? 1 : 0.45}>{d.values.map((v, j) => {
      const tall = Math.round((v / top) * h), x = Math.round((i + 0.5) * slot - ((bar + 2) * many - 2) / 2 + j * (bar + 2)), c = bar > 9 && tall > 6 ? P : 0
      return tall > 0 && <path key={j} fill={paint(j)} shapeRendering="crispEdges" d={`M${x} ${h}V${h - tall + c}h${c}v${-c}h${bar - 2 * c}v${c}h${c}V${h}z`} />
    })}</g>)
  }} />
}
