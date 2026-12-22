import { iconPath, type IconName } from './icons'

export type IconProps = {
  name: IconName
  /** Fills the icon, for the current place or a choice that is on. Arrows and other open lines look the same. */
  active?: boolean
  /** Screen pixels per icon pixel. Whole numbers only: 2 gives an 18 px icon. */
  scale?: number
  /** Describes the icon. Leave out when there is text beside it. */
  label?: string
  className?: string
}

/** Takes the colour of the text around it. */
export function Icon({ name, active, scale = 2, label, className = '' }: IconProps) {
  return (
    <svg className={`px-icon ${className}`} data-active={active || undefined} width={9 * scale} height={9 * scale} viewBox="0 0 9 9" fill="currentColor" shapeRendering="crispEdges"
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}><path d={iconPath(name, active)} /></svg>
  )
}
