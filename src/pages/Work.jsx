import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { PROJECTS } from '../data/content.jsx'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = [
  { id: 'all',      label: 'All' },
  { id: 'design',   label: 'Product Design' },
  { id: 'eng',      label: 'Engineering' },
  { id: 'research', label: 'Research' },
]

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all')

  useEffect(() => {
    gsap.fromTo('.work-hero > *',
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
    )
    gsap.fromTo('.project-card',
      { opacity: 0, y: 50, scale: 0.98 },
      {
        opacity: 1, y: 0, scale: 1,
        stagger: 0.09, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: '.work-page-grid', start: 'top 85%', once: true },
      }
    )
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  const visibleProjects = PROJECTS.filter(
    project => activeFilter === 'all' || project.cat === activeFilter
  )

  return (
    <>
      <div className="hero-ambient-1" />

      <div className="work-hero">
        <p className="section-label">Portfolio</p>
        <h1 className="big-name" style={{ fontSize: 'clamp(52px,8vw,110px)' }}>
          Selected<br /><em>Work.</em>
        </h1>
        <p className="about-tagline" style={{ maxWidth: 520, marginTop: '1.5rem' }}>
          Projects in product design, software engineering, research, and data science.
        </p>
        <div className="work-filter">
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

      <div className="work-page-grid">
        <h2 className="visually-hidden">Projects</h2>
        {visibleProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="contact-section section" style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-label">Let's Connect</p>
        <h2 className="section-title">Get in touch</h2>
        <div className="contact-links">
          <a href="mailto:dp9798@alumni.princeton.edu" className="contact-item">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            dp9798@alumni.princeton.edu
          </a>
          <a href="https://linkedin.com/in/denishpatel13" className="contact-item" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/Denish2003" className="contact-item" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
    </>
  )
}
