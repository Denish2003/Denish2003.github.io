import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ArrowUpRight } from './ArrowUpRight.jsx'
import { CONTACT_LINKS } from '../data/links.js'

const NAV_ACCENTS = {
  lime: 'var(--accent)',
  coral: 'var(--accent-coral)',
  blue: 'var(--accent-blue)',
  teal: 'var(--teal)',
}

export function Nav() {
  const reduceMotion = useReducedMotion()
  const menuButtonRef = useRef(null)
  const menuRef = useRef(null)
  const firstMenuLinkRef = useRef(null)
  const menuWasOpenRef = useRef(false)
  const navPillRef = useRef(null)
  const navMarkerRef = useRef(null)
  const navSparkRef = useRef(null)
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useLayoutEffect(() => {
    const pill = navPillRef.current
    const marker = navMarkerRef.current
    const activeLink = pill?.querySelector('a.active')
    if (!pill || !marker || !activeLink) return

    const moveMarker = () => {
      const accent = NAV_ACCENTS[activeLink.dataset.accent] ?? NAV_ACCENTS.lime
      marker.style.setProperty('--nav-active-color', accent)
      const position = { x: activeLink.offsetLeft, width: activeLink.offsetWidth }

      if (reduceMotion) {
        gsap.set(marker, position)
        return
      }

      gsap.to(marker, {
        ...position,
        duration: 0.65,
        ease: 'elastic.out(1, 0.72)',
        overwrite: true,
      })
    }

    moveMarker()
    window.addEventListener('resize', moveMarker)
    return () => {
      window.removeEventListener('resize', moveMarker)
      gsap.killTweensOf(marker)
    }
  }, [pathname, reduceMotion])

  useEffect(() => {
    if (!navSparkRef.current || reduceMotion) return
    const spin = gsap.to(navSparkRef.current, {
      rotation: 360,
      duration: 18,
      repeat: -1,
      ease: 'none',
    })
    return () => { spin.kill() }
  }, [reduceMotion])

  useEffect(() => {
    if (!menuOpen || reduceMotion) return
    const links = menuRef.current?.querySelectorAll('a')
    if (!links?.length) return
    const reveal = gsap.fromTo(links,
      { opacity: 0.4, y: 30, rotation: 1.5 },
      { opacity: 1, y: 0, rotation: 0, duration: 0.7, stagger: 0.075, delay: 0.08, ease: 'back.out(1.35)', clearProps: 'transform' },
    )
    return () => { reveal.kill() }
  }, [menuOpen, reduceMotion])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    if (!menuOpen) {
      if (menuWasOpenRef.current) {
        const focusTarget = menuButtonRef.current?.getClientRects().length
          ? menuButtonRef.current
          : navPillRef.current?.querySelector('a.active')
        focusTarget?.focus({ preventScroll: true })
        menuWasOpenRef.current = false
      }
      return
    }

    menuWasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }
      if (event.key === 'Tab') {
        const links = menuRef.current?.querySelectorAll('a[href]')
        const firstLink = links?.[0]
        const lastLink = links?.[links.length - 1]
        const focusOutsideMenu = !menuRef.current?.contains(document.activeElement)
        if (event.shiftKey && (document.activeElement === firstLink || focusOutsideMenu)) {
          event.preventDefault()
          lastLink?.focus({ preventScroll: true })
        } else if (!event.shiftKey && (document.activeElement === lastLink || focusOutsideMenu)) {
          event.preventDefault()
          firstLink?.focus({ preventScroll: true })
        }
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    const desktop = window.matchMedia('(min-width: 769px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    closeOnDesktop()
    firstMenuLinkRef.current?.focus({ preventScroll: true })

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
        <NavLink to="/" className="nav-logo" aria-label="Denish home" onClick={close}>
          <span className="nav-wordmark" aria-hidden="true">Denish</span>
          <span className="nav-logo-period" aria-hidden="true">.</span>
          <svg ref={navSparkRef} className="nav-spark" aria-hidden="true" viewBox="0 0 24 24">
            <path d="M12 1.8c1.1 4.1 1.9 6.1 3.2 7.1 1 .8 3.1 1.2 7 3.1-3.9 1.2-6 2-7.1 3.3-.9 1-1.6 3.4-3.1 6.9-1.1-3.8-1.9-6-3.2-7.1-1-.9-3.2-1.5-6.9-3.1 3.8-1.2 6-1.9 7.1-3.2 1-1.1 1.7-3.4 3-7Z" />
          </svg>
        </NavLink>

        <div className="nav-pill" ref={navPillRef}>
          <span className="nav-marker" ref={navMarkerRef} aria-hidden="true" />
          <NavLink to="/" data-accent="lime" className={({isActive}) => isActive ? 'active' : ''} end onClick={close}>
            <span className="nav-link-index" aria-hidden="true">01</span><span>Home</span>
          </NavLink>
          <NavLink to="/work" data-accent="coral" className={({isActive}) => isActive ? 'active' : ''} onClick={close}>
            <span className="nav-link-index" aria-hidden="true">02</span><span>Work</span>
          </NavLink>
          <NavLink to="/art" data-accent="blue" className={({isActive}) => isActive ? 'active' : ''} onClick={close}>
            <span className="nav-link-index" aria-hidden="true">03</span><span>Art</span>
          </NavLink>
          <NavLink to="/about" data-accent="teal" className={({isActive}) => isActive ? 'active' : ''} onClick={close}>
            <span className="nav-link-index" aria-hidden="true">04</span><span>About</span>
          </NavLink>
          <NavLink to="/drawer" data-accent="coral" className={({isActive}) => isActive ? 'active' : ''} onClick={close}>
            <span className="nav-link-index" aria-hidden="true">05</span><span>One drawer</span>
          </NavLink>
        </div>

        <div className="nav-right">
          <a href={CONTACT_LINKS.linkedin.href} className="nav-social" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.linkedin.label} <ArrowUpRight /></a>
          <a href={CONTACT_LINKS.github.href} className="nav-social" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.github.label} <ArrowUpRight /></a>
          <a href={CONTACT_LINKS.email.href} className="nav-social">{CONTACT_LINKS.email.address}</a>
        </div>

        <button
          ref={menuButtonRef}
          className={`hamburger${menuOpen ? ' open' : ''}`}
          type="button"
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div
        ref={menuRef}
        id="mobile-navigation"
        className={`mobile-menu${menuOpen ? ' open' : ''}`}
        role="navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <p className="mobile-menu-label">Navigation</p>
        <NavLink ref={firstMenuLinkRef} to="/" className={({isActive}) => isActive ? 'active' : ''} end onClick={close}><span className="mobile-menu-index">01</span>Home</NavLink>
        <NavLink to="/work" className={({isActive}) => isActive ? 'active' : ''} onClick={close}><span className="mobile-menu-index">02</span>Work</NavLink>
        <NavLink to="/art" className={({isActive}) => isActive ? 'active' : ''} onClick={close}><span className="mobile-menu-index">03</span>Art</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''} onClick={close}><span className="mobile-menu-index">04</span>About</NavLink>
        <NavLink to="/drawer" className={({isActive}) => isActive ? 'active' : ''} onClick={close}><span className="mobile-menu-index">05</span>The one drawer</NavLink>
        <a href={CONTACT_LINKS.email.href} onClick={close} className="mobile-email">{CONTACT_LINKS.email.address}</a>
      </div>
    </>
  )
}
