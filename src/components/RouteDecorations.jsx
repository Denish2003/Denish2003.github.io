import { useReducedMotion } from '../hooks/useReducedMotion.js'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

// Mounted inside Suspense so effects run after lazy route content is committed.
export default function RouteDecorations({ children }) {
  const rootRef = useRef(null)
  const reduceMotion = useReducedMotion()
  useGSAP(() => {
    const root = rootRef.current
    if (!root || reduceMotion) return
    const cleanupHandlers = []
    const inkSplits = []
    const splitHeadings = root.querySelectorAll('[data-gsap-split]')
    splitHeadings.forEach(heading => {
      SplitText.create(heading, {
        type: 'lines,words,chars',
        mask: 'lines',
        autoSplit: true,
        onSplit: self => {
          const animation = {
            yPercent: 12,
            autoAlpha: 0.9,
            duration: 0.4,
            stagger: { each: 0.008, from: /** @type {const} */ ('start') },
            ease: 'power2.out',
          }

          if (heading.dataset.gsapSplit === 'scroll') {
            animation.scrollTrigger = { trigger: heading, start: 'top 88%', once: true }
          } else {
            animation.delay = 0.12
          }

          return gsap.from(self.chars, animation)
        },
      })
    })

    // Selected headings unfold word by word. SplitText preserves accessible text.
    root.querySelectorAll('[data-ink-heading]').forEach(heading => {
      const isIntro = heading.getAttribute('data-ink-heading') === 'intro'
      const isHome = Boolean(heading.closest('.home-page'))
      const split = SplitText.create(heading, {
        type: 'words',
        autoSplit: true,
        onSplit: self => gsap.from(self.words, {
          ...(isHome ? {
            y: 10, opacity: 0.72, duration: 0.48,
            stagger: { each: 0.035, amount: 0.24 }, ease: 'power3.out',
          } : {
          y: 28,
          rotateX: -55,
          transformPerspective: 800,
          transformOrigin: '50% 100%',
          opacity: 0.35,
          duration: 0.7,
          stagger: { amount: 0.32 },
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          }),
          ...(isIntro
            ? { delay: 0.08 }
            : { scrollTrigger: { trigger: heading, start: 'top 90%', once: true } }),
        }),
      })
      inkSplits.push(split)
    })

    root.querySelectorAll('[data-ink-label]').forEach(label => {
      gsap.fromTo(label, { '--ink-progress': 0 }, {
        '--ink-progress': 1,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: label, start: 'top 90%', once: true },
      })
    })

    root.querySelectorAll('[data-ink-figure] img').forEach(image => {
      gsap.fromTo(image, { clipPath: 'inset(0 0 30% 0)', scale: 0.98 }, {
        clipPath: 'inset(0 0 0% 0)',
        scale: 1,
        duration: 0.95,
        ease: 'power4.out',
        clearProps: 'clipPath,transform',
        scrollTrigger: { trigger: image, start: 'top 92%', once: true },
      })
    })


    // Draw the existing illustrations as they enter the viewport.
    root.querySelectorAll('[data-ink-draw]').forEach(illustration => {
      const paths = illustration.querySelectorAll('path')
      paths.forEach(path => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
      })
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: { trigger: illustration, start: 'top 90%', once: true },
      })
    })

    ScrollTrigger.batch(root.querySelectorAll('[data-ink-record]'), {
      start: 'top 92%',
      once: true,
      interval: 0.08,
      batchMax: 3,
      onEnter: batch => gsap.from(batch, {
        y: 18, opacity: 0.8, duration: 0.5, stagger: 0.06,
        ease: 'power2.out', clearProps: 'transform,opacity',
      }),
    })

    ScrollTrigger.batch(root.querySelectorAll('[data-gsap-reveal]'), {
      start: 'top 88%',
      once: true,
      interval: 0.08,
      batchMax: 4,
      onEnter: batch => gsap.fromTo(batch,
        {
          autoAlpha: 0.92,
          y: 16,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.35,
          ease: 'power2.out',
          stagger: 0.035,
          overwrite: true,
        },
      ),
    })

    if (window.matchMedia('(pointer: fine)').matches) {
      root.querySelectorAll('[data-gsap-tilt="true"]').forEach(element => {
        const rotateX = gsap.quickTo(element, 'rotationX', { duration: 0.45, ease: 'power3.out' })
        const rotateY = gsap.quickTo(element, 'rotationY', { duration: 0.45, ease: 'power3.out' })
        const onPointerMove = event => {
          const bounds = element.getBoundingClientRect()
          const x = (event.clientX - bounds.left) / bounds.width - 0.5
          const y = (event.clientY - bounds.top) / bounds.height - 0.5
          rotateX(y * -7)
          rotateY(x * 8)
        }
        const onPointerLeave = () => {
          rotateX(0)
          rotateY(0)
        }

        element.addEventListener('pointermove', onPointerMove)
        element.addEventListener('pointerleave', onPointerLeave)
        cleanupHandlers.push(() => {
          element.removeEventListener('pointermove', onPointerMove)
          element.removeEventListener('pointerleave', onPointerLeave)
        })
      })
    }

    ScrollTrigger.refresh()
    return () => {
      inkSplits.forEach(split => split.revert())
      cleanupHandlers.forEach(cleanup => cleanup())
    }
  }, { scope: rootRef, dependencies: [reduceMotion], revertOnUpdate: true })

  return <div ref={rootRef}>{children}</div>
}
