import type { CSSProperties } from 'react'

// "#" is the body, "h" catches the light, "s" is in shadow. Eyes are two pixels wide, at the places given.
const bodies = {
  robot: { paint: '#4d8dff', eyes: [3, 7, 5], rows: ['.....hh.....', '.....##.....', '..########..', '.#hh#######.', '.#h########.', '############', '############', '############', '.#########s.', '.########ss.', '..ssssssss..', '..##....##..'] },
  blob: { paint: '#6cc04a', eyes: [3, 7, 5], rows: ['............', '....####....', '..########..', '.#hh#######.', '.#h########.', '############', '############', '############', '###########s', '##########ss', '.########ss.', '..ssssssss..'] },
  cat: { paint: '#f0a51f', eyes: [3, 7, 6], rows: ['............', '.##......##.', '.###....###.', '.##########.', '.#hh#######.', '############', '############', '############', '###########s', '.#########s.', '.########ss.', '..ssssssss..'] },
  cloud: { paint: '#bfe3ff', eyes: [3, 7, 6], rows: ['............', '....###.....', '...######...', '..#hh######.', '.##h#######.', '############', '############', '############', '############', '##########ss', '.##ssss#sss.', '............'] },
  drop: { paint: '#ff9ec4', eyes: [3, 7, 6], rows: ['.....##.....', '....####....', '....#####...', '...#hh####..', '..##h######.', '.##########.', '.##########.', '.##########.', '.##########.', '.#########s.', '..#######s..', '...ssssss...'] },
  star: { paint: '#ffd23f', eyes: [3, 7, 5], rows: ['.....##.....', '.....##.....', '....####....', '....h###....', '############', '.##########.', '.##########.', '..########..', '..########..', '.####ss####.', '.###....sss.', '.#........s.'] },
} as const
export type BotName = keyof typeof bodies
export const bots = Object.keys(bodies) as BotName[]

export type BotProps = {
  name?: BotName
  /** idle looks round and blinks, working hops, happy laughs, sleeping dozes. It eases from one to the next. */
  state?: 'idle' | 'working' | 'happy' | 'sleeping'
  /** Screen pixels per drawn pixel. Whole numbers only. 3 gives 42 px. */
  scale?: number
  /** Any body colour. Each body has its own. */
  paint?: string
  /** Describes it. Leave out when a name is written beside it. */
  label?: string
}

const cache = new Map<BotName, Record<'edge' | 'body' | 'light' | 'shade', string>>()
function paths(name: BotName) {
  const had = cache.get(name); if (had) return had
  const { rows } = bodies[name], at = (x: number, y: number) => rows[y]?.[x] ?? '.', out = { edge: '', body: '', light: '', shade: '' }
  for (let y = -1; y <= 12; y++) for (let x = -1; x <= 12; x++) {
    const ch = at(x, y), px = `M${x + 1} ${y + 1}h1v1h-1z`
    if (ch !== '.') out[ch === 'h' ? 'light' : ch === 's' ? 'shade' : 'body'] += px
    else if ([at(x - 1, y), at(x + 1, y), at(x, y - 1), at(x, y + 1)].some((n) => n !== '.')) out.edge += px
  }
  cache.set(name, out); return out
}

export function Bot({ name = 'robot', state = 'idle', scale = 3, paint, label }: BotProps) {
  const { eyes: [l, r, y] } = bodies[name], d = paths(name)
  return (
    <svg className="px-bot" data-state={state} width={14 * scale} height={14 * scale} viewBox="0 0 14 14" shapeRendering="crispEdges" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ '--paint': paint ?? bodies[name].paint } as CSSProperties}>
      <g className="px-bot-pose"><g className="px-bot-body">
        <path d={d.edge} fill="var(--px-outline)" /><path d={d.body} fill="var(--paint)" /><path d={d.light} fill="color-mix(in srgb, var(--paint) 45%, #fff)" /><path d={d.shade} fill="color-mix(in srgb, var(--paint) 74%, #14162b)" />
        <g className="px-bot-face" fill="#17161f">
          <g className="px-bot-open"><g className="px-bot-blink"><rect x={l + 1} y={y + 1} width={2} height={2} /><rect x={r + 1} y={y + 1} width={2} height={2} /></g></g>
          <g className="px-bot-shut"><rect x={l + 1} y={y + 2} width={2} height={1} /><rect x={r + 1} y={y + 2} width={2} height={1} /></g>
          <g className="px-bot-glad"><path d={[l, r].map((x) => `M${x} ${y + 2}h1v1h-1zM${x + 1} ${y + 1}h2v1h-2zM${x + 3} ${y + 2}h1v1h-1z`).join('')} /></g>
          <rect className="px-bot-mouth" x={6} y={y + 4} width={2} height={1} />
        </g>
      </g></g>
      <g className="px-bot-z" fill="var(--px-muted)"><path d="M10 0h3v1h-1v1h1v1h-3v-1h1v-1h-1z" /><path d="M10 0h3v1h-1v1h1v1h-3v-1h1v-1h-1z" /></g>
    </svg>
  )
}
