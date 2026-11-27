import { useEffect, useState } from 'react'
import { CITY_S, lewellCitiesScene } from './lewell-cities'

// The city tour from the LeWell theme for Claude (kimthangk/claude-theme-lewell):
// Lewy walks evening streets past each city's landmarks, a new city every CITY_S
// seconds. The scene is drawn as one SVG with CSS animation inside, shown as an
// image so its styles stay out of the page. Visitors who ask for less motion get
// Lewy standing still in Bangkok.

const toSrc = (svg: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`

export default function Backdrop() {
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [city, setCity] = useState(0)

  useEffect(() => {
    if (still) return
    const id = window.setInterval(() => setCity((c) => c + 1), CITY_S * 1000)
    return () => window.clearInterval(id)
  }, [still])

  const src = toSrc(lewellCitiesScene(!still, city * CITY_S * 1000))
  return <img className="backdrop" src={src} alt="" aria-hidden="true" />
}
