import type { InputHTMLAttributes, ReactNode } from 'react'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> & { label: ReactNode }

export function Switch({ label, className = '', ...rest }: SwitchProps) {
  return (
    <label className={`px-switch ${className}`}>
      <span>{label}</span>
      <input {...rest} type="checkbox" role="switch" />
      <span className="px-switch-track" aria-hidden>
        <svg className="px-switch-face" viewBox="0 0 8 8" shapeRendering="crispEdges">
          <g className="px-asleep"><rect x="1" y="4" width="2" height="1" /><rect x="5" y="4" width="2" height="1" /></g>
          <g className="px-awake"><rect x="1" y="2" width="1" height="2" /><rect x="6" y="2" width="1" height="2" /><rect x="2" y="5" width="1" height="1" /><rect x="5" y="5" width="1" height="1" /><rect x="3" y="6" width="2" height="1" /></g>
        </svg>
      </span>
    </label>
  )
}
