import { useEffect, type RefObject } from 'react'

type Options = { align?: 'start' | 'center' | 'end'; above?: boolean; gap?: number }

/** Puts an open panel beside something, on the side with room, and keeps it on the screen. */
export function place(by: Pick<Element, 'getBoundingClientRect'>, panel: HTMLElement, { align = 'start', above = false, gap = 4 }: Options = {}) {
  const s = panel.style
  s.maxHeight = ''
  panel.dataset.placed = ''
  if (panel.classList.contains('px-menu') && matchMedia('(max-width: 640px)').matches) { s.left = s.top = ''; return } // a sheet, placed by the stylesheet
  const b = by.getBoundingClientRect(), w = panel.offsetWidth, h = panel.offsetHeight
  const top = visualViewport?.offsetTop ?? 0, bottom = top + (visualViewport?.height ?? innerHeight) // leaves out a phone's keyboard
  const over = b.top - top - gap - 8, under = bottom - b.bottom - gap - 8
  const up = above ? h <= over || over > under : h > under && over > under
  const room = Math.max(120, up ? over : under)
  if ('scroll' in panel.dataset && h > room) s.maxHeight = `${room}px`
  const x = align === 'end' ? b.right - w : align === 'center' ? b.left + (b.width - w) / 2 : b.left
  s.left = `${Math.round(Math.max(8, Math.min(x, document.documentElement.clientWidth - w - 8)))}px`
  s.top = `${Math.round(Math.max(top + 8, up ? b.top - gap - Math.min(h, room) : b.bottom + gap))}px`
}

/** Keeps an open panel beside its button while the page scrolls or changes size. */
export function useFollow(open: boolean, by: RefObject<Element | null>, panel: RefObject<HTMLElement | null>, options: Options) {
  useEffect(() => {
    if (!open) return
    const go = (e?: Event) => { if (by.current && panel.current && !(e?.target instanceof Node && panel.current.contains(e.target))) place(by.current, panel.current, options) }
    go()
    addEventListener('scroll', go, true); addEventListener('resize', go); visualViewport?.addEventListener('resize', go)
    return () => { removeEventListener('scroll', go, true); removeEventListener('resize', go); visualViewport?.removeEventListener('resize', go) }
  })
}
