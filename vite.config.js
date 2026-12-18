import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PROJECT_ROUTE_IDS } from './src/data/project-ids.js'
import { getPageMetadata } from './src/data/page-metadata.js'

const portfolioRoutes = [
  'work',
  'about',
  'art',
  'drawer',
  ...PROJECT_ROUTE_IDS.map(id => `work/${id}`),
]

function portfolioRouteFallback() {
  const routes = new Set(portfolioRoutes.map(route => `/${route}`))

  return {
    name: 'portfolio-route-fallback',
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const [pathname, query] = (request.url ?? '/').split('?')
        let decodedPath = pathname
        try { decodedPath = decodeURI(pathname) } catch { /* Leave malformed URLs unchanged. */ }
        if (routes.has(decodedPath.replace(/\/+$/, '') || '/')) {
          request.url = `/index.html${query ? `?${query}` : ''}`
        }
        next()
      })
    },
  }
}

const escapeHtml = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function routeMetadata(html, route) {
  const meta = getPageMetadata('/' + route)
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)
  const url = escapeHtml(meta.url)
  const image = escapeHtml(meta.image)
  const values = {
    'name:description': description,
    'property:og:title': title,
    'property:og:description': description,
    'property:og:url': url,
    'property:og:image': image,
  }
  let result = html.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
  for (const [key, value] of Object.entries(values)) {
    const separator = key.indexOf(':')
    const attribute = key.slice(0, separator)
    const name = key.slice(separator + 1)
    const pattern = new RegExp(`(<meta ${attribute}="${name}" content=")[^"]*(")`, 'g')
    result = result.replace(pattern, `$1${value}$2`)
  }
  result = result.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  const twitter = `<meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${image}" />`
  return result.replace('</head>', `  ${twitter}
</head>`)
}

function githubPagesNotFoundFallback() {
  let outputDirectory

  return {
    name: 'github-pages-not-found-fallback',
    apply: 'build',
    configResolved(config) {
      outputDirectory = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const entryPoint = resolve(outputDirectory, 'index.html')
      await copyFile(
        entryPoint,
        resolve(outputDirectory, '404.html'),
      )
      const html = await readFile(entryPoint, 'utf8')
      for (const route of portfolioRoutes) {
        const routeDirectory = resolve(outputDirectory, route)
        await mkdir(routeDirectory, { recursive: true })
        await writeFile(resolve(routeDirectory, 'index.html'), routeMetadata(html, route))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), portfolioRouteFallback(), githubPagesNotFoundFallback()],
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
})
