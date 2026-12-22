'use client'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { demos } from '@/demos'
import { plays } from '@/lib/plays'
import { makeHand, Stop } from './hand'

const framed = typeof window !== 'undefined' && window.parent !== window

// A preview is narrower than the page, but it should look as it does on this screen. So width questions are answered by the page.
if (framed) {
  const own = window.matchMedia.bind(window)
  window.matchMedia = (q) => (q.includes('width') ? window.parent.matchMedia(q) : own(q))
  // Showing an option must scroll its list, never the page around the preview.
  Element.prototype.scrollIntoView = function () {
    const box = this.closest<HTMLElement>('.px-list-in, .px-list'); if (!box) return
    const a = this.getBoundingClientRect(), b = box.getBoundingClientRect()
    box.scrollTop += Math.min(0, a.top - b.top) + Math.max(0, a.bottom - b.bottom)
  }
  // While it plays by itself it must not take the keyboard from someone reading the page.
  const frame = window.frameElement as HTMLIFrameElement, page = window.parent.document, { focus, click } = HTMLElement.prototype, { showModal } = HTMLDialogElement.prototype
  const keep = (act: () => void) => {
    const had = page.activeElement as HTMLElement | null
    act()
    if (frame.inert && had !== frame && page.activeElement === frame) { frame.blur(); had?.focus({ preventScroll: true }) }
  }
  HTMLElement.prototype.focus = function (o) { if (!frame.inert) focus.call(this, o) }
  HTMLElement.prototype.click = function () { keep(() => click.call(this)) } // pressing a label focuses its field
  HTMLDialogElement.prototype.showModal = function () { keep(() => showModal.call(this)) }
}
const widths: [CSSMediaRule, string][] = []
function walk(rules: CSSRuleList, into: CSSStyleSheet | CSSGroupingRule) {
  for (let i = rules.length - 1; i >= 0; i--) {
    const r = rules[i]
    if (r instanceof CSSMediaRule && framed && r.conditionText.includes('width')) widths.push([r, r.conditionText])
    if (r instanceof CSSStyleRule && /:(hover|active|focus-visible|focus-within)/.test(r.selectorText)) {
      // The hand cannot cause real hover or focus, so it gets copies of those styles.
      const copy = r.cssText.replace(r.selectorText, () => r.selectorText.replaceAll(':hover', '[data-hover]').replaceAll(':active', '[data-active]').replaceAll(':focus-visible', '[data-focus]').replaceAll(':focus-within', ':has([data-focus])'))
      try { into.insertRule(copy, i + 1) } catch { /* a selector this browser does not know */ }
    } else if ('cssRules' in r && !(r instanceof CSSStyleRule) && !(r instanceof CSSKeyframesRule)) walk((r as CSSGroupingRule).cssRules, r as CSSGroupingRule)
  }
}
function measure() { for (const [r, text] of widths) r.media.mediaText = window.parent.matchMedia(text).matches ? 'all' : 'not all' }

const wide = ['app-shell', 'line-chart', 'line-chart-one', 'bar-chart', 'table', 'screen']
const arrow = ['X', 'XX', 'XWX', 'XWWX', 'XWWWX', 'XWWWWX', 'XWWWWWX', 'XWWWWWWX', 'XWWWWXXXX', 'XWWXWX', 'XWX.XWX', 'XX..XWX', 'X....XX']
const path = (c: string) => arrow.flatMap((row, y) => [...row].map((p, x) => (p === c ? `M${x} ${y}h1v1h-1z` : ''))).join('')

/** One demo, used by a hand for as long as the page around it says data-play. */
export function Player({ name }: { name: string }) {
  const Demo = demos[name], play = plays[name]
  const root = useRef<HTMLDivElement>(null), cursor = useRef<HTMLDivElement>(null)
  const [turn, setTurn] = useState(0)

  useEffect(() => {
    const frame = window.frameElement as HTMLIFrameElement | null
    if (!('done' in document.documentElement.dataset)) { document.documentElement.dataset.done = ''; for (const s of document.styleSheets) try { walk(s.cssRules, s) } catch { /* not ours */ } }
    if (!frame) return
    const page = window.parent.document.documentElement
    const theme = () => { document.documentElement.dataset.theme = page.dataset.theme }
    const fit = () => { measure(); frame.style.setProperty('--need', `${root.current!.firstElementChild!.scrollHeight}px`) }
    theme(); fit(); frame.dataset.ready = ''
    const watch = new MutationObserver(theme), size = new ResizeObserver(fit)
    watch.observe(page, { attributeFilter: ['data-theme'] }); size.observe(root.current!.firstElementChild!)
    window.parent.addEventListener('resize', fit)
    return () => { watch.disconnect(); size.disconnect(); window.parent.removeEventListener('resize', fit) }
  }, [])

  useEffect(() => {
    const frame = window.frameElement as HTMLIFrameElement | null
    let run = 0, gone = false
    async function start() {
      const mine = ++run, live = () => !gone && mine === run
      while (live()) {
        const hand = makeHand(root.current!, cursor.current!, live)
        try {
          flushSync(() => setTurn((t) => t + 1)) // every round starts afresh
          await play.run(hand)
          hand.rest(); root.current!.dataset.rounds = String(+(root.current!.dataset.rounds ?? 0) + 1); await hand.wait(1400)
        } catch (e) {
          if (!(e instanceof Stop)) throw e
          if (live()) { console.warn(`${name}: ${e.message}`); await new Promise((r) => setTimeout(r, 2000)) }
        }
      }
    }
    function stop() { run++; makeHand(root.current!, cursor.current!, () => true).rest() }
    if (!frame) { const t = setTimeout(start); return () => { gone = true; clearTimeout(t) } }
    let was = false
    const check = () => { const now = 'play' in frame.dataset; if (now !== was) { was = now; if (now) void start(); else stop() } }
    const watch = new MutationObserver(check); watch.observe(frame, { attributeFilter: ['data-play'] })
    const t = setTimeout(check) // after React has settled, since a round redraws at once
    return () => { gone = true; clearTimeout(t); watch.disconnect() }
  }, [name, play])

  return (
    <div ref={root} className="play" data-top={play?.top || undefined} data-wide={wide.includes(name) || undefined}>
      <div><Demo key={turn} /></div>
      <div ref={cursor} popover="manual" className="play-hand" aria-hidden><svg viewBox="0 0 9 13" width="18" height="26" shapeRendering="crispEdges"><path d={path('X')} fill="#14162b" /><path d={path('W')} fill="#fff" /></svg></div>
    </div>
  )
}
