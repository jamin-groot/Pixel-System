'use client'
import { useEffect, useState } from 'react'
import { ToolCalls, type ToolCallProps } from '@/components/pixel'

type Call = ToolCallProps & { id: string }
const find: Call = { id: 'find', name: 'search_orders', icon: 'search', status: 'running', summary: 'Searching this week’s orders', args: { from: '2026-12-14', to: '2026-12-20', limit: 200 } }
const found: Call = { ...find, status: 'done', took: 1400, summary: 'Searched this week’s orders', result: { count: 128, best: 'Friday', change: 0.12 } }
const mail: Call = { id: 'mail', name: 'send_report', icon: 'mail', status: 'running', summary: 'Sending the report to Ada', args: { to: 'ada@burgerbay.com' } }

export default function Demo() {
  const [step, setStep] = useState(0) // 0 and 1 run, 2 failed, 3 tries again, 4 done
  useEffect(() => {
    if (step === 2 || step === 4) return
    const t = setTimeout(() => setStep(step + 1), 1500)
    return () => clearTimeout(t)
  }, [step])
  const calls: Call[] = [step ? found : find]
  if (step === 2) calls.push({ ...mail, status: 'failed', summary: 'Could not send the report', error: 'The mail server did not answer.', took: 1500, onRetry: () => setStep(3) })
  else if (step) calls.push(step === 4 ? { ...mail, status: 'done', took: 1500, summary: 'Sent the report to Ada', result: 'Delivered' } : mail)
  return <div style={{ width: '100%', minHeight: 300 }}><ToolCalls calls={calls} defaultOpen /></div>
}
