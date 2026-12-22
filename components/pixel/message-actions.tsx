'use client'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Icon } from './icon'

export type MessageActionsProps = {
  /** What Copy puts on the clipboard. */
  text: string
  /** Leave any of these out to hide its button. */
  onRegenerate?: () => void
  /** Called with the vote at once, with null when it is taken back, and again with a reason if one is given. */
  onVote?: (vote: 'up' | 'down' | null, reason?: string) => void
  /** Called with true to start and false to stop. The sound itself is up to you. */
  onSpeak?: (on: boolean) => void
  speaking?: boolean
  /** Keeps the arrow turning while a new answer is written. */
  regenerating?: boolean
  /** How many answers there are. From two on, a switcher appears. */
  versions?: number
  /** The one on show, counted from 0. */
  version?: number
  onVersionChange?: (version: number) => void
  reasons?: string[]
}

/** The quiet row under an answer. Inside a Message it waits in grey until the message is pointed at. */
export function MessageActions({ text, onRegenerate, onVote, onSpeak, speaking = false, regenerating, versions = 1, version = versions - 1, onVersionChange, reasons = ['Not true', 'Too long', 'Not what I asked', 'Something else'] }: MessageActionsProps) {
  const id = useId(), down = useRef<HTMLButtonElement>(null)
  const [votes, setVotes] = useState<Record<number, 'up' | 'down' | null>>({}), [asking, setAsking] = useState(false), [why, setWhy] = useState(''), [other, setOther] = useState(''), [said, setSaid] = useState(''), [copied, setCopied] = useState(false), [spins, setSpins] = useState(0)
  const vote = votes[version] ?? null, last = reasons[reasons.length - 1], thanked = said === 'Thank you'
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1400); return () => clearTimeout(t) }, [copied])
  useEffect(() => { if (!thanked) return; const t = setTimeout(() => { setAsking(false); setSaid('') }, 1300); return () => clearTimeout(t) }, [thanked])

  function pick(v: 'up' | 'down') { const next = vote === v ? null : v; setVotes({ ...votes, [version]: next }); setAsking(next === 'down'); setWhy(''); setOther(''); setSaid(''); onVote?.(next) }
  function send(e: FormEvent) { e.preventDefault(); onVote?.('down', why === last && other.trim() ? other.trim() : why); if (document.activeElement?.closest('.px-why')) down.current?.focus(); setSaid('Thank you') }
  function flip(to: number) { onVersionChange?.(to); setAsking(false); setSaid(`Answer ${to + 1} of ${versions}`) }
  return (
    <div className="px-actions" role="group" aria-label="Message actions" data-lit={copied || regenerating || speaking || asking || undefined}>
      <div className="px-actions-row">
        <button type="button" className="px-icon-btn" aria-label={copied ? 'Copied' : 'Copy'} data-good={copied || undefined} onClick={() => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setSaid('Copied') }, () => {})}><Icon key={String(copied)} name={copied ? 'check' : 'copy'} /></button>
        {onRegenerate && <button type="button" className="px-icon-btn" aria-label="Answer again" aria-disabled={regenerating || undefined} onClick={() => { if (regenerating) return; setSpins(spins + 1); setAsking(false); onRegenerate() }}><span key={spins} className="px-spin" data-go={regenerating ? 'on' : spins ? 'once' : undefined}><Icon name="refresh" move={false} /></span></button>}
        <span className="px-actions-versions" data-open={versions > 1 || undefined} inert={versions < 2}><span>
          <button type="button" className="px-icon-btn" aria-label="Earlier answer" disabled={version <= 0} onClick={() => flip(version - 1)}><Icon name="left" scale={1} /></button>
          <span aria-hidden><b key={version}>{version + 1}</b>/{versions}</span>
          <button type="button" className="px-icon-btn" aria-label="Later answer" disabled={version >= versions - 1} onClick={() => flip(version + 1)}><Icon name="right" scale={1} /></button>
        </span></span>
        {onVote && <><button type="button" className="px-icon-btn" aria-label="Good answer" aria-pressed={vote === 'up'} onClick={() => pick('up')}><Icon name="like" active={vote === 'up'} /></button>
          <button ref={down} type="button" className="px-icon-btn" aria-label="Bad answer" aria-pressed={vote === 'down'} aria-expanded={asking} aria-controls={id} onClick={() => pick('down')}><Icon name="dislike" active={vote === 'down'} /></button></>}
        {onSpeak && <button type="button" className="px-icon-btn" aria-label="Read aloud" aria-pressed={speaking} onClick={() => onSpeak(!speaking)}>{speaking ? <span className="px-bars" aria-hidden><i /><i /><i /><i /></span> : <Icon name="sound" />}</button>}
      </div>
      {onVote && <div className="px-fold" id={id} data-open={asking || undefined} inert={!asking} onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); setAsking(false); down.current?.focus() } }}><div>
        {thanked ? <p className="px-why-thanks"><Icon name="check" scale={1} />Thank you</p> : <form className="px-why" onSubmit={send}>
          <span id={`${id}q`}>What went wrong?</span>
          <div role="group" aria-labelledby={`${id}q`}>{reasons.map((r) => <button key={r} type="button" className="px-pickable" aria-pressed={why === r} onClick={() => setWhy(why === r ? '' : r)}>{r}</button>)}</div>
          {why === last && <input value={other} onChange={(e) => setOther(e.target.value)} aria-label="In your own words" placeholder="In your own words" />}
          <button type="submit" className="px-call-more" disabled={!why}>Send</button>
        </form>}
      </div></div>}
      <span role="status" className="px-hidden">{speaking ? 'Reading aloud' : said}</span>
    </div>
  )
}
