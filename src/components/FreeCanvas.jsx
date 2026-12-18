import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import './FreeCanvas.css'
import { arrange, alignment, clamp, fitView, PAD, MIN_ZOOM, MAX_ZOOM } from '../utils/canvasGeometry.js'

const DESKTOP_QUERY = '(min-width: 1024px)'
const subscribeDesktop = callback => {
  const media = window.matchMedia(DESKTOP_QUERY)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
const getDesktopSnapshot = () => window.matchMedia(DESKTOP_QUERY).matches
const getServerDesktopSnapshot = () => false

const STORAGE_KEY = 'portfolio-one-drawer-studio-v2'
const LEGACY_KEY = 'portfolio-one-drawer-layout-v1'

function readStudio() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      const legacy = JSON.parse(window.localStorage.getItem(LEGACY_KEY) || '{}')
      const valid = Object.fromEntries(Object.entries(legacy || {}).filter(([, p]) =>
        p && Number.isFinite(p.x) && p.x >= 0 && p.x <= 1 && Number.isFinite(p.y) && p.y >= 0 && p.y < 100000))
      return { layout: {}, scenes: {}, legacy: Object.keys(valid).length ? valid : undefined }
    }
    const saved = JSON.parse(stored)
    const validLayout = layout => layout && typeof layout === 'object' &&
      Object.values(layout).every(point => point && Number.isFinite(point.x) && Number.isFinite(point.y) &&
        Number.isFinite(point.z) && point.x >= 0 && point.y >= 0 && point.x < 100000 && point.y < 100000)
    if (!saved || typeof saved !== 'object') return { layout: {}, scenes: {} }
    return {
      width: Number.isFinite(saved.width) && saved.width >= 300 && saved.width <= 4000 ? saved.width : undefined,
      layout: validLayout(saved.layout) ? saved.layout : {},
      scenes: Object.fromEntries(Object.entries(saved.scenes || {}).filter(([, scene]) => validLayout(scene)).slice(0, 5)),
    }
  } catch {
    return { layout: {}, scenes: {} }
  }
}

function writeStudio(studio) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(studio)) } catch { /* Storage may be disabled. */ }
}

function CanvasPiece({ item, position, selected, zoom, onMeasure, onSelect, onFocusPiece, onDragStart, onDrag, onDragEnd, onNudge, children }) {
  const ref = useRef(null)
  const drag = useRef(null)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new ResizeObserver(() => onMeasure(item.id, element.offsetHeight))
    observer.observe(element)
    return () => observer.disconnect()
  }, [item.id, onMeasure])

  const suppressClick = useRef(false)

  function start(event) {
    if (event.button !== 0 || !event.isPrimary || !(event.target instanceof Element)) return
    // Keep interactive controls inside a piece usable while dragging its surface.
    const control = event.target.closest('button, a, input, select, textarea, dialog, [contenteditable="true"]')
    if (control && ref.current?.contains(control)) return
    suppressClick.current = false
    event.target.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: position.x, top: position.y, zoom, started: false,
    }
  }
  function move(event) {
    const d = drag.current
    if (!d || d.id !== event.pointerId) return
    if (!d.started) {
      if (Math.hypot(event.clientX - d.x, event.clientY - d.y) < 5) return
      d.started = true
      suppressClick.current = true
      window.getSelection()?.removeAllRanges()
      onDragStart(item.id)
    }
    onDrag(item.id, d.left + (event.clientX - d.x) / d.zoom, d.top + (event.clientY - d.y) / d.zoom, event.shiftKey)
  }
  function finish(event) {
    if (!drag.current || drag.current.id !== event.pointerId) return
    const started = drag.current.started
    drag.current = null
    if (started) {
      onDragEnd()
      window.setTimeout(() => { suppressClick.current = false }, 0)
    }
  }

  function keyMove(event) {
    const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key]
    if (!direction) return
    event.preventDefault()
    const step = event.shiftKey ? 40 : 10
    onNudge(item.id, position.x + direction[0] * step, position.y + direction[1] * step)
  }
  return <div ref={ref} className={`studio-piece${selected ? ' is-selected' : ''}`}
    style={{ left: position.x, top: position.y, width: position.width, zIndex: position.z }}
    role="group" tabIndex={0} aria-label={item.title || item.marker} aria-describedby="studio-instructions"
    onPointerDownCapture={() => onSelect(item.id)}
    onPointerDown={start} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}
    onLostPointerCapture={finish} onDragStart={event => event.preventDefault()}
    onClickCapture={event => {
      if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false }
    }}
    onKeyDown={event => { if (event.target === event.currentTarget) keyMove(event) }}
    onFocusCapture={event => {
      onSelect(item.id)
      if (event.target.matches(':focus-visible')) onFocusPiece(item.id)
    }}>
    {children}
  </div>
}

