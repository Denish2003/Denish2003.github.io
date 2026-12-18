import { ProjectDetails } from '../components/ProjectDetails.jsx'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { CaseSectionLabel } from '../components/CaseSectionLabel.jsx'
import { ProjectBackLink } from '../components/ProjectBackLink.jsx'
import { ATLAS_COLORS, TOURING_MEDIA } from '../data/touringNewYork.js'
import './TouringNewYorkCaseStudy.css'

const SeatExplorer = lazy(() => import('../components/SeatExplorer.jsx'))

function PreviewLoop() {
  const [showStill, setShowStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const videoRef = useRef(null)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setShowStill(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let inView = typeof IntersectionObserver === 'undefined'
    const syncPlayback = () => {
      if (inView && !document.hidden) video.play().catch(() => {})
      else video.pause()
    }
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncPlayback()
    }, { threshold: 0.1 })
    observer?.observe(video)
    document.addEventListener('visibilitychange', syncPlayback)
    syncPlayback()
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [showStill])
  return <figure className="tny-preview">
    {showStill
      ? <picture><source media="(max-width: 700px)" srcSet="/images/projects/touring-nyc/mobile-map.webp" />
        <img src={TOURING_MEDIA.states[0].src} alt="Citywide seating guide with search, results and clustered map markers" /></picture>
      : <video ref={videoRef} muted loop playsInline disablePictureInPicture preload="none" poster={TOURING_MEDIA.states[0].src} aria-hidden="true">
        <source src="/images/projects/touring-nyc/atlas-preview-optimized.mp4" type="video/mp4" />
      </video>}
    <figcaption>
      <span>Borough Field Atlas preview, Map © OpenStreetMap contributors</span>
      <button type="button" onClick={() => setShowStill(value => !value)}>{showStill ? 'Play preview' : 'Show still image'}</button>
    </figcaption>
  </figure>
}

function DirectionStudy() {
  const [active, setActive] = useState(0)
  const direction = TOURING_MEDIA.directions[active]
  return <div className="tny-direction-study">
    <div className="tny-direction-tabs" role="group" aria-label="Visual directions">
      {TOURING_MEDIA.directions.map((item, index) => <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
        <span className="tny-direction-image"><img src={`/images/projects/touring-nyc/${item.id}.svg`} alt="" loading="lazy" /></span>
        <span className="tny-direction-label">{item.label}</span>
      </button>)}
    </div>
    <figure className="tny-artifact">
      <img key={direction.id} src={`/images/projects/touring-nyc/${direction.id}.svg`} alt={`${direction.label} interface concept diagram`} loading="lazy" />
      <figcaption>{direction.note} Concept diagram with a schematic map.</figcaption>
    </figure>
  </div>
}

function ProductStates() {
  const [active, setActive] = useState(0)
  const state = TOURING_MEDIA.states[active]
  return <div className="tny-product-states">
    <div className="tny-state-tabs" role="group" aria-label="Web app screenshots">
      {TOURING_MEDIA.states.map((item, index) => <button key={item.id} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}
    </div>
    <figure className="tny-artifact">
      <img key={state.id} src={state.src} alt={state.title} loading="lazy" />
      <figcaption>{state.detail} Map © OpenStreetMap contributors.</figcaption>
    </figure>
  </div>
}

function StyleSheet() {
  const [copyStatus, setCopyStatus] = useState('')
  async function copyColor(color) {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(color.hex)
      setCopyStatus(`Copied ${color.hex}`)
    } catch {
      setCopyStatus('Clipboard unavailable. The hex value is shown below each swatch.')
    }
  }
  return <div className="tny-style-sheet">
    <div className="tny-swatch-grid">{ATLAS_COLORS.map(color =>
      <button type="button" key={color.name} onClick={() => copyColor(color)} aria-label={`Copy ${color.name} hex value ${color.hex}`}>
        <span className="tny-swatch" style={{ background: color.hex }} />
        <strong>{color.name}</strong><small>{color.hex}</small>
      </button>
    )}</div>
    <p className="tny-copy-status" role="status">{copyStatus || 'Select a swatch to copy its hex value.'}</p>
    <div className="tny-type-sheet"><strong><span>Aa</span> A place to pause.</strong><small>Barlow Semi Condensed, Atkinson Hyperlegible</small></div>
  </div>
}

