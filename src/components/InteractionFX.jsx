import { useEffect, useRef } from 'react'

const CONTROLS = 'button:not(:disabled), a[href], [role="button"]:not([aria-disabled="true"])'
const TRAIL_LIFETIME = 360
const INKS = { indigo: '#b1b2ff', coral: '#ff795d', teal: '#78dec0', lime: '#c8f246' }

export default function InteractionFX() {
  const layerRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let points = []
    let width = 0
    let height = 0
    let ratio = 1

    const controlFor = target => target instanceof Element ? target.closest(CONTROLS) : null
    const pulseAt = (control, x, y) => {
      if (!layer || reducedMotion.matches) return
      const pulse = document.createElement('span')
      pulse.className = 'interaction-pulse'
      pulse.style.left = x + 'px'
      pulse.style.top = y + 'px'
      const ink = getComputedStyle(control).getPropertyValue('--project-ink').trim()
      if (ink) pulse.style.setProperty('--pulse-ink', ink)
      layer.append(pulse)
      pulse.addEventListener('animationend', () => pulse.remove(), { once: true })
    }
    const onPointerDown = event => {
      clearTrail()
      if (event.button !== 0 || !event.isPrimary) return
      const control = controlFor(event.target)
      if (control) pulseAt(control, event.clientX, event.clientY)
    }
    const onClick = event => {
      if (event.detail !== 0) return
      const control = controlFor(event.target)
      if (!control) return
      const bounds = control.getBoundingClientRect()
      pulseAt(control, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2)
    }

    function resizeCanvas() {
      if (!canvas || !context) return
      width = window.innerWidth
      height = window.innerHeight
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    function clearTrail() {
      points = []
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      context?.clearRect(0, 0, width, height)
    }
    function draw(now) {
      frame = 0
      if (!context) return
      context.clearRect(0, 0, width, height)
      points = points.filter(point => now - point.time < TRAIL_LIFETIME)
      context.lineCap = 'round'
      context.lineJoin = 'round'
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1]
        const b = points[i]
        const next = points[i + 1] || b
        const life = Math.max(0, 1 - (now - b.time) / TRAIL_LIFETIME)
        const distance = Math.hypot(b.x - a.x, b.y - a.y)
        if (distance > 90) continue
        context.beginPath()
        context.moveTo(a.x, a.y)
        context.quadraticCurveTo(b.x, b.y, (b.x + next.x) / 2, (b.y + next.y) / 2)
        context.strokeStyle = b.ink
        context.globalAlpha = life * 0.85
        context.lineWidth = 1 + life * Math.min(5, 2 + distance * 0.12)
        context.stroke()
        // A finer second stroke gives the trail a pencil-like edge.
        context.beginPath()
        context.moveTo(a.x + 3, a.y + 3)
        context.quadraticCurveTo(b.x + 3, b.y + 3, (b.x + next.x) / 2 + 3, (b.y + next.y) / 2 + 3)
        context.strokeStyle = '#ff795d'
        context.globalAlpha = life * 0.45
        context.lineWidth = 1
        context.stroke()
      }
      context.globalAlpha = 1
      if (points.length) frame = requestAnimationFrame(draw)
    }
    const onPointerMove = event => {
      if (!context || event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches ||
          event.buttons || (event.target instanceof Element && event.target.closest('input, textarea, [contenteditable="true"]'))) {
        clearTrail()
        return
      }
      if (width !== window.innerWidth || height !== window.innerHeight) resizeCanvas()
      const last = points.at(-1)
      if (last && Math.hypot(event.clientX - last.x, event.clientY - last.y) < 2) return
      const tone = event.target instanceof Element ? event.target.closest('[data-tone]')?.getAttribute('data-tone') : null
      points.push({ x: event.clientX, y: event.clientY, time: performance.now(), ink: INKS[tone] || '#c8f246' })
      if (points.length > 36) points.shift()
      if (!frame) frame = requestAnimationFrame(draw)
    }
    const onPointerOut = event => {
      if (!event.relatedTarget) clearTrail()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('click', onClick)
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerout', onPointerOut)
    window.addEventListener('blur', clearTrail)
    window.addEventListener('scroll', clearTrail, { passive: true })
    reducedMotion.addEventListener('change', clearTrail)
    finePointer.addEventListener('change', clearTrail)
    return () => {
      clearTrail()
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('click', onClick)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerout', onPointerOut)
      window.removeEventListener('blur', clearTrail)
      window.removeEventListener('scroll', clearTrail)
      reducedMotion.removeEventListener('change', clearTrail)
      finePointer.removeEventListener('change', clearTrail)
      layer?.querySelectorAll('.interaction-pulse').forEach(pulse => pulse.remove())
    }
  }, [])

  return <div ref={layerRef} className="click-feedback" aria-hidden="true">
    <canvas ref={canvasRef} className="pointer-trail" />
  </div>
}
