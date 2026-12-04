import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { CONTACT_LINKS } from '../data/links.js'

export function Nav() {
  const menuButtonRef = useRef(null)
  const menuRef = useRef(null)
  const firstMenuLinkRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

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
        if (event.shiftKey && document.activeElement === firstLink) {
          event.preventDefault()
          lastLink?.focus()
        } else if (!event.shiftKey && document.activeElement === lastLink) {
          event.preventDefault()
          firstLink?.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)
    firstMenuLinkRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      menuButtonRef.current?.focus()
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
        <NavLink to="/" className="nav-logo" onClick={close}>Denish<span>.</span></NavLink>

        <div className="nav-pill">
          <NavLink to="/"      className={({isActive}) => isActive ? 'active' : ''} end onClick={close}>Home</NavLink>
          <NavLink to="/work"  className={({isActive}) => isActive ? 'active' : ''} onClick={close}>Work</NavLink>
          <NavLink to="/art"   className={({isActive}) => isActive ? 'active' : ''} onClick={close}>Art</NavLink>
          <NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''} onClick={close}>About</NavLink>
        </div>

        <div className="nav-right">
          <a href={CONTACT_LINKS.linkedin.href} className="nav-social" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.linkedin.label} ↗</a>
          <a href={CONTACT_LINKS.github.href} className="nav-social" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.github.label} ↗</a>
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
        <NavLink ref={firstMenuLinkRef} to="/"      onClick={close}>Home</NavLink>
        <NavLink to="/work"  onClick={close}>Work</NavLink>
        <NavLink to="/art"   onClick={close}>Art</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <a href={CONTACT_LINKS.email.href} onClick={close} className="mobile-email">{CONTACT_LINKS.email.address}</a>
      </div>
    </>
  )
}
