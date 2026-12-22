import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'cobalt' | 'leaf' | 'gold' | 'red' | 'paper'
  /** xs is for toolbars and tables. */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** A Sprite or an Icon. With no label beside it the button is square, and needs an aria-label. */
  icon?: ReactNode
  /** Keeps focus, ignores presses and shows marching dots. */
  busy?: boolean
  /** How the work ended: done draws a tick, failed shakes the key. Say it in the label too. */
  result?: 'done' | 'failed'
}

const tick = [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]]

export function Button({ tone = 'cobalt', size = 'md', icon, busy, result, className = '', children, onClick, type = 'button', ...rest }: ButtonProps) {
  return (
    <button {...rest} type={busy ? 'button' : type} className={`px-btn ${className}`} data-tone={tone} data-size={size} data-result={busy ? undefined : result} data-square={children == null || undefined}
      aria-busy={busy || undefined} aria-disabled={busy || undefined} onClick={busy ? undefined : onClick}>
      <span className="px-btn-face">{result === 'done' && !busy ? <svg className="px-tick" viewBox="0 0 7 7" width={14} height={14} fill="currentColor" shapeRendering="crispEdges" aria-hidden>{tick.map(([x, y], i) => <rect key={x} x={x} y={y} width={1} height={2} style={{ animationDelay: `${i * 35}ms` }} />)}</svg> : icon}{children}{busy && <span className="px-dots" aria-hidden><i /><i /><i /></span>}</span>
    </button>
  )
}
