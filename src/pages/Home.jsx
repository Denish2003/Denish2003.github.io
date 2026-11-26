import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ParticleCanvas } from '../components/ParticleCanvas.jsx'
import { ProjectIndex } from '../components/ProjectIndex.jsx'
import { PROJECTS } from '../data/content.jsx'

gsap.registerPlugin(ScrollTrigger)

const FEATURED_IDS = ['acmu', 'thesis', 'verisk']
const DONATION_STEPS = [
  { title: 'Consent', detail: 'Set expectations before sharing.' },
  { title: 'Upload', detail: 'Choose a conversation to contribute.' },
  { title: 'Review', detail: 'Read it in context before making a decision.' },
  { title: 'Redact', detail: 'Review flagged personal information.' },
  { title: 'Export', detail: 'Prepare the selected data for donation.' },
  { title: 'Donate', detail: 'Choose whether to contribute the data.' },
]

export default function Home() {
  const pageRef = useRef(null)
  const featuredProjects = PROJECTS.filter(project => FEATURED_IDS.includes(project.id))

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo('.home-hero-content > *',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out' }
      )
      gsap.fromTo('.project-index-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.project-index', start: 'top 85%', once: true },
        }
      )
    }, pageRef)

    return () => context.revert()
  }, [])

  return (
    <div ref={pageRef}>
      <div className="hero-ambient-1" />
      <div className="hero-wrap">
        <ParticleCanvas />
        <header className="hero home-hero">
          <div className="hero-left home-hero-content">
            <p className="hero-eyebrow">Denish Patel / Selected work</p>
            <h1 className="hero-title">
              <span className="hero-title-line">Software and research</span>
              <span className="hero-title-line">about people&apos;s data.</span>
            </h1>
            <p className="hero-sub">
              I studied Computer Science at Princeton and now work in software engineering.
              My projects include research with content moderators, participant-controlled
              data donation, and AI workflows.
            </p>
            <div className="hero-ctas">
              <Link to="/work" className="btn btn-primary">Browse the project index</Link>
            </div>
          </div>
        </header>
      </div>

      <section className="section evidence-section" aria-labelledby="selected-work-title">
        <div className="evidence-heading">
          <p className="section-label">Selected work</p>
          <h2 className="section-title" id="selected-work-title">Projects and research</h2>
        </div>
        <ProjectIndex projects={featuredProjects} />
        <Link to="/work" className="evidence-all-link">See all projects →</Link>
      </section>

      <section className="section donation-section" aria-labelledby="donation-title">
        <div className="donation-heading">
          <p className="section-label">Senior thesis / data donation</p>
          <h2 className="section-title" id="donation-title">
            Participant control, from consent to donation
          </h2>
          <p className="section-desc">
            The thesis explores a participant experience for sharing sensitive AI
            conversation data, with review and redaction before donation.
          </p>
        </div>
        <ol className="donation-rail">
          {DONATION_STEPS.map(step => (
            <li className="donation-step" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <a
          className="donation-paper-link"
          href="/papers/thesis-ai-companionship-data-donation.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the thesis paper ↗
        </a>
      </section>

      <section className="section home-contact" aria-labelledby="contact-title">
        <h2 className="section-title" id="contact-title">Get in touch</h2>
        <a href="mailto:dp9798@alumni.princeton.edu">Email Denish ↗</a>
      </section>
    </div>
  )
}
