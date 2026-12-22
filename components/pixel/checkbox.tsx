import type { InputHTMLAttributes, ReactNode } from 'react'

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode }

// One square per pixel, in the order a hand would draw them.
const cells = [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]]

export function Checkbox({ label, className = '', ...rest }: CheckboxProps) {
  return (
    <label className={`px-check ${className}`}>
      <input {...rest} type="checkbox" />
      <span className="px-check-box" aria-hidden>
        <svg viewBox="0 0 7 7" shapeRendering="crispEdges">
          {cells.map(([x, y], i) => <rect key={x} x={x} y={y} width={1} height={2} style={{ animationDelay: `${i * 35}ms` }} />)}
        </svg>
      </span>
      <span>{label}</span>
    </label>
  )
}
