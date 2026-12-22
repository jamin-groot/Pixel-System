import { iconMove, iconPath, type IconMove, type IconName } from './icons'

export type IconProps = {
  name: IconName
  /** Fills the icon, for the current place or a choice that is on. Arrows and other open lines look the same. */
  active?: boolean
  /** Screen pixels per icon pixel. Whole numbers only: 2 gives an 18 px icon. */
  scale?: number
  /** How it moves when its button is pointed at. Each icon has its own. Use false to keep it still. */
  move?: IconMove | false
  /** Describes the icon. Leave out when there is text beside it. */
  label?: string
  className?: string
}

/** Takes the colour of the text around it. */
export function Icon({ name, active, scale = 2, move = iconMove(name), label, className = '' }: IconProps) {
  return (
    <svg className={`px-icon ${className}`} data-active={active || undefined} data-move={move || undefined} width={9 * scale} height={9 * scale} viewBox="0 0 9 9" fill="currentColor" shapeRendering="crispEdges"
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}><g className="px-live"><path className="px-set" d={iconPath(name, active)} /></g></svg>
  )
}
