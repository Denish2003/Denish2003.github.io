import { Link } from 'react-router-dom'

export function ProjectCard({ project }) {
  const {
    wide,
    year,
    tags,
    title,
    desc,
    link,
    linkLabel = 'View project',
    linkCls = '',
    caseStudy,
    paper,
    pmSignal,
    img,
    cat,
    id,
  } = project

  return (
    <article
      id={id}
      className={`project-card${wide ? ' card-wide' : ''}`}
      data-cat={cat}
    >
      {img && (
        <div className="card-img">
          <img src={img} alt={title} loading="lazy" />
          <div className="card-year">{year}</div>
        </div>
      )}
      <div className="card-body">
        {!img && <p className="card-year-inline">{year}</p>}
        <div className="card-tags">
          {tags.map(t => <span key={t.label} className={`tag ${t.cls}`}>{t.label}</span>)}
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
        {pmSignal && <p className="card-signal">{pmSignal}</p>}
        {(caseStudy || link || paper) && (
          <div className="project-actions">
            {caseStudy && (
              <Link className="project-action" to={caseStudy}>
                View case study →
              </Link>
            )}
            {paper && (
              <a className="project-action" href={paper.href} target="_blank" rel="noopener noreferrer">
                {paper.label} ↗
              </a>
            )}
            {link && (
              <a className={`project-action secondary ${linkCls}`} href={link} target="_blank" rel="noopener noreferrer">
                {linkLabel} ↗
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
