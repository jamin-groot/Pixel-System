'use client'
import { useState, type ReactNode } from 'react'
import { Icon } from './icon'

export type Column<T> = {
  key: string
  label: string
  /** What to show. Leave out to print row[key]. */
  cell?: (row: T) => ReactNode
  /** Makes the column sortable by this value. */
  sort?: (row: T) => string | number
  /** Right aligns, with digits that line up. */
  numeric?: boolean
  /** Keeps the heading for screen readers only, for a column of buttons. */
  hideLabel?: boolean
}
export type TableProps<T> = {
  /** Names the table. Not shown. */
  label: string
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  /** Rows per page. Leave out to show them all. */
  pageSize?: number
  /** Shown when there are no rows. */
  empty?: ReactNode
  defaultSort?: { key: string; down?: boolean }
}

export function Table<T>({ label, columns, rows, rowKey, pageSize, empty = 'Nothing here yet.', defaultSort }: TableProps<T>) {
  const [sort, setSort] = useState(defaultSort)
  const [page, setPage] = useState(0)
  const by = columns.find((c) => c.key === sort?.key)?.sort
  const sorted = by ? [...rows].sort((a, b) => { const x = by(a), y = by(b); return (x < y ? -1 : x > y ? 1 : 0) * (sort?.down ? -1 : 1) }) : rows
  const size = pageSize ?? Math.max(1, rows.length)
  const last = Math.max(0, Math.ceil(rows.length / size) - 1), on = Math.min(page, last)

  return (
    <div className="px-table">
      <div className="px-table-scroll" tabIndex={0} role="region" aria-label={label}>
        <table>
          <thead><tr>{columns.map((c) => {
            const active = sort?.key === c.key
            return (
              <th key={c.key} scope="col" data-numeric={c.numeric || undefined} aria-sort={active ? (sort?.down ? 'descending' : 'ascending') : undefined}>
                {c.sort ? <button type="button" onClick={() => { setSort({ key: c.key, down: active ? !sort?.down : false }); setPage(0) }}>{c.label}<Icon name={active && sort?.down ? 'down' : 'up'} scale={1} /></button>
                  : c.hideLabel ? <span className="px-hidden">{c.label}</span> : c.label}
              </th>
            )
          })}</tr></thead>
          <tbody>
            {sorted.slice(on * size, (on + 1) * size).map((row) => <tr key={rowKey(row)}>{columns.map((c) => <td key={c.key} data-numeric={c.numeric || undefined}>{c.cell ? c.cell(row) : String((row as Record<string, unknown>)[c.key] ?? '')}</td>)}</tr>)}
            {!rows.length && <tr><td colSpan={columns.length} className="px-table-empty">{empty}</td></tr>}
          </tbody>
        </table>
      </div>
      {pageSize && rows.length > pageSize && (
        <div className="px-pages">
          <span aria-live="polite">{on * size + 1} to {Math.min(rows.length, (on + 1) * size)} of {rows.length}</span>
          <button type="button" className="px-icon-btn" aria-label="Previous page" disabled={on === 0} onClick={() => setPage(on - 1)}><Icon name="left" /></button>
          <button type="button" className="px-icon-btn" aria-label="Next page" disabled={on === last} onClick={() => setPage(on + 1)}><Icon name="right" /></button>
        </div>
      )}
    </div>
  )
}
