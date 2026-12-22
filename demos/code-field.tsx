'use client'
import { useState } from 'react'
import { CodeField } from '@/components/pixel'

export default function Demo() {
  const [code, setCode] = useState('')
  const [state, setState] = useState<'wrong' | 'right'>()
  return (
    <CodeField label="Code from your message" value={code} onValueChange={(c) => { setCode(c); setState(undefined) }}
      onComplete={(c) => setState(c === '128256' ? 'right' : 'wrong')} done={state === 'right'}
      error={state === 'wrong' && 'That is not the code. Try 128256.'} hint={state === 'right' ? 'Welcome back.' : 'Six numbers. Try 128256.'} />
  )
}
