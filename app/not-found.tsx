import Link from 'next/link'
import { Sprite } from '@/components/pixel'

export default function NotFound() {
  return <main id="main" className="lost"><Sprite name="ghost" scale={8} /><h1>Nobody here</h1><p className="lead">This page does not exist, or it moved. <Link href="/">Go back to the start</Link>.</p></main>
}
