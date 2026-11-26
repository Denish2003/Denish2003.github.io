import { copyFile, mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function portfolioRouteFallback() {
  const routes = new Set(['/work', '/about', '/art'])

  return {
    name: 'portfolio-route-fallback',
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        const [pathname, query] = (request.url ?? '/').split('?')
        if (routes.has(pathname.replace(/\/+$/, '') || '/')) {
          request.url = `/index.html${query ? `?${query}` : ''}`
        }
        next()
      })
    },
  }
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
      for (const route of ['work', 'about', 'art']) {
        const routeDirectory = resolve(outputDirectory, route)
        await mkdir(routeDirectory, { recursive: true })
        await copyFile(entryPoint, resolve(routeDirectory, 'index.html'))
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
