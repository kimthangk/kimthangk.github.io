// The CV has one source: Startup/cv/cv.html (the PDF is printed from it).
// Before each dev or build run, copy it and its PDF into the site when that folder
// is present (on this PC). The copies are committed, so GitHub's build has them too.
import { copyFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const site = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const src = resolve(site, '..', 'cv')
const pairs = [
  [resolve(src, 'cv.html'), resolve(site, 'src', 'cv-source.html')],
  [resolve(src, 'Thanakorn Angkasirisan CV.pdf'), resolve(site, 'public', 'cv', 'Thanakorn-Angkasirisan-CV.pdf')],
]
for (const [from, to] of pairs) {
  if (existsSync(from)) { copyFileSync(from, to); console.log(`synced ${to}`) }
  else console.log(`skipped (not on this machine): ${from}`)
}
