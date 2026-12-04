import { Link } from 'react-router-dom'
import { TIMELINE } from '../data/content.js'
import { CONTACT_LINKS } from '../data/links.js'

const SKILLS = [
  {
    title: 'Design',
    items: ['Figma - prototyping & design systems','Low & high-fidelity wireframing','User research & focus groups','Interaction & accessibility design','Adobe Photoshop · Illustrator · InDesign','Usability heuristics evaluation','Procreate · Canva · Rhino'],
  },
  {
    title: 'Engineering',
    items: ['React · TypeScript · HTML/CSS','Python · Java · SQL','Node.js · Express','AWS Bedrock · S3 · Streamlit','Git · GitHub','ARM Assembly · Arduino','AI tools (Claude, Gemini, GPT)'],
  },
  {
    title: 'Research',
    items: ['Qualitative & quantitative evaluation','User interviewing','Empirical study design','Large-scale data analysis','Human-Computer Interaction','Computer Vision fundamentals'],
  },
  {
    title: 'Art & Making',
    items: ['Oil painting & soft pastels','Pencil & charcoal drawing','Digital illustration (Procreate)','Architectural modeling (Rhino)','Photography composition'],
  },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <div className="about-hero">
        <div>
          <h1 className="big-name">Hi, I'm<br />Denish<span style={{ color: 'var(--accent)' }}>.</span></h1>
          <p className="about-tagline">
            Software engineer, product designer, and occasional painter.
          </p>
          <div className="about-copy">
            <p>
              I grew up in New Jersey and found myself at Princeton studying Computer Science
              with a minor in Statistics &amp; Machine Learning. That&apos;s not a flex; it&apos;s
              a confession: I genuinely cannot pick a lane.
            </p>
            <p>
              I believe the most interesting work happens at the edges of disciplines. Code and
              design aren&apos;t opposites; they&apos;re the same impulse: take something messy and
              make it clear, useful, and maybe beautiful.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/work" className="btn btn-primary">Browse projects →</Link>
          </div>
        </div>
        <div>
          <img src="/images/images/Denish.jpg" alt="Denish Patel" className="about-hero-photo" />
        </div>
      </div>

      {/* Skills */}
      <div className="skills-section section">
        <h2 className="section-title">Skills and tools</h2>
        <div className="skills-grid">
          {SKILLS.map(cat => (
            <div key={cat.title} className="skill-card">
              <div className="skill-card-title">{cat.title}</div>
              <div className="skill-list">
                {cat.items.map(item => <div key={item} className="skill-item">{item}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="exp-section section">
        <h2 className="section-title" style={{ marginBottom: 0 }}>Experience</h2>
        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div key={i} className="tl-item">
              <div className="tl-track">
                <div className="tl-dot" />
                <div className="tl-date">{item.date}</div>
              </div>
              <div className="tl-body">
                <div className="tl-role">{item.role}</div>
                <div className="tl-company">{item.company}</div>
                {item.desc && <div className="tl-desc">{item.desc}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="section" style={{ borderTop: '1px solid var(--border)' }}>
        <p className="section-label">Education</p>
        <h2 className="section-title">Princeton University</h2>
        <p style={{ fontSize: 'clamp(15px,1.6vw,18px)', color: 'var(--text-2)', marginTop: '1rem', marginBottom: '3rem' }}>
          B.S.E. in Computer Science · Sep 2022 – May 2026<br />
          <span style={{ color: 'var(--muted)', fontSize: '0.9em' }}>
            Minor: Statistics & Machine Learning
          </span>
        </p>
        <div className="skills-grid">
          <div className="skill-card">
            <div className="skill-card-title">Coursework</div>
            <div className="skill-list">
              {['Human-Computer Interaction','Computer Vision','Machine Learning','System Design','Algorithms & Data Structures','Programming Systems'].map(c => (
                <div key={c} className="skill-item">{c}</div>
              ))}
            </div>
          </div>
          <div className="skill-card">
            <div className="skill-card-title">Activities</div>
            <div className="skill-list">
              {['Google SWEP via Basta (2024–2025)','Scholar Institute Fellows Program','CodePath participant','Society of Asian Engineers','Princeton AI Alignment','NJ SEEDS Alum & Volunteer','Princeton Robotics Club'].map(a => (
                <div key={a} className="skill-item">{a}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="contact-section section">
        <h2 className="section-title">Contact</h2>
        <div className="contact-links">
          <a href={CONTACT_LINKS.email.href} className="contact-item">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            {CONTACT_LINKS.email.address}
          </a>
          <a href="tel:+19293719720" className="contact-item">
            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            +1 (929) 371-9720
          </a>
          <a href={CONTACT_LINKS.linkedin.href} className="contact-item" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.linkedin.label} ↗</a>
          <a href={CONTACT_LINKS.github.href} className="contact-item" target="_blank" rel="noopener noreferrer">{CONTACT_LINKS.github.label} ↗</a>
        </div>
      </div>
    </>
  )
}
