import { PROJECT_IDS } from './project-ids.js'

export const PROJECT_PREVIEWS = {
  [PROJECT_IDS.thesis]: [
    { src: '/images/projects/thesis-case/home.webp', label: 'Platform entry' },
    { src: '/images/projects/thesis-case/upload.webp', label: 'Upload a conversation' },
    { src: '/images/projects/thesis-case/redaction.webp', label: 'Review and redact' },
  ],
  [PROJECT_IDS.acmu]: [
    { src: '/images/projects/acmu/concepts/governance.jpg', label: 'Governance' },
    { src: '/images/projects/acmu/concepts/jobs.jpg', label: 'Job postings' },
    { src: '/images/projects/acmu/concepts/discussion.jpg', label: 'Member discussion' },
    { src: '/images/projects/acmu/concepts/mental-health.jpg', label: 'Mental health support' },
  ],
  [PROJECT_IDS.tny]: [
    { src: '/images/projects/touring-nyc/atlas-home.webp', label: 'Citywide atlas' },
    { src: '/images/projects/touring-nyc/atlas-manhattan.webp', label: 'Filter by borough' },
    { src: '/images/projects/touring-nyc/atlas-selected.webp', label: 'Selected location' },
    { src: '/images/projects/touring-nyc/mobile-map.webp', label: 'Mobile map' },
  ],
}
