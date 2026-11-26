import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ProjectIndex } from '../components/ProjectIndex.jsx'
import { PROJECTS } from '../data/content.jsx'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'design', label: 'Product design' },
  { id: 'eng', label: 'Engineering' },
  { id: 'research', label: 'Research' },
]

export default function Work() {
  const pageRef = useRef(null)
  const [activeFilter, setActiveFilter] = useState('all')
  const visibleProjects = PROJECTS.filter(
    project => activeFilter === 'all' || project.cat === activeFilter
  )

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo('.work-hero > *',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' }
      )
      gsap.fromTo('.project-index-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, stagger: 0.06, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.project-index', start: 'top 85%', once: true },
        }
      )
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div ref={pageRef}>
      <header className="work-hero">
        <p className="section-label">Work index</p>
        <h1 className="big-name">Projects</h1>
        <p className="section-desc">
          Design, software engineering, research, and data science work.
        </p>
        <div className="work-filter" role="group" aria-label="Filter projects">
          {FILTERS.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn${activeFilter === filter.id ? ' active' : ''}`}
              type="button"
              aria-pressed={activeFilter === filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>

      <section className="work-projects" aria-label="Project list">
        {visibleProjects.length > 0
          ? <ProjectIndex projects={visibleProjects} />
          : <p className="empty-state">No projects match this filter.</p>
        }
      </section>
    </div>
  )
}
