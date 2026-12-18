import { ProjectDetails } from '../components/ProjectDetails.jsx'
import { useRef, useState } from 'react'
import { CaseSectionLabel } from '../components/CaseSectionLabel.jsx'
import { ProjectBackLink } from '../components/ProjectBackLink.jsx'
import { ArrowUpRight } from '../components/ArrowUpRight.jsx'
import './ThesisCaseStudy.css'

const PAPER = '/papers/thesis-ai-companionship-data-donation.pdf'
const MEDIA = '/images/projects/thesis-case'

const steps = [
  {
    id: 'consent', label: 'Consent', title: 'Start with consent', image: 'home.webp',
    alt: 'Donation platform landing page introducing upload, review and optional donation',
    body: 'The landing page directs participants to the consent form. After consenting, they can request a ChatGPT archive in Settings, then Data controls. The browser extension was another way to capture conversations locally.',
  },
  {
    id: 'upload', label: 'Upload', title: 'Upload the conversation file', image: 'upload.webp',
    alt: 'Donation platform upload screen with JSON and ZIP file selector',
    body: 'Participants upload the conversations JSON, an archive containing it, or the extension’s JSON. The app displays each format in the same review interface.',
  },
  {
    id: 'review', label: 'Review', title: 'Review and redact', image: 'redaction.webp',
    alt: 'Conversation view with the selective redaction editor open',
    body: 'Search and month filters help locate chats. The conversation view flags possible identifiers and lets participants redact a span, redact a whole message, or exclude a chat.',
  },
  {
    id: 'donate', label: 'Export or donate', title: 'Export or donate', image: 'sidebar.webp',
    alt: 'Sidebar with cleaned JSON download and donation confirmation controls',
    body: 'Participants can download the cleaned JSON for inspection. Donating is a separate confirmed action that saves the selected payload to the research host.',
  },
]

/** @type {[string, number][]} */
const themes = [
  ['Daily life', 74.9], ['Emotional support', 53.9], ['Role-play / fiction', 47.5],
  ['Romance', 22.9], ['Practical help', 17.8], ['Intimacy', 6.5],
]

function WorkflowMedia({ step }) {
  return <figure className={`tdp-screen${step.id === 'donate' ? ' tdp-screen-sidebar' : ''}`}>
      <img src={`${MEDIA}/${step.image}`} alt={step.alt} loading="lazy" />
      <figcaption>{step.title}, Platform screen</figcaption>
    </figure>
}

function Workflow() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const step = steps[active]
  function handleTabKey(event, index) {
    const next = event.key === 'ArrowRight' ? (index + 1) % steps.length
      : event.key === 'ArrowLeft' ? (index + steps.length - 1) % steps.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? steps.length - 1 : null
    if (next === null) return
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }
  return <div className="tdp-workflow">
    <div className="tdp-step-tabs" role="tablist" aria-label="Participant workflow">
      {steps.map((item, index) => <button key={item.id} ref={el => { tabs.current[index] = el }}
        type="button" role="tab" id={`tdp-tab-${item.id}`} aria-controls="tdp-workflow-panel"
        aria-selected={index === active} tabIndex={index === active ? 0 : -1}
        className="btn btn-outline" onClick={() => setActive(index)} onKeyDown={event => handleTabKey(event, index)}>
        {item.label}
      </button>)}
    </div>
    <div className="tdp-step-content" id="tdp-workflow-panel" role="tabpanel" aria-labelledby={`tdp-tab-${step.id}`} tabIndex={0}>
        <div className="tdp-step-copy">
          <h3>{step.title}</h3><p>{step.body}</p>
        </div>
        <WorkflowMedia step={step} />
    </div>
  </div>
}

function RedactionExample() {
  const [redacted, setRedacted] = useState(false)
  const [excluded, setExcluded] = useState(false)
  const payload = excluded ? { conversations: [] } : { conversations: [{
    title: 'Planning a study group',
    messages: [
      { role: 'user', markdown: `Please send the notes to ${redacted ? '{Redacted <50 chars}' : 'alex@example.com'}.` },
      { role: 'assistant', markdown: 'Here is a summary of the meeting.' },
    ],
  }] }
  return <div className="tdp-demo">
    <div className="tdp-demo-head"><strong>Redaction example</strong><span>Fictional data, local preview</span></div>
    <div className="tdp-demo-grid">
      <div className="tdp-demo-controls">
        <div className="tdp-message"><span>User</span><p>Please send the notes to <mark className={redacted ? 'tdp-redacted' : ''}>{redacted ? '{Redacted <50 chars}' : 'alex@example.com'}</mark>.</p></div>
        <label><input type="checkbox" checked={redacted} onChange={e => setRedacted(e.target.checked)} /> Redact the flagged email</label>
        <label><input type="checkbox" checked={excluded} onChange={e => setExcluded(e.target.checked)} /> Exclude this conversation</label>
        <button type="button" className="tdp-inline-action" onClick={() => { setRedacted(false); setExcluded(false) }}>Reset example</button>
      </div>
      <div className="tdp-json"><span>Cleaned export preview</span><pre aria-live="polite"><code>{JSON.stringify(payload, null, 2)}</code></pre></div>
    </div>
  </div>
}

