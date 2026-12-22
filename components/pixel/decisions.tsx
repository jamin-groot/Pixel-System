'use client'
import { useEffect, useRef, useState } from 'react'
import { Button } from './button'
import { Icon } from './icon'
import { Sprite } from './sprite'

export type Decision = { id: string; title: string; /** The facts someone needs to choose. */ detail?: string; /** The likely answer. */ yes: string; no: string; /** Paints the likely answer red. */ risky?: boolean }
export type DecisionsProps = {
  decisions: Decision[]
  onDecide: (decision: Decision, answer: 'yes' | 'no') => void
  /** How many stand open at once. The rest are one line each. */
  open?: number
  /** Said when nothing is left. */
  empty?: string
}

/** Questions that wait for a person, with two answers each. Take a decision out of the list whenever you like: it has already left the screen. */
export function Decisions({ decisions, onDecide, open = 2, empty = 'Nothing needs you' }: DecisionsProps) {
  const [answers, setAnswers] = useState<Record<string, { say: string; gone?: boolean }>>({}), [shown, setShown] = useState<string[]>([])
  const box = useRef<HTMLElement>(null), timers = useRef<ReturnType<typeof setTimeout>[]>([]), chase = useRef(false)
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const left = decisions.filter((d) => !answers[d.id]), standing = new Set([...left.slice(0, open).map((d) => d.id), ...shown])
  // Keep the last ones until their answer has folded away, even if the list has already dropped them.
  const [seen, setSeen] = useState(decisions)
  const fresh = decisions.filter((d) => !seen.some((s) => s.id === d.id))
  if (fresh.length) setSeen([...seen, ...fresh])
  const rows = seen.map((s) => decisions.find((d) => d.id === s.id) ?? s).filter((d) => answers[d.id] || decisions.some((x) => x.id === d.id))

  function decide(d: Decision, answer: 'yes' | 'no') {
    setAnswers((a) => ({ ...a, [d.id]: { say: d[answer] } }))
    chase.current = true
    onDecide(d, answer)
    timers.current.push(setTimeout(() => setAnswers((a) => ({ ...a, [d.id]: { say: d[answer], gone: true } })), 1100))
  }
  // The pressed button is gone, so take the keyboard to the next question.
  useEffect(() => {
    if (!chase.current) return
    chase.current = false
    if (document.activeElement !== document.body && !box.current?.contains(document.activeElement)) return
    ;(box.current?.querySelector<HTMLElement>('.px-decision:not([data-said]) .px-btn, .px-decision:not([data-said]) .px-decision-line:not([hidden])') ?? box.current?.querySelector<HTMLElement>('h2'))?.focus({ preventScroll: true })
  }, [answers])

  return (
    <section ref={box} className="px-decisions px-card" data-waiting={!!left.length || undefined}>
      <h2 tabIndex={-1}><Icon name={left.length ? 'bell' : 'check'} active={!!left.length} /><span role="status">{left.length ? `${left.length} ${left.length === 1 ? 'needs' : 'need'} your answer` : empty}</span></h2>
      {rows.map((d) => {
        const said = answers[d.id], up = standing.has(d.id) || !!said
        return (
          <div key={d.id} className="px-fold" data-open={!said?.gone || undefined} inert={said?.gone}><div><div className="px-decision" data-said={said ? '' : undefined}>
            {said ? <p className="px-decision-said" role="status"><Icon name="check" /><span>{said.say}</span><small>{d.title}</small></p> : <>
              <button type="button" className="px-decision-line" hidden={up} aria-expanded={false} onClick={(e) => { const row = e.currentTarget.parentElement!; setShown([...shown, d.id]); setTimeout(() => row.querySelector<HTMLElement>('.px-btn')?.focus()) }}><span>{d.title}</span><Icon name="down" scale={1} /></button>
              <div className="px-fold" data-open={up || undefined} inert={!up}><div>
                <h3>{d.title}</h3>{d.detail && <p>{d.detail}</p>}
                <div className="px-decision-keys"><Button size="sm" tone={d.risky ? 'red' : 'cobalt'} onClick={() => decide(d, 'yes')}>{d.yes}</Button><Button size="sm" tone="paper" onClick={() => decide(d, 'no')}>{d.no}</Button></div>
              </div></div></>}
          </div></div></div>
        )
      })}
      <div className="px-fold" data-open={!left.length && Object.values(answers).every((a) => a.gone) || undefined}><div><div className="px-decisions-none"><Sprite name="sun" scale={3} /></div></div></div>
    </section>
  )
}
