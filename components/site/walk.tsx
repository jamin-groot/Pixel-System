'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Sprite } from '@/components/pixel'

const crumbs = [22, 32, 42, 52, 62, 72]

/** The front door: walk the duck to its burger and the docs open. A range input underneath, so the keyboard can do it too. */
export function Walk() {
  const router = useRouter()
  const [at, setAt] = useState(0)
  const [walking, setWalking] = useState(false)
  const [left, setLeft] = useState(false)
  const [held, setHeld] = useState(false)
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined), leave = useRef<ReturnType<typeof setTimeout>>(undefined)
  const eaten = at >= 97
  useEffect(() => () => { clearTimeout(rest.current); clearTimeout(leave.current) }, [])

  function move(next: number, pause = 220) {
    if (eaten || next === at) return
    setLeft(next < at); setAt(next >= 97 ? 100 : next); setWalking(true)
    clearTimeout(rest.current); rest.current = setTimeout(() => { setWalking(false); setLeft(false) }, pause)
    if (next >= 97) leave.current = setTimeout(() => router.push('/docs'), 1100)
  }
  // Let go too early and it walks home.
  function drop() { setHeld(false); if (!eaten) move(0, 600) }

  return (
    <div className="walk" data-held={held || undefined} data-eaten={eaten || undefined} style={{ '--at': at / 100 } as CSSProperties}>
      <div className="walk-path">
        {crumbs.map((c) => <i key={c} data-gone={at > c - 8 || undefined} style={{ left: `${c}%` }} />)}
        <span className="walk-end"><Sprite key={String(eaten)} name={eaten ? 'heart' : 'burger'} scale={4} /></span>
        <input type="range" min={0} max={100} value={at} aria-label="Walk the duck to the burger to open the docs" aria-valuetext={eaten ? 'Opening the docs' : `${at}% of the way`}
          onChange={(e) => move(e.target.valueAsNumber)} onPointerDown={() => setHeld(true)} onPointerUp={drop} onPointerCancel={drop}
          onKeyDown={(e) => { const by = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 }[e.key]; if (by) { e.preventDefault(); move(Math.max(0, Math.min(100, at + by))) } }} />
        <span className="walk-duck" data-left={left || undefined} aria-hidden><Sprite name="duck" scale={4} playing={walking} /></span>
      </div>
      <p aria-live="polite">{eaten ? 'Yum. Opening the docs.' : 'Walk the duck to its burger'}</p>
      <p className="walk-or">or <Link href="/docs">read the docs</Link> and <Link href="/example">open the example app</Link></p>
    </div>
  )
}
