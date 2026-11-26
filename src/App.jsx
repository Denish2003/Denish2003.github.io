import { useEffect, useLayoutEffect, useRef } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import { Cursor } from './components/Cursor.jsx'
import { Loader } from './components/Loader.jsx'
import { Nav } from './components/Nav.jsx'
import { Footer } from './components/Footer.jsx'

import Home  from './pages/Home.jsx'
import Work  from './pages/Work.jsx'
import About from './pages/About.jsx'
import Art   from './pages/Art.jsx'

gsap.registerPlugin(ScrollTrigger)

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
  const lenisRef  = useRef(null)
  const curtainRef = useRef(null)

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

  /* ── Lenis smooth scroll ── */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(time => lenis.raf(time * 1000))
    gsap.ticker.lagSmoothing(0)
    return () => { lenis.destroy() }
  }, [])

  /* ── Curtain instantly covers page before paint (no flash) ── */
  useLayoutEffect(() => {
    gsap.set(curtainRef.current, { scaleY: 1 })
    window.scrollTo(0, 0)
  }, [location.pathname])

  /* ── Curtain animates away after paint → reveals new page ── */
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
    gsap.to(curtainRef.current, {
      scaleY: 0,
      duration: 0.8,
      ease: 'power4.inOut',
      delay: 0.05,
      onComplete: () => ScrollTrigger.refresh(),
    })
  }, [location.pathname])

  return (
    <>
      <div className="page-curtain" ref={curtainRef} />
      <Cursor />
      <Loader />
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
