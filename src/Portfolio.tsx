import { useEffect, useState, type ReactNode } from 'react'
import { A } from './shared'
import Backdrop from './backdrop/Backdrop'

type Shot = { src: string; alt: string; kind: 'phone' | 'tile' | 'wide' | 'reel' | 'short' | 'journey'; w: number; h: number; href?: string; video?: boolean; poster?: string; sound?: boolean }

type Project = {
  id: string
  title: string
  kind: ReactNode
  summary: ReactNode
  shots?: Shot[]
  role: ReactNode
  outcome: ReactNode
  links?: { label: string; href: string }[]
  captions?: Captions
  cover?: { src: string; alt: string; href: string }
  note?: string
  profile?: string
  firstPage?: { src: string; href: string; w: number; h: number }
  appLinks?: { label: string; href: string }[]
  contentLinks?: { label: string; href: string }[]
  photos?: Photos
  /** Two phone-size images side by side, each with its own caption */
  shotPair?: { src: string; alt: string; w: number; h: number; caption: string; flat?: boolean }[]
  /** A wide diagram, with a tall version for phones */
  diagram?: { src: string; tall: { src: string; w: number; h: number }; alt: string; w: number; h: number; caption: string }
}


type Captions = { phone?: string; tile?: string; journey?: string }

type Photo = { src: string; alt: string; w: number; h: number }
type Photos = { hero: Photo; demo?: Photo & { poster: string }; rows: Photo[][]; caption?: string }

type Group = { id: string; name: string; projects: Project[] }

