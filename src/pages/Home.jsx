import { SparkMark } from '../components/SparkMark.jsx'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AnimatedInkArtwork from '../components/AnimatedInkArtwork.jsx'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { watchAnimationVisibility } from '../utils/animationVisibility.js'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)


const MAX_VISIBLE_STICKERS = 40

const STAMPS = [
  { icon: 'pencil', word: 'MAKE', tone: 'lime' },
  { icon: 'paint-brush', word: 'DRAW', tone: 'coral' },
  { icon: 'laptop-code', word: 'BUILD', tone: 'teal' },
  { icon: 'palette', word: 'DESIGN', tone: 'paper' },
  { icon: 'pen-nib', word: 'DRAFT', tone: 'paper' },
  { icon: 'brain', word: 'THINK', tone: 'blue' },
  { icon: 'microscope', word: 'RESEARCH', tone: 'teal' },
  { icon: 'notebook', word: 'NOTES', tone: 'paper' },
  { icon: 'book-open-cover', word: 'LEARN', tone: 'blue' },
  { icon: 'test-tube', word: 'EXPERIMENT', tone: 'coral' },
  { icon: 'bug', word: 'DEBUG', tone: 'teal' },
  { icon: 'code-branch', word: 'ITERATE', tone: 'lime' },
  { icon: 'cube', word: 'PROTOTYPE', tone: 'lime' },
  { icon: 'cursor', word: 'INTERACT', tone: 'blue' },
  { icon: 'comments', word: 'LISTEN', tone: 'teal' },
  { icon: 'handshake', word: 'CONNECT', tone: 'coral' },
  { icon: 'users', word: 'COLLAB', tone: 'teal' },
  { icon: 'paper-plane', word: 'SHARE', tone: 'coral' },
  { icon: 'rocket', word: 'SHIP', tone: 'lime' },
  { icon: 'eye', word: 'NOTICE', tone: 'blue' },
  { icon: 'camera', word: 'CAPTURE', tone: 'paper' },
  { icon: 'globe', word: 'EXPLORE', tone: 'blue' },
  { icon: 'heart', word: 'CARE', tone: 'coral' },
]

function FlaticonIcon({ name }) {
  return <i className={`fi fi-rr-${name}`} aria-hidden="true" />
}

function EntrywayIcon({ name }) {
  return <svg data-ink-draw viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name === 'work' && <>
      <path d="M5 21L5.5 6.5Q15 5.5 26 6L26.5 21 M7.5 19L8 9Q16 8.5 23.5 9L24 19" />
      <path d="M5 21Q15 20.5 26.5 21L30 25Q16 27 2 25Z M13 23.5L19 23.5" />
      <path d="M13 11.5L10.5 14L13 16.5 M19 11.5L21.5 14L19 16.5" />
    </>}
    {name === 'about' && <>
      <path d="M5 26L7 19L22 4.5Q23 3.5 24 4.5L28 8Q29 9 28 10L13 25Z" />
      <path d="M7 19L13 25 M19.5 7L25.5 13 M9.5 21.5L22.5 10 M5 26L9 25" />
    </>}
    {name === 'art' && <>
      <path d="M12 18Q18 10 24 4Q26 2 28 4Q29.5 6 27 8L16 21Z" />
      <path d="M12 18Q8 18 7 22Q6 26 3 28Q10 29 14 25Q17 22 16 21Z M9 24Q11 23 12 21" />
    </>}
  </svg>
}

// Optional second images appear on hover or keyboard focus.
function EntrywayPreview({ front, detail = undefined }) {
  return <span className="entryway-preview" aria-hidden="true">
    <img className="entryway-preview-front" src={front} alt="" loading="lazy" />
    {detail && <span className="entryway-preview-detail"><img src={detail} alt="" loading="lazy" /></span>}
  </span>
}

function SplitCharacters({ children }) {
  return (
    <span className="home-title-copy" aria-hidden="true">
      {Array.from(children).map((character, index) => (
        <span className="home-title-char" key={`${character}-${index}`}>
          {character === ' ' ? '\u00a0' : character}
        </span>
      ))}
    </span>
  )
}

