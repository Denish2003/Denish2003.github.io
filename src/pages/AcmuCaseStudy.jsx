import { ProjectDetails } from '../components/ProjectDetails.jsx'
import { useState } from 'react'
import { CaseSectionLabel } from '../components/CaseSectionLabel.jsx'
import { ProjectBackLink } from '../components/ProjectBackLink.jsx'
import { ArrowUpRight } from '../components/ArrowUpRight.jsx'
import './AcmuCaseStudy.css'

const media = '/images/projects/acmu'
const paper = '/papers/acmu-working-with-workers-world.pdf'

const priorities = [
  {
    id: 'governance', label: 'Governance', title: 'Make union information easier to find',
    finding: 'Members wanted clear information about workers’ rights, elections, and a secure way to participate in voting.',
    decision: 'We gave governance its own page for workers’ rights, election dates, and voting guidance. Most of the content was static, so the union could maintain it.',
  },
  {
    id: 'jobs', label: 'Job postings', title: 'Make opportunities more trustworthy',
    finding: 'Members described misleading or fraudulent job ads. They asked for postings to be restricted to board members or designated administrators and verified before publication.',
    decision: 'We organized the page around a searchable list and a detail view with responsibilities, schedule, salary, and contact information. Administrators would still need to verify postings.',
  },
  {
    id: 'discussion', label: 'Discussion', title: 'Give members room to speak',
    finding: 'Members wanted to discuss experiences anonymously after feeling silenced or banned on other platforms.',
    decision: 'We separated the discussion space from the public site and designed for anonymous participation. We considered Discord and Team Blind, then chose a custom member space for greater control over the experience.',
  },
  {
    id: 'mental-health', label: 'Mental health', title: 'Make urgent support visible',
    finding: 'Members recalled a colleague who needed help at 1 a.m. and could not reach anyone. They asked for resources and immediate support options available around the clock.',
    decision: 'We paired a resource library with an urgent-help action and emergency-contact settings. The team implemented email alerts to registered members and linked to external support resources. An alert does not guarantee a responder.',
  },
  {
    id: 'games', label: 'Games', title: 'Support shared downtime',
    finding: 'Members wanted to play the same games together for stress relief, without downloads or access to their phones at work.',
    decision: 'We included a centralized game directory in the proposed navigation. The mockup shows a browsable collection of games. The paper describes this as part of the design direction.',
  },
]

function PriorityStudy() {
  const [active, setActive] = useState(0)
  const priority = priorities[active]
  return <div className="acmu-priorities" role="region" aria-label="Focus-group design decisions">
    <div className="acmu-tabs" role="group" aria-label="Explore focus-group priorities">
      {priorities.map((item, index) => <button key={item.id} type="button"
        aria-pressed={active === index} aria-controls="acmu-priority-panel" onClick={() => setActive(index)}>{item.label}</button>)}
    </div>
    <div className="acmu-priority-panel" id="acmu-priority-panel">
      <div className="acmu-priority-copy">
        <h3>{priority.title}</h3>
        <div><strong>What members told us</strong><p>{priority.finding}</p></div>
        <div><strong>How we responded</strong><p>{priority.decision}</p></div>
      </div>
      <div className="acmu-prototype-view">
        <ConceptFigure id={priority.id} label={priority.label} />
      </div>
    </div>
  </div>
}

