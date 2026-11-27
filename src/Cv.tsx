import Backdrop from './backdrop/Backdrop'
import source from './cv-source.html?raw'

// The web CV is drawn from the same file the PDF is printed from (Startup/cv/cv.html,
// copied in by scripts/sync-cv.mjs), so the two never drift apart. Each <h2> section
// becomes a glass card. Web pages end lines without a full stop, so those are dropped here.

type Section = { title: string; html: string }

const sentenceCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()

function dropFinalStops(root: Element) {
  root.querySelectorAll('li, p, .profile, body > div').forEach((el) => {
    const walker = el.ownerDocument.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    let last: Text | null = null
    for (let n = walker.nextNode(); n; n = walker.nextNode()) if (n.textContent?.trim()) last = n as Text
    if (last?.textContent) last.textContent = last.textContent.replace(/\.\s*$/, '')
  })
}

function parse(): { contact: string; profile: string; sections: Section[] } {
  const doc = new DOMParser().parseFromString(source, 'text/html')
  const body = doc.body
  body.querySelectorAll('[style]').forEach((el) => el.removeAttribute('style'))
  body.querySelectorAll('a[href^="http"]').forEach((a) => { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener noreferrer') })
  dropFinalStops(body)
  const contact = body.querySelector('.contact')?.innerHTML ?? ''
  const profile = body.querySelector('.profile')?.innerHTML ?? ''
  const sections: Section[] = []
  for (const h2 of Array.from(body.querySelectorAll('h2'))) {
    let html = ''
    for (let n = h2.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) html += n.outerHTML
    sections.push({ title: sentenceCase(h2.textContent?.trim() ?? ''), html })
  }
  return { contact, profile, sections }
}

const cv = parse()

export default function Cv() {
  return (
    <div className="home cv-page">
      <div className="backdrop-fixed"><Backdrop /></div>
      <main className="home-cards cv-cards">
        <header className="glass cv-title">
          <a href="/" className="banner-name">Kim Angkasirisan</a>
          <h1>CV</h1>
          <p dangerouslySetInnerHTML={{ __html: cv.profile }} />
          <p className="cv-contact" dangerouslySetInnerHTML={{ __html: cv.contact }} />
        </header>

        {cv.sections.map((s) => (
          <section key={s.title} className="glass cv-src">
            <h2>{s.title}</h2>
            <div dangerouslySetInnerHTML={{ __html: s.html }} />
          </section>
        ))}

      </main>
    </div>
  )
}