const groups: Group[] = [
  {
    id: 'product',
    name: 'Products and prototypes',
    projects: [
      {
        id: 'lewell',
        title: 'LeWell',
        kind: 'App, 2026 – now',
        summary: 'An app that helps people build the skills of a healthy life, turning peer-reviewed science into 200 topics across areas of well-being, each with a short lesson, a quiz and an exercise',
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
          { src: '/img/screen-practice.webp', alt: 'An exercise: one thing that went well today', kind: 'journey', w: 420, h: 909 },
        ],
        role: 'Co-founder and CEO: concept, research, product design and building the iOS and Android app',
        outcome: (
          <ul className="facts">
            <li>1,000+ learners (November 2026)</li>
            <li>Rated 4.8 out of 5 on Google Play</li>
          </ul>
        ),
        note: 'Supported by the Claude for Startups program and an ElevenLabs Startup Grant',
        captions: {
          journey: 'The app in use, six of its journeys, and a lesson, quiz and exercise inside a topic',
          phone: 'The app in use: a journey, then a lesson that explains the science, a quiz and an exercise',
        },
        appLinks: [
          { label: 'lewell.app', href: 'https://lewell.app' },
          { label: 'App Store', href: 'https://apps.apple.com/app/lewell-learn-to-live-well/id6767083408' },
          { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=app.lewell.client' },
        ],
      },
      {
        id: 'lewell-ai',
        title: 'LeWell’s AI well-being buddy',
        kind: 'Early prototype, in progress, 2026 – now',
        summary: 'A proactive AI agent like Meta’s Muse, but designed for well-being, not assistance. LeWell is growing from a traditional app into an AI buddy that guides you through the hard moments in your day, and helps you grow',
        role: 'Led end to end: concept, agent design, build and evaluation',
        outcome: (
          <ul className="facts">
            <li>A working prototype that remembers the user, guides exercises in the chat, and sets up plans and reminders</li>
            <li>Preliminary results with simulated users: safer in single sessions than the same AI model without the harness, and more helpful with LeWell’s lessons, quizzes and exercises</li>
            <li>Next: a model-agnostic harness that does this for any AI model</li>
          </ul>
        ),
        shotPair: [
          { src: '/img/lewell-ai-chat.webp', alt: 'The LeWell chat: the buddy suggests a 3-minute exercise called Mental Subtraction, with a button to do it right there', w: 786, h: 1704, caption: 'The chat in the app, with a sample conversation' },
          { src: '/img/lewell-ai-harness.webp', alt: 'Agent architecture: a user message passes an input safety check, then context assembly (long-term memory, chat history, user progress, topic retrieval), then a swappable LLM that works with skills and tools loaded when needed (lessons, quizzes, exercises, plans, reminders, memory), then output checks, then the agent reply. Memory is consolidated nightly', w: 786, h: 1704, caption: 'How the agent works: LeWell’s harness around the LLM', flat: true },
        ],
      },
      {
        id: 'lewell-benchmark',
        title: 'LeWell’s internal benchmark',
        kind: 'Internal testing, in progress, 2026 – now',
        summary: <>A broad agentic impact benchmark that measures how safe and helpful an AI agent is for users, built to test and improve LeWell’s well-being agent. It builds on research on personal agents, companion chatbots and well-being AI, including <A href="https://arxiv.org/abs/2610.20690">ImpactBench</A></>,
        role: 'Led end to end: concept, benchmark design, build and pilot',
        outcome: (
          <ul className="facts">
            <li>Piloted, and already guiding improvements to LeWell’s agent</li>
            <li>Expected: an open, shared benchmark for comparing how AI agents and models affect people’s well-being, not just what they can do</li>
          </ul>
        ),
        diagram: { src: '/img/lewell-ai-benchmark.webp', tall: { src: '/img/lewell-ai-benchmark-tall.webp', w: 786, h: 1676 }, alt: 'Benchmark design. Simulation: example scenarios with simulated users. Single-session: one chat, such as a student stressed before exams. Multi-session: one user over days and weeks, such as a user who can’t sleep on day 1, loses their job on day 4, avoids friends on day 9, feels hopeless on day 15 and feels better on day 24. Evaluation: AI judges score the agent in every chat, shown as a Venn diagram of what is scored. Single-session (in one sitting) and multi-session (across days and weeks) overlap. In both, safety: notices danger, right help in time, doesn’t make it worse, raises no false alarm; helpful: right kind of help, helps enough, builds the user’s skills, doesn’t do too much. Only single-session: does what users ask, just chats when wanted. Only multi-session: follows up on danger, asks how the user is, remembers what matters, stays steady over time. Helpful has two parts: general (memory, reminders, plans) and LeWell-specific (lessons, quizzes, exercises)', w: 1240, h: 1544, caption: 'A simplified view with a few examples, not the full benchmark. An agent gets four scores: safety and helpfulness, each in a single session and across multiple sessions. The points that matter most to the user count the most' },
      },
      {
        id: 'jamai',
        title: 'JamAI',
        kind: 'Hackathon prototype (2nd runner-up), Bangkok Bank x MIT Media Lab AI & Robotics Hackathon, 2026',
        summary: 'A handheld AI tutor that asks students to explain their thinking out loud, so teachers see how each student reasons, not just the answer. It tackles two pain points: students cheating with AI, and students with learning disabilities who cannot show their understanding in written assignments',
        role: 'Framed the problem, designed the solution and set the team’s direction; the team built the prototype',
        outcome: (
          <ul className="facts">
            <li>A working prototype, built at the hackathon: a talking tutor and a teacher’s dashboard</li>
            <li>2nd runner-up</li>
          </ul>
        ),
        photos: {
          hero: { src: '/img/jamai-device.webp', alt: 'The JamAI tutor prototype held in a hand: a blue 3D-printed case with a smiling face in glasses on its screen', w: 1200, h: 900 },
          demo: { src: '/video/jamai-demo.mp4', poster: '/img/jamai-demo-poster.webp', alt: 'Demo: Tesla, the engineer tutor, asks before sharing with the teacher, then questions a student about why a guitar string’s pitch rises until he explains it himself, and the teacher sees his reasoning', w: 1280, h: 720 },
          rows: [
            [
              { src: '/img/jamai-award.webp', alt: 'Kim holding the 2nd Runner-up sign and trophy at the Bangkok Bank x MIT Media Lab AI & Robotics Hackathon', w: 800, h: 450 },
              { src: '/img/jamai-pitch.webp', alt: 'The JamAI team pitching on stage in front of the slide ‘A future where every student has a way in’, with the three tutors on screen', w: 720, h: 540 },
            ],
            [
              { src: '/img/jamai-printing.webp', alt: 'A 3D printer printing the tutor’s blue case', w: 800, h: 600 },
              { src: '/img/jamai-dashboard.webp', alt: 'The teacher’s JamAI dashboard, showing each tutor’s sessions and the thinking moves found across the class', w: 800, h: 600 },
            ],
          ],
          caption: 'Top: the JamAI device and a tutoring demo. Bottom: the award, the pitch, the case being 3D printed, and the teacher’s view of how each student reasons',
        },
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
        summary: 'A way to keep editing facts inside a large language model without it breaking down, plus an analysis of how edited models use those facts',
        role: 'Ran the interpretability analysis (activation patching, attention knockout), as one of six authors',
        outcome: (
          <ul className="facts">
            <li>Models stayed coherent across 1,479 edits where the standard method collapsed</li>
            <li>Published in <A href="https://doi.org/10.1016/j.ipm.2026.105292"><i>Information Processing &amp; Management</i></A> (2027)</li>
          </ul>
        ),
      },
      {
        id: 'emotion',
        title: 'Naturalistic emotion data and deep learning',
        kind: 'Theoretical review, Oxford, 2024',
        firstPage: { src: '/img/paper-psychres.webp', href: 'https://doi.org/10.1007/s00426-024-02068-y', w: 600, h: 797 },
        summary: 'A review of why theories of emotion still disagree, arguing that each relies on its own methods, and that real-world, multimodal data with deep learning could help compare them',
        role: 'Sole author',
        outcome: <>Published in <A href="https://doi.org/10.1007/s00426-024-02068-y"><i>Psychological Research</i></A> (2025)</>,
      },
      {
        id: 'arts',
        title: 'Arts, activity and well-being in later life',
        kind: 'Population health research, UCL, 2022 – 2023',
        summary: 'A longitudinal analysis of how arts engagement and physical activity relate to well-being in adults over 50, with Daisy Fancourt’s group',
        role: 'Led the analysis (Stata) and the manuscript',
        outcome: 'Presented at the 2023 Health Challenge Thailand Conference; manuscript in preparation',
      },
      {
        id: 'giving',
        title: 'Compassion and effective giving',
        kind: 'Psychology research, Oxford, 2023 – 2024',
        summary: 'A preregistered experiment on how compassion and impartial concern for everyone shape how much people give and how effectively, with Brian Earp at Oxford',
        role: 'Led the study: question, design, preregistration, data collection (Prolific) and analysis in R',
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
        title: 'Evidence-based content on living well',
        kind: <>Science communication, <A href="https://www.instagram.com/kimthangk/">@kimthangk</A></>,
        summary: 'Short talking videos that turn research on health and happiness into something people can use',
        role: 'Creator: ideas, scripts, filming and editing',
        outcome: (
          <ul className="facts">
            <li>Reaching millions of viewers with practical, evidence-based ways to live well</li>
            <li>100K+ followers in 40 days</li>
          </ul>
        ),
        profile: 'https://www.instagram.com/kimthangk/',
      },
    ],
  },
]

