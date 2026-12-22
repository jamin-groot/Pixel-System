import type { ReactNode } from 'react'

export type MessageProps = {
  from: 'me' | 'them'
  /** Who is speaking. Read out before the message, and shown above theirs. */
  name: string
  /** A Bot or an Avatar. */
  avatar?: ReactNode
  /** Still being written. New words fade in, with a block at the end. Works when children is plain text. */
  streaming?: boolean
  /** Goes under the words, such as MessageActions. */
  actions?: ReactNode
  children?: ReactNode
}

/** One turn of a conversation. */
export function Message({ from, name, avatar, streaming, actions, children }: MessageProps) {
  // Each word keeps its place, so only the new ones arrive.
  const body = streaming && typeof children === 'string' ? children.split(/(?<=\s)/).map((w, i) => <span key={i} className="px-word">{w}</span>) : children
  return (
    <article className="px-message" data-from={from} aria-busy={streaming || undefined}>
      {avatar && <span className="px-message-who">{avatar}</span>}
      <div><h3 className={from === 'me' ? 'px-hidden' : undefined}>{name}</h3><div className="px-message-text">{body}{streaming && <i className="px-caret" aria-hidden />}</div>{actions}</div>
    </article>
  )
}
