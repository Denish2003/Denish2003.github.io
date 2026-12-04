import { Link } from 'react-router-dom'
import { CONTACT_LINKS } from '../data/links.js'

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="footer-logo">Denish<span>.</span></div>
        <div className="footer-copy">© 2026 Denish Patel</div>
      </div>
      <div className="footer-links">
        <Link to="/work">Work</Link>
        <Link to="/art">Art</Link>
        <Link to="/about">About</Link>
        <a href={CONTACT_LINKS.linkedin.href} target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.linkedin.label} ↗</a>
        <a href={CONTACT_LINKS.github.href} target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.github.label} ↗</a>
        <a href={CONTACT_LINKS.email.href}>{CONTACT_LINKS.email.label} ↗</a>
      </div>
    </footer>
  )
}
