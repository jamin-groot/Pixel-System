'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { steps, usePixels } from './pixels'

export type VoiceProps = {
  /** From 0 to 1. Pass a function when it changes all the time: it is read for every frame without drawing the page again. */
  level?: number | (() => number)
  /** Pixels tall. */
  height?: number
  /** Raise it for quiet sources. */
  gain?: number
  tone?: 'rainbow' | 'accent'
  /** Describes it. Leave out when words beside it say that it is listening. */
  label?: string
}
const inks = { rainbow: ['--px-chart-1', '--px-chart-3', '--px-red-hi', '--px-gold', '--px-leaf-hi'], accent: ['--px-accent'] }

/** Columns of pixels that rise with a voice: low sounds in the middle, high ones at the sides. */
export function Voice({ level = 0, height = 48, gain = 1, tone = 'rainbow', label }: VoiceProps) {
  const now = useRef(0), flow = useRef(0)
  const ref = usePixels(4, true, ({ c, cols, rows, t, still, paint }) => {
    const heard = Math.min(1, (typeof level === 'function' ? level() : level) * gain), want = heard < .03 ? 0 : heard
    now.current = still ? want : now.current + (want - now.current) * (want > now.current ? .45 : .12) // quick to rise, slow to settle
    flow.current += now.current * .5
    const mid = (cols - 1) / 2, set = inks[tone]
    for (let x = 0; x < cols; x += 2) { // one lit, one empty
      const far = Math.abs(x - mid) / (mid + 1), band = .62 + .38 * Math.sin(t / (still ? Infinity : 260 - far * 150) + x * 1.7)
      const tall = Math.max(1, Math.round(((1 - far * far) * now.current * band + .035 * (1 - far) * (1 + Math.sin(t / 700 + x * .4))) * rows))
      c.fillStyle = paint(set[Math.floor((x + flow.current) / 6) % set.length])
      for (let up = 0; up < tall; up++) { c.globalAlpha = Math.max(.25, steps((1 - far * .8) * (1.15 - up / rows))); c.fillRect(x, rows - 1 - up, 1, 1) }
    }
  })
  return <canvas ref={ref} className="px-voice" style={{ height }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} />
}

export type Microphone = { state: 'off' | 'asking' | 'live' | 'refused'; /** Call it from a press. Browsers only allow it then. */ start: () => Promise<void>; stop: () => void; /** Give this to Voice. */ level: () => number }

/** How loud the microphone is. Nothing is recorded or sent. */
export function useMicrophone(): Microphone {
  const [state, setState] = useState<Microphone['state']>('off')
  const open = useRef<{ stream: MediaStream; sound: AudioContext; hear: AnalyserNode; wave: Uint8Array<ArrayBuffer> } | null>(null), asked = useRef(0)
  const close = useCallback(() => { asked.current++; open.current?.stream.getTracks().forEach((t) => t.stop()); void open.current?.sound.close(); open.current = null }, [])
  const stop = useCallback(() => { close(); setState('off') }, [close])
  const start = useCallback(async () => {
    close(); const mine = asked.current
    setState('asking')
    try {
      const sound = new AudioContext() // made at once, while the press still counts
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }).catch((e) => { void sound.close(); throw e })
      if (mine !== asked.current) { stream.getTracks().forEach((t) => t.stop()); void sound.close(); return }
      const hear = sound.createAnalyser(); hear.fftSize = 512; sound.createMediaStreamSource(stream).connect(hear); void sound.resume()
      open.current = { stream, sound, hear, wave: new Uint8Array(hear.fftSize) }
      stream.getTracks()[0].onended = stop
      setState('live')
    } catch { if (mine === asked.current) setState('refused') }
  }, [close, stop])
  const level = useCallback(() => {
    const o = open.current; if (!o) return 0
    o.hear.getByteTimeDomainData(o.wave)
    let sum = 0; for (const v of o.wave) sum += ((v - 128) / 128) ** 2
    return Math.min(1, Math.sqrt(sum / o.wave.length) * 3.2)
  }, [])
  useEffect(() => close, [close])
  return { state, start, stop, level }
}
