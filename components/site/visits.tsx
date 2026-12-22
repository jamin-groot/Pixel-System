/** Counts visits with Vercel Web Analytics, without cookies. Only on Vercel, and only on pages that include this: the preview frames do not. */
export function Visits() {
  if (!process.env.VERCEL) return null
  return <script defer src="/_vercel/insights/script.js" />
}