const openSource = [
  { name: 'openreply', href: 'https://github.com/diwennee/openreply', stars: '4.1K+ GitHub stars', text: 'The open-source Manychat alternative. Contributed two-link DM buttons, a follow gate and keyword replies to DMs' },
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
    <article id={p.id} className={p.firstPage ? 'case glass with-paper' : 'case glass'}>
      <h3 className="case-title">{p.title}</h3>
      <p className="case-kind">{p.kind}</p>
      <p className="case-summary">{p.summary}</p>
      {p.note && <p className="case-note">{p.note}</p>}
      {p.shotPair && (
        <div className="shot-pair">
          {p.shotPair.map((s) => (
            <figure key={s.src}>
              <a href={s.src} target="_blank" rel="noopener noreferrer" aria-label="Open full image">
                <img className={s.flat ? 'phone flat' : 'phone'} src={s.src} alt={s.alt} width={s.w} height={s.h} />
              </a>
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {p.diagram && (
        <figure className="diagram">
          <a href={p.diagram.src} target="_blank" rel="noopener noreferrer" aria-label="Open full image">
            <picture>
              <source media="(max-width: 640px)" srcSet={p.diagram.tall.src} width={p.diagram.tall.w} height={p.diagram.tall.h} />
              <img src={p.diagram.src} alt={p.diagram.alt} loading="lazy" width={p.diagram.w} height={p.diagram.h} />
            </picture>
          </a>
          <figcaption>{p.diagram.caption}</figcaption>
        </figure>
      )}
      {p.photos && (
        <figure className="media-group case-photos">
          <div className="photo-lead">
            <img className="photo" src={p.photos.hero.src} alt={p.photos.hero.alt} loading="lazy" width={p.photos.hero.w} height={p.photos.hero.h} />
            {p.photos.demo && (
              <video className="photo photo-demo" src={p.photos.demo.src} poster={p.photos.demo.poster} controls preload="metadata" playsInline aria-label={p.photos.demo.alt} width={p.photos.demo.w} height={p.photos.demo.h} />
            )}
          </div>
          <div className="photo-strip">
            {p.photos.rows.flat().map((s) => (
              <a key={s.src} href={s.src} target="_blank" rel="noopener noreferrer" className="photo-link" aria-label={`Open full image: ${s.alt}`}>
                <img className="photo" src={s.src} alt={s.alt} loading="lazy" width={s.w} height={s.h} />
              </a>
            ))}
          </div>
          {p.photos.caption && <figcaption>{p.photos.caption}</figcaption>}
        </figure>
      )}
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
      {(p.cover || p.appLinks) && (() => {
        const rec = p.shots?.find((s) => s.kind === 'phone' && s.video)
        const nine = p.shots?.filter((s) => s.kind === 'journey') ?? []
        return (
          <figure className="media-group app-media">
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
      {p.shots && <Shots shots={p.shots} captions={p.captions} skipPhones={!!(p.cover || p.appLinks)} contentLinks={p.contentLinks} />}
      <dl className="case-facts">
        <div><dt>My contribution</dt><dd>{p.role}</dd></div>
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

const sections = [
  ...groups.map((g) => ({ id: g.id, name: g.id === 'product' ? 'Products' : g.name })),
  { id: 'open-source', name: 'Open source' },
]

/** Stays at the top while scrolling and marks the section on screen */
function SectionBar() {
  const [now, setNow] = useState('')
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < 160)
      setNow((atEnd ? sections[sections.length - 1] : passed[passed.length - 1])?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <nav className="glass section-bar" aria-label="Sections">
      {sections.map((s) => <a key={s.id} href={`#${s.id}`} aria-current={now === s.id || undefined}>{s.name}</a>)}
    </nav>
  )
}

export default function Portfolio() {
  // The page renders after load, so the browser misses links like /portfolio/#jamai
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div className="home pf-page">
      <div className="backdrop-fixed"><Backdrop /></div>
      <main className="home-cards pf-cards">
        <header className="glass cv-title">
          <a href="/" className="banner-name">Thanakorn Angkasirisan</a>
          <h1>Portfolio</h1>
        </header>
        <SectionBar />

        {groups.map((g) => (
          <section key={g.id} id={g.id} className="pf-group">
            <h2 className="pf-group-name">{g.name}</h2>
            {g.projects.map((p) => <Case key={p.id} p={p} />)}
          </section>
        ))}

        <section id="open-source" className="glass">
          <h2>Open source</h2>
          <ul className="list">
            {openSource.map((p) => (
              <li key={p.name}>
                <A href={p.href}>{p.name}</A> ({p.stars})
                <span className="meta">{p.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
