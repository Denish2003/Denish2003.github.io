export function ProjectHeading({ projects }) {
  const studies = projects.filter(project => project.caseStudy).length
  const papers = projects.filter(project => !project.caseStudy && project.paper).length

  return <div className="project-heading project-index-heading">
    <div className="project-heading-copy">
      <p className="project-heading-eyebrow">Selected work</p>
      <div className="project-heading-type">
        <h1 className="big-name project-heading-title" data-gsap-split>Projects</h1>
        <svg className="project-title-stroke" viewBox="0 0 310 24" fill="none" aria-hidden="true">
          <path d="M3 16C74 2 183 5 307 12M8 22c96-8 190-7 282-4" />
        </svg>
      </div>
    </div>
    <div className="project-heading-index">
      <p className="project-heading-disciplines">
        <span>Product design</span><span>Engineering</span><span>Research</span>
      </p>
      <p className="project-heading-count">{studies} case studies <span aria-hidden="true">/</span> {papers} papers</p>
    </div>
  </div>
}
