import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'cobalt' | 'leaf' | 'gold' | 'red' | 'paper'
  /** xs is for toolbars and tables. */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** A Sprite or an Icon. With no label beside it the button is square, and needs an aria-label. */
  icon?: ReactNode
  /** Keeps focus, ignores presses and shows marching dots. */
  busy?: boolean
  /** How the work ended: done turns it green with a tick, failed turns it red with a cross and shakes it. Say it in the label too. */
  result?: 'done' | 'failed'
}

const marks = {
  done: [[0, 3], [1, 4], [2, 5], [3, 4], [4, 3], [5, 2], [6, 1]],
  failed: [[0, 0], [1, 0], [0, 1], [1, 1], [5, 0], [6, 0], [5, 1], [6, 1], [2, 2], [4, 2], [3, 3], [2, 3], [4, 3], [3, 2], [3, 4], [2, 4], [4, 4], [0, 5], [1, 5], [0, 6], [1, 6], [5, 5], [6, 5], [5, 6], [6, 6]],
}

export function Button({ tone = 'cobalt', size = 'md', icon, busy, result, className = '', children, onClick, type = 'button', ...rest }: ButtonProps) {
  const ended = busy ? undefined : result
  return (
    <button {...rest} type={busy ? 'button' : type} className={`px-btn ${className}`} data-tone={ended ? { done: 'leaf', failed: 'red' }[ended] : tone} data-size={size} data-result={ended} data-square={children == null || undefined}
      aria-busy={busy || undefined} aria-disabled={busy || undefined} onClick={busy ? undefined : onClick}>
      <span className="px-btn-face">{ended ? <svg className="px-tick" viewBox="0 0 7 7" width={14} height={14} fill="currentColor" shapeRendering="crispEdges" aria-hidden>{marks[ended].map(([x, y], i) => <rect key={i} x={x} y={y} width={1} height={ended === 'done' ? 2 : 1} style={{ animationDelay: `${i * 35}ms` }} />)}</svg> : icon}{children}{busy && <span className="px-dots" aria-hidden><i /><i /><i /></span>}</span>
    </button>
  )
}
