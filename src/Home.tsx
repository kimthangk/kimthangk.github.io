import { A, Nav, Socials, papers } from './shared'

export default function Home() {
  return (
    <main className="page">
      <Nav page="home" />

      <header className="intro hero">
        <img className="photo" src="/img/portrait.webp" alt="Kim Angkasirisan" width="800" height="782" />
        <h1>Thanakorn (Kim) Angkasirisan</h1>
        <p>
          I'm an interdisciplinary researcher and the co-founder of <A href="https://lewell.app">LeWell</A>
        </p>
        <Socials />
      </header>

      <section>
        <h2>LeWell</h2>
        <a href="https://lewell.app" target="_blank" rel="noopener noreferrer" className="card-link">
          <img className="card" src="/img/lewell-card.webp" alt="LeWell: living well is a skill. Get better at what matters to you" loading="lazy" width="1200" height="630" />
        </a>
        <p className="more"><A href="https://lewell.app">Visit website</A> · <A href="https://apps.apple.com/app/lewell-learn-to-live-well/id6767083408">App Store</A> · <A href="https://play.google.com/store/apps/details?id=app.lewell.client">Google Play</A></p>
      </section>

      <section>
        <h2>Papers</h2>
        <ul className="list">
          {papers.map((p) => (
            <li key={p.title}>
              {p.href ? <A href={p.href}>{p.title}</A> : p.title}
              <span className="meta">{p.venue}, {p.year}</span>
            </li>
          ))}
        </ul>
      </section>

    </main>
  )
}
