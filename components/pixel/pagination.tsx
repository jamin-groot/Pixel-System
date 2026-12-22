'use client'
import { useRef } from 'react'
import { Icon } from './icon'
import { useMarker } from './motion'

export type PaginationProps = {
  /** The page on show, counted from 1. */
  page: number
  pages: number
  onPageChange: (page: number) => void
  /** Says what is being paged, when there is more than one on the screen. */
  label?: string
}

/** Always the same number of places, so the arrows never move under the pointer. */
function places(page: number, pages: number): (number | 'before' | 'after')[] {
  const run = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)
  if (pages <= 7) return run(1, pages)
  if (page <= 4) return [...run(1, 5), 'after', pages]
  if (page >= pages - 3) return [1, 'before', ...run(pages - 4, pages)]
  return [1, 'before', page - 1, page, page + 1, 'after', pages]
}

export function Pagination({ page, pages, onPageChange, label = 'Pages' }: PaginationProps) {
  const list = useRef<HTMLOListElement>(null)
  useMarker(list, `${page}/${pages}`)
  return (
    <nav className="px-paging" aria-label={label}><div>
      <button type="button" className="px-icon-btn" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><Icon name="left" /></button>
      <ol ref={list}>
        <li className="px-mark px-paging-mark" aria-hidden />
        {places(page, pages).map((p) => typeof p === 'string' ? <li key={p} aria-hidden><Icon name="more" scale={1} /></li>
          : <li key={p} data-on={p === page || undefined}><button type="button" aria-label={`Page ${p}`} aria-current={p === page ? 'page' : undefined} onClick={() => p !== page && onPageChange(p)}>{p}</button></li>)}
      </ol>
      <span className="px-paging-short" aria-live="polite">Page {page} of {pages}</span>
      <button type="button" className="px-icon-btn" aria-label="Next page" disabled={page >= pages} onClick={() => onPageChange(page + 1)}><Icon name="right" /></button>
    </div></nav>
  )
}
