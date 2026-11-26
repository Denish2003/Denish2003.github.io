import { useState } from 'react'
import { ProjectIndex } from '../components/ProjectIndex.jsx'
import { PROJECTS } from '../data/content.jsx'

const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'design', label: 'Product design' },
  { id: 'eng', label: 'Engineering' },
  { id: 'research', label: 'Research' },
]

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all')
  const visibleProjects = PROJECTS.filter(
    project => activeFilter === 'all' || project.cat === activeFilter
  )

  return (
    <div>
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
