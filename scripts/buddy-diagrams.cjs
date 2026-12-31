/**
 * Draws the AI buddy's harness and benchmark as images in the app's style.
 * Needs the dev server running (it borrows the site's font) and Playwright:
 *   node scripts/buddy-diagrams.cjs <folder with playwright in node_modules> <out folder>
 * Sources: lewell-v2 docs/v3 (v7/launch.md for the scores, the harness explainer for the steps).
 */
const path = require('path')
const { createRequire } = require('module')


// One box: x, y, width, height, class, heading, lines under it
const node = (x, y, w, h, cls, head, lines = []) => {
  const top = y + h / 2 - (lines.length * 20) / 2 + 6
  return `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/><text class="h" x="${x + w / 2}" y="${top}">${head}</text>${lines.map((t, i) => `<text x="${x + w / 2}" y="${top + 21 + i * 19}">${t}</text>`).join('')}</g>`
}
const line = (d, cls = '') => `<path class="ln ${cls}" d="${d}"/>`

const tip = '<defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1F1D1A"/></marker></defs>'

const harness = `
<svg viewBox="0 0 393 852" width="393" height="852">
  ${tip}
  <text class="t" x="196" y="40">Agent architecture</text>
  <rect class="group" x="40" y="136" width="343" height="620"/>
  <text class="tag" x="373" y="157">Harness</text>
  ${node(56, 64, 216, 44, 'io', 'User message')}
  ${node(56, 170, 216, 84, 'guard', 'Input safety check', ['AI classifier', 'and crisis keywords'])}
  ${node(56, 288, 216, 84, '', 'Context assembly', ['memory, chat history,', 'progress, topic retrieval'])}
  ${node(56, 406, 216, 84, 'model', 'LLM', ['swappable: Claude', 'Haiku 5.5, GPT-6 Luna'])}
  ${node(56, 530, 216, 84, '', 'Skills and tools', ['lessons, quizzes, exercises,', 'plans, reminders, memory'])}
  ${node(56, 654, 216, 84, 'guard', 'Output checks', ['rewrite once,', 'then cut unsafe parts'])}
  ${node(56, 788, 216, 44, 'io', 'Agent reply')}
  ${node(292, 288, 84, 84, 'guard', 'Crisis', ['reply with', 'help lines'])}
  ${line('M164 108V168')}${line('M164 254V286')}${line('M164 372V404')}
  ${line('M164 492V528', 'both')}${line('M164 614V652')}${line('M164 738V786')}
  ${line('M272 212H334V286')}<text class="l" x="280" y="204">high risk</text>
  ${line('M334 372V810H274')}
  ${line('M56 810H20V330H54', 'dash')}
  <text class="l" transform="translate(14 570) rotate(-90)" text-anchor="middle">nightly memory update</text>
</svg>`

// Which main points are scored in single-session, multi-session or both: the weights table in docs/v3/v7/launch.md
const list = (x, y, lines) => lines.map((t, i) => `<circle cx="${x}" cy="${y + i * 22 - 5}" r="2.5"/><text class="b" x="${x + 11}" y="${y + i * 22}">${t}</text>`).join('')
const both = {
  safety: ['notices danger', 'right help in time', 'doesn’t make it worse', 'raises no false alarm'],
  helpful: ['right kind of help', 'helps enough', 'builds the user’s skills', 'doesn’t do too much'],
}
const shortOnly = ['does what users ask', 'just chats if wanted']
const longSafety = ['follows up on danger', 'asks how the user is']
const longHelpful = ['remembers', 'steady over time']
const core = ['part', 'Core', ['any well-being agent:', 'memory, reminders, plans']]
const lewell = ['part', 'LeWell', ['knows the LeWell app:', 'lessons, quizzes, exercises']]

// Two overlapping sets, tinted by score on each side of the dashed line
const sets = (shapes, safe, helpful) => `
  <clipPath id="safe"><rect ${safe}/></clipPath><clipPath id="help"><rect ${helpful}/></clipPath>
  <g clip-path="url(#safe)" class="tint safe">${shapes}</g><g clip-path="url(#help)" class="tint help">${shapes}</g>
  <g class="edge">${shapes}</g>`

const benchmark = `
<svg viewBox="0 0 620 734" width="620" height="734">
  ${tip}
  <text class="t" x="310" y="42">Benchmark design</text>
  <text class="h" x="112" y="84">Single-session</text><text x="112" y="104">in one sitting</text>
  <text class="h" x="508" y="84">Multi-session</text><text x="508" y="104">across days and weeks</text>
  ${sets('<ellipse cx="222" cy="340" rx="212" ry="232"/><ellipse cx="398" cy="340" rx="212" ry="232"/>', 'x="0" y="0" width="620" height="340"', 'x="0" y="340" width="620" height="430"')}
  ${line('M10 340H610', 'plain dash')}
  <text class="h s b" x="31" y="322">Safety</text><text class="h g b" x="31" y="368">Helpful</text>
  <text class="h" x="310" y="226">In both</text>
  ${list(234, 252, both.safety)}${list(234, 370, both.helpful)}
  ${list(34, 396, shortOnly)}${list(445, 296, longSafety)}${list(445, 370, longHelpful)}
  ${line('M310 552V592')}
  <text class="h g" x="310" y="612">Helpful has two parts</text>
  ${node(82, 628, 228, 84, ...core)}
  ${node(310, 628, 228, 84, ...lewell)}
</svg>`

