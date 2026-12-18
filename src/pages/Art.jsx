import { SparkMark } from '../components/SparkMark.jsx'
import { watchAnimationVisibility } from '../utils/animationVisibility.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { artThumbnails } from '../data/optimized-media.js'
import { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ART_ITEMS } from '../data/content.js'
import { ChoiceStrip } from '../components/ChoiceStrip.jsx'

gsap.registerPlugin(useGSAP)

const FILTERS = [
  { id: 'all',          label: 'All' },
  { id: 'drawing',      label: 'Drawing' },
  { id: 'digital',      label: 'Digital' },
  { id: 'architecture', label: 'Architecture' },
]

export default function Art() {
  const reduceMotion = useReducedMotion()
  const artPageRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const [flippedItems, setFlippedItems] = useState(() => new Set())
  const [lightboxItem, setLightboxItem] = useState(null)
  const triggerRef = useRef(null)
  const galleryCardRefs = useRef(new Map())
  const closeButtonRef = useRef(null)
  const animationRef = useRef(null)
  const closingRef = useRef(false)
  const visibleCount = ART_ITEMS.filter(item => activeFilter === 'all' || item.cat === activeFilter).length

  useGSAP(() => {
    if (reduceMotion) return
    const root = artPageRef.current
    const ticker = root?.querySelector('.art-ticker-track')
    const doodle = root?.querySelector('.art-orbit-doodle')
    const stopWatching = []
    if (ticker?.parentElement) {
      const loop = gsap.to(ticker, { xPercent: -50, duration: 26, repeat: -1, ease: 'none' })
      stopWatching.push(watchAnimationVisibility(ticker.parentElement, loop))
    }
    if (doodle) {
      const loop = gsap.to(doodle, { rotation: 12, duration: 2.4, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      stopWatching.push(watchAnimationVisibility(doodle, loop))
    }
    return () => stopWatching.forEach(stop => stop())
  }, { scope: artPageRef, dependencies: [reduceMotion], revertOnUpdate: true })

  // Reintroduce the visible artwork when the collection filter changes.
  useGSAP(() => {
    if (reduceMotion || !artPageRef.current) return
    const images = Array.from(artPageRef.current.querySelectorAll('.gallery-card:not([hidden]) .gallery-face-front img'))
      .filter(image => image.getBoundingClientRect().top < window.innerHeight * 1.2)
      .slice(0, 12)
    if (!images.length) return
    gsap.fromTo(images, { clipPath: 'inset(0 0 12% 0)' }, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.55,
      stagger: 0.035,
      ease: 'power3.out',
      clearProps: 'clipPath',
    })
  }, { scope: artPageRef, dependencies: [activeFilter, reduceMotion], revertOnUpdate: true })

  const selectFilter = filterId => {
    if (filterId === activeFilter) return
    setActiveFilter(filterId)
  }

  const setCardFlipped = (item, isFlipped) => {
    setFlippedItems(current => {
      const next = new Set(current)
      if (isFlipped) next.add(item.src)
      else next.delete(item.src)
      return next
    })

    window.requestAnimationFrame(() => {
      const card = galleryCardRefs.current.get(item.src)
      card?.querySelector(isFlipped ? '.gallery-face-back' : '.gallery-face-front')?.focus()
    })
  }

  const closeLb = useCallback(() => {
    if (!lightboxItem || closingRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setLightboxItem(null)
      return
    }

    closingRef.current = true
    animationRef.current = gsap.timeline({
      onComplete: () => {
        closingRef.current = false
        setLightboxItem(null)
      },
    })
      .to('.lightbox img', {
        autoAlpha: 0,
        scale: 0.86,
        rotation: 3,
        y: 24,
        duration: 0.28,
        ease: 'power3.in',
      })
      .to('.lightbox', { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 0.05)
  }, [lightboxItem])

  useLayoutEffect(() => {
    if (!lightboxItem || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    animationRef.current = gsap.timeline()
      .fromTo('.lightbox',
        { autoAlpha: 0, backgroundColor: 'rgba(8, 8, 10, 0)' },
        { autoAlpha: 1, backgroundColor: 'rgba(8, 8, 10, 0.96)', duration: 0.36, ease: 'power2.out' },
        0,
      )
      .fromTo('.lightbox img',
        { autoAlpha: 0, scale: 0.82, rotation: -4, y: 28, clipPath: 'inset(12% 12% round 12px)' },
        { autoAlpha: 1, scale: 1, rotation: 0, y: 0, clipPath: 'inset(0% 0% round 0px)', duration: 0.72, ease: 'power4.out' },
        0.04,
      )
      .fromTo('.lightbox-close',
        { autoAlpha: 0, scale: 0, rotation: -90 },
        { autoAlpha: 1, scale: 1, rotation: 0, duration: 0.42, ease: 'back.out(1.7)' },
        0.3,
      )

    return () => animationRef.current?.kill()
  }, [lightboxItem])

  useEffect(() => {
    if (!lightboxItem) return

    const previousOverflow = document.body.style.overflow
    const onKeyDown = event => {
      if (event.key === 'Escape') closeLb()
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButtonRef.current?.focus()
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus()
    }
  }, [lightboxItem, closeLb])

  return (
    <>
      {lightboxItem && createPortal(
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxItem.label} artwork`}
          onClick={event => {
            if (event.target === event.currentTarget) closeLb()
          }}
        >
          <button
            ref={closeButtonRef}
            className="lightbox-close"
            type="button"
            aria-label="Close artwork viewer"
            onClick={closeLb}
          >
            ×
          </button>
          <img src={lightboxItem.src} alt={lightboxItem.label} />
        </div>,
        document.body,
      )}

      <div className="art-page" ref={artPageRef}>
        <header className="art-hero">
          <div className="art-masthead">
            <span>OPEN SKETCHBOOK <b>VOL. 01</b></span>
            <span>NOT EVERYTHING NEEDS A PURPOSE</span>
          </div>
          <div className="art-hero-layout">
            <div className="art-hero-heading">
              <p className="art-eyebrow" data-gsap-reveal>STUDIO COLLECTION</p>
              <h1 className="big-name art-title" data-gsap-split>
                Art &amp;<br /><em>Making.</em>
              </h1>
              <svg data-ink-draw className="art-title-scribble" viewBox="0 0 310 36" fill="none" aria-hidden="true">
                <path d="M4 23C70 7 180 9 306 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M5 31c84-10 192-8 285-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <aside className="art-hero-note" data-gsap-reveal>
              <svg className="art-orbit-doodle" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                <path d="M50 4 57 37 81 16 66 44 97 50 66 57 85 81 57 66 50 97 43 66 19 85 34 57 3 50 34 43 15 19 43 34 50 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                <circle cx="50" cy="50" r="13" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <p className="art-note-label">A SMALL REMINDER</p>
              <p>Make things because making things feels good.</p>
              <span>— note to self</span>
            </aside>
          </div>
          <div className="art-hero-bottom">
            <p className="about-tagline" data-gsap-reveal>
              Drawings, paintings, digital art, and architecture studies. Select a piece to view it larger.
            </p>
            <p className="art-count"><span>{String(visibleCount).padStart(2, '0')}</span> / {String(ART_ITEMS.length).padStart(2, '0')} pieces</p>
          </div>
          <div className="art-controls">
            <p className="art-control-label">FILTER THE GALLERY <span aria-hidden="true">↓</span></p>
            <ChoiceStrip className="gallery-filter" options={FILTERS} value={activeFilter}
              onChange={selectFilter} label="Filter artwork" />
          </div>
        </header>

        <div className="art-ticker" aria-hidden="true">
          <div className="art-ticker-track">
            {[0, 1].map(copy => (
              <div className="art-ticker-group" key={copy}>
                <span>DRAW IT OUT <b><SparkMark /></b> THINK LATER <b><SparkMark /></b> KEEP MAKING <b><SparkMark /></b> KEEP THE WEIRD ONES <b><SparkMark /></b></span>
              </div>
            ))}
          </div>
        </div>

        <div className="art-gallery">
          <div className="art-gallery-heading">
            <span>THE COLLECTION</span>
            <span>{String(visibleCount).padStart(2, '0')} PIECES</span>
          </div>
          <div className="gallery-grid">
            {ART_ITEMS.map((item, i) => (
              <figure
                key={`${item.src}-${i}`}
                ref={element => {
                  if (element) galleryCardRefs.current.set(item.src, element)
                  else galleryCardRefs.current.delete(item.src)
                }}
                className="gallery-card"
                hidden={activeFilter !== 'all' && item.cat !== activeFilter}
              >
                <div className={`gallery-flip${flippedItems.has(item.src) ? ' is-flipped' : ''}`}>
                  <div className="gallery-front-panel" aria-hidden={flippedItems.has(item.src)}>
                  <button
                    className="gallery-item gallery-face-front"
                    type="button"
                    aria-label={`Show the note for ${item.label}`}
                    aria-expanded={flippedItems.has(item.src)}
                    aria-hidden={flippedItems.has(item.src)}
                    tabIndex={flippedItems.has(item.src) ? -1 : 0}
                    onClick={() => setCardFlipped(item, true)}
                  >
                    <img src={artThumbnails[item.src] ?? item.src} alt="" loading="lazy" decoding="async" />
                    <span className="gallery-caption-title">{item.label}<span className="gallery-note-hint">Read note</span></span>
                  </button>
                  <button
                    className="gallery-zoom"
                    type="button"
                    aria-label={`Open ${item.label} full size`}
                    title="Open full size"
                    tabIndex={flippedItems.has(item.src) ? -1 : 0}
                    onClick={event => {
                      triggerRef.current = event.currentTarget
                      closingRef.current = false
                      setLightboxItem(item)
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.3" />
                      <path d="m15.5 15.5 5 5M10.8 8v5.6M8 10.8h5.6" />
                    </svg>
                  </button>
                  </div>
                  <button
                    className="gallery-face gallery-face-back"
                    type="button"
                    aria-label={`Show artwork for ${item.label}`}
                    aria-describedby={flippedItems.has(item.src) ? `art-note-${i}` : undefined}
                    aria-hidden={!flippedItems.has(item.src)}
                    tabIndex={flippedItems.has(item.src) ? 0 : -1}
                    onClick={() => setCardFlipped(item, false)}
                  >
                    <span className="gallery-note-content">
                      <span className="gallery-note-kicker">Studio note</span>
                      <span className="gallery-caption-title">{item.label}</span>
                      <span className="gallery-caption-meta">
                        <span className="gallery-meta-field">
                          <span className="gallery-meta-label">Medium</span>
                          <span>{item.medium || 'To be added'}</span>
                        </span>
                        <span className="gallery-meta-field">
                          <span className="gallery-meta-label">Year</span>
                          <span>{item.year || 'To be added'}</span>
                        </span>
                      </span>
                      <span className="gallery-caption-note" id={`art-note-${i}`}>
                        {item.note || 'A short note about this piece is coming soon.'}
                      </span>
                    </span>
                  </button>
                </div>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
