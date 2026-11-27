import type { ReactNode } from 'react'
import Backdrop from './backdrop/Backdrop'

export const EMAIL = 'thanakornangkasirisan@gmail.com'

export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

export type Page = 'home' | 'portfolio' | 'cv'

/** The top of Portfolio and CV: a strip of the Home scene, fixed, with the page title on a glass card; the page (.sheet) scrolls up over it */
export function Banner({ title, wide }: { title: string; wide?: boolean }) {
  return (
    <>
      <div className="banner-scene"><Backdrop /></div>
      <header className="banner">
        <div className={`banner-inner${wide ? ' banner-wide' : ''}`}>
          <div className="banner-card glass">
            <a href="/" className="banner-name">Kim Angkasirisan</a>
            <h1>{title}</h1>
          </div>
        </div>
      </header>
    </>
  )
}

export function Nav({ page }: { page: Page }) {
  if (page === 'home') return null
  return (
    <nav className="nav" aria-label="Site">
      <a href="/" className="nav-name">Kim Angkasirisan</a>
    </nav>
  )
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const socials = [
  { label: 'Email', href: `mailto:${EMAIL}`, icon: <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg> },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=ZgRwryYAAAAJ&hl=en', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" /></svg> },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thanakorn-angkasirisan/', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
  { label: 'GitHub', href: 'https://github.com/kimthangk', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg> },
  { label: 'X', href: 'https://x.com/angkasirisan_t', icon: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" /></svg> },
  { label: 'Instagram', href: 'https://www.instagram.com/kimthangk/', icon: <svg viewBox="0 0 24 24" {...stroke}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg> },
]

export function Socials() {
  return (
    <ul className="socials">
      {socials.map((x) => (
        <li key={x.label}>
          <a
            href={x.href}
            aria-label={x.label}
            title={x.label}
            {...(x.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {x.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="foot">
      <span>Interested in collaborating? Reach out at <A href={`mailto:${EMAIL}`}>{EMAIL}</A></span>
      <span>Bangkok, Thailand</span>
    </footer>
  )
}

export const papers = [
  { title: 'MIKE: A mechanistic interpretability knowledge editing method for large language models', venue: 'Information Processing & Management', year: '2027', href: 'https://doi.org/10.1016/j.ipm.2026.105292' },
  { title: 'Spirituality and psychological well-being of adults with a history of child abuse by Catholic clergy: A systematic review', venue: 'Journal of Religion and Health', year: '2025', href: 'https://doi.org/10.1007/s10943-025-02379-3' },
  { title: 'Naturalistic multimodal emotion data with deep learning can advance the theoretical understanding of emotion', venue: 'Psychological Research', year: '2025', href: 'https://doi.org/10.1007/s00426-024-02068-y' },
]
