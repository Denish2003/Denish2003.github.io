import { useEffect, useRef, useState } from 'react'
import InkArtwork from './InkArtwork.jsx'

export default function AnimatedInkArtwork({ reducedMotion }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className="animated-ink-art" data-playing={visible && !reducedMotion}>
    <InkArtwork />
  </div>
}