export default function Home() {
  const [stickers, setStickers] = useState([])
  const [portraitFlipped, setPortraitFlipped] = useState(false)
  const [fieldNoteOpen, setFieldNoteOpen] = useState(false)
  const nextStickerId = useRef(0)
  const lastStickerTone = useRef(null)
  const usedStickerWords = useRef(new Set())
  const rootRef = useRef(null)
  const stickerRefs = useRef(new Map())
  const reduceMotion = useReducedMotion()

  useGSAP(() => {
    if (reduceMotion) return
    const cleanups = []

    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })
    intro
      .from(gsap.utils.toArray('.home-title-char').filter(element => element.getClientRects().length), {
        opacity: 0.8,
        yPercent: 24,
        duration: 0.45,
        stagger: { each: 0.008, from: 'start' },
        ease: 'power3.out',
      }, 0.08)
      .from('.home-motion-art', { autoAlpha: 0, scale: 0.82, duration: 1.1 }, 0.16)
      .from('.home-portrait', {
        opacity: 0.9,
        y: 8,
        duration: 0.4,
        ease: 'power2.out',
      }, 0.24)
      .from('.home-side-note', { autoAlpha: 0, y: 22, rotate: -8, duration: 0.65, stagger: 0.1 }, 0.45)
      .from('.home-stage-actions', { autoAlpha: 0, y: 18, duration: 0.65 }, 0.58)

    gsap.timeline({
      scrollTrigger: {
        trigger: '.home-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.7,
      },
    })
      .to('.home-title', { y: -24, opacity: 0.85, ease: 'none' }, 0)
      .to('.home-portrait-anchor', { y: -120, scale: 0.9, rotation: 4, ease: 'none' }, 0)
      .to('.home-motion-art', { y: 150, rotation: 8, scale: 1.04, ease: 'none' }, 0)
      .to('.home-side-note-left', { x: -42, rotation: -15, ease: 'none' }, 0)
      .to('.home-side-note-right', { x: 42, rotation: 13, ease: 'none' }, 0)

    gsap.from('.studio-title-line, .studio-notes', {
      y: 18, opacity: 0.8, stagger: 0.06, duration: 0.5, ease: 'power2.out',
      scrollTrigger: { trigger: '.studio-stage', start: 'top 88%', once: true },
    })

    const entryways = rootRef.current.querySelector('.home-entryways-grid')
    if (entryways) {
      gsap.fromTo(entryways.querySelectorAll('.home-entryway-card'),
        {
          opacity: 0.92,
          y: 16,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: entryways, start: 'top 78%', once: true },
        },
      )

      gsap.fromTo('.home-entryways-progress span',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: entryways,
            start: 'top 82%',
            end: 'bottom 65%',
            scrub: 0.5,
          },
        },
      )
    }

    const stage = rootRef.current.querySelector('.home-stage')
    if (window.matchMedia('(pointer: fine)').matches && stage) {
      const artX = gsap.quickTo('.home-motion-art', 'x', { duration: 0.9, ease: 'power3.out' })
      const artY = gsap.quickTo('.home-motion-art', 'y', { duration: 0.9, ease: 'power3.out' })
      const onPointerMove = event => {
        const bounds = stage.getBoundingClientRect()
        const x = (event.clientX - bounds.left) / bounds.width - 0.5
        const y = (event.clientY - bounds.top) / bounds.height - 0.5
        artX(x * -30)
        artY(y * -24)
      }
      const onPointerLeave = () => {
        artX(0)
        artY(0)
      }

      stage.addEventListener('pointermove', onPointerMove)
      stage.addEventListener('pointerleave', onPointerLeave)
      cleanups.push(() => {
        stage.removeEventListener('pointermove', onPointerMove)
        stage.removeEventListener('pointerleave', onPointerLeave)
      })
    }

    const marquee = rootRef.current.querySelector('.marquee-track')
    if (marquee?.parentElement) {
      const loop = gsap.to(marquee, { xPercent: -50, duration: 24, ease: 'none', repeat: -1 })
      cleanups.push(watchAnimationVisibility(marquee.parentElement, loop))
    }

    return () => {
      cleanups.forEach(cleanup => cleanup())
    }
  }, { scope: rootRef, dependencies: [reduceMotion], revertOnUpdate: true })

  useGSAP(() => {
    const latestSticker = stickers.at(-1)
    if (!latestSticker) return

    const element = stickerRefs.current.get(latestSticker.id)
    if (element && !reduceMotion) {
      gsap.fromTo(element,
        { scale: 0.1, rotation: latestSticker.tilt - 18, autoAlpha: 0 },
        {
          scale: 1,
          rotation: latestSticker.tilt,
          autoAlpha: 1,
          duration: 0.72,
          ease: 'elastic.out(1, 0.48)',
        },
      )
    }
  }, { scope: rootRef, dependencies: [stickers.length], revertOnUpdate: false })

  const addSticker = (clientX, clientY) => {
    const bounds = rootRef.current.getBoundingClientRect()
    const id = nextStickerId.current++
    const unusedStamps = STAMPS.filter(stamp => (
      stamp.tone !== lastStickerTone.current && !usedStickerWords.current.has(stamp.word)
    ))
    const toneSafeStamps = STAMPS.filter(stamp => stamp.tone !== lastStickerTone.current)
    const availableStamps = unusedStamps.length ? unusedStamps : toneSafeStamps
    const stamp = availableStamps[Math.floor(Math.random() * availableStamps.length)]
    lastStickerTone.current = stamp.tone
    usedStickerWords.current.add(stamp.word)

    setStickers(current => [
      ...current.slice(-(MAX_VISIBLE_STICKERS - 1)),
      {
        id,
        ...stamp,
        x: clientX - bounds.left,
        y: clientY - bounds.top,
        tilt: Math.round(Math.random() * 24 - 12),
      },
    ])
  }

  const placeSticker = event => {
    const target = event.target instanceof Element ? event.target : null
    if (!target || target.closest('a, button, input, textarea, select, summary, img, [role="button"], [contenteditable]')) return
    if (window.getSelection()?.toString()) return
    addSticker(event.clientX, event.clientY)
  }

  const leaveMark = () => {
    const stage = rootRef.current.querySelector('.home-stage').getBoundingClientRect()
    const side = stickers.length % 2 ? 0.84 : 0.16
    addSticker(stage.left + stage.width * side, stage.top + stage.height * (0.38 + stickers.length * 0.09))
  }

  const clearMarks = () => {
    setStickers([])
    setFieldNoteOpen(false)
    usedStickerWords.current.clear()
    lastStickerTone.current = null
  }

  return (
    <div ref={rootRef} className="home-page" onClick={placeSticker}>
      <div className="home-stickers" aria-hidden="true">
        {stickers.map(sticker => (
          <span
            key={sticker.id}
            ref={element => {
              if (element) stickerRefs.current.set(sticker.id, element)
              else stickerRefs.current.delete(sticker.id)
            }}
            className="home-sticker"
            data-tone={sticker.tone}
            style={{
              left: sticker.x,
              top: sticker.y,
              ...(reduceMotion ? { rotate: `${sticker.tilt}deg` } : {}),
            }}
          >
            <FlaticonIcon name={sticker.icon} />
            <span>{sticker.word}</span>
          </span>
        ))}
      </div>

      <header className="home-hero">
        <div className="home-stage">
          <p className="home-identity"><span>Denish Patel</span> <span>Software engineer &amp; product designer</span></p>
          <h1 className="home-title" aria-label="Ideas, people, code. I make them work together.">
            <span className="home-title-desktop" aria-hidden="true">
              <span className="home-title-row">
                <SplitCharacters>Ideas,</SplitCharacters>
                <span className="home-title-accent"><SplitCharacters>people,</SplitCharacters></span>
                <SplitCharacters>code.</SplitCharacters>
              </span>
              <span className="home-title-row">
                <SplitCharacters>I make them work together.</SplitCharacters>
              </span>
            </span>
            <span className="home-title-mobile" aria-hidden="true">
              <span className="home-title-row">
                <SplitCharacters>Ideas,</SplitCharacters>
                <span className="home-title-accent"><SplitCharacters>people,</SplitCharacters></span>
              </span>
              <span className="home-title-row">
                <SplitCharacters>code. I make them</SplitCharacters>
              </span>
              <span className="home-title-row">
                <SplitCharacters>work together.</SplitCharacters>
              </span>
            </span>
          </h1>

          <div className="home-portrait-stage">
            <div className="home-motion-art" aria-hidden="true">
              <AnimatedInkArtwork reducedMotion={reduceMotion} />
            </div>
            <div className="home-portrait-anchor">
              <figure className="home-portrait">
                <div className="home-portrait-wash" aria-hidden="true" />
                <button className="home-portrait-paper" type="button" aria-describedby={portraitFlipped ? 'portrait-studio-note' : undefined}
                  aria-label={portraitFlipped ? 'Turn portrait to the front' : 'Turn portrait over to read Denish’s profile'}
                  onClick={() => setPortraitFlipped(value => !value)}>
                  <span className={`portrait-card${portraitFlipped ? ' is-turned' : ''}`}>
                    <img src="/images/optimized/denish-portrait.jpg" alt="Portrait of Denish Patel" loading="eager" aria-hidden={portraitFlipped} />
                    <span className="portrait-card-back" aria-hidden={!portraitFlipped}>
                      <small>About me / turn back</small>
                      <strong>Denish Patel</strong>
                      <span id="portrait-studio-note" className="portrait-profile-details">
                        <span><b>Role</b> Software Engineering Analyst at BlackRock</span>
                        <span><b>Focus</b> Product design and human-computer interaction</span>
                        <span><b>Education</b> Princeton University, B.S.E. Computer Science</span>
                      </span>
                    </span>
                  </span>
                </button>
                {!portraitFlipped && <figcaption className="home-portrait-caption">turn over</figcaption>}
              </figure>
            </div>

            <svg className="home-mobile-ink" viewBox="0 0 72 54" aria-hidden="true">
              <path d="M8 7 Q34 2 62 8 L65 36 Q43 43 12 37 Z" fill="#ff795d" stroke="#171815" strokeWidth="2" />
              <text x="36" y="28" textAnchor="middle" fill="#171815" fontFamily="var(--font-hand)" fontSize="22">idea!</text>
              <path d="M21 45 Q36 50 52 44" fill="none" stroke="#c8f246" strokeWidth="2" strokeLinecap="round" />
            </svg>

            <nav className="home-stage-actions" aria-label="Explore the portfolio">
              <Link to="/work" className="home-action-tab home-action-tab-primary">
                <span className="home-action-index" aria-hidden="true">01</span>
                <span className="home-action-copy">Explore work</span>
              </Link>
              <Link to="/about" className="home-action-tab home-action-tab-secondary">
                <span className="home-action-index" aria-hidden="true">02</span>
                <span className="home-action-copy">Meet Denish</span>
              </Link>
            </nav>
          </div>

          <p className="home-side-note home-side-note-left">
            build<br />listen<br />draw
          </p>
          <p className="home-side-note home-side-note-right">
            Code meets<br />the human side.
          </p>

          <div className="home-mark-controls">
            <button type="button" onClick={leaveMark}>Leave a mark</button>
            {stickers.length > 0 && <button type="button" onClick={clearMarks}>Clear marks</button>}
            <span className="visually-hidden" role="status">{stickers.length} marks on the page</span>
            {stickers.length >= 5 && <div className="home-field-note">
              <button type="button" aria-expanded={fieldNoteOpen} onClick={() => setFieldNoteOpen(open => !open)}>
                {fieldNoteOpen ? 'Close the field note' : 'Open the field note'}
              </button>
              {fieldNoteOpen && <div className="home-field-note-paper">
                <p>Not every interest needs to become a project to be worth keeping.</p>
                <Link to="/drawer">Visit the one drawer</Link>
              </div>}
            </div>}
          </div>
        </div>
      </header>

      <section className="home-studio" aria-labelledby="studio-title">
        <div className="studio-topline">
          <span>01 / CURRENT OPERATING SYSTEM</span>
        </div>

        <div className="studio-stage">
          <p className="studio-kicker"><span aria-hidden="true"><SparkMark /></span> A small note on how I work</p>
          <h2 className="studio-title" id="studio-title">
            <span className="studio-title-line">Too many tabs.</span>
            <span className="studio-title-line studio-highlight">All on purpose.</span>
          </h2>

          <div className="studio-notes">
            <p className="studio-note">
              I like figuring out how people interact with systems, and how visuals and code can make those interactions clearer. Moving between research, design, and engineering helps me find the right approach.
            </p>
            <div className="studio-tickets">
              <span className="studio-ticket">HUMAN-COMPUTER INTERACTION</span>
              <span className="studio-ticket">PAPER &amp; PENCIL</span>
              <span className="studio-ticket">SOFTWARE, WITH FEELING</span>
            </div>
            <Link to="/about" className="studio-about-link">A little more about me</Link>
          </div>
        </div>

        <div className="home-marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map(copy => (
              <span className="marquee-group" key={copy}>
                <span>BUILD SOMETHING</span><i><SparkMark /></i>
                <span>MAKE IT HUMAN</span><i><SparkMark /></i>
                <span>KEEP THE SKETCHBOOK OPEN</span><i><SparkMark /></i>
                <span>FOLLOW THE QUESTION</span><i><SparkMark /></i>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="home-entryways" id="home-entryways" aria-labelledby="home-entryways-title">
        <div className="home-entryways-inner">
          <div className="home-entryways-heading">
            <div>
              <p className="home-entryways-kicker">02 / EXPLORE THE PORTFOLIO</p>
              <h2 id="home-entryways-title">Three tabs open.<br /><em data-ink-heading="scroll">Pick your rabbit hole.</em></h2>
            </div>
            <div className="home-recruiter-note">
              <span className="home-recruiter-stamp">IN A HURRY?</span>
              <div>
                <p>Recruiters, start here.</p>
                <Link to="/work">Selected work</Link>
              </div>
            </div>
          </div>

          <div className="home-entryways-progress" aria-hidden="true"><span /></div>

          <div className="home-entryways-grid">
            <Link to="/work" className="home-entryway-card" data-route="work">
              <div className="home-entryway-top">
                <span>01 / THE BUILDER</span>
                <span className="home-entryway-icon"><EntrywayIcon name="work" /></span>
              </div>
              <EntrywayPreview front="/images/entryways/atlas.jpg" detail="/images/projects/thesis-case/home.webp" />
              <h3>Selected<br />work</h3>
              <p>Engineering, product design, and HCI research, with the decisions behind each project.</p>
              <div className="home-entryway-bottom"><span>OPEN PROJECT NOTES</span></div>
            </Link>

            <Link to="/about" className="home-entryway-card" data-route="about">
              <div className="home-entryway-top">
                <span>02 / THE PERSON</span>
                <span className="home-entryway-icon"><EntrywayIcon name="about" /></span>
              </div>
              <EntrywayPreview front="/images/entryways/portrait.jpg" />
              <h3>How I<br />connect dots</h3>
              <p>My path from Gujarat to Princeton and into software engineering.</p>
              <div className="home-entryway-bottom"><span>GET TO KNOW ME</span></div>
            </Link>

            <Link to="/art" className="home-entryway-card" data-route="art">
              <div className="home-entryway-top">
                <span>03 / THE SIDE QUEST</span>
                <span className="home-entryway-icon"><EntrywayIcon name="art" /></span>
              </div>
              <EntrywayPreview front="/images/entryways/still-life.jpg" detail="/images/entryways/forms-in-motion.jpg" />
              <h3>Open the<br />sketchbook</h3>
              <p>Drawings, digital experiments, and architectural studies.</p>
              <div className="home-entryway-bottom"><span>SEE THE SIDE QUESTS</span></div>
            </Link>
          </div>

          <div className="home-entryways-footer">
            <span>PORTFOLIO INDEX</span>
            <span>WORK / ABOUT / ART <b><SparkMark /></b></span>
          </div>
        </div>
      </section>
    </div>
  )
}
