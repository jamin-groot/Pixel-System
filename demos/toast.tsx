'use client'
import { useState } from 'react'
import { Button, Toast } from '@/components/pixel'

export default function Demo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button tone="paper" onClick={() => setOpen(true)}>Send letter</Button>
      <Toast open={open} onClose={() => setOpen(false)}>Your letter is on its way.</Toast>
    </>
  )
}
