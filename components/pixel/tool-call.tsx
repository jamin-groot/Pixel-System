'use client'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'
import { clock, useClock } from './motion'

export type ToolCallProps = {
  /** The tool, as the program calls it. */
  name: string
  status: 'running' | 'done' | 'failed'
  /** One plain line: Searching while it runs, Searched when it is done. */
  summary?: ReactNode
  icon?: IconName
  /** What went in. Objects are laid out and coloured. Take secrets out first. */
  args?: unknown
  /** What came back. */
  result?: unknown
  /** What went wrong. Opens the card when it fails. */
  error?: string
  /** When it began, in milliseconds. */
  since?: number
  /** How long it took, in milliseconds. Otherwise it is measured here. */
  took?: number
  defaultOpen?: boolean
  onRetry?: () => void
}

/** Keys, words and numbers in their own colours. */
function Data({ value }: { value: unknown }) {
  let v = value
  if (typeof v === 'string') { try { v = JSON.parse(v) } catch { return <>{value as string}</> } }
  const text = JSON.stringify(v, null, 2) ?? String(v)
  return <>{text.split(/("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/).map((s, i, all) => (i % 2 ? <span key={i} data-kind={s[0] !== '"' ? 'value' : /^\s*:/.test(all[i + 1]) ? 'key' : 'text'}>{s}</span> : s))}</>
}

function Block({ title, value }: { title: string; value: unknown }) {
  const pre = useRef<HTMLPreElement>(null), [copied, setCopied] = useState(false), [all, setAll] = useState(false), [long, setLong] = useState(false)
  useEffect(() => { const el = pre.current!, look = () => setLong(el.scrollHeight > 184); look(); const w = new ResizeObserver(look); w.observe(el); return () => w.disconnect() }, [value])
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1400); return () => clearTimeout(t) }, [copied])
  const copy = () => navigator.clipboard?.writeText(typeof value === 'string' ? value : JSON.stringify(value, null, 2)).then(() => setCopied(true), () => {})
  return (
    <div className="px-call-block">
      <div><span>{title}</span><button type="button" className="px-icon-btn" aria-label={copied ? 'Copied' : `Copy ${title.toLowerCase()}`} data-good={copied || undefined} onClick={copy}><Icon key={String(copied)} name={copied ? 'check' : 'copy'} scale={1} /></button></div>
      <pre ref={pre} data-long={(long && !all) || undefined}><code><Data value={value} /></code></pre>
      {long && <button type="button" className="px-call-more" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : 'Show all'}</button>}
    </div>
  )
}

const Dots = () => <span className="px-dots" aria-hidden><i /><i /><i /></span>

/** One line for each thing an agent did. Open it for what went in and what came back. */
export function ToolCall({ name, status, summary, icon = 'hammer', args, result, error, since, took, defaultOpen = false, onRetry }: ToolCallProps) {
  const id = useId(), ms = useClock(status === 'running', since)
  const [byHand, setByHand] = useState<boolean | null>(null)
  // A failure opens it and the next run closes it, unless someone has already chosen.
  const open = byHand ?? (defaultOpen || status === 'failed'), time = status !== 'running' && took !== undefined ? took : ms
  return (
    <div className="px-call" data-status={status}>
      <button type="button" className="px-call-top" aria-expanded={open} aria-controls={id} onClick={() => setByHand(!open)}>
        <Icon name={icon} /><code>{name}</code>{summary && <span className="px-call-say">{summary}</span>}
        <span className="px-call-state" key={status}>{status === 'running' ? <Dots /> : <Icon name={status === 'done' ? 'check' : 'warning'} scale={1} />}{status === 'failed' ? 'Failed' : time !== null && <time>{clock(time)}</time>}</span>
        <Icon name="down" scale={1} className="px-call-turn" move={false} />
      </button>
      <div className="px-fold" id={id} data-open={open || undefined} inert={!open}><div><div className="px-call-body">
        {args !== undefined && <Block title="Went in" value={args} />}
        {status === 'failed' ? <div className="px-call-error"><p>{error ?? 'It did not work.'}</p>{onRetry && <button type="button" onClick={onRetry}><Icon name="refresh" scale={1} />Try again</button>}</div>
          : result !== undefined ? <Block title="Came back" value={result} /> : status === 'running' && <p className="px-call-wait">Waiting for an answer</p>}
      </div></div></div>
      <span role="status" className="px-hidden">{`${name} ${status === 'running' ? 'running' : status === 'done' ? 'finished' : `failed: ${error ?? ''}`}`}</span>
    </div>
  )
}

export type ToolCallsProps = { calls: (ToolCallProps & { id: string })[]; /** Shown when all of them have finished. */ label?: string; defaultOpen?: boolean }

/** Sums up the calls of one answer, so they never bury it. */
export function ToolCalls({ calls, label, defaultOpen = false }: ToolCallsProps) {
  const id = useId(), [open, setOpen] = useState(defaultOpen)
  const busy = calls.some((c) => c.status === 'running'), failed = calls.filter((c) => c.status === 'failed').length, ms = useClock(busy)
  const sum = calls.every((c) => c.took !== undefined) ? calls.reduce((n, c) => n + c.took!, 0) : ms
  const says = busy ? 'Using tools' : label ?? `Used ${calls.length} ${calls.length === 1 ? 'tool' : 'tools'}`
  return (
    <div className="px-calls">
      <button type="button" className="px-calls-top" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className="px-calls-icons" aria-hidden>{calls.slice(-4).map((c) => <span key={c.id}><Icon name={c.icon ?? 'hammer'} scale={1} /></span>)}</span>
        <span className="px-calls-say" data-live={busy || undefined}>{says}</span>{sum !== null && <time>{clock(sum)}</time>}{failed > 0 && !busy && <b>{failed} failed</b>}
        <Icon name="down" scale={1} className="px-call-turn" move={false} />
      </button>
      <div className="px-fold" id={id} data-open={open || undefined} inert={!open}><div><div className="px-calls-list">{calls.map(({ id: key, ...c }) => <ToolCall key={key} {...c} />)}</div></div></div>
      <span role="status" className="px-hidden">{says}</span>
    </div>
  )
}
