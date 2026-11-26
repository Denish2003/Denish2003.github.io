import { useState, useEffect, useCallback, useRef } from 'react'
import { gsap } from 'gsap'
import { ART_ITEMS } from '../data/content.jsx'

const FILTERS = [
  { id: 'all',          label: 'All' },
  { id: 'drawing',      label: 'Drawing' },
  { id: 'digital',      label: 'Digital' },
  { id: 'architecture', label: 'Architecture' },
]

export default function Art() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [lightboxItem, setLightboxItem] = useState(null)
  const triggerRef = useRef(null)
  const closeButtonRef = useRef(null)

  const visible = ART_ITEMS.filter(
    item => activeFilter === 'all' || item.cat === activeFilter
  )

  /* ── entrance animation ── */
  useEffect(() => {
    gsap.fromTo('.art-hero > *',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    )
  }, [])

  /* ── re-animate gallery on filter change ── */
  useEffect(() => {
    gsap.fromTo('.gallery-item',
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1, stagger: 0.04, duration: 0.55, ease: 'power3.out' }
    )
  }, [activeFilter])

  const closeLb = useCallback(() => setLightboxItem(null), [])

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
      <div className="hero-ambient-1" />
      <div className="hero-ambient-2" />

      {lightboxItem && (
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
        </div>
      )}

      <div className="art-hero">
        <p className="section-label">Creative Work</p>
        <h1 className="big-name" style={{ fontSize: 'clamp(52px,8vw,110px)' }}>
          Art &amp;<br /><em>Making.</em>
        </h1>
        <p className="about-tagline" style={{ maxWidth: 560, marginTop: '1.5rem' }}>
          When I'm not writing code or designing interfaces, I'm drawing, painting, or building
          physical things. The same eye that makes a good UI makes a good painting.
          Click any piece to enlarge.
        </p>
        <div className="gallery-filter">
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={`filter-btn${activeFilter === f.id ? ' active' : ''}`}
              aria-pressed={activeFilter === f.id}
              onClick={() => setActiveFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-grid">
        {visible.map((item, i) => (
          <button
            key={`${item.src}-${i}`}
            className="gallery-item"
            type="button"
            aria-label={`View ${item.label} larger`}
            onClick={event => {
              triggerRef.current = event.currentTarget
              setLightboxItem(item)
            }}
          >
            <img src={item.src} alt="" loading="lazy" />
            <div className="gallery-overlay">
              <span className="gallery-label">{item.label}</span>
            </div>
          </button>
        ))}
      </div>
    </>
  )
}
