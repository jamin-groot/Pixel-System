import { docs, markdown } from '@/lib/docs'
import { demoSource } from '@/lib/source'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => docs.map((d) => ({ file: `${d.slug}.md` }))

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const doc = docs.find((d) => `${d.slug}.md` === file)!
  return new Response(markdown(doc, demoSource), { headers: { 'content-type': 'text/markdown; charset=utf-8' } })
}