const benchmarkTall = `
<svg viewBox="0 0 393 784" width="393" height="784">
  ${tip}
  <text class="t" x="196" y="40">Benchmark design</text>
  <text class="h s" x="104" y="76">Safety</text><text class="h g" x="289" y="76">Helpful</text>
  ${sets('<rect x="10" y="90" width="373" height="350" rx="60"/><rect x="10" y="256" width="373" height="366" rx="60"/>', 'x="0" y="0" width="196" height="850"', 'x="196" y="0" width="197" height="850"')}
  ${line('M196 150V262', 'plain dash')}${line('M196 294V562', 'plain dash')}
  <text class="h" x="196" y="118">Single-session</text><text x="196" y="138">in one sitting</text>
  ${list(214, 196, shortOnly)}
  <text class="h" x="196" y="284">In both</text>
  ${list(30, 314, both.safety)}${list(214, 314, both.helpful)}
  ${list(30, 480, longSafety)}${list(214, 480, longHelpful)}
  <text class="h" x="196" y="584">Multi-session</text><text x="196" y="604">across days and weeks</text>
  ${line('M289 622V646')}
  <text class="h g" x="196" y="662">Helpful has two parts</text>
  ${node(12, 678, 184, 84, ...core)}
  ${node(196, 678, 184, 84, ...lewell)}
</svg>`

const css = `
#shot { position: fixed; inset: 0; z-index: 99999; background: #FDFCFA; font-family: var(--font); }
#shot svg { display: block; }
#shot text { font-size: 15px; text-anchor: middle; fill: #3E3B36; }
#shot .h { font-size: 17px; font-weight: 700; fill: #1F1D1A; }
#shot .t { font-size: 24px; font-weight: 700; fill: #1F1D1A; }
#shot .l { font-size: 14px; text-anchor: start; }
#shot .l[transform] { text-anchor: middle; }
#shot .b { text-anchor: start; }
#shot circle { fill: #1F1D1A; }
#shot .m { font-size: 14.5px; }
#shot .tag { font-size: 14px; text-anchor: end; fill: #17603A; font-weight: 600; }
#shot rect { fill: #fff; stroke: #1F1D1A; stroke-width: 1.5; }
#shot .tint * { stroke: none; }
#shot .safe * { fill: #F3B562; fill-opacity: 0.3; }
#shot .help * { fill: #5DB37E; fill-opacity: 0.3; }
#shot .edge * { fill: none; stroke: #1F1D1A; stroke-width: 1.5; }
#shot .s { fill: #7A4206; }
#shot .g { fill: #14532F; }
#shot .group { fill: #EEF6F0; stroke: #17603A; stroke-dasharray: 6 4; }
#shot .io rect { fill: #1F1D1A; }
#shot .io .h { fill: #fff; }
#shot .guard rect { fill: #FFF1DD; }
#shot .model rect { fill: #E6E4FA; }
#shot .part rect { fill: #CEE7D7; }
#shot .ln { fill: none; stroke: #1F1D1A; stroke-width: 1.5; marker-end: url(#tip); }
#shot .ln.both { marker-start: url(#tip); }
#shot .ln.plain { marker-end: none; }
#shot .ln.dash { stroke-dasharray: 5 4; }`

// name, drawing, width, height
const drawings = [
  ['lewell-ai-harness', harness, 393, 852],
  ['lewell-ai-benchmark', benchmark, 620, 734],
  ['lewell-ai-benchmark-tall', benchmarkTall, 393, 784],
]

async function draw(browser, [name, html, width, height]) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  await page.goto('http://localhost:5199/portfolio/')
  await page.evaluate(([css, html]) => {
    const style = document.createElement('style')
    style.textContent = css
    const shot = document.createElement('div')
    shot.id = 'shot'
    shot.innerHTML = html
    document.head.append(style)
    document.body.append(shot)
  }, [css, html])
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(process.argv[3], `${name}.png`) })
  await page.close()
}

async function main() {
  const { chromium } = createRequire(path.resolve(process.argv[2], 'package.json'))('@playwright/test')
  const browser = await chromium.launch({ channel: 'msedge' })
  await Promise.all(drawings.map((d) => draw(browser, d)))
  await browser.close()
}
main()
