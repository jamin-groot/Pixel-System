import type { ReactNode } from 'react'
import { Icon } from './icon'
import { Sprite } from './sprite'
import type { SpriteName } from './sprites'

export type AlertProps = { tone?: 'info' | 'good' | 'warning' | 'danger'; title: string; children?: ReactNode; action?: ReactNode }

export function Alert({ tone = 'info', title, children, action }: AlertProps) {
  return (
    <div className="px-alert" data-tone={tone} role={tone === 'danger' ? 'alert' : 'status'}>
      <Icon name={{ info: 'info', good: 'check', warning: 'warning', danger: 'warning' }[tone] as 'info'} /><div><b>{title}</b>{children && <p>{children}</p>}</div>{action}
    </div>
  )
}

export type EmptyProps = { sprite?: SpriteName; title: string; children?: ReactNode; action?: ReactNode }

export function Empty({ sprite = 'ghost', title, children, action }: EmptyProps) {
  return <div className="px-empty"><Sprite name={sprite} scale={4} /><b>{title}</b>{children && <p>{children}</p>}{action}</div>
}

export type SkeletonProps = { width?: number | string; height?: number | string }

/** Stands in for content on its way. Hide the group from screen readers and set aria-busy on its container. */
export function Skeleton({ width = '100%', height = 16 }: SkeletonProps) {
  return <span className="px-skeleton" aria-hidden style={{ width, height }} />
}
