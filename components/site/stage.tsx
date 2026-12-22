'use client'
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent } from 'react'
import { plays } from '@/lib/plays'

// One choice for the whole site, kept between visits. People who ask for less motion start paused.
const subs = new Set<() => void>()
const read = () => { let kept: string | null = null; try { kept = localStorage.getItem('play') } catch { /* private window */ } return kept ? kept === 'on' : !matchMedia('(prefers-reduced-motion: reduce)').matches }
const write = (on: boolean) => { try { localStorage.setItem('play', on ? 'on' : 'off') } catch { /* private window */ } subs.forEach((f) => f()) }
const usePlaying = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, read, () => true)

export function PlayButton({ name }: { name: string }) {
  const on = usePlaying()
  return (
    <button type="button" className="play-btn" aria-label={on ? `Pause ${name} to try it` : `Play ${name}`} title={on ? 'Pause to try it yourself' : 'Play'} onClick={() => write(!on)}>
      <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" aria-hidden fill="currentColor"><path d={on ? 'M1 0h2v7H1zM4 0h2v7H4z' : 'M1 0h1v1h2v1h1v1h1v1H5v1H4v1H2v1H1z'} /></svg>
    </button>
  )
}

/** A preview that plays by itself, and becomes the real thing as soon as someone reaches for it. */
export function Stage({ name, title, tall, wide }: { name: string; title: string; tall?: boolean; wide?: boolean }) {
  const on = usePlaying()
  const box = useRef<HTMLDivElement>(null)
  const back = useRef<ReturnType<typeof setTimeout>>(undefined)
  const used = useRef(false)
  const [near, setNear] = useState(false)
  const [seen, setSeen] = useState(false)
  const [mine, setMine] = useState(false) // someone is using it
  const play = on && seen && !mine

  useEffect(() => {
    // Frames far away are taken down, so a long page keeps only a few alive.
    const far = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '500px 0px' })
    const close = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: .4 })
    far.observe(box.current!); close.observe(box.current!)
    return () => { far.disconnect(); close.disconnect(); clearTimeout(back.current) }
  }, [])

  function take(e: PointerEvent) {
    if (e.type === 'pointerdown' && e.pointerType !== 'mouse') { write(false); return } // a finger has no leaving, so it pauses until Play is pressed
    if (e.pointerType !== 'mouse' || (e.type === 'pointermove' && !e.movementX && !e.movementY)) return // the page scrolled under a resting mouse
    clearTimeout(back.current); setMine(true)
  }
  function leave() { clearTimeout(back.current); back.current = setTimeout(() => { used.current = false; setMine(false) }, used.current ? 5000 : 1000) }
  const room = plays[name]?.room
  return (
    <div ref={box} className="stage" data-tall={tall || undefined} data-wide={wide || undefined} style={room && { "--wide": `${room[0]}px`, "--phone": `${room[1]}px` } as CSSProperties} onPointerMove={take} onPointerDown={take} onPointerLeave={leave}>
      {near && <iframe src={`/play/${name}`} title={`${title} preview`} inert={play} data-play={play ? '' : undefined}
        onLoad={(e) => e.currentTarget.contentWindow?.addEventListener('pointerdown', (p) => { if (p.isTrusted) used.current = true })} />}
    </div>
  )
}
