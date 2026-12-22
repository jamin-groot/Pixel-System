// The hand that uses the demos. It works on the real components, through the events a person would cause.
export class Stop extends Error {}
type Spot = string | Element | null | undefined
export type Hand = ReturnType<typeof makeHand>

const seen = (e: Element) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'

export function makeHand(root: HTMLElement, cursor: HTMLElement, live: () => boolean) {
  let on: Element | null = null
  const wait = (ms: number) => new Promise<void>((ok, no) => setTimeout(() => (live() ? ok() : no(new Stop())), ms))
  /** The nth visible match, or the one holding this text. */
  function find(what: Spot, which: number | string = 0): HTMLElement {
    const el = typeof what !== 'string' ? what : typeof which === 'number' ? [...root.querySelectorAll(what)].filter(seen).at(which) : [...root.querySelectorAll(what)].filter(seen).find((e) => `${e.textContent} ${e.getAttribute('aria-label') ?? ''}`.includes(which))
    if (!el) throw new Stop(`Nothing to press: ${what} ${which}`)
    return el as HTMLElement
  }
  function send(el: Element, type: string, x: number, y: number) { el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerType: 'mouse', clientX: x, clientY: y })) }
  function mark(el: Element | null, name: string) { root.querySelectorAll(`[${name}]`).forEach((e) => e.removeAttribute(name)); for (let e = el; e && e !== root; e = e.parentElement) e.setAttribute(name, '') }
  function leave() { if (on) send(on, 'pointerout', 0, 0); on = null; mark(null, 'data-hover') }
  async function glide(x: number, y: number, ms = 480) {
    // Shown again each time, so it stays above panels that opened since.
    if (cursor.matches(':popover-open')) cursor.hidePopover()
    cursor.showPopover(); void cursor.offsetWidth
    cursor.style.transitionDuration = `${ms}ms`; cursor.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`
    await wait(ms + 40)
  }
  async function to(what: Spot, which: number | string = 0, at: [number, number] = [.5, .6]) {
    const el = find(what, which), b = el.getBoundingClientRect(), x = b.left + b.width * at[0], y = b.top + b.height * at[1]
    await glide(x, y)
    const under = el
    if (under !== on) { leave(); on = under; mark(under, 'data-hover'); send(under, 'pointerover', x, y) }
    send(under, 'pointermove', x, y)
    return el
  }
  async function tap(what: Spot, which: number | string = 0) {
    const el = await to(what, which)
    await wait(120)
    mark(el, 'data-active'); cursor.dataset.down = ''
    await wait(140)
    mark(null, 'data-active'); delete cursor.dataset.down
    el.click()
    await wait(420)
  }
  /** Presses a key on something, or on the page. */
  async function key(name: string, what: Spot | null = null, held = 260) {
    const el = what ? find(what) : root, send = (type: string) => el.dispatchEvent(new KeyboardEvent(type, { key: name, bubbles: true, cancelable: true }))
    send('keydown'); await wait(held); send('keyup'); await wait(200)
  }
  /** The other mouse button. */
  async function more(what: Spot) {
    const el = await to(what, 0, [.4, .5]), b = el.getBoundingClientRect()
    await wait(200)
    el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2, clientX: b.left + b.width * .4, clientY: b.top + b.height * .5 }))
    await wait(500)
  }
  function set(el: HTMLElement, value: string) {
    const proto = el instanceof HTMLSelectElement ? HTMLSelectElement : el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement
    Object.getOwnPropertyDescriptor(proto.prototype, 'value')!.set!.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }))
  }
  async function type(what: Spot, which: number | string, text: string, keep = '') {
    const el = await to(what, which, [.3, .6]) as HTMLInputElement
    mark(null, 'data-focus'); el.setAttribute('data-focus', '')
    while (el.value.length > keep.length || !text.startsWith(el.value)) { set(el, el.value.slice(0, -1)); await wait(50) }
    for (let i = el.value.length; i < text.length; i++) { set(el, text.slice(0, i + 1)); await wait(110) }
    await wait(500)
  }
  async function slide(what: Spot, goal: number) {
    const el = find(what) as HTMLInputElement, step = +el.step || 1, min = +el.min, max = +el.max || 100
    const spot = () => { const b = el.getBoundingClientRect(); return [b.left + 20 + (b.width - 40) * ((+el.value - min) / (max - min)), b.top + b.height * .5] as const }
    if (on !== el) { await glide(...spot()); leave(); on = el }
    while (+el.value !== goal) { set(el, String(+el.value + Math.sign(goal - +el.value) * step)); await glide(...spot(), 90) }
    await wait(500)
  }
  /** Passes along something, such as the days of a chart. */
  async function sweep(what: Spot, stops: number[]) {
    const el = find(what)
    for (const s of stops) { const b = el.getBoundingClientRect(), x = b.left + b.width * s, y = b.top + b.height * .5; await glide(x, y, 320); send(el, 'pointermove', x, y); on = el; await wait(520) }
  }
  /** Brings things on one after another. Call it first, before anything is drawn. */
  function arrive(what: string, gap = 120) { root.querySelectorAll<HTMLElement>(what).forEach((e, i) => { e.classList.add('play-in'); e.style.animationDelay = `${i * gap}ms` }) }
  function rest() { leave(); for (const n of ['data-active', 'data-focus']) mark(null, n); if (cursor.matches(':popover-open')) cursor.hidePopover() }
  return { wait, to, tap, key, more, type, slide, sweep, arrive, leave, rest }
}
