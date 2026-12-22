import Link from 'next/link'
import { icons, Icon, Sprite, type SpriteName } from '@/components/pixel'
import { Footer, Header } from '@/components/site/chrome'
import { Code } from '@/components/site/demo'
import { Install } from '@/components/site/install'
import { FrameworkRow } from '@/components/site/marks'
import { PlayButton, Stage } from '@/components/site/stage'
import { Visits } from '@/components/site/visits'
import { Walk } from '@/components/site/walk'
import { docs, href, site } from '@/lib/docs'
import './home.css'

const facts: [SpriteName, string, string, string][] = [
  ['ghost', '0', 'packages to install', 'The components are files in your own project. React is all they need, and you can change every line.'],
  ['spark', String(Object.keys(icons).length), 'icons that move', 'Bells swing, gears turn and hearts beat. Most fill in when they’re active, and all of them rest if someone asks for less motion.'],
  ['sun', '4.5:1', 'contrast on every label', 'Light and dark each have their own colours. Real browser controls sit underneath, so keyboards and forms just work.'],
]
const sample = `import { Button, Card, Stat } from '@/components/pixel'

<Card title="Today">
  <Stat label="Orders" value="128" change={12} />
  <Button tone="gold" onClick={cook}>
    Start cooking
  </Button>
</Card>`

export default function Home() {
  return (
    <div className="site home">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <section className="band hero"><div className="frame">
          <h1>Quiet pages, <span>loud <em>pixels.</em></span></h1>
          <p>React components for dashboards and apps.</p>
          <Walk />
        </div></section>
        <section className="band show" aria-labelledby="show"><div className="frame">
          <h2 id="show">A whole app, from the same box</h2>
          <p>It plays by itself until you point at it or tap it. Then it&rsquo;s yours.</p>
          <div className="show-box step"><PlayButton name="the kitchen app" /><Stage name="screen" title="Kitchen app" wide /></div>
          <Link className="more" href="/example">Open a bigger one<Icon name="arrowRight" /></Link>
        </div></section>
        <section className="band words" aria-labelledby="words"><div className="frame">
          <h2 id="words"><b>{docs.length} components.</b> Enough for the login, the table with too many rows, and the chart someone will ask for on Friday.</h2>
          <ul>{docs.map((d) => <li key={d.slug}><Link href={href(d.slug)}>{d.title}</Link></li>)}<li><Link className="more" href="/docs">See them all<Icon name="arrowRight" /></Link></li></ul>
        </div></section>
        <section className="band" aria-label="Frameworks"><div className="frame"><FrameworkRow /></div></section>
        <section className="band facts" aria-labelledby="facts"><div className="frame">
          <h2 id="facts">Small where it counts</h2>
          <ul>{facts.map(([sprite, big, what, why]) => <li key={what}><Sprite name={sprite} scale={4} /><h3><b>{big}</b>{what}</h3><p>{why}</p></li>)}</ul>
        </div></section>
        <section className="band get" aria-labelledby="get"><div className="frame">
          <h2 id="get">{site.onNpm ? 'One command' : 'Copy it in'}, then it&rsquo;s yours</h2>
          {site.onNpm ? <p>It copies the files into <code>components/pixel</code>. Nothing to configure.</p> : <p>The files go into <code>components/pixel</code>. Soon one command will do it for you.</p>}
          <div className="get-in"><div><Install name="--all" /><p className="under-cmd">Working with an AI agent? <Link href="/docs/ai">Give it these docs</Link></p></div><Code name="today.tsx" code={sample} /></div>
        </div></section>
      </main>
      <Footer />
      <Visits />
    </div>
  )
}
