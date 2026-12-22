export type AvatarProps = {
  name: string
  /** Screen pixels per drawn pixel. 4 gives 28 px. */
  scale?: number
  /** Set this when the name is not written beside it. */
  labelled?: boolean
}
const paints = ['--px-chart-1', '--px-chart-2', '--px-chart-3', '--px-chart-4']

/** Draws a small mirrored creature from the letters of a name. The same name always gets the same one. */
export function Avatar({ name, scale = 4, labelled }: AvatarProps) {
  let seed = 2166136261
  for (const ch of name) seed = Math.imul(seed ^ ch.codePointAt(0)!, 16777619) >>> 0
  const colour = `var(${paints[seed % 4]})`
  let d = ''
  for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    if (seed >>> 31 || (y === 2 && x === 2)) d += `M${x + 1} ${y + 1}h1v1h-1z` + (x < 2 ? `M${5 - x} ${y + 1}h1v1h-1z` : '')
  }
  return (
    <svg className="px-avatar" width={7 * scale} height={7 * scale} viewBox="0 0 7 7" shapeRendering="crispEdges" role={labelled ? 'img' : undefined} aria-label={labelled ? name : undefined} aria-hidden={labelled ? undefined : true}>
      <path d="M1 0h5v1h1v5H6v1H1V6H0V1h1z" fill={colour} opacity=".2" /><path d={d} fill={colour} />
    </svg>
  )
}
