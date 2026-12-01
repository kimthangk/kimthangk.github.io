import type { ReactNode } from 'react'
import { A, Footer } from './shared'
import Backdrop from './backdrop/Backdrop'

type Shot = { src: string; alt: string; kind: 'phone' | 'tile' | 'wide' | 'reel' | 'short' | 'journey'; w: number; h: number; href?: string; video?: boolean; poster?: string; sound?: boolean }

type Project = {
  id: string
  title: string
  kind: ReactNode
  summary: ReactNode
  shots?: Shot[]
  role: ReactNode
  novel: ReactNode
  outcome: ReactNode
  links?: { label: string; href: string }[]
  captions?: Captions
  cover?: { src: string; alt: string; href: string }
  note?: string
  profile?: string
  firstPage?: { src: string; href: string; w: number; h: number }
  appLinks?: { label: string; href: string }[]
  contentLinks?: { label: string; href: string }[]
}

type Captions = { phone?: string; tile?: string; journey?: string }

type Group = { id: string; name: string; projects: Project[] }

const groups: Group[] = [
  {
    id: 'product',
    name: 'Product',
    projects: [
      {
        id: 'lewell',
        title: 'LeWell',
        kind: 'App, 2026 – now',
        summary: 'A development system for building the capabilities of a healthy life. It makes learning and doing what’s good for you easier and more fun, through journeys of short lessons, review and guided practice across 20 areas of mental and physical well-being, with Lewy, our mascot, along the way',
        shots: [
          { src: '/video/app-demo.webm', alt: 'A walk-through of the LeWell app', kind: 'phone', w: 390, h: 844, video: true, poster: '/img/app-demo-poster.webp' },
          { src: '/img/journey-sleep.webp', alt: 'The Sleep journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/journey-joy.webp', alt: 'The Joy journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/journey-energy.webp', alt: 'The Metabolism journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/journey-stress.webp', alt: 'The Calm journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/journey-habits.webp', alt: 'The Habits journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/journey-clarity.webp', alt: 'The Reframing journey', kind: 'journey', w: 420, h: 909 },
          { src: '/img/screen-lesson.webp', alt: 'A lesson that explains the body’s master clock', kind: 'journey', w: 420, h: 909 },
          { src: '/img/screen-review.webp', alt: 'A review question on movement after meals', kind: 'journey', w: 420, h: 909 },
          { src: '/img/screen-practice.webp', alt: 'A practice: one thing that went well today', kind: 'journey', w: 420, h: 909 },
          { src: '/img/cov-sleep-coffee.webp', alt: 'Carousel: coffee doesn’t affect my sleep', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-calm-list.webp', alt: 'Carousel: 1am, replaying tomorrow’s to-do list', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-energy-hangry.webp', alt: 'Carousel: I snapped at a friend at 4pm', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-joy-funny.webp', alt: 'Carousel: 3 funny things before bed', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-gut-ferment.webp', alt: 'Carousel: one fermented food a day', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-strength-grip.webp', alt: 'Carousel: muscle is just for looks, right?', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-connection-call.webp', alt: 'Carousel: 800 followers, no one to call', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-mobility-warmup.webp', alt: 'Carousel: stretching stops injuries, right?', kind: 'tile', w: 360, h: 450 },
          { src: '/img/cov-reframing-spotlight.webp', alt: 'Carousel: everyone noticed my mistake', kind: 'tile', w: 360, h: 450 },
          { src: '/video/lewy-calm-v2.mp4', alt: 'Lewy short: awake in the hospital chair before Dad’s surgery', kind: 'short', w: 540, h: 960, video: true, poster: '/img/lewy-calm-v2-poster.webp' },
          { src: '/video/lewy-metabolism-v2.mp4', alt: 'Lewy short: your partner snaps at 4 p.m. every day', kind: 'short', w: 540, h: 960, video: true, poster: '/img/lewy-metabolism-v2-poster.webp' },
        ],
        role: 'Co-founder and CEO. Concept, research, product and UX design, building the app for iOS and Android, and the distribution system that brings people to it',
        novel: 'Designed around the experience of changing a habit. Each topic moves from understanding to doing: Discover explains the science in plain words, Review checks it, Try it turns it into practice. Journeys, stars and a mascot make it feel like play rather than homework, and every lesson is drawn from peer-reviewed evidence across psychology, neuroscience, physiology, nutrition and exercise science',
        outcome: (
          <ul className="facts">
            <li>1,000+ people learning and practicing the skills of living well (November 2026)</li>
            <li>Rated 4.8 out of 5 by learners on Google Play</li>
            <li>The same useful science reaching people on social media</li>
          </ul>
        ),
        note: 'Supported by the Claude for Startups program and an ElevenLabs Startup Grant',
        cover: { src: '/img/lewell-card.webp', alt: 'LeWell: living well is a skill. Get better at what matters to you', href: 'https://lewell.app' },
        captions: {
          journey: 'The app in use, next to six of its journeys (sleep, joy, metabolism, calm, habits and reframing) and the lesson, review and practice inside a topic',
          phone: 'The app in use: a journey, then a lesson that explains the science, a review question and a practice',
          tile: 'The distribution system I built: Lewy-led carousels and short videos that bring the same evidence to people where they scroll, every claim checked against peer-reviewed research',
        },
        appLinks: [
          { label: 'lewell.app', href: 'https://lewell.app' },
          { label: 'App Store', href: 'https://apps.apple.com/app/lewell-learn-to-live-well/id6767083408' },
          { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=app.lewell.client' },
        ],
        contentLinks: [
          { label: 'TikTok', href: 'https://www.tiktok.com/@lewellapp' },
          { label: 'Instagram', href: 'https://www.instagram.com/lewell.app/' },
          { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61582153289441' },
          { label: 'Threads', href: 'https://www.threads.com/@lewell.app' },
          { label: 'YouTube', href: 'https://www.youtube.com/@LeWellApp' },
          { label: 'X', href: 'https://x.com/LWell72169' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/company/lewellapp/' },
        ],
      },
    ],
  },
  {
    id: 'research',
    name: 'Research',
    projects: [
      {
        id: 'mike',
        title: 'MIKE: mechanistic interpretability and knowledge editing in LLMs',
        kind: 'AI research, Algoverse, 2026',
        firstPage: { src: '/img/paper-mike.webp', href: 'https://doi.org/10.1016/j.ipm.2026.105292', w: 600, h: 874 },
        summary: 'A method for updating facts inside a large language model, edit after edit, without the model breaking down, with an analysis of how edited models use new facts in multi-hop questions',
        role: 'Ran the mechanistic interpretability analysis of post-edit multi-hop reasoning, as one of a six-member team',
        novel: 'Recomputing the editing target layer by layer kept models coherent across 1,479 sequential edits where the standard method collapsed. Mechanistic interpretability methods then traced where edited facts surface inside the model',
        outcome: <>Published in <i>Information Processing &amp; Management</i> (2027)</>,
        links: [{ label: 'Paper', href: 'https://doi.org/10.1016/j.ipm.2026.105292' }],
      },
      {
        id: 'emotion',
        title: 'Naturalistic emotion data and deep learning',
        kind: 'Theory paper, Oxford, 2024',
        firstPage: { src: '/img/paper-psychres.webp', href: 'https://doi.org/10.1007/s00426-024-02068-y', w: 600, h: 797 },
        summary: 'An argument that naturalistic, multimodal emotion data analyzed with deep learning can advance the theoretical understanding of emotion',
        role: 'Sole author',
        novel: 'Connects machine learning and real-world emotion data to emotion theory, a question at the meeting point of psychology and affective computing',
        outcome: <>Published in <i>Psychological Research</i> (2025)</>,
        links: [{ label: 'Paper', href: 'https://doi.org/10.1007/s00426-024-02068-y' }],
      },
      {
        id: 'arts',
        title: 'Arts, activity and well-being in later life',
        kind: 'Population health research, UCL, 2022 – 2023',
        summary: 'A longitudinal analysis of a large cohort study on how arts engagement and physical activity relate to well-being in adults over 50, with Daisy Fancourt’s group',
        role: 'Led the analysis: conceptualization, data cleaning, analysis in Stata and manuscript. Also co-created a database of population studies on arts and health',
        novel: 'Looks at arts engagement and physical activity together over time. The database was the first global map of population studies on arts and health',
        outcome: 'Presented at the 2023 Health Challenge Thailand Conference; researchers used the database to establish arts-health associations across countries',
      },
      {
        id: 'giving',
        title: 'Compassion and effective giving',
        kind: 'Psychology research, Oxford, 2023 – 2024',
        summary: 'How compassion and impartial beneficence shape how much people donate and how effectively, studied in the Experimental Philosophical Bioethics lab with Brian Earp',
        role: 'Led the study: research question, experimental design, preregistration, online data collection (Qualtrics, Prolific), analysis in R and write-up',
        novel: 'Brings moral philosophy’s distinction between feeling for others and caring about everyone equally into a behavioral experiment on charitable giving',
        outcome: 'MSc thesis; manuscript in preparation',
      },
    ],
  },
  {
    id: 'communication',
    name: 'Communication',
    projects: [
      {
        id: 'instagram',
        title: 'Creating evidence-based content on living well',
        kind: <>Science communication, <A href="https://www.instagram.com/kimthangk/">@kimthangk</A></>,
        summary: 'Talking videos on building a healthy, happy and meaningful life',
        role: 'Creator: ideas, scripts, filming and editing, increasingly with AI agents in the edit',
        novel: 'Turns research from psychology, neuroscience, physiology, nutrition and exercise science into short videos people watch casually on their phone and come away with something useful',
        outcome: (
          <ul className="facts">
            <li>Influencing millions of viewers with practical, evidence-based ways to live well</li>
            <li>100K+ followers gained in 40 days</li>
          </ul>
        ),
        profile: 'https://www.instagram.com/kimthangk/',
      },
    ],
  },
]

const openSource = [
  { name: 'openreply', href: 'https://github.com/diwennee/openreply', text: 'contributed two-link DM buttons, a follow-gate and keyword-matched replies to an open-source comment-to-DM tool (3.5K+ stars)' },
  { name: 'buildwithclaude', href: 'https://github.com/davepoon/buildwithclaude', text: 'contributed an animated desktop theme to a hub of Claude Code extensions (3.8K+ stars)' },
  { name: 'lil-agents-windows', href: 'https://github.com/kimthangk/lil-agents-windows', text: 'tiny AI companions that walk above the Windows taskbar' },
]

function AppBadges() {
  return (
    <div className="app-badges">
      <a href="https://lewell.app" target="_blank" rel="noopener noreferrer" className="site-btn">
        <img src="/badges/lewell-icon.webp" alt="" width="22" height="22" />
        Website
      </a>
      <a href="https://apps.apple.com/app/lewell-learn-to-live-well/id6767083408" target="_blank" rel="noopener noreferrer" className="site-btn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" /></svg>
        Get on iOS
      </a>
      <a href="https://play.google.com/store/apps/details?id=app.lewell.client" target="_blank" rel="noopener noreferrer" className="site-btn">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" /></svg>
        Get on Android
      </a>
    </div>
  )
}

function LinkRow({ links }: { links?: { label: string; href: string }[] }) {
  if (!links?.length) return null
  return (
    <p className="case-links">
      {links.map((l, i) => <span key={l.href}>{i > 0 && ' · '}<A href={l.href}>{l.label}</A></span>)}
    </p>
  )
}

function Shots({ shots, captions, skipPhones, contentLinks }: { shots: Shot[]; captions?: Captions; skipPhones?: boolean; contentLinks?: { label: string; href: string }[] }) {
  const phones = skipPhones ? [] : shots.filter((s) => s.kind === 'phone')
  const tiles = shots.filter((s) => s.kind === 'tile')
  const wide = shots.filter((s) => s.kind === 'wide')
  const reels = shots.filter((s) => s.kind === 'reel')
  const shorts = shots.filter((s) => s.kind === 'short')
  const journeys = skipPhones ? [] : shots.filter((s) => s.kind === 'journey')
  return (
    <div className="case-media">
      {phones.length > 0 && (
        <figure className="media-group">
          <div className={phones.length === 1 ? 'single-phone' : 'grid grid-4'}>
            {phones.map((s) =>
              s.video ? (
                <video key={s.src} className="phone" src={s.src} poster={s.poster} autoPlay muted loop playsInline aria-label={s.alt} width={s.w} height={s.h} />
              ) : (
                <img key={s.src} className="phone" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />
              ),
            )}
          </div>
          {captions?.phone && <figcaption>{captions.phone}</figcaption>}
        </figure>
      )}
      {journeys.length > 0 && (
        <figure className="media-group">
          <div className="grid grid-journeys">
            {journeys.map((s) => <img key={s.src} className="phone" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />)}
          </div>
          {captions?.journey && <figcaption>{captions.journey}</figcaption>}
        </figure>
      )}
      {(tiles.length > 0 || shorts.length > 0) && (
        <figure className="media-group">
          {shorts.length > 0 ? (
            <div className="content-row">
              {shorts.map((s) => (
                <video key={s.src} className="short" src={s.src} poster={s.poster} controls preload="none" playsInline aria-label={s.alt} width={s.w} height={s.h} />
              ))}
              <div className="nine nine-tiles">
                {tiles.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />)}
              </div>
            </div>
          ) : (
            <div className="grid grid-3">
              {tiles.map((s) => <img key={s.src} className="tile" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />)}
            </div>
          )}
          {wide.map((s) => <img key={s.src} className="wide" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />)}
          {captions?.tile && <figcaption>{captions.tile}</figcaption>}
          <LinkRow links={contentLinks} />
        </figure>
      )}
      {reels.length > 0 && (
        <div className="grid grid-3">
          {reels.map((s) => (
            <a key={s.src} href={s.href} target="_blank" rel="noopener noreferrer" className="reel-link" aria-label={`Watch: ${s.alt}`}>
              <img className="reel" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function Case({ p }: { p: Project }) {
  return (
    <article id={p.id} className="case glass">
      <h3 className="case-title">{p.title}</h3>
      <p className="case-kind">{p.kind}</p>
      <p className="case-summary">{p.summary}</p>
      {p.note && <p className="case-note">{p.note}</p>}
      {p.firstPage && (
        <a href={p.firstPage.href} target="_blank" rel="noopener noreferrer" className="paper-thumb" aria-label="Read the paper">
          <img src={p.firstPage.src} alt={`First page of ${p.title}`} loading="lazy" width={p.firstPage.w} height={p.firstPage.h} />
        </a>
      )}
      {p.cover && (
        <a href={p.cover.href} target="_blank" rel="noopener noreferrer" className="card-link cover-card">
          <img className="card" src={p.cover.src} alt={p.cover.alt} loading="lazy" width="1200" height="630" />
        </a>
      )}
      {p.cover && (() => {
        const rec = p.shots?.find((s) => s.kind === 'phone' && s.video)
        const nine = p.shots?.filter((s) => s.kind === 'journey') ?? []
        return (
          <figure className="media-group">
            <div className="app-row">
              {rec && <video className="phone" src={rec.src} poster={rec.poster} autoPlay muted loop playsInline aria-label={rec.alt} width={rec.w} height={rec.h} />}
              <div className="nine">
                {nine.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />)}
              </div>
            </div>
            {p.captions?.journey && <figcaption>{p.captions.journey}</figcaption>}
            {p.appLinks && <AppBadges />}
          </figure>
        )
      })()}
      {p.profile && (
        <a href={p.profile} target="_blank" rel="noopener noreferrer" className="ig-shot" aria-label="Open @kimthangk on Instagram">
          <img src="/img/ig-profile.webp" alt="The @kimthangk Instagram profile: 131K followers and a grid of reels with their view counts" loading="lazy" width="700" height="908" />
        </a>
      )}
      {p.shots && <Shots shots={p.shots} captions={p.captions} skipPhones={!!p.cover} contentLinks={p.contentLinks} />}
      <dl className="case-facts">
        <div><dt>Role</dt><dd>{p.role}</dd></div>
        <div><dt>What’s new</dt><dd>{p.novel}</dd></div>
        <div><dt>Outcome</dt><dd>{p.outcome}</dd></div>
      </dl>
      {p.links && (
        <p className="case-links">
          {p.links.map((l, i) => <span key={l.href}>{i > 0 && ' · '}<A href={l.href}>{l.label}</A></span>)}
        </p>
      )}
    </article>
  )
}

export default function Portfolio() {
  return (
    <div className="home pf-page">
      <div className="backdrop-fixed"><Backdrop /></div>
      <main className="home-cards pf-cards">
        <header className="glass cv-title">
          <a href="/" className="banner-name">Kim Angkasirisan</a>
          <h1>Portfolio</h1>
          <ul className="toc">
            {groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.name}</a></li>)}
            <li><a href="#open-source">Open source</a></li>
          </ul>
        </header>

        {groups.map((g) => (
          <section key={g.id} id={g.id} className="pf-group">
            <h2 className="pf-group-name">{g.name}</h2>
            {g.projects.map((p) => <Case key={p.id} p={p} />)}
          </section>
        ))}

        <section id="open-source" className="glass">
          <h2>Open source and side projects</h2>
          <p className="group-intro">Small things I build to learn, mostly with AI agents</p>
          <ul className="list">
            {openSource.map((p) => (
              <li key={p.name}>
                <A href={p.href}>{p.name}</A>
                <span className="meta">{p.text}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="glass cv-foot">
          <Footer />
        </section>
      </main>
    </div>
  )
}