export default function TouringNewYorkCaseStudy() {
  return <div className="tny-case case-page case-study-complete">
    <div className="case-shell">
      <ProjectBackLink />
      <header className="tny-hero">
        <div className="tny-hero-copy">
          <h1 data-ink-heading="intro">Touring New York City</h1>
          <p className="tny-deck">A public seating guide, rebuilt for the web from a Java class project.</p>
          <div className="tny-hero-links">
            <a className="btn btn-primary" href="#seat-explorer">Try the explorer</a>
          </div>
        </div>
        <PreviewLoop />
      </header>
      <ProjectDetails items={[
        ['Context', 'Princeton COS 126, 2023'],
        ['Original collaborators', 'Denish Patel & Bryan Alexis'],
        ['Web rebuild', 'Product design, React, MapLibre'],
      ]} />
      <section className="tny-section">
        <div className="tny-reading">
          <CaseSectionLabel label="Context" /><h2 data-ink-heading="scroll">Finding a place to sit</h2>
          <p>Someone planning a long walk may want to know where they can stop along the way. A list of addresses makes it difficult to compare locations across a neighborhood.</p>
          <p>The original Java project plotted seating records over a fixed map. Category controls highlighted points, and selecting a point revealed its address. The web rebuild adds search, a browsable list and a street map that can zoom to a selected place.</p>
        </div>
        <figure className="tny-original" data-ink-figure>
          <img src={TOURING_MEDIA.original} alt="Original Java interface with red seating points and category checkboxes" loading="lazy" />
          <figcaption>Original COS 126 interface</figcaption>
        </figure>
      </section>
      <section className="tny-section" id="seat-explorer">
        <div className="tny-reading">
          <CaseSectionLabel label="Interactive prototype" /><h2 data-ink-heading="scroll">Explore the seating data</h2>
          <p>Filter the sample by borough or category, search an address, and select a point or list entry.</p>
        </div>
        <Suspense fallback={<p className="tny-fine" role="status">Loading the explorer…</p>}><SeatExplorer /></Suspense>
      </section>
      <section className="tny-section" id="interface-study">
        <div className="tny-reading">
          <CaseSectionLabel label="Design decisions" /><h2 data-ink-heading="scroll">Choosing the interface</h2>
          <p>I explored four layouts for search, results and the map. Borough Field Atlas kept the results beside the map, so a selected address appeared in both places.</p>
        </div>
        <DirectionStudy />
      </section>
      <section className="tny-section">
        <div className="tny-reading">
          <CaseSectionLabel label="Product workflow" /><h2 data-ink-heading="scroll">The web prototype</h2>
          <p>The app loads 2,217 seating records. MapLibre clusters nearby points at city scale and reveals individual locations as you zoom. Selecting a result opens its address, seating type and directions link.</p>
        </div>
        <ProductStates />
        <figure className="tny-mobile-study" data-ink-figure>
          <div className="tny-mobile-pair">
            <div><img src="/images/projects/touring-nyc/mobile-map.webp" alt="Phone layout with map above search and results" loading="lazy" /><span>Map view</span></div>
            <div><img src="/images/projects/touring-nyc/mobile-results.webp" alt="Phone layout with expanded results and filters" loading="lazy" /><span>Results view</span></div>
          </div>
          <figcaption>On a phone, the Map/Results switch gives the list more room. Map © OpenStreetMap contributors.</figcaption>
        </figure>
      </section>
      <section className="tny-section">
        <div className="tny-reading">
          <CaseSectionLabel label="Implementation &amp; reflection" /><h2 data-ink-heading="scroll">Design and implementation</h2>
          <p>Forest green distinguishes the search rail from the street map. Rust marks the selected location. Barlow Semi Condensed sets the headings, while Atkinson Hyperlegible handles controls and reading text.</p>
        </div>
        <StyleSheet />
        <div className="tny-reading tny-implementation">
          <p>Papa Parse reads the CSV in the browser. React applies the search and filters to the same records used by the result list and MapLibre layers. Selection is shared between the list and map.</p>
          <p>The records don’t confirm a seat’s current condition, availability or accessibility. Next, I’d check how often the data changes and whether people can find a suitable seat on a phone or with a keyboard.</p>
        </div>
      </section>
      <ProjectBackLink />
    </div>
  </div>
}
