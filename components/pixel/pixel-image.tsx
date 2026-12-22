'use client'
import { useEffect, useRef, useState } from 'react'
import { Icon } from './icon'
import { steps, usePixels } from './pixels'

export type PixelImageProps = {
  /** Leave it out while the picture is still being made. */
  src?: string
  alt: string
  /** Width divided by height, so the page never jumps. */
  ratio?: number
  /** Size of one square of the mosaic. */
  cell?: number
  /** Said to screen readers while waiting. */
  waiting?: string
  onReveal?: () => void
}
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s) }

/** Squares that churn until the picture arrives, then turn into it one by one. */
export function PixelImage({ src, alt, ratio = 1, cell = 12, waiting = 'Making the picture', onReveal }: PixelImageProps) {
  const img = useRef<HTMLImageElement>(null), from = useRef(0), told = useRef(false)
  const [at, setAt] = useState<{ src?: string; stage: 'wait' | 'reveal' | 'ready' | 'failed' }>({ src, stage: 'wait' })
  const stage = at.src === src ? at.stage : 'wait' // a new picture starts again
  const ready = () => { from.current = 0; told.current = false; setAt({ src, stage: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'reveal' }) }
  // It may have loaded before this script did.
  useEffect(() => { const el = img.current; if (src && el?.complete && el.naturalWidth) ready() }, [src]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (stage === 'ready' && !told.current) { told.current = true; onReveal?.() } })

  const ref = usePixels(cell, stage === 'wait' || stage === 'reveal', ({ c, cols, rows, t, paint }) => {
    if (stage === 'reveal' && !from.current) from.current = t
    const p = stage === 'reveal' ? (t - from.current) / 1500 : 0, el = img.current
    if (p >= 1) { setAt({ src, stage: 'ready' }); return false }
    if (p > 0 && el) { // the picture, one colour to a square
      const box = cols / rows, own = el.naturalWidth / el.naturalHeight, w = own > box ? el.naturalHeight * box : el.naturalWidth, h = own > box ? el.naturalHeight : el.naturalWidth / box
      c.imageSmoothingQuality = 'high'; c.drawImage(el, (el.naturalWidth - w) / 2, (el.naturalHeight - h) / 2, w, h, 0, 0, cols, rows)
    }
    const base = paint('--px-sunk'), one = paint('--px-chart-1'), two = paint('--px-chart-3')
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const turn = hash(x, y) * .55 + (x / cols + y / rows) * .1 // when this square gives way
      if (p > turn + .22) { c.globalAlpha = 1; c.clearRect(x, y, 1, 1); continue }
      if (p > turn) continue
      const wave = Math.sin(x * .7 + t / 620) + Math.cos(y * .8 - t / 480) + Math.sin((x + y) * .45 + t / 900), spark = hash(x + Math.floor(t / 190 + hash(y, x) * 9), y) > .93 ? .5 : 0
      c.globalAlpha = 1; c.fillStyle = base; c.fillRect(x, y, 1, 1)
      c.globalAlpha = steps((wave + 2.4) / 6 + spark) * .8; c.fillStyle = wave > .4 ? one : two; c.fillRect(x, y, 1, 1)
    }
  })
  return (
    <div className="px-image" data-stage={stage} style={{ aspectRatio: ratio }} aria-busy={stage === 'wait' || undefined}>
      {src && stage !== 'failed' && <img key={src} ref={img} src={src} alt={alt} onLoad={ready} onError={() => setAt({ src, stage: 'failed' })} />}
      {(stage === 'wait' || stage === 'reveal') && <canvas ref={ref} aria-hidden />}
      {stage === 'failed' && <span className="px-image-no" role="img" aria-label={`${alt}. It could not be loaded.`}><Icon name="image" scale={3} />No picture</span>}
      <span role="status" className="px-hidden">{stage === 'wait' ? waiting : ''}</span>
    </div>
  )
}
