import { PROJECTS } from './content.js'

const PAGE_META = {
  '/': {
    title: 'Denish Patel | Software Engineer & Product Designer',
    description: 'Selected work in software engineering, product design, HCI research, and visual art by Denish Patel.',
  },
  '/work': {
    title: 'Work | Denish Patel',
    description: 'Software engineering, product design, research, and data science projects by Denish Patel.',
  },
  '/about': {
    title: 'About | Denish Patel',
    description: 'About Denish Patel: software engineer, product designer, and visual artist.',
  },
  '/art': {
    title: 'Art | Denish Patel',
    description: 'Drawings, digital art, and architecture studies by Denish Patel.',
  },
  '/drawer': {
    title: 'The One Drawer | Denish Patel',
    description: 'Personal writing, photographs, drawings, and notes collected by Denish Patel.',
  },
}

export const SITE_ORIGIN = 'https://denish2003.github.io'

export function getPageMetadata(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  let decoded = path
  try { decoded = decodeURI(path) } catch { /* Keep malformed paths on the not-found path. */ }
  const project = PROJECTS.find(item => item.caseStudy && decoded === `/work/${item.id}`)
  const details = PAGE_META[path] ?? (project
    ? { title: `${project.title} | Denish Patel`, description: project.desc, image: project.img }
    : { title: 'Page not found | Denish Patel', description: 'The page you requested could not be found.' })
  return {
    ...details,
    url: new URL(path, SITE_ORIGIN).href,
    image: new URL(details.image || '/images/optimized/denish-portrait.jpg', SITE_ORIGIN).href,
  }
}
