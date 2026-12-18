import { ArrowUpRight } from './ArrowUpRight.jsx'
import { Link } from 'react-router-dom'
import { ProjectPreview } from './ProjectPreview.jsx'

const topicTones = {
  'Product design': 'lime',
  'Research': 'teal',
  'UX research': 'teal',
  'Engineering': 'indigo',
  'Learning tools': 'coral',
  'HCI': 'indigo',
  'Graph learning': 'indigo',
}

export function ProjectIndex({ projects }) {
  return <ol className="project-index" aria-label="Projects">
    {projects.map((project, index) => <li key={project.id} className="project-index-item" data-tone={project.tone}>
      <article className="project-record has-preview" data-ink-record>
        <div className="project-record-heading">
          <div className="project-record-meta">
            <span>{project.caseStudy ? 'Case study' : 'Paper'}</span>
            <span>{project.year}</span>
          </div>
          <h2>
            {project.caseStudy
              ? <Link to={`/work/${project.id}`}>{project.title}</Link>
              : project.paper
                ? <a href={project.paper.href} target="_blank" rel="noopener noreferrer">
                    {project.title}<span className="visually-hidden"> (PDF, opens in a new tab)</span>
                  </a>
                : project.title}
          </h2>
        </div>
        <ProjectPreview project={project} priority={index === 0} />
        <div className="project-record-summary">
          <p>{project.desc}</p>
          <p className="project-record-topics">
            {project.topics.map(topic => <span key={topic} data-tone={topicTones[topic]}>{topic}{' '}</span>)}
          </p>
          {project.caseStudy
            ? <Link className="project-read-link" to={`/work/${project.id}`}>Read case study</Link>
            : project.paper && <a className="project-read-link" href={project.paper.href} target="_blank"
                rel="noopener noreferrer">Read paper <span className="visually-hidden">(PDF, opens in a new tab)</span><ArrowUpRight /></a>}
        </div>
      </article>
    </li>)}
  </ol>
}
