import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECT_PREVIEWS } from '../data/project-previews.js'


function Chevron({ direction }) {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d={direction === 'previous' ? 'm12 5-5 5 5 5' : 'm8 5 5 5-5 5'}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

export function ProjectPreview({ project, priority = false }) {
  const [selected, setSelected] = useState(0)
  const previews = PROJECT_PREVIEWS[project.id] || [{ src: project.img, label: 'Paper preview' }]
  if (!project.img) return null

  const preview = previews[selected]
  const move = direction => setSelected(current => (current + direction + previews.length) % previews.length)
  const image = <img key={preview.src} src={preview.src} alt="" width="600" height="338"
    loading={priority && selected === 0 ? 'eager' : 'lazy'}
    fetchPriority={priority && selected === 0 ? 'high' : 'auto'} />

  return <div className="project-preview-viewer">
    {project.caseStudy
      ? <Link className="project-preview" to={`/work/${project.id}`}
          aria-label={`Read ${project.title} case study`}>{image}</Link>
      : project.paper
        ? <a className="project-preview project-preview-paper" href={project.paper.href}
            target="_blank" rel="noopener noreferrer"
            aria-label={`Read ${project.title} paper (PDF, opens in a new tab)`}>{image}</a>
        : <div className="project-preview">{image}</div>}
    {previews.length > 1 && <div className="project-preview-controls">
      <span className="project-preview-caption" aria-live="polite">
        {preview.label}
      </span>
      <div className="project-preview-steps">
        <span aria-hidden="true">{selected + 1} / {previews.length}</span>
        <button type="button" onClick={() => move(-1)} aria-label={`Previous ${project.title} preview`}>
          <Chevron direction="previous" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={`Next ${project.title} preview`}>
          <Chevron direction="next" />
        </button>
      </div>
    </div>}
  </div>
}
