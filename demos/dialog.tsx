'use client'
import { useState } from 'react'
import { Button, Dialog } from '@/components/pixel'

export default function Demo() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button tone="paper" onClick={() => setOpen(true)}>Cancel order</Button>
      <Dialog open={open} onClose={close} title="Cancel order 1048?"
        actions={<><Button tone="paper" size="sm" onClick={close}>Keep it</Button><Button tone="red" size="sm" onClick={close}>Cancel order</Button></>}>
        <p>Ines Vale gets a refund of £24.50. This cannot be undone.</p>
      </Dialog>
    </>
  )
}
