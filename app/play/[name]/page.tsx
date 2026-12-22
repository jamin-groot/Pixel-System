import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Player } from '@/components/site/player'
import { demos } from '@/demos'

// One demo on its own, for the frames the docs show previews in.
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(demos).map((name) => ({ name }))
export const metadata: Metadata = { title: 'Preview', robots: { index: false } }

export default async function PlayPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  return demos[name] ? <Player name={name} /> : notFound()
}
