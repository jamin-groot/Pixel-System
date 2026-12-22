import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'cobalt' | 'leaf' | 'gold' | 'red' | 'paper'
  /** xs is for toolbars and tables. */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** A Sprite or an Icon. With no label beside it the button is square, and needs an aria-label. */
  icon?: ReactNode
  /** Keeps focus, ignores presses and shows marching dots. */
  busy?: boolean
}

export function Button({ tone = 'cobalt', size = 'md', icon, busy, className = '', children, onClick, type = 'button', ...rest }: ButtonProps) {
  return (
    <button {...rest} type={busy ? 'button' : type} className={`px-btn ${className}`} data-tone={tone} data-size={size} data-square={children == null || undefined}
      aria-busy={busy || undefined} aria-disabled={busy || undefined} onClick={busy ? undefined : onClick}>
      <span className="px-btn-face">{icon}{children}{busy && <span className="px-dots" aria-hidden><i /><i /><i /></span>}</span>
    </button>
  )
}
