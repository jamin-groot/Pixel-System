'use client'
import { Button, Icon, Tooltip } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <Tooltip text="Print receipt"><Button size="sm" tone="paper" aria-label="Print receipt" icon={<Icon name="print" />} /></Tooltip>
      <Tooltip text="Download as a spreadsheet"><Button size="sm" tone="paper" aria-label="Download" icon={<Icon name="download" />} /></Tooltip>
      <Tooltip text="Goes to the kitchen straight away"><Button size="sm">Send order</Button></Tooltip>
    </div>
  )
}