export default function FreeCanvas({ items, renderItem, renderReading }) {
  const [initial] = useState(readStudio)
  const [width, setWidth] = useState(initial.width || 0)
  const [layout, setLayout] = useState(initial.layout)
  const [heights, setHeights] = useState({})
  const [selected, setSelected] = useState(null)
  const [tool, setTool] = useState('select')
  const desktop = useSyncExternalStore(subscribeDesktop, getDesktopSnapshot, getServerDesktopSnapshot)
  const [readingPreference, setReading] = useState(true)
  const reading = readingPreference || !desktop
  const [guides, setGuides] = useState([])
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 })
  const [viewport, setViewport] = useState({ width: 0, height: 0 })
  const [history, setHistory] = useState({ past: [], future: [] })
  const viewportRef = useRef(null)
  const rootRef = useRef(null)
  const layoutRef = useRef(layout)
  const dragBefore = useRef(null)
  const panRef = useRef(null)
  const pinchRef = useRef(null)
  const viewRef = useRef(view)
  const fitted = useRef(false)
  const migrated = useRef(!initial.legacy)
  const spaceHeld = useRef(false)

  useLayoutEffect(() => {
    const element = viewportRef.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      const size = { width: entry.contentRect.width, height: entry.contentRect.height }
      setViewport(size)
      setWidth(previous => previous || Math.max(300, Math.min(1600, size.width)))
      if (!fitted.current && size.width) {
        fitted.current = true
        const zoom = Math.min(1, size.width / (initial.width || size.width))
        setView({ x: 0, y: 0, zoom })
      }
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [reading, initial.width])

  useEffect(() => { layoutRef.current = layout }, [layout])
  useEffect(() => { viewRef.current = view }, [view])
  useEffect(() => {
    if (!width || migrated.current || !initial.legacy) return
    const defaults = arrange(items, width, {})
    const migratedLayout = Object.fromEntries(Object.entries(initial.legacy)
      .filter(([id]) => defaults[id])
      .map(([id, point]) => [id, {
        x: PAD + point.x * Math.max(0, width - PAD * 2 - defaults[id].width),
        y: point.y, z: 1,
      }]))
    migrated.current = true
    layoutRef.current = migratedLayout
    setLayout(migratedLayout)
  }, [width, initial.legacy, items])
  useEffect(() => {
    if (width && migrated.current && !dragBefore.current) {
      writeStudio({ width, layout: layoutRef.current, scenes: initial.scenes })
    }
  }, [width, layout, initial.scenes])

  const measure = useCallback((id, height) => {
    setHeights(previous => previous[id] === height ? previous : { ...previous, [id]: height })
  }, [])
  const base = useMemo(() => arrange(items, width || 300, heights), [items, width, heights])
  const positions = useMemo(() => Object.fromEntries(items.map(item =>
    [item.id, { ...base[item.id], ...layout[item.id] }])), [items, base, layout])
  const world = useMemo(() => ({
    width: Math.max(760, width * 1.7, ...Object.values(positions).map(p => p.x + p.width + 160)),
    height: Math.max(600, ...Object.values(positions).map(p => p.y + p.height + 220)),
  }), [width, positions])

  function replaceLayout(next) {
    layoutRef.current = next
    setLayout(next)
  }
  function snapshot() {
    return Object.fromEntries(Object.entries(positions).map(([id, p]) => [id, { x: p.x, y: p.y, z: p.z }]))
  }
  function record(before, next) {
    replaceLayout(next)
    setHistory(h => ({ past: [...h.past.slice(-49), before], future: [] }))
  }
  function undo() {
    if (!history.past.length) return
    const previous = history.past.at(-1)
    const current = layoutRef.current
    setHistory(h => ({ past: h.past.slice(0, -1), future: [current, ...h.future] }))
    replaceLayout(previous)
  }
  function redo() {
    if (!history.future.length) return
    const next = history.future[0]
    const current = layoutRef.current
    setHistory(h => ({ past: [...h.past, current], future: h.future.slice(1) }))
    replaceLayout(next)
  }
  function startDrag(id) {
    setSelected(id)
    const before = layoutRef.current
    const all = snapshot()
    all[id].z = Math.max(...Object.values(positions).map(p => p.z)) + 1
    dragBefore.current = { layout: before, moved: false, z: all[id].z }
    replaceLayout(all)
  }
  function move(id, x, y, forceSnap = false) {
    const p = positions[id]
    const aligned = alignment({ ...p, x: Math.max(PAD, x), y: Math.max(PAD, y) },
      Object.entries(positions).filter(([key]) => key !== id).map(([, value]) => value), view.zoom, forceSnap)
    setGuides(aligned.guides)
    if (dragBefore.current) dragBefore.current.moved = true
    replaceLayout({ ...layoutRef.current, [id]: {
      x: clamp(aligned.x, PAD, 99900), y: clamp(aligned.y, PAD, 99900), z: dragBefore.current?.z ?? p.z,
    } })
  }
  function endDrag() {
    const drag = dragBefore.current
    if (!drag) return
    if (drag.moved) {
      setHistory(h => ({ past: [...h.past.slice(-49), drag.layout], future: [] }))
      writeStudio({ width, layout: layoutRef.current, scenes: initial.scenes })
    } else {
      replaceLayout(drag.layout)
    }
    dragBefore.current = null
    setGuides([])
  }
  function nudge(id, x, y) {
    const before = layoutRef.current
    const all = snapshot()
    all[id] = { x: clamp(x, PAD, 99900), y: clamp(y, PAD, 99900), z: all[id].z }
    setSelected(id)
    record(before, all)
  }
  function reset() {
    record(layoutRef.current, {})
    setSelected(null)
    setView({ x: 0, y: 0, zoom: Math.min(1, viewport.width / width) })
  }
  function zoomAt(nextZoom, point = { x: viewport.width / 2, y: viewport.height / 2 }) {
    setView(previous => {
      const zoom = clamp(nextZoom, Math.min(MIN_ZOOM, previous.zoom), MAX_ZOOM)
      return { zoom, x: point.x - (point.x - previous.x) * zoom / previous.zoom,
        y: point.y - (point.y - previous.y) * zoom / previous.zoom }
    })
  }
  function fit() {
    const next = fitView(Object.values(positions), viewport)
    if (next) setView(next)
  }
  function focusPiece(id) {
    setSelected(id)
    const p = positions[id]
    setView(v => {
      const left = v.x + p.x * v.zoom, top = v.y + p.y * v.zoom
      const right = left + p.width * v.zoom, bottom = top + p.height * v.zoom
      if (left >= 0 && top >= 0 && right <= viewport.width && bottom <= viewport.height) return v
      return { ...v, x: (viewport.width - p.width * v.zoom) / 2 - p.x * v.zoom,
        y: Math.max(16, (viewport.height - p.height * v.zoom) / 2) - p.y * v.zoom }
    })
  }
  useEffect(() => {
    const element = viewportRef.current
    if (!element) return
    function wheel(event) {
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      const rect = element.getBoundingClientRect()
      const previous = viewRef.current
      const zoom = clamp(previous.zoom * Math.exp(-event.deltaY * 0.008), Math.min(MIN_ZOOM, previous.zoom), MAX_ZOOM)
      const x = event.clientX - rect.left, y = event.clientY - rect.top
      const next = { zoom, x: x - (x - previous.x) * zoom / previous.zoom, y: y - (y - previous.y) * zoom / previous.zoom }
      viewRef.current = next
      setView(next)
    }
    function touchStart(event) {
      if (event.touches.length === 2) {
        const [a, b] = event.touches
        pinchRef.current = { distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), view: viewRef.current,
          x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 }
      }
    }
    function touchMove(event) {
      const pinch = pinchRef.current
      if (!pinch || event.touches.length !== 2) return
      event.preventDefault()
      const [a, b] = event.touches
      const rect = element.getBoundingClientRect()
      const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)
      const zoom = clamp(pinch.view.zoom * distance / Math.max(1, pinch.distance), MIN_ZOOM, MAX_ZOOM)
      const x = pinch.x - rect.left, y = pinch.y - rect.top
      const next = { zoom, x: (a.clientX + b.clientX) / 2 - rect.left - (x - pinch.view.x) * zoom / pinch.view.zoom,
        y: (a.clientY + b.clientY) / 2 - rect.top - (y - pinch.view.y) * zoom / pinch.view.zoom }
      viewRef.current = next
      setView(next)
    }
    function touchEnd() { pinchRef.current = null }
    element.addEventListener('wheel', wheel, { passive: false })
    element.addEventListener('touchstart', touchStart, { passive: true })
    element.addEventListener('touchmove', touchMove, { passive: false })
    element.addEventListener('touchend', touchEnd)
    element.addEventListener('touchcancel', touchEnd)
    return () => {
      element.removeEventListener('wheel', wheel)
      element.removeEventListener('touchstart', touchStart)
      element.removeEventListener('touchmove', touchMove)
      element.removeEventListener('touchend', touchEnd)
      element.removeEventListener('touchcancel', touchEnd)
    }
  }, [reading])

  function panStart(event) {
    if (event.button !== 0) return
    if (tool !== 'pan' && event.target !== event.currentTarget) return
    event.currentTarget.setPointerCapture(event.pointerId)
    panRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view }
  }
  function panMove(event) {
    const p = panRef.current
    if (!p || p.id !== event.pointerId) return
    setView({ ...p.view, x: p.view.x + event.clientX - p.x, y: p.view.y + event.clientY - p.y })
  }
  function panEnd() { panRef.current = null }
  function shortcuts(event) {
    if (event.target instanceof HTMLElement && ['INPUT', 'SELECT', 'TEXTAREA'].includes(event.target.tagName)) return
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z' && !reading) {
      event.preventDefault()
      if (event.shiftKey) redo(); else undo()
    } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'y' && !reading) {
      event.preventDefault(); redo()
    } else if (event.key === 'Escape') { setSelected(null); setTool('select') }
    else if (!reading && event.code === 'Space' &&
      (event.target === viewportRef.current || event.target instanceof HTMLElement && event.target.classList.contains('studio-piece'))) {
      event.preventDefault()
      spaceHeld.current = true
    } else if (!reading && event.target === viewportRef.current) {
      const direction = { ArrowLeft: [48, 0], ArrowRight: [-48, 0], ArrowUp: [0, 48], ArrowDown: [0, -48] }[event.key]
      if (direction) {
        event.preventDefault()
        setView(v => ({ ...v, x: v.x + direction[0], y: v.y + direction[1] }))
      }
    }
  }

  return <div className="studio-canvas" ref={rootRef} onKeyDown={shortcuts}
    onKeyUp={event => { if (event.code === 'Space') spaceHeld.current = false }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) spaceHeld.current = false }}>
    {desktop && <><div className={`studio-toolbar${reading ? ' is-launch' : ''}`} aria-label="Canvas controls">
      <button type="button" className={reading ? 'btn btn-outline studio-launch' : undefined} onClick={() => setReading(v => !v)}>
        {reading && <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="1" /><path d="M7 8h4v4H7zM14 13h4v4h-4z" />
        </svg>}
        {reading ? 'Open canvas' : 'Back to reading'}
      </button>
      {!reading && <>
        <button type="button" aria-pressed={tool === 'pan'} onClick={() => setTool(v => v === 'pan' ? 'select' : 'pan')}>Pan</button>
        <div className="studio-control-group" aria-label="Layout history">
          <button type="button" aria-label="Undo" title="Undo" disabled={!history.past.length} onClick={undo}>↶</button>
          <button type="button" aria-label="Redo" title="Redo" disabled={!history.future.length} onClick={redo}>↷</button>
        </div>
        <div className="studio-control-group" aria-label="Canvas zoom">
          <button type="button" aria-label="Zoom out" onClick={() => zoomAt(view.zoom / 1.25)}>−</button>
          <span className="studio-zoom" aria-live="polite">{view.zoom < 0.01 ? '<1%' : `${Math.round(view.zoom * 100)}%`}</span>
          <button type="button" aria-label="Zoom in" onClick={() => zoomAt(view.zoom * 1.25)}>+</button>
          <button type="button" onClick={fit}>Fit</button>
        </div>
        <button type="button" onClick={reset}>Reset layout</button>
      </>}
    </div>
    {!reading && <p className="studio-instructions" id="studio-instructions">Drag pieces to arrange them. Drag the background to pan. Use arrow keys to move a focused piece.</p>}</>}
    {reading ? (renderReading ? renderReading() : <div className="studio-reading">
      {items.map(item => <div key={item.id}>{renderItem(item)}</div>)}
    </div>) : <div ref={viewportRef} className={`studio-viewport${tool === 'pan' ? ' is-panning' : ''}`}
      tabIndex={0} role="region" aria-label="Interactive drawer canvas"
      onPointerDown={panStart} onPointerMove={panMove} onPointerUp={panEnd} onPointerCancel={panEnd} onLostPointerCapture={panEnd}
      onPointerDownCapture={event => {
        const background = event.target === event.currentTarget || event.target === event.currentTarget.firstElementChild
        if ((tool === 'pan' || spaceHeld.current || background) && event.button === 0 && event.isPrimary) {
          event.stopPropagation()
          event.currentTarget.setPointerCapture(event.pointerId)
          panRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, view }
        }
      }}>
      <div className="studio-world" style={{ width: world.width, height: world.height,
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
        {width > 0 && items.map(item => <CanvasPiece key={item.id} item={item} position={positions[item.id]}
          selected={selected === item.id} zoom={view.zoom} onMeasure={measure} onSelect={setSelected} onFocusPiece={focusPiece}
          onDragStart={startDrag} onDrag={move} onDragEnd={endDrag} onNudge={nudge}>
          {renderItem(item)}
        </CanvasPiece>)}
        {guides.map((g, i) => <div key={i} aria-hidden="true" className={`studio-guide ${g.orientation}`}
          style={g.orientation === 'vertical' ? { left: g.at } : { top: g.at }} />)}
      </div>

    </div>}
  </div>
}