function SchemaExample() {
  const [source, setSource] = useState('native')
  const input = source === 'native'
    ? { mapping: { node1: { message: { author: { role: 'user' }, content: { parts: ['Hello'] } } } } }
    : { conversations: [{ messages: [{ role: 'user', markdown: 'Hello' }] }] }
  return <div className="tdp-schema">
    <div className="tdp-demo-head"><strong>Schema adapter</strong><span>Illustrative JSON</span></div>
    <div className="tdp-schema-tabs" role="group" aria-label="Input format">
      {[['native', 'Native export'], ['extension', 'Extension export']].map(([id, label]) =>
        <button type="button" key={id} className="btn btn-outline" aria-pressed={source === id} onClick={() => setSource(id)}>{label}</button>)}
    </div>
    <div className="tdp-schema-grid" aria-live="polite">
      <div><span>Input</span><pre><code>{JSON.stringify(input, null, 2)}</code></pre></div>
      <div><span>Review representation</span><pre><code>{JSON.stringify({ role: 'user', text: 'Hello' }, null, 2)}</code></pre></div>
    </div>
  </div>
}

function Findings() {
  return <div className="tdp-findings">
    <div className="tdp-chart-heading"><h3>What appeared in the corpus</h3><span>25,000 conversations</span></div>
    <div className="tdp-bars">
      {themes.map(([label, value]) => <div className="tdp-bar-row" key={label}>
        <span>{label}</span><div className="tdp-bar-track"><div style={{ width: `${value}%` }} /></div><strong>{value.toFixed(1)}%</strong>
      </div>)}
    </div>
    <p>Share of the constructed corpus containing each theme. A conversation could receive multiple labels, so percentages do not sum to 100%.</p>
  </div>
}

