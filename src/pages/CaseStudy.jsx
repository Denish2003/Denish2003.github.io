import { Link, useParams } from 'react-router-dom'
import { CASE_STUDIES } from '../data/content.jsx'

export default function CaseStudy() {
  const { id } = useParams()
  const study = CASE_STUDIES[id]

  if (!study) {
    return (
      <div className="case-page">
        <div className="case-hero">
          <p className="section-label">Case Study</p>
          <h1 className="big-name">Project not found<span style={{ color: 'var(--accent)' }}>.</span></h1>
          <Link to="/work" className="btn btn-outline">Back to Work</Link>
        </div>
      </div>
    )
  }

  return (
    <main className="case-page">
      <div className="hero-ambient-1" />

      <section className="case-hero">
        <div>
          <p className="section-label">{study.eyebrow}</p>
          <h1 className="big-name">{study.title}</h1>
          <p className="about-tagline">{study.subtitle}</p>
          <div className="case-actions">
            <a href={study.paper.href} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              {study.paper.label} ↗
            </a>
            <Link to="/work" className="btn btn-outline">All projects</Link>
          </div>
        </div>
        <img src={study.heroImg} alt="" className="case-hero-img" />
      </section>

      <section className="case-meta">
        {study.meta.map(item => (
          <div key={item.label} className="case-meta-item">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </section>

      <section className="case-content">
        {study.sections.map(section => (
          <article key={section.title} className="case-section">
            <h2>{section.title}</h2>
            {section.body && <p>{section.body}</p>}
            {section.bullets && (
              <ul>
                {section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
              </ul>
            )}
          </article>
        ))}
      </section>

      {study.screens && (
        <section className="case-screens section" id="screens">
          <p className="section-label">Prototype Screens</p>
          <h2 className="section-title">Product flow snapshots</h2>
          <div className="screen-grid">
            {study.screens.map(screen => (
              <figure key={screen.src} className="screen-card">
                <img src={screen.src} alt={screen.label} loading="lazy" />
                <figcaption>{screen.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="case-artifacts section">
        <p className="section-label">Artifacts</p>
        <h2 className="section-title">Evidence, not just claims</h2>
        <div className="artifact-grid">
          {study.artifacts.map(artifact => (
            artifact.href.startsWith('/work/') && !artifact.href.includes('#')
              ? (
                <Link key={artifact.label} to={artifact.href} className="artifact-link">
                  {artifact.label} →
                </Link>
              )
              : (
                <a key={artifact.label} href={artifact.href} className="artifact-link">
                  {artifact.label} →
                </a>
              )
          ))}
        </div>
      </section>
    </main>
  )
}
