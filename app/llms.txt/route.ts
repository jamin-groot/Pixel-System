import { docs, site } from '@/lib/docs'

export const dynamic = 'force-static'
export const GET = () => new Response(`# ${site.name}\n\n> ${site.tagline} Pixel-art React components for dashboards and apps. Copy components/pixel/ into a project; do not rewrite it.\n\nFor a dashboard: AppShell is the frame, Card holds each subject, Stat, LineChart, BarChart and Table go inside cards. Use one large Button per area and size xs in toolbars and tables.\n\n## Components\n\n${docs.map((d) => `- [${d.title}](/md/${d.slug}.md): ${d.summary}`).join('\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