export default function ThesisCaseStudy() {
  return <div className="tdp-case case-page case-study-complete"><div className="case-shell">
    <ProjectBackLink />
    <header className="tdp-hero">
      <div>
        <h1 data-ink-heading="intro">Emotional Risks and Ethical Challenges in AI Companionship</h1>
        <p className="tdp-deck">I built a platform for reviewing and donating ChatGPT conversations, then studied companionship-related language in a public corpus.</p>
        <a className="btn btn-primary" href={PAPER} target="_blank" rel="noopener noreferrer">Read the thesis <ArrowUpRight /></a>
      </div>
      <figure className="tdp-hero-screen">
        <img src={`${MEDIA}/review.webp`} alt="The platform's conversation review interface with message-level redaction controls" fetchPriority="high" />
        <figcaption>Conversation review, Streamlit prototype</figcaption>
      </figure>
    </header>
    <ProjectDetails items={[
        ['My work', 'Research, product design & implementation'],
        ['Thesis', 'Princeton, May 2026'],
        ['Advisor', 'Prof. Manoel Horta Ribeiro'],
        ['Methods', 'Python, Streamlit, NLP'],
      ]} />
    <section className="tdp-section">
      <div className="case-story-spread">
      <div className="tdp-reading">
        <CaseSectionLabel label="Context" /><h2 data-ink-heading="scroll">Studying private conversations</h2>
        <p>People may talk to AI for reassurance, everyday conversation, or a sense of connection. To study those exchanges, I needed a way for participants to choose which private messages to share.</p>
        <p>I separated consent, message review and final submission so participants could decide what to share.</p>
      </div>
      <aside className="case-margin-note case-privacy-note" aria-label="Study scope">
        <svg viewBox="0 0 260 76" aria-hidden="true" className="case-note-drawing">
          <path d="M9 10Q101 5 208 9Q212 19 209 30Q119 33 31 30L17 40L19 30L8 31Q5 21 9 10Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 20Q59 17 105 19 M117 19Q156 17 194 19" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M57 44Q158 40 249 43L250 64L239 64L240 72L226 64Q137 66 56 64Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M69 54Q94 51 117 53 M128 53Q158 51 185 53 M196 54L234 52" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <p className="case-note-heading">The study boundary</p>
        <dl><div><dt>In scope</dt><dd>Language in conversations</dd></div><div><dt>Outside scope</dt><dd>Lasting attachment and psychological effects</dd></div></dl>
      </aside>
      </div>
    </section>
    <section className="tdp-section" id="thesis-workflow">
      <div className="tdp-reading"><CaseSectionLabel label="Product workflow" /><h2 data-ink-heading="scroll">The donation workflow</h2><p>Participants could review their conversations before choosing whether to export or donate them.</p></div>
      <Workflow />
      <RedactionExample />
    </section>
    <section className="tdp-section">
      <div className="tdp-reading"><CaseSectionLabel label="Implementation" /><h2 data-ink-heading="scroll">From export to review</h2>
        <p>The Chrome extension captured visible messages into a structured local JSON export. The Streamlit app accepted that format and native ChatGPT exports, normalized messages for display, and wrote edits back to the original schema.</p>
      </div>
      <div className="tdp-architecture" aria-label="System architecture">
        <div><span>Capture</span><strong>Chrome extension / native export</strong><small>Role, text, timestamps</small></div>
        <div><span>Review</span><strong>Streamlit session</strong><small>Schema adapter, search, PII flags, redaction</small></div>
        <div><span>Output</span><strong>Participant choice</strong><small>Download JSON or confirm donation</small></div>
      </div>
      <div className="tdp-reading tdp-technical"><p>The Python app uses session state across reruns, caches searchable text and dates, and stores confirmed donations as timestamped JSON files on the host. The thesis documents deployment on an Azure VM. Regex and contextual rules flag possible identifiers, including emails and phone numbers. They can miss sensitive information.</p>
        <p>Streamlit processes uploads in a server-side session. A separate donation action persists the cleaned payload. Legacy exports can retain metadata outside the displayed messages, so the exported file also needs review. A larger deployment would need stronger storage, access controls and a formal privacy review.</p></div>
      <SchemaExample />
    </section>
    <section className="tdp-section">
      <div className="case-evidence-spread">
      <div className="tdp-reading"><CaseSectionLabel label="Evaluation" /><h2 data-ink-heading="scroll">No completed donations</h2>
        <p>The Reddit campaign targeted communities discussing AI and mental health, but yielded no completed donations. There were no exit interviews to establish why people stopped. Export delays, effort and privacy concerns were possible barriers.</p></div>
      <figure className="tdp-campaign-chart">
        <figcaption>
          <span className="tdp-campaign-kicker">Reddit recruitment</span>
          <strong>Campaign results</strong>
        </figcaption>
        <ol className="tdp-campaign-stages">
          {[
            { label: 'Ad impressions', count: '8,903', share: 100 },
            { label: 'Clicks', count: '57', share: 57 / 8903 * 100 },
            { label: 'Completed donations', count: '0', share: 0 },
          ].map(stage => <li key={stage.label} className="tdp-campaign-stage">
            <span className="tdp-campaign-label">{stage.label}</span>
            <strong>{stage.count}</strong>
            <span className="tdp-campaign-track" aria-hidden="true">
              <span style={{ width: `${stage.share}%` }} />
            </span>
          </li>)}
        </ol>
        <div className="tdp-campaign-foot">
          <span><b>0.64%</b> click-through rate</span>
          <span><b>$99.66</b> spent</span>
        </div>
        <p className="tdp-campaign-scale">Bars share the impression scale.</p>
      </figure>
      </div>
    </section>
    <section className="tdp-section">
      <div className="case-story-spread">
      <div className="tdp-reading"><CaseSectionLabel label="Research method" /><h2 data-ink-heading="scroll">Building a corpus from WildChat</h2>
        <p>With no completed donations, I used WildChat for the analysis. I used weak labels to seed a semantic detector, refined it with pseudo-labels, and selected a 25,000-conversation corpus for analysis.</p></div>
      <aside className="case-margin-note case-question-note" aria-label="Research questions"><p className="case-note-heading">Research questions</p><ul>
        <li>What functions do companionship-related conversations serve?</li>
        <li>Which topics and themes occur together?</li>
        <li>How do users and assistants contribute to relational language?</li>
      </ul></aside>
      </div>
      <ol className="tdp-pipeline" aria-label="Corpus analysis steps">
        <li><strong>Normalize</strong><small>Role-aware conversation text</small></li>
        <li><strong>Embed</strong><small>all-MiniLM-L6-v2</small></li>
        <li><strong>Score</strong><small>Classifier + centroid similarity</small></li>
        <li><strong>Analyze</strong><small>Theme coding, NMF topics, relational proxies</small></li>
      </ol>
      <p className="tdp-note">I scanned 344,842 conversations and accepted 22,373 high-scoring cases and 2,627 medium-scoring cases with structural support. The scores are not validated precision estimates.</p>
      <div className="tdp-reading tdp-technical"><p>The final score combined 70% refined classifier probability with 30% semantic similarity. Borderline cases also needed structural support. A full manual precision and recall study remains future work.</p></div>
    </section>
    <section className="tdp-section">
      <div className="tdp-reading"><CaseSectionLabel label="Findings" /><h2 data-ink-heading="scroll">Patterns in the selected corpus</h2><p>Everyday and emotionally supportive exchanges were common. Assistant questions appeared in 68.2% of conversations and user questions in 49.2%. These counts describe language use and do not measure attachment.</p></div>
      <Findings />
      <div className="tdp-reading tdp-technical"><p>These patterns describe a detector-selected sample. They cannot establish population prevalence, lasting attachment or harm. WildChat’s composition and the weak labels shape what the analysis can see.</p></div>
    </section>
    <section className="tdp-section">
      <div className="tdp-reading"><CaseSectionLabel label="Reflection" /><h2 data-ink-heading="scroll">Next studies</h2>
        <p>Observe where participants hesitate in the donation flow and ask what they understand about storage. Separately, validate the detector against manually annotated conversations before comparing models.</p>
      </div>
      <div className="tdp-end-actions">
        <ProjectBackLink />
      </div>
    </section>
  </div></div>
}
