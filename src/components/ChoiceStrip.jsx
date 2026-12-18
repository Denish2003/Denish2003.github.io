import { useLayoutEffect, useRef } from 'react'

// A shared filter control with a highlight that follows the selected option.
export function ChoiceStrip({ options, value, onChange, label, className = '' }) {
  const groupRef = useRef(null)
  const highlightRef = useRef(null)

  useLayoutEffect(() => {
    const group = groupRef.current
    const highlight = highlightRef.current
    const selected = group?.querySelector('[aria-pressed="true"]')
    if (!group || !highlight || !selected) return

    let frame
    let mounted = true
    const positionHighlight = () => {
      if (!mounted) return
      highlight.style.width = `${selected.offsetWidth}px`
      highlight.style.height = `${selected.offsetHeight}px`
      highlight.style.transform = `translate(${selected.offsetLeft}px, ${selected.offsetTop}px)`
    }
    positionHighlight()
    frame = requestAnimationFrame(() => { highlight.dataset.ready = 'true' })
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(positionHighlight)
    observer?.observe(group)
    group.querySelectorAll('button').forEach(button => observer?.observe(button))
    window.addEventListener('resize', positionHighlight)
    document.fonts?.ready.then(positionHighlight)
    return () => {
      mounted = false
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', positionHighlight)
    }
  }, [value, options])

  return <div ref={groupRef} className={`choice-strip ${className}`} role="group" aria-label={label}>
    <span ref={highlightRef} className="choice-highlight" aria-hidden="true" />
    {options.map(option => <button
      key={option.id}
      type="button"
      className={`filter-btn${value === option.id ? ' active' : ''}`}
      aria-pressed={value === option.id}
      data-ink-feedback
      onClick={() => onChange(option.id)}
    >{option.label}</button>)}
  </div>
}
