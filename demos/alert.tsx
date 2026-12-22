import { Alert } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 420 }}>
      <Alert title="New menu on Monday">Prices change at opening time.</Alert>
      <Alert tone="warning" title="The card reader is offline">Take cash until it reconnects.</Alert>
      <Alert tone="good" title="All orders are out" />
    </div>
  )
}
