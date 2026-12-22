import { Accordion, Card } from '@/components/pixel'

export default function Demo() {
  return (
    <Card title="Common questions">
      <Accordion items={[
        { title: 'When does an order close?', content: 'When it is marked as delivered, or after 24 hours.', open: true },
        { title: 'Can I change an order after sending it?', content: 'Yes, until the kitchen starts cooking. After that, cancel it and add a new one.' },
        { title: 'Who can give refunds?', content: 'Managers. Add one under Settings, Team.' },
      ]} />
    </Card>
  )
}
