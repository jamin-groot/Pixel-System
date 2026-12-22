import type { ReactNode } from 'react'

export type BadgeProps = { tone?: 'neutral' | 'info' | 'good' | 'warning' | 'danger'; children: ReactNode }

export function Badge({ tone = 'neutral', children }: BadgeProps) {
  return <span className="px-badge" data-tone={tone}><i aria-hidden />{children}</span>
}
