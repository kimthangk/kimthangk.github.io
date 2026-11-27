import type { ReactNode } from 'react'
import { A, Footer, Nav } from './shared'

type Role = { org: ReactNode; title: string; dates: string; points: ReactNode[] }

const education = [
  { org: 'University of Oxford, Lady Margaret Hall', degree: 'MSc Psychological Research, Merit (69.5%)', year: '2024' },
  { org: 'University College London', degree: 'MSc Health Psychology, Distinction', year: '2023' },
  { org: 'Chulalongkorn University', degree: 'BSc Psychological Science, First-class honours, GPA 3.87/4.00', year: '2022' },
  { org: 'The University of Queensland', degree: 'BA Psychology (Extended Major) and Sociology (Minor), GPA 6.5/7.0', year: '2021' },
]

const experience: Role[] = [
  {
    org: <A href="https://lewell.app">LeWell</A>,
    title: 'Co-founder & CEO · Supported by the Claude for Startups program and an ElevenLabs Startup Grant',
    dates: '03/2026 – present',
    points: [
      'Run LeWell as an AI-native company: a full-stack founder covering research, product, design, engineering, content, marketing and strategy, with AI agents in place of a traditional team',
      <><b>Product:</b> built and shipped, with AI agents, a full-stack app (iOS, Android and server) that turns evidence from psychology, neuroscience, nutrition and exercise science into lessons and practice across 20 areas of well-being</>,
      <><b>Design:</b> art-directed the brand, the mascot and the app UI, holding AI agents to a custom design system and art rules for a crafted, non-generic look</>,
      <><b>Launch:</b> shipped on iOS and Android, localized into 14 languages; 1,000+ users as of November 2026</>,
      <><b>Marketing:</b> automated content production with AI agents, replacing a content team, with every claim checked against peer-reviewed research: mascot-led videos and carousels in English and Thai on seven platforms</>,
      <><b>Audience:</b> grew a personal brand on <A href="https://www.instagram.com/kimthangk/">Instagram</A>, gaining 100K+ followers in 40 days</>,
    ],
  },
  {
    org: 'Algoverse AI Research',
    title: 'Researcher',
    dates: '01/2026 – 05/2026',
    points: [<>Ran the mechanistic interpretability analysis of multi-hop reasoning for MIKE, a knowledge-editing method that keeps LLMs stable under sequential edits; published in <i>Information Processing &amp; Management</i> (2027)</>],
  },
  {
    org: 'John Locke Institute',
    title: 'Grader in Psychology',
    dates: '07/2024 – 08/2025',
    points: ['Invited to grade 1,400+ psychology essays for the John Locke Essay Competition 2024 and 2025, which draws tens of thousands of entries from students in more than 150 countries'],
  },
  {
    org: 'University of Oxford',
    title: 'MSc Researcher, PI: Brian Earp',
    dates: '11/2023 – 09/2024',
    points: [
      'Designed and ran a preregistered experiment on how compassion and impartial beneficence shape effective charitable giving (Qualtrics, Prolific, R)',
      'Member of the Experimental Philosophical Bioethics (BioXPhi) lab, an interdisciplinary group of psychologists and philosophers working on moral psychology, bioenhancement and human-AI ethics',
      <>Published a theoretical paper on using multimodal emotion data and deep learning to understand emotion in <i>Psychological Research</i> (2025)</>,
    ],
  },
  {
    org: 'University College London',
    title: 'MSc Researcher, PI: Daisy Fancourt',
    dates: '09/2022 – 09/2023',
    points: [
      'Led a longitudinal cohort analysis of how arts engagement and physical activity relate to well-being in adults over 50 (Stata); presented at the 2023 Health Challenge Thailand Conference',
      'Co-created the first global database of population studies on arts engagement and health, which researchers used to establish arts-health associations across countries',
    ],
  },
  {
    org: 'Chulalongkorn University',
    title: 'BSc Researcher, PI: Kullaya Pisitsungkagarn',
    dates: '01/2022 – 07/2022',
    points: ['Independently ran a replication study showing that sharing positive events boosts well-being among Thai students; published in the proceedings of the 2022 Thailand National Conference on Psychology'],
  },
]

