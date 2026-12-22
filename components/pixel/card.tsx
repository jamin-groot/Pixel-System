import type { HTMLAttributes, ReactNode } from 'react'

export type CardProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title?: ReactNode
  /** One quiet line under the title. */
  note?: ReactNode
  /** Sits at the right of the title. */
  action?: ReactNode
  /** Lets tables and lists run to the edges. */
  flush?: boolean
}

export function Card({ title, note, action, flush, className = '', children, ...rest }: CardProps) {
  return (
    <section {...rest} className={`px-card ${className}`} data-flush={flush || undefined}>
      {(title || action) && <header><div>{title && <h2>{title}</h2>}{note && <p>{note}</p>}</div>{action}</header>}
      <div className="px-card-body">{children}</div>
    </section>
  )
}
