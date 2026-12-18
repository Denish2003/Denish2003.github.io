import { useReducedMotion } from './hooks/useReducedMotion.js'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { Nav } from './components/Nav.jsx'
import { Footer } from './components/Footer.jsx'
import InteractionFX from './components/InteractionFX.jsx'
import RouteDecorations from './components/RouteDecorations.jsx'

import Home  from './pages/Home.jsx'
import { getPageMetadata } from './data/page-metadata.js'

const Work = lazy(() => import('./pages/Work.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Art = lazy(() => import('./pages/Art.jsx'))
const Drawer = lazy(() => import('./pages/Drawer.jsx'))
const CaseStudy = lazy(() => import('./pages/CaseStudy.jsx'))

gsap.registerPlugin(ScrollTrigger, useGSAP)


const ROUTE_TRANSITIONS = {
  '/': { index: '01', title: 'Home', accent: 'lime' },
  '/work': { index: '02', title: 'Work', accent: 'coral' },
  '/art': { index: '03', title: 'Art', accent: 'blue' },
  '/about': { index: '04', title: 'About', accent: 'teal' },
  '/drawer': { index: '05', title: 'The one drawer', accent: 'coral' },
}

function getRouteTransition(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (ROUTE_TRANSITIONS[path]) return ROUTE_TRANSITIONS[path]
  if (path.startsWith('/work/')) return { index: '02', title: 'Case study', accent: 'coral' }
  return { index: '404', title: 'Not found', accent: 'coral' }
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
  const reduceMotion = useReducedMotion()
  const location  = useLocation()
  const routeMotionRef = useRef(null)
  const routeCurtainRef = useRef(null)
  const routeCardRef = useRef(null)
  const focusPathRef = useRef(location.pathname)
  const previousPathRef = useRef(location.pathname)
  const scrollProgressRef = useRef(null)
  const routeTransition = getRouteTransition(location.pathname)

  useEffect(() => {
    const metadata = getPageMetadata(location.pathname)
    const pageUrl = metadata.url
    const imageUrl = metadata.image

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

    let canonical = /** @type {HTMLLinkElement | null} */ (document.head.querySelector('link[rel="canonical"]'))
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = pageUrl
  }, [location.pathname])

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (focusPathRef.current !== location.pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      focusPathRef.current = location.pathname
    }
  }, [location.pathname])

  useGSAP(() => {
    const root = routeMotionRef.current
    const curtain = routeCurtainRef.current
    const card = routeCardRef.current
    const progress = scrollProgressRef.current
    if (!root || !curtain || !progress) return

    const shouldAnimateTransition = previousPathRef.current !== location.pathname
    previousPathRef.current = location.pathname

    if (reduceMotion) {
      gsap.set([root, progress, curtain], { clearProps: 'all' })
      return
    }

    let transition

    if (shouldAnimateTransition && card) {
      const activeTab = [...document.querySelectorAll('.nav-pill a.active')]
        .find(tab => tab.getClientRects().length)
      const origin = activeTab ?? document.querySelector('.hamburger')
      const bounds = origin?.getBoundingClientRect()
      const x = bounds ? bounds.left + bounds.width / 2 - window.innerWidth / 2 : 0
      const y = bounds ? bounds.top + bounds.height / 2 - window.innerHeight / 2 : 0
      const mark = card.querySelector('path')
      const markLength = mark?.getTotalLength() ?? 0

      gsap.set(root, { autoAlpha: 0.92, y: 8 })
      gsap.set(curtain, { autoAlpha: 1 })
      gsap.set(card, { autoAlpha: 0, x, y, scale: 0.16, rotation: -8, transformOrigin: '50% 50%' })
      if (mark && markLength) gsap.set(mark, { strokeDasharray: markLength, strokeDashoffset: markLength })

      transition = gsap.timeline({
        onComplete: () => gsap.set(curtain, { autoAlpha: 0 }),
      })
        .to(card, { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: -1, duration: 0.38, ease: 'back.out(1.7)' })
        .to(mark, { strokeDashoffset: 0, duration: 0.28, ease: 'power2.out' }, '-=0.12')
        .to(root, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 0)
        .to(card, { autoAlpha: 0, x, y, scale: 0.16, rotation: 6, duration: 0.3, ease: 'power2.in' }, 0.52)
    } else {
      gsap.set(curtain, { autoAlpha: 0 })
    }

    gsap.fromTo(progress,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      },
    )

    ScrollTrigger.refresh()

    return () => {
      transition?.kill()
    }
  }, { scope: routeMotionRef, dependencies: [location.pathname, reduceMotion], revertOnUpdate: true })

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <div className="scroll-progress" aria-hidden="true">
          <span ref={scrollProgressRef} />
        </div>
        <div className="route-transition" ref={routeCurtainRef} aria-hidden="true">
          <div
            className="route-transition-card"
            data-accent={routeTransition.accent}
            ref={routeCardRef}
          >
            <span className="route-transition-meta">{routeTransition.index} / TAB SELECTED</span>
            <strong>{routeTransition.title}</strong>
            <svg className="route-transition-mark" viewBox="0 0 320 24" preserveAspectRatio="none">
              <path d="M4 15 C 34 7, 59 19, 92 12 S 144 7, 176 14 S 230 18, 268 10 L 300 11 M286 3 L 301 11 L 286 20" />
            </svg>
          </div>
        </div>
        <div className="route-motion-content" ref={routeMotionRef}>
          <Suspense fallback={<p className="route-loading" role="status">Loading page…</p>}>
          <RouteDecorations key={location.pathname}>
          <Routes>
            <Route path="/"       element={<Home  />} />
            <Route path="/work"   element={<Work  />} />
            <Route path="/work/:id" element={<CaseStudy />} />
            <Route path="/about"  element={<About />} />
            <Route path="/drawer" element={<Drawer />} />
            <Route path="/art"    element={<Art   />} />
            <Route path="*"       element={<NotFound />} />
          </Routes>
          </RouteDecorations>
          </Suspense>
        </div>
      </main>

      <Footer />
      <InteractionFX />
    </>
  )
}
