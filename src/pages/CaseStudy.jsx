import './CaseStudyShared.css'
import { Link, Navigate, useParams } from 'react-router-dom'
import { lazy } from 'react'
import { PROJECTS } from '../data/content.js'
import { PROJECT_IDS } from '../data/project-ids.js'
const AcmuCaseStudy = lazy(() => import('./AcmuCaseStudy.jsx'))
const TouringNewYorkCaseStudy = lazy(() => import('./TouringNewYorkCaseStudy.jsx'))
const ThesisCaseStudy = lazy(() => import('./ThesisCaseStudy.jsx'))

export default function CaseStudy() {
  const { id } = useParams()
  const project = PROJECTS.find(item => item.id === id)

  if (!project) {
    return (
      <section className="not-found-page">
        <p className="section-label">Project not found</p>
        <h1 className="section-title" data-gsap-split>That project isn&apos;t in the index.</h1>
        <Link to="/work" className="btn btn-outline">Back to projects</Link>
      </section>
    )
  }

  if (project.id === PROJECT_IDS.acmu) return <AcmuCaseStudy />
  if (project.id === PROJECT_IDS.tny) return <TouringNewYorkCaseStudy />
  if (project.id === PROJECT_IDS.thesis) return <ThesisCaseStudy />

  // Research entries without a case study are available from the project index.
  return <Navigate to="/work" replace />
}