const openSource = [
  <><A href="https://github.com/diwennee/openreply">openreply</A> (3.5K+ GitHub stars), open-source comment-to-DM automation: contributed two-link DM buttons, a follow-gate before link delivery and keyword-matched DM replies</>,
  <><A href="https://github.com/davepoon/buildwithclaude">buildwithclaude</A> (3.8K+ GitHub stars), a hub of Claude Code extensions: contributed an animated desktop theme for the Claude app</>,
]

const publications = [
  <>Darmawan, J. R., Tao, H., Kanakanam Gamage, A. I., Lu, K., Akhouri, A. K., &amp; <b>Angkasirisan, T.</b> (2027). MIKE: A mechanistic interpretability knowledge editing method for large language models. <i>Information Processing &amp; Management, 64</i>(3), 105292. <A href="https://doi.org/10.1016/j.ipm.2026.105292">doi.org/10.1016/j.ipm.2026.105292</A></>,
  <>Dhirachaikulpanich, D., Dendumrongsup, W., Viyoch, T., Srithawatpong, N., <b>Angkasirisan, T.</b>, Huang, X., &amp; Wainipitapong, S. (2025). Spirituality and psychological well-being of adults with a history of child abuse by Catholic clergy: A systematic review of qualitative and quantitative studies. <i>Journal of Religion and Health</i>. <A href="https://doi.org/10.1007/s10943-025-02379-3">doi.org/10.1007/s10943-025-02379-3</A></>,
  <><b>Angkasirisan, T.</b> (2025). Naturalistic multimodal emotion data with deep learning can advance the theoretical understanding of emotion. <i>Psychological Research, 89</i>(1), 36. <A href="https://doi.org/10.1007/s00426-024-02068-y">doi.org/10.1007/s00426-024-02068-y</A></>,
  <><b>Angkasirisan, T.</b>, &amp; Pisitsungkagarn, K. (2022). Would you let others know when things go right? A replication of positive events disclosure in Thai culture. <i>The 7th Thailand National Conference on Psychology 2022</i>, Bangkok, Thailand</>,
  <><b>Angkasirisan, T.</b>, &amp; Gao, Q. (in prep). Longitudinal associations between arts engagement and physical activity with subjective well-being among adults aged 50 and older</>,
  <><b>Angkasirisan, T.</b>, &amp; Earp, B. D. (in prep). When emotion meets moral stance: Examining compassion and impartial beneficence in donation amount and effectiveness</>,
]

const skills = [
  ['AI', 'AI agents and multi-agent workflows across software, research, design, video and social media growth'],
  ['Tools', 'Claude Code, Codex, Python, PyTorch, R, Stata, MATLAB'],
  ['Behavioral research', 'experimental and survey design, preregistration, longitudinal analysis, systematic reviews'],
  ['AI research', 'mechanistic interpretability (e.g., activation patching, attention knockout), LLM evaluation'],
  ['Languages', 'Thai (native), English (fluent, IELTS 8.0)'],
]

const awards = [
  ['Merit Scholarship, Algoverse AI Research', '12/2025'],
  ['Dean’s Commendation on Academic Excellence, The University of Queensland', '12/2020'],
  ['Academic Excellence Scholarship (GPA Rank 2), Chulalongkorn University', '08/2019'],
]

export default function Cv() {
  return (
    <main className="page cv">
      <Nav page="cv" />

      <header className="intro">
        <h1>CV</h1>
        <p>
          Interdisciplinary researcher and founder, with research spanning psychology, population health, ethics and
          AI, building technology for human flourishing
        </p>
      </header>

      <section>
        <h2>Education</h2>
        <ul className="rows">
          {education.map((e) => (
            <li key={e.org}>
              <div className="row-head"><strong>{e.org}</strong><span className="date">{e.year}</span></div>
              <div className="meta">{e.degree}</div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Experience</h2>
        <ul className="rows">
          {experience.map((r) => (
            <li key={r.title}>
              <div className="row-head"><strong>{r.org}</strong><span className="date">{r.dates}</span></div>
              <div className="meta">{r.title}</div>
              <ul className="points">
                {r.points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Open source</h2>
        <ul className="points">
          {openSource.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      <section>
        <h2>Publications</h2>
        <ul className="pubs">
          {publications.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2>Scholarships and awards</h2>
        <ul className="rows">
          {awards.map(([a, d]) => (
            <li key={a}><div className="row-head"><span>{a}</span><span className="date">{d}</span></div></li>
          ))}
        </ul>
      </section>

      <Footer />
    </main>
  )
}
