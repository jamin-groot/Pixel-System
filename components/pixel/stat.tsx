import type { ReactNode } from 'react'
import { Icon } from './icon'
import { pixelLine } from './raster'

export type StatProps = {
  label: string
  value: ReactNode
  /** Change in percent. The arrow follows the sign. */
  change?: number
  /** What the change is measured against. */
  versus?: string
  /** Set to "down" when a falling number is good news, such as refunds. */
  good?: 'up' | 'down'
  /** Recent values, oldest first. Drawn as a small line. */
  trend?: number[]
}

export function Stat({ label, value, change, versus, good = 'up', trend }: StatProps) {
  const mood = !change ? 'flat' : change > 0 === (good === 'up') ? 'good' : 'bad'
  const low = trend ? Math.min(...trend) : 0, span = trend ? Math.max(...trend) - low || 1 : 1
  return (
    <div className="px-stat">
      <span className="px-stat-label">{label}</span>
      <span className="px-stat-value">{value}</span>
      {trend && trend.length > 1 && (
        <svg viewBox="0 0 48 16" width="96" height="32" shapeRendering="crispEdges" aria-hidden>
          <path d={pixelLine(trend.map((v, i) => [Math.round((i / (trend.length - 1)) * 47), 15 - Math.round(((v - low) / span) * 15)]), 1)} />
        </svg>
      )}
      {change !== undefined && <span className="px-stat-change" data-mood={mood}>{change !== 0 && <Icon name={change > 0 ? 'rise' : 'fall'} scale={1} label={change > 0 ? 'Up' : 'Down'} />}<b>{Math.abs(change).toFixed(1)}%</b>{versus && ` ${versus}`}</span>}
    </div>
  )
}
