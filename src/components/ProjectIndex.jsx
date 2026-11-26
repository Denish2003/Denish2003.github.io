export function ProjectIndex({ projects }) {
  return (
    <ol className="project-index" aria-label="Projects">
      {projects.map(project => (
        <li key={project.id} id={project.id} className="project-index-item">
          <article className={`project-record${project.img ? ' has-image' : ''}`}>
            <div className="project-record-meta">
              <span>{project.year}</span>
              <div className="project-record-types">
                {project.tags.map(tag => (
                  <span className={`project-type ${tag.cls}`} key={tag.label}>{tag.label}</span>
                ))}
              </div>
            </div>
            <div className="project-record-content">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              {(project.paper || project.link) && (
                <div className="project-record-actions">
                  {project.paper && (
                    <a href={project.paper.href} target="_blank" rel="noopener noreferrer">
                      {project.paper.label} ↗
                    </a>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.linkLabel ?? 'View project'} ↗
                    </a>
                  )}
                </div>
              )}
            </div>
            {project.img && (
              <img
                className="project-record-image"
                src={project.img}
                alt=""
                loading="lazy"
              />
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}
