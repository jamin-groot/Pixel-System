import type { ReactNode } from 'react'
import { Visits } from '@/components/site/visits'
import { Footer, Header, Nav, WhatsNew } from '@/components/site/chrome'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <div className="shell"><aside className="side"><Nav /><WhatsNew /></aside>{children}</div>
      <Footer />
      <Visits />
    </div>
  )
}
