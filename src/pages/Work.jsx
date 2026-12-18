import { ProjectIndex } from '../components/ProjectIndex.jsx'
import { ProjectHeading } from '../components/ProjectHeading.jsx'
import { PROJECTS } from '../data/content.js'

export default function Work() {
  return (
    <div>
      <header className="work-hero">
        <ProjectHeading projects={PROJECTS} />
      </header>
      <section className="work-projects" aria-label="Project list">
        <ProjectIndex projects={PROJECTS} />
      </section>
    </div>
  )
}