function EarlyWireframes() {
  const [active, setActive] = useState(0)
  const priority = priorities[active]
  const src = `${media}/display/wire-${priority.id}.webp`
  return <div className="acmu-early">
    <h3>Early wireframe exploration</h3>
    <p>Original layouts used to explore navigation and content hierarchy.</p>
    <figure className="acmu-wide-artifact" data-ink-figure>
      <img src={`${media}/dashboard-wireframes.png`} alt="Original dashboard wireframe board with sign-in and five member areas" loading="lazy" />
      <figcaption>Original dashboard wireframe board · Team exploration</figcaption>
    </figure>
    <details className="acmu-wire-details">
      <summary>Inspect individual wireframes</summary>
      <div className="acmu-tabs" role="group" aria-label="Select an original wireframe">
        {priorities.map((item, index) => <button key={item.id} type="button"
          aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}
      </div>
      <figure className="acmu-wide-artifact" data-ink-figure>
        <img src={src} alt={`Original ${priority.label.toLowerCase()} wireframe`} loading="lazy" />
        <figcaption>{priority.label} · Original wireframe</figcaption>
      </figure>
    </details>
  </div>
}

function ConceptFigure({ id, label, hero = false }) {
  const src = `${media}/concepts/${id}.jpg`
  return <figure className={hero ? "acmu-hero-art acmu-concept-art" : "acmu-artifact acmu-concept-art"}>
    <a className="acmu-artifact-image" href={src} target="_blank" rel="noopener noreferrer"
      aria-label={`Open full-size ${label.toLowerCase()} concept in a new tab`}>
      <img src={src} alt={`High-fidelity retrospective concept for the ACMU ${label.toLowerCase()} interface`}
        width="1440" height="800" loading={hero ? "eager" : "lazy"} />
    </a>
    <figcaption>{label} · Retrospective design concept</figcaption>
  </figure>
}

function PublicConcepts() {
  const pages = [
    { id: 'landing', label: 'Landing page' },
    { id: 'members', label: 'Chapter directory' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ]
  const [active, setActive] = useState(0)
  return <div className="acmu-public-concept">
    <p className="acmu-concept-note">These public-site concepts were made after the project. The photos, profile names and example content are illustrative.</p>
    <div className="acmu-tabs" role="group" aria-label="Explore public-site concepts">
      {pages.map((page, index) => <button key={page.id} type="button"
        aria-pressed={index === active} onClick={() => setActive(index)}>{page.label}</button>)}
    </div>
    <ConceptFigure id={pages[active].id} label={pages[active].label} />
    <p className="acmu-concept-note">Reference photos show unrelated Wikimedia events and do not depict ACMU members.</p>
    <details className="acmu-credits"><summary>Image credits</summary>
      <p className="acmu-concept-note">
        {' '}<a href="https://commons.wikimedia.org/wiki/File:Workshop_session.jpg" target="_blank" rel="noopener noreferrer">Workshop photo by Lukman Adeoti</a>
        {' '}and <a href="https://commons.wikimedia.org/wiki/File:Women_participants_at_wikiconference_Nigeria_2024.jpg" target="_blank" rel="noopener noreferrer">conference photo by Inyor4mr</a>,
        {' '}both CC0.
      </p>
      <p className="acmu-concept-note">Stock portraits for fictional profiles on Pexels by
        {' '}<a href="https://www.pexels.com/photo/portrait-of-beautiful-woman-smiling-12626141/" target="_blank" rel="noopener noreferrer">Evlogia Pictures</a>,
        {' '}<a href="https://www.pexels.com/photo/smiling-professional-man-in-black-and-white-portrait-31344909/" target="_blank" rel="noopener noreferrer">Victor Chijioke</a> and
        {' '}<a href="https://www.pexels.com/photo/serious-black-businesswoman-in-jacket-5905901/" target="_blank" rel="noopener noreferrer">Katerina Holmes</a>.
      </p>
    </details>
  </div>
}

const palette = [
  { name: 'Ink', hex: '#192541', use: 'Headings and text' },
  { name: 'Union blue', hex: '#2849A4', use: 'Actions and links' },
  { name: 'Canvas', hex: '#F0F2FA', use: 'Workspace background' },
  { name: 'Selected', hex: '#DCE4FA', use: 'Active navigation' },
  { name: 'Emergency', hex: '#A72D29', use: 'Urgent actions' },
]

function AcmuStyleSheet() {
  return <div className="acmu-style-sheet">
    <div className="acmu-style-intro">
      <h3>Interface style sheet</h3>
      <p>Visual language used in the retrospective concepts.</p>
    </div>
    <div className="acmu-palette" aria-label="Interface color palette">
      {palette.map(color => <div key={color.hex} className="acmu-swatch">
        <span className="acmu-swatch-color" style={{ backgroundColor: color.hex }} aria-hidden="true" />
        <strong>{color.name}</strong><code>{color.hex}</code><small>{color.use}</small>
      </div>)}
    </div>
    <div className="acmu-type-specimens">
      <div><span>Display / Chivo</span><strong className="acmu-type-display">Workers’ rights</strong></div>
      <div><span>Body / Atkinson Hyperlegible</span><strong className="acmu-type-body">Find chapter contacts.</strong></div>
    </div>
  </div>
}

export default function AcmuCaseStudy() {
  return <div className="case-page acmu-case case-study-complete">
    <div className="case-shell">
      <ProjectBackLink />
      <header className="acmu-hero">
        <div>
          <h1 data-ink-heading="intro">Designing a member hub with African content moderators</h1>
          <p className="acmu-deck">Our team worked with the African Content Moderators Union (ACMU) to design a member dashboard and recommend a strategy for the organization.</p>
          <div className="acmu-actions">
            <a className="btn btn-primary" href={paper} target="_blank" rel="noopener noreferrer">Read the paper <ArrowUpRight /></a>
          </div>
        </div>
        <ConceptFigure id="governance" label="Governance" hero />
      </header>

      <ProjectDetails items={[
        ['Context', 'Princeton HCI course'],
        ['Contribution area', 'Product design and UX research'],
        ['Team', 'Denish Patel, Sophia Vernon, Betel Tenna'],
        ['Methods', 'Focus group, market research, prototyping'],
        ['Deliverables', 'Member dashboard, strategy roadmap'],
      ]} />

      <section className="acmu-section" id="research">
        <div className="acmu-section-heading"><CaseSectionLabel label="Research" /><h2 data-ink-heading="scroll">Start with the people doing the work</h2></div>
        <div className="case-story-spread">
        <div className="acmu-reading">
          <p>Content moderators and data labelers can face repetitive work, exposure to disturbing material, and limited avenues to raise concerns. The ACMU, a worker-led union with members in Nigeria and Kenya, wanted a place to support members and build collective power.</p>
          <p>Our team held a focus-group session with union members to understand what support they needed and where existing channels fell short.</p>
          <p>We organized the needs into five priorities, then reviewed Discord, Team Blind, and 7 Cups against them. Each addressed part of the problem. None covered union governance, verified jobs, anonymous discussion, and immediate support together.</p>
        </div>
        <aside className="case-margin-note case-focus-note" aria-label="Focus group themes">
          <svg viewBox="0 0 150 55" aria-hidden="true" className="case-note-drawing">
            <path d="M5 8Q7 3 19 4L66 5Q73 5 73 12L72 25Q71 30 64 30H30L19 40L20 30H10Q5 29 5 23Z M83 19Q83 15 91 15L139 16Q146 16 145 24L144 37Q144 42 137 42H128L133 51L116 42H91Q83 42 83 35Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M16 15L59 16 M95 27L133 28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <p className="case-note-heading">From the focus group</p>
          <ul>
            <li>Misleading job ads</li>
            <li>Being silenced on other platforms</li>
            <li>Difficulty reaching emergency help</li>
          </ul>
        </aside>
        </div>
        <div className="case-editorial-list">
          <div><h3>Listen</h3><p>Ask members about existing barriers and the support they wanted.</p></div>
          <div><h3>Compare</h3><p>Review existing platforms against the needs raised in the session.</p></div>
          <div><h3>Prototype</h3><p>Use low-fidelity layouts to discuss hierarchy, placement, and navigation.</p></div>
        </div>
        <EarlyWireframes />
      </section>

      <section className="acmu-section" id="decisions">
        <div className="acmu-section-heading"><CaseSectionLabel label="Design decisions" /><h2 data-ink-heading="scroll">From member input to five priorities</h2></div>
        <p className="acmu-intro">Select a priority to see what members told us, how we responded, and a new high-fidelity concept.</p>
        <PriorityStudy />
        <p className="acmu-concept-note">The screens shown here are new retrospective concepts based on the team’s layouts and research. Interface styling and example content are illustrative. The original wireframes appear in the research section.</p>
        <div className="acmu-tradeoff">
          <h3>Build the union-specific parts</h3>
          <div className="case-tradeoff-spread">
          <dl className="case-comparison">
            <div><dt>Discord</dt><dd>Channels, with concerns about identifiable accounts and voting.</dd></div>
            <div><dt>Team Blind</dt><dd>Pseudonymous discussion, with limited customization and moderation control.</dd></div>
            <div><dt>7 Cups</dt><dd>Support resources, without the immediate response and integration members requested.</dd></div>
          </dl>
          <p>We chose a modular React dashboard with a Flask backend and Auth0 for authentication. Custom pages supported the union’s specific workflows, while links to external services extended the resource hub. The team implemented email alerts for urgent requests. The paper discusses SMS as a possible future extension.</p>
          </div>
        </div>

      </section>

      <section className="acmu-section" id="delivery">
        <div className="acmu-section-heading"><CaseSectionLabel label="Deliverables" /><h2 data-ink-heading="scroll">What we provided to the ACMU</h2></div>
        <div className="case-editorial-list case-deliverable-list">
          <article><h3>Member dashboard</h3><p>A modular dashboard with governance information, job postings, anonymous discussion, and mental-health resources and alerts. The team also explored games in the early layouts.</p></article>
          <article><h3>Public-facing website</h3><p>A site to introduce the union, share its mission and member information, and give visitors a way to contact the organization.</p></article>
          <article><h3>Competitive roadmap</h3><p>A comparison of five outsourcing firms and recommendations for brand positioning, pricing, client assurances, and incorporation. These were proposals for the union to evaluate.</p></article>
        </div>
        <PublicConcepts />
        <AcmuStyleSheet />
      </section>

      <section className="acmu-section" id="reflection">
        <div className="acmu-section-heading"><CaseSectionLabel label="Evaluation" /><h2 data-ink-heading="scroll">What we learned from the handoff</h2></div>
        <div className="case-story-spread">
        <div className="acmu-reading">
          <p>In weekly development meetings, members reportedly appreciated the dashboard’s simplicity and clarity. The paper highlights positive feedback on the urgent mental-health alert, job postings, and governance pages. The ACMU also valued the competitive roadmap.</p>
          <p>The early layouts helped us discuss priorities with members. We kept the implementation small enough for the union to maintain.</p>
        </div>
        <aside className="case-margin-note case-evaluation-note" aria-label="Evaluation limitations">
          <svg viewBox="0 0 100 48" aria-hidden="true" className="case-note-drawing">
            <path d="M9 8Q35 5 59 8L57 41Q29 43 8 40Z M17 17Q31 15 48 17 M17 24L44 23 M17 32Q29 29 47 31 M67 10Q80 4 88 14Q93 22 81 28L79 33 M78 40L81 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="case-note-heading">What remains open</p>
          <p className="case-note-detail">Feedback was qualitative. The paper reports no adoption or long-term impact metrics.</p>
          <p className="case-note-detail">Hosting, maintenance, security audits, and support volunteer availability still need attention.</p>
        </aside>
        </div>
        <ProjectBackLink />
      </section>
    </div>
  </div>
}
