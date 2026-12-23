import { A, Socials, papers } from './shared'
import Backdrop from './backdrop/Backdrop'

const funFacts = [
  'I went to formal dinners at 22 Oxford colleges, then won a Cambridge knowledge quiz for Thai freshers. Then I withdrew from Cambridge',
  'I’ve studied on three continents so far: at Chulalongkorn in Asia, Queensland in Australia, and UCL and Oxford in Europe',
  'My Instagram gained over 100,000 followers in 40 days',
]

export default function Home() {
  return (
    <div className="home">
    <div className="backdrop-fixed"><Backdrop /></div>
    <header className="hero">
      <div className="hero-card glass intro">
        <img className="photo" src="/img/portrait.webp" alt="Kim Angkasirisan" width="800" height="782" />
        <h1>Thanakorn (Kim) Angkasirisan</h1>
        <p>
          <span className="nowrap">Co&#8209;Founder &amp; CEO of <A href="https://lewell.app">LeWell</A></span>
          <br />
          Interdisciplinary Researcher
        </p>
        <Socials />
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </header>

    <main className="home-cards">
      <section className="glass" id="about">
        <h2>About me</h2>
        <p>I study what helps people live well, and build technology that helps them do it</p>
        <p>My research spans psychology, population health, ethics and AI. At LeWell, I turn that kind of evidence into an app people can use every day</p>
      </section>

      <section className="glass" id="startup">
        <div className="org-head">
          <img src="/badges/lewell-icon.webp" alt="" width="48" height="48" />
          <strong><A href="https://lewell.app">LeWell</A></strong>
        </div>
        <a href="https://lewell.app" target="_blank" rel="noopener noreferrer" className="card-link">
          <img className="card" src="/img/lewell-card-iphone-v2.webp" alt="LeWell: Get better at what matters to you, with the app’s Joy journey on an iPhone" loading="lazy" width="1200" height="630" />
        </a>
        <div className="app-badges">
          <a href="https://apps.apple.com/app/lewell-learn-to-live-well/id6767083408" target="_blank" rel="noopener noreferrer" className="site-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" /></svg>
            Get on iOS
          </a>
          <a href="https://play.google.com/store/apps/details?id=app.lewell.client" target="_blank" rel="noopener noreferrer" className="site-btn">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" /></svg>
            Get on Android
          </a>
        </div>
      </section>

      <section className="glass">
        <h2>Research</h2>
        <ul className="list">
          {papers.map((p) => (
            <li key={p.title}>
              {p.href ? <A href={p.href}>{p.title}</A> : p.title}
              <span className="meta">{p.venue}, {p.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="glass">
        <h2>Fun facts</h2>
        <ul className="fun-facts">
          {funFacts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </section>

    </main>
    </div>
  )
}
