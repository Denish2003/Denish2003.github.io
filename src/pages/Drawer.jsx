import { SparkMark } from '../components/SparkMark.jsx'
import { lazy, Suspense, useState } from 'react'
import { ArrowUpRight } from '../components/ArrowUpRight.jsx'
import FreeCanvas from '../components/FreeCanvas.jsx'
const PdfViewer = lazy(() => import('../components/PdfViewer.jsx'))

// Existing site media serves as replaceable stand-ins while this drawer takes shape.
const DRAWER_CONTENTS = [
  {
    id: 'ethics-paper', kind: 'paper', size: 'wide', tone: 'paper',
    title: 'Ethics of Technology',
    intro: 'A paper on regulating AI mental-health tools.',
    source: '/papers/regulating-ai mental-health tools.pdf',
  },
  {
    id: 'echoes-of-hope', kind: 'editorial', size: 'wide', tone: 'paper',
    title: 'Echoes of Hope',
    intro: 'A class magazine feature on education access in Gujarat, shaped by family connections to a local school and an interview with a former student.',
    context: 'Introduction to South Asia · 2024',
    cover: '/images/drawer/echoes-of-hope-cover.jpg',
    source: '/papers/echoes-of-hope.pdf',
  },
  {
    id: 'margin-note-one', kind: 'note', size: 'small', tone: 'coral',
    marker: 'A THOUGHT, BETWEEN THINGS',
    text: 'Not every interest needs to become a project to be worth keeping.',
  },
  {
    id: 'frame-one', kind: 'photo', size: 'medium', tone: 'blue',
    image: '/images/drawer/stone-arcade.jpg', alt: 'A stone corridor with repeating vaulted arches receding into the distance.',
    title: 'Holder Hall', caption: 'PRINCETON UNIVERSITY · PHOTOGRAPHY', placeholder: false, tilt: -2.4,
  },
  {
    id: 'collage-study', kind: 'drawing', size: 'medium', tone: 'lime',
    image: '/images/drawer/collage-study.jpg', alt: 'A handmade collage of sliced portraits, a grayscale hand, colorful shapes and food imagery.',
    title: 'Collage Study', caption: 'PAPER COLLAGE · MIXED MEDIA', placeholder: false, tilt: 1.7,
  },
  {
    id: 'senior-thesis', kind: 'keepsake', size: 'small-photo', tone: 'coral',
    image: '/images/drawer/senior-thesis.jpg', alt: 'Denish holding his bound Princeton senior thesis in graduation attire.',
    title: 'My senior thesis', caption: 'PRINCETON UNIVERSITY · 2026', placeholder: false, tilt: 2.8,
  },
  {
    id: 'margin-note-two', kind: 'note', size: 'small', tone: 'blue',
    marker: 'A REMINDER TO MYSELF',
    text: 'A drawer can be organized by curiosity and still look a little unruly.',
  },
  {
    id: 'keepsake', kind: 'keepsake', size: 'small-photo', tone: 'lime',
    image: '/images/drawer/dulce-de-leche.jpg', alt: 'A bakery display of chocolate pastries, cream and fruit tarts.',
    title: 'Dulce De Leche Bakery', caption: 'JERSEY CITY · PHOTOGRAPHY',
    note: 'My favorite bakery in Jersey City. With a sweet tooth like mine, choosing just one is the hard part.', placeholder: false, tilt: -1.5,
  },
  {
    id: 'frame-three', kind: 'photo', size: 'medium', tone: 'paper',
    image: '/images/drawer/lakeside.jpg', alt: 'Blue lake framed by evergreen branches, shoreline rocks and a wooded hillside.',
    title: 'Acadia National Park', caption: 'MAINE · PHOTOGRAPHY', placeholder: false, tilt: 1.2,
  },
  {
    id: 'margin-note-three', kind: 'note', size: 'small', tone: 'lime',
    marker: 'LEFT IN THE MARGIN',
    text: 'Sometimes the unfinished version is the one that still feels closest to the idea.',
  },
]

function DrawerImage({ item }) {
  return (
    <figure data-ink-record className={`drawer-piece drawer-piece-image drawer-piece-${item.size} drawer-piece-${item.kind}`} data-tone={item.tone} style={/** @type {import('react').CSSProperties & Record<string, string>} */ ({ '--piece-tilt': `${item.tilt}deg` })}>
      <div className="drawer-piece-image-mat">
        <img src={item.image} alt={item.alt} loading="lazy" draggable={false} />
      </div>
      <figcaption>
        <span>{item.caption}</span>
        {item.title && <b>{item.title}</b>}
        {item.note && <p className="drawer-photo-note">{item.note}</p>}
      </figcaption>
    </figure>
  )
}

function EditorialPiece({ item, readingView = false }) {
  const Heading = readingView ? 'h3' : 'h2'
  const [reading, setReading] = useState(false)

  return (
    <article className="drawer-piece drawer-piece-editorial drawer-piece-wide" data-tone={item.tone}>
      <div className="drawer-editorial-summary">
        <img src={item.cover} alt="" loading="lazy" />
        <div>
          <span className="drawer-piece-kicker">CLASS MAGAZINE</span>
          <Heading>{item.title}</Heading>
          <p className="drawer-editorial-context">{item.context}</p>
          <p>{item.intro}</p>
          <div className="drawer-editorial-actions">
            <button type="button" aria-expanded={reading} aria-controls={item.id} onClick={() => setReading(value => !value)}>
              {reading ? 'Close reader' : 'Read in drawer'}
            </button>
            <a href={item.source} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight /><span className="visually-hidden">(opens in a new tab)</span></a>
          </div>
        </div>
      </div>
      <div id={item.id} className="drawer-editorial-reader" hidden={!reading}>
        {reading && <Suspense fallback={<p role="status">Loading reader…</p>}><PdfViewer source={item.source} /></Suspense>}
      </div>
    </article>
  )
}

