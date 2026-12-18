export function ProjectDetails({ items }) {
  return <dl className="project-credits" aria-label="Project details">
    {items.map(([label, value]) => <div key={label}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>)}
  </dl>
}
