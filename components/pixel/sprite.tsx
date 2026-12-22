import { palette, sprites, type SpriteDef, type SpriteMove, type SpriteName } from './sprites'

type Run = { x: number; y: number; w: number; fill: string }

/** Pads a frame by one pixel, fills in the outline, then merges neighbours into runs. */
function draw(rows: string[], outline: boolean): Run[] {
  const width = rows[0].length + 2
  const at = (x: number, y: number) => rows[y - 1]?.[x - 1] ?? '.'
  const runs: Run[] = []
  for (let y = 0; y < rows.length + 2; y++) {
    for (let x = 0; x < width; x++) {
      const ch = at(x, y)
      const edge = outline && ch === '.' && [at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((n) => n !== '.')
      const fill = ch !== '.' ? palette[ch as keyof typeof palette] : edge ? 'var(--px-outline)' : ''
      if (!fill) continue
      const last = runs[runs.length - 1]
      if (last && last.y === y && last.fill === fill && last.x + last.w === x) last.w++
      else runs.push({ x, y, w: 1, fill })
    }
  }
  return runs
}

export type SpriteProps = {
  name: SpriteName
  /** Screen pixels per sprite pixel. Whole numbers only, so edges stay crisp. */
  scale?: number
  /** Plays the frames, if the sprite has more than one. */
  playing?: boolean
  /** How it moves when pointed at. Each sprite has its own. Use false to keep it still. */
  move?: SpriteMove | false
  /** Describes the sprite. Leave out when it is decoration. */
  label?: string
  className?: string
}

export function Sprite({ name, scale = 3, playing = false, move, label, className = '' }: SpriteProps) {
  const def: SpriteDef = sprites[name]
  const w = def.frames[0][0].length + 2
  const h = def.frames[0].length + 2
  return (
    <svg className={`px-sprite ${className}`} data-playing={playing && def.frames.length > 1 ? '' : undefined} data-move={(move ?? def.move ?? 'hop') || undefined}
      width={w * scale} height={h * scale} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges"
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <g className="px-live"><g className="px-set">{def.frames.map((rows, f) => (
        <g key={f}>{draw(rows, def.outline !== false).map((r) => <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />)}</g>
      ))}</g></g>
    </svg>
  )
}
