import { SparkMark } from '../components/SparkMark.jsx'
import { watchAnimationVisibility } from '../utils/animationVisibility.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { TIMELINE } from '../data/content.js'
import { CONTACT_LINKS } from '../data/links.js'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function ContactIcon({ type }) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'email' && <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>}
    {type === 'linkedin' && <><path d="M5 9v11M10 20V9h4v2c1-2 5-3 5 2v7M14 13v7" /><circle cx="5" cy="5" r="1.5" /></>}
    {type === 'github' && <path d="M9 20c-4 1-4-2-6-3m12 4v-3.2c0-1-.3-1.7-.8-2.1 2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6c.1-.4.5-2-.2-3.5 0 0-1.1-.3-3.7 1.4a13 13 0 0 0-6.7 0C5.2 2.2 4.1 2.5 4.1 2.5 3.4 4 3.8 5.6 4 6a4.7 4.7 0 0 0-1.3 3.7c0 4.7 2.8 5.7 5.5 6-.4.4-.8 1.2-.8 2.3v3" />}
  </svg>
}

const SKILLS = [
  {
    title: 'Design',
    items: ['Figma - prototyping & design systems','Low & high-fidelity wireframing','User research & focus groups','Interaction & accessibility design','Adobe Photoshop, Illustrator, InDesign','Usability heuristics evaluation','Procreate, Canva, Rhino'],
  },
  {
    title: 'Engineering',
    items: ['React, TypeScript, HTML/CSS','Python, Java, SQL','Node.js, Express','AWS Bedrock, S3, Streamlit','Git, GitHub','ARM Assembly, Arduino','AI tools (Claude, Gemini, GPT)'],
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

const SKILL_MARKS = [
  <><rect x="25" y="12" width="66" height="38" rx="2" /><path d="M17 25h18M26 16v18M77 43h25M90 34v18M38 40c12-28 25-28 42-13" /><circle cx="38" cy="40" r="3" /><circle cx="80" cy="27" r="3" /></>,
  <><path d="M43 13 24 31l19 18M77 13l19 18-19 18M66 9 53 53" /><path d="M15 12h8M15 12v8M105 50h-8M105 50v-8" /></>,
  <><path d="M22 10v42h79M29 43l19-14 18 6 24-21" /><circle cx="48" cy="29" r="3" /><circle cx="66" cy="35" r="3" /><circle cx="90" cy="14" r="3" /></>,
  <><path d="m29 44 39-31 9 10-39 31zM62 18l9 10M29 44l-8 10 17-1M81 13c9-5 15-3 20 0M84 23c9-5 15-4 20-1" /></>,
]

function SkillMark({ index }) {
  return <svg data-ink-draw className="skill-mark" viewBox="0 0 120 62" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {SKILL_MARKS[index]}
  </svg>
}

export default function About() {
  const reduceMotion = useReducedMotion()
  const aboutRef = useRef(null)

  useGSAP(() => {
    if (reduceMotion) return

    const root = aboutRef.current
    const marquee = root?.querySelector('.about-marquee-track')
    const doodlePath = root?.querySelector('.about-doodle-path')
    if (!root) return

    const stopWatching = []
    if (marquee?.parentElement) {
      const loop = gsap.to(marquee, { xPercent: -50, duration: 28, repeat: -1, ease: 'none' })
      stopWatching.push(watchAnimationVisibility(marquee.parentElement, loop))
    }

    const orbit = root.querySelector('.about-orbit')
    if (orbit) {
      const loop = gsap.to(orbit, { rotation: 360, duration: 24, repeat: -1, ease: 'none' })
      stopWatching.push(watchAnimationVisibility(orbit, loop))
    }

    if (doodlePath) {
      const length = doodlePath.getTotalLength()
      gsap.set(doodlePath, { strokeDasharray: length, strokeDashoffset: length })
      gsap.to(doodlePath, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: doodlePath, start: 'top 82%', once: true },
      })
    }

    const timeline = root.querySelector('.timeline')
    const progressLine = root.querySelector('.timeline-ink')
    if (timeline && progressLine) {
      gsap.to(progressLine, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: timeline, start: 'top 68%', end: 'bottom 60%', scrub: 0.6 },
      })
    }

    ScrollTrigger.batch(root.querySelectorAll('.tl-dot'), {
      start: 'top 82%',
      once: true,
      onEnter: dots => gsap.fromTo(dots,
        { scale: 0, rotation: -90 },
        { scale: 1, rotation: 0, duration: 0.55, stagger: 0.12, ease: 'back.out(2)', clearProps: 'transform' },
      ),
    })
    return () => stopWatching.forEach(stop => stop())
  }, { scope: aboutRef, dependencies: [reduceMotion], revertOnUpdate: true })

  return (
    <div className="about-page" ref={aboutRef}>
      <header className="about-hero">
        <div className="about-hero-inner">
          <div className="about-masthead">
            <span>FIELD NOTES <b>001</b></span>
            <span>NEW JERSEY ↔ PRINCETON</span>
            <span>SOFTWARE × STUDIO</span>
          </div>

          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <p className="about-eyebrow" data-gsap-reveal>ABOUT ME</p>
              <h1 className="big-name about-title" data-gsap-split>
                Hi, I&apos;m<br />Denish<span className="about-title-dot">.</span>
              </h1>
            </div>

            <div className="about-portrait-stage" data-gsap-reveal>
              <div className="about-orbit" aria-hidden="true">
                <span>CURIOUS BY DEFAULT</span>
              </div>
              <div className="about-photo-frame" data-gsap-tilt="true">
                <img src="/images/optimized/denish-portrait.jpg" alt="Denish Patel" className="about-hero-photo" />
                <span className="about-photo-corner" aria-hidden="true">DP / 26</span>
              </div>
              <span className="about-portrait-note">can't pick a lane<br />won't pick one</span>
              <span className="about-portrait-sticker" aria-hidden="true">STAY<br />CURIOUS</span>
              <svg className="about-portrait-doodle" viewBox="0 0 170 100" fill="none" aria-hidden="true">
                <path className="about-doodle-path" d="M5 74C35 86 47 10 84 19c27 7 11 63 42 57 16-3 23-19 38-41" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <p className="about-photo-caption">Denish Patel</p>
            </div>

            <div className="about-copy-group" data-gsap-reveal>
              <div className="about-copy">
                <p>
                  I was born and raised in a small village in Gujarat, India and moved to Jersey City,
                  New Jersey in 2017. The move came with the usual challenges: a language barrier,
                  cultural shock, and a new way of living right across the river from New York
                  City. I spent a lot of late nights figuring out the American education system, from AP classes and financial aid to which opportunities to pursue. I learned to look for a path even when I couldn&apos;t see one yet.
                </p>
                <p>
                  At Princeton, I studied Computer Science with a minor in Statistics &amp; Machine Learning and explored architecture, art, and human-centered design. I genuinely can&apos;t pick a lane.
                </p>
                <p>
                  I approach code and design the same way. I take something messy and try to make it clear, useful, and maybe beautiful.
                </p>
                <p>
                  Today I&apos;m a Software Engineering Analyst on BlackRock&apos;s Aladdin
                  Platform Engineering team in Atlanta, working on control planes and
                  Kubernetes. Outside of work, I keep coming back to AI ethics and how people
                  interact with AI, which is what my senior thesis was about.
                </p>
              </div>
              <Link to="/work" className="btn btn-primary about-hero-cta">Browse projects</Link>
            </div>
          </div>

          <div className="about-hero-footer">
            <span>CS + STATISTICS &amp; MACHINE LEARNING</span>
            <span>ARCHITECTURE, ART & DESIGN</span>
          </div>
        </div>
      </header>

      <section className="about-drawer-invitation" aria-label="The one drawer">
        <span>OUTSIDE THE CASE STUDIES</span>
        <p>A class magazine feature, photographs, a collage, and notes I’ve kept.</p>
        <Link to="/drawer">Open the one drawer</Link>
      </section>

      <div className="about-marquee" aria-hidden="true">
        <div className="about-marquee-track">
          {[0, 1].map(copy => (
            <div className="about-marquee-group" key={copy}>
              <span>CODE <b><SparkMark /></b> DRAW <b><SparkMark /></b> QUESTION <b><SparkMark /></b> MAKE A MESS <b><SparkMark /></b> MAKE IT WORK <b><SparkMark /></b></span>
            </div>
          ))}
        </div>
      </div>

      {/* Skills */}
      <div className="skills-section section">
        <p className="section-label">SKILLS</p>
        <h2 className="section-title" data-gsap-split="scroll">Tools and methods</h2>
        <div className="skills-grid">
          {SKILLS.map((cat, index) => (
            <div key={cat.title} className="skill-card" data-discipline={index} data-gsap-reveal>
              <SkillMark index={index} />
              <div className="skill-card-title"><span className="skill-card-index">0{index + 1}</span>{cat.title}</div>
              <div className="skill-list">
                {cat.items.map(item => <div key={item} className="skill-item">{item}</div>)}
              </div>
              <Link className="skill-explore-link" to={['/work?discipline=design', '/work?discipline=eng', '/work?discipline=research', '/art'][index]}>
                {['Explore design projects', 'Explore engineering projects', 'Explore research projects', 'Explore the gallery'][index]}
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="exp-section section">
        <h2 className="section-title" data-gsap-split="scroll" style={{ marginBottom: 0 }}>Experience</h2>
        <div className="timeline">
          <span className="timeline-ink" aria-hidden="true" />
          {TIMELINE.map((item, i) => (
            <div key={i} className="tl-item" data-gsap-reveal>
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
        <h2 className="section-title" data-gsap-split="scroll">Princeton University</h2>
        <p data-gsap-reveal style={{ fontSize: 'clamp(15px,1.6vw,18px)', color: 'var(--text-2)', marginTop: '1rem', marginBottom: '3rem' }}>
          B.S.E. in Computer Science, Sep 2022 – May 2026<br />
          <span style={{ color: 'var(--muted)', fontSize: '0.9em' }}>
            Minor: Statistics & Machine Learning
          </span>
        </p>
        <div className="skills-grid">
          <div className="skill-card" data-gsap-reveal>
            <div className="skill-card-title">Coursework</div>
            <div className="skill-list">
              {['Human-Computer Interaction','Computer Vision','Machine Learning','System Design','Algorithms & Data Structures','Programming Systems'].map(c => (
                <div key={c} className="skill-item">{c}</div>
              ))}
            </div>
          </div>
          <div className="skill-card" data-gsap-reveal>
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
      <section className="contact-section section" aria-labelledby="contact-title">
        <div className="contact-copy">
          <h2 className="section-title" id="contact-title" data-gsap-split="scroll">Let’s talk.</h2>
          <p className="contact-intro">Have a project, research question, or role in mind?</p>
          <div className="contact-links" data-gsap-reveal>
            <a href={CONTACT_LINKS.email.href} className="contact-link">
              <ContactIcon type="email" /> Email
            </a>
            <a className="contact-link" href={CONTACT_LINKS.linkedin.href} target="_blank" rel="noopener noreferrer"><ContactIcon type="linkedin" /> {CONTACT_LINKS.linkedin.label}</a>
            <a className="contact-link" href={CONTACT_LINKS.github.href} target="_blank" rel="noopener noreferrer"><ContactIcon type="github" /> {CONTACT_LINKS.github.label}</a>
          </div>
        </div>
        <div className="contact-illustration" aria-hidden="true">
          <svg viewBox="0 0 340 230" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path className="contact-flight" d="M18 187C42 160 73 183 91 159S77 124 64 136s9 38 35 25c24-12 32-36 52-47" />
            <g className="contact-envelope" transform="rotate(-9 231 100)">
              <path d="M143 61Q222 57 305 63L302 150Q225 154 145 149Z" />
              <path d="M145 64Q185 90 223 112Q263 90 303 65 M146 147L199 99 M301 149L248 99" />
              <path className="contact-seal" d="M218 107q-7-8-12-1t14 18q20-12 16-20t-15 2Z" />
            </g>
            <path className="contact-spark" d="M292 32l3-13m8 20 12-8m-2 21 14-2 M155 42l-7-12m-3 21-14-4" />
          </svg>
          <span>Send a note</span>
        </div>
      </section>
    </div>
  )
}