function PaperPiece({ item, readingView = false }) {
  const Heading = readingView ? 'h3' : 'h2'
  return <article className={`drawer-piece drawer-piece-paper drawer-piece-${item.size}`} data-tone={item.tone}>
    <header className="drawer-paper-heading">
      <div><span className="drawer-piece-kicker">PAPER</span><Heading>{item.title}</Heading><p>{item.intro}</p></div>

    </header>
    <Suspense fallback={<p role="status">Loading reader…</p>}>
      <PdfViewer source={item.source} />
    </Suspense>
    <a className="drawer-piece-link" href={item.source} target="_blank" rel="noopener noreferrer">
      Open PDF in a new tab <ArrowUpRight />
    </a>
  </article>
}

function DrawerPiece({ item, readingView = false }) {
  if (item.kind === 'editorial') return <EditorialPiece item={item} readingView={readingView} />
  if (item.kind === 'paper') return <PaperPiece item={item} readingView={readingView} />

  if (item.kind === 'note') {
    return (
      <aside data-ink-record className={`drawer-piece drawer-piece-note drawer-piece-${item.size}`} data-tone={item.tone} aria-label="Personal margin note">
        <span>{item.marker}</span>
        <p>{item.text}</p>
        <i aria-hidden="true"><SparkMark /></i>
      </aside>
    )
  }

  return <DrawerImage item={item} />
}

function DrawerReading() {
  const byId = Object.fromEntries(DRAWER_CONTENTS.map(item => [item.id, item]))
  const featuredIds = ['ethics-paper', 'margin-note-one', 'frame-one', 'keepsake',
    'senior-thesis', 'collage-study', 'margin-note-three', 'echoes-of-hope', 'frame-three', 'margin-note-two']
  const additionalIds = DRAWER_CONTENTS.filter(item => !featuredIds.includes(item.id)).map(item => item.id)
  const piece = id => byId[id] && <div className="drawer-reading-item" key={id}>
    <DrawerPiece item={byId[id]} readingView />
  </div>
  return <div className="drawer-reading">
    <div className="drawer-reading-feature">
      {piece('ethics-paper')}
      <div className="drawer-reading-stack">{piece('margin-note-one')}{piece('frame-one')}</div>
    </div>
    <div className="drawer-reading-gallery">
      {piece('keepsake')}{piece('senior-thesis')}
      <div className="drawer-reading-stack">{piece('collage-study')}{piece('margin-note-three')}</div>
      <div className="drawer-reading-story">{piece('echoes-of-hope')}</div>
    </div>
    <div className="drawer-reading-tail">{piece('frame-three')}{piece('margin-note-two')}{additionalIds.map(piece)}</div>
  </div>
}

export default function Drawer() {
  const [drawerLinerOpen, setDrawerLinerOpen] = useState(false)

  return (
    <div className="junk-drawer-page">
      <header className="junk-drawer-page-hero">
        <div className="junk-drawer-masthead"><span>FIELD NOTES <b>005</b></span><span>PERSONAL / IN PROGRESS</span></div>
        <div className="junk-drawer-page-heading">
          <div>
            <p className="section-label">FROM MY NOTEBOOK AND CAMERA</p>
            <h1 data-ink-heading="intro" className="big-name junk-drawer-page-title">The one<br />drawer<span>.</span></h1>
          </div>
          <div className="junk-drawer-page-intro">
            <p>Writing, photographs, and artwork I keep outside my case studies.</p>
            <p>I made this drawer for things that</p>
            <div className="drawer-annotated-line">
              <strong className="drawer-ink-underline">
                don’t need to become projects.
                <svg aria-hidden="true" viewBox="0 0 400 12" preserveAspectRatio="none">
                  <path d="M2 5 Q65 9 132 5 T265 6 T398 4" />
                </svg>
              </strong>
              <span className="drawer-hand-note" aria-hidden="true">just for me</span>
            </div>
            <p>A place to keep the pieces, notes, and experiments I want to come back to.</p>
          </div>
        </div>
        <div className="junk-drawer-page-rule"><span>PERSONAL ARCHIVE</span><i aria-hidden="true"><SparkMark /></i><span>WRITING / PHOTOGRAPHY / NOTES</span></div>
      </header>

      <section className="junk-drawer-page-content" aria-label="Personal fragments">
        <FreeCanvas items={DRAWER_CONTENTS} renderItem={item => <DrawerPiece item={item} />}
          renderReading={() => <DrawerReading />} />

        <div className="junk-drawer-liner-wrap">
          <button className="drawer-liner-toggle" type="button" aria-expanded={drawerLinerOpen}
            onClick={() => setDrawerLinerOpen(open => !open)}>
            {drawerLinerOpen ? 'Put the liner back' : 'Look under the liner'}
          </button>
          {drawerLinerOpen && <p className="junk-drawer-secret" role="status">Under the liner: unfinished still counts.</p>}
        </div>
      </section>
    </div>
  )
}
