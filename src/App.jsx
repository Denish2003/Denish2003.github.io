import { useEffect, useLayoutEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'

import { Nav } from './components/Nav.jsx'
import { Footer } from './components/Footer.jsx'

import Home  from './pages/Home.jsx'
import Work  from './pages/Work.jsx'
import About from './pages/About.jsx'
import Art   from './pages/Art.jsx'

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
}

function setMeta(attribute, name, content) {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, name)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function NotFound() {
  return (
    <section className="not-found-page">
      <p className="section-label">404</p>
      <h1 className="section-title">This page does not exist.</h1>
      <Link to="/" className="btn btn-primary">Return to home</Link>
    </section>
  )
}

export default function App() {
  const location  = useLocation()

  useEffect(() => {
    const pagePath = location.pathname.replace(/\/+$/, '') || '/'
    const metadata = PAGE_META[pagePath] ?? {
      title: 'Page not found | Denish Patel',
      description: 'The page you requested could not be found.',
    }
    const pageUrl = new URL(pagePath, window.location.origin).href
    const imageUrl = new URL('/images/images/Denish.png', window.location.origin).href

    document.title = metadata.title
    setMeta('name', 'description', metadata.description)
    setMeta('property', 'og:title', metadata.title)
    setMeta('property', 'og:description', metadata.description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:url', pageUrl)
    setMeta('property', 'og:image', imageUrl)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', metadata.title)
    setMeta('name', 'twitter:description', metadata.description)
    setMeta('name', 'twitter:image', imageUrl)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = pageUrl
  }, [location.pathname])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/"       element={<Home  />} />
          <Route path="/work"   element={<Work  />} />
          <Route path="/about"  element={<About />} />
          <Route path="/art"    element={<Art   />} />
          <Route path="*"       element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}
