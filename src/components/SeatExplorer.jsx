import { useEffect, useMemo, useRef, useState } from 'react'
import { SEATING_SAMPLE } from '../data/touringNewYorkSample.js'
import { BOROUGH_PATHS } from '../data/nycBoroughPaths.js'

const BOROUGHS = [
  { name: 'Bronx', color: 'var(--accent-coral)' },
  { name: 'Brooklyn', color: 'var(--accent)' },
  { name: 'Manhattan', color: 'var(--accent-blue)' },
  { name: 'Queens', color: 'var(--teal)' },
  { name: 'Staten Island', color: 'var(--indigo)' },
]
const CATEGORIES = [...new Set(SEATING_SAMPLE.map(record => record.category))].sort()
const projectX = lng => 78 + (lng + 74.3) / .65 * 396
const projectY = lat => 18 + (41 - lat) / .55 * 444

function CoordinatePlot({ records, selected, onSelect, borough }) {
  const plotRef = useRef(null)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') { setRevealed(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setRevealed(true); observer.disconnect() }
    }, { threshold: 0.1 })
    if (plotRef.current) observer.observe(plotRef.current)
    return () => observer.disconnect()
  }, [])
  return <svg ref={plotRef} className={`tny-coordinate-plot${revealed ? ' is-revealed' : ''}`} viewBox="0 0 540 500" aria-hidden="true">
    <rect x="78" y="18" width="396" height="444" fill="var(--bg)" stroke="var(--border-2)" />
    {Array.from({ length: 7 }, (_, index) => {
      const x = 78 + index * 66
      const y = 18 + index * 74
      return <g key={index}>
        <path d={`M${x} 18V462 M78 ${y}H474`} stroke="var(--muted)" strokeOpacity=".24" strokeDasharray="3 4" />
        {index % 2 === 0 && <text x={x} y="479" textAnchor="middle">{(-74.3 + index * .65 / 6).toFixed(2)}°</text>}
        <text x="69" y={y + 4} textAnchor="end">{(41 - index * .55 / 6).toFixed(2)}°</text>
      </g>
    })}
    {BOROUGH_PATHS.map(item => <path key={item.name} className="tny-borough-shape" d={item.path} fillRule="evenodd"
      fill={borough === item.name ? BOROUGHS.find(b => b.name === item.name).color : 'var(--bg-3)'} fillOpacity={borough === item.name ? .22 : 1} stroke="var(--muted)" strokeWidth="1" />)}
    {records.map((record, index) => {
      const x = projectX(record.lng)
      const y = projectY(record.lat)
      const color = BOROUGHS.find(b => b.name === record.borough).color
      return <g key={record.id} className="tny-plot-point" style={/** @type {import('react').CSSProperties & Record<string, string>} */ ({ '--point-delay': `${index % 8 * 28}ms` })} onClick={() => onSelect(record)} transform={`translate(${x} ${y})`}>
        <title>{record.address}, {record.borough}</title>
        <circle r="9" fill="transparent" />
        {selected?.id === record.id && <><circle r="10" fill="none" stroke="var(--paper)" strokeWidth="2" />
          <circle className="tny-point-pulse" r="9" fill="none" stroke={color} strokeWidth="2" /></>}
        <circle className="tny-point-dot" r={selected?.id === record.id ? 6 : 4.5} fill={color} stroke="var(--bg)" strokeWidth="1.2" />
      </g>
    })}
    <text x="276" y="497" textAnchor="middle">Longitude</text>
  </svg>
}

export default function SeatExplorer() {
  const [borough, setBorough] = useState('All boroughs')
  const [category, setCategory] = useState('All categories')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const listRef = useRef(null)
  const records = useMemo(() => SEATING_SAMPLE.filter(record =>
    (borough === 'All boroughs' || record.borough === borough) &&
    (category === 'All categories' || record.category === category) &&
    (!query.trim() || `${record.address} ${record.borough} ${record.seating}`.toLowerCase().includes(query.trim().toLowerCase()))
  ), [borough, category, query])
  const update = setter => event => { setter(event.target.value); setSelected(null) }
  const reset = () => { setBorough('All boroughs'); setCategory('All categories'); setQuery(''); setSelected(null) }
  const moveSelection = (event, index) => {
    const next = event.key === 'ArrowDown' ? Math.min(index + 1, records.length - 1)
      : event.key === 'ArrowUp' ? Math.max(index - 1, 0)
      : event.key === 'Home' ? 0 : event.key === 'End' ? records.length - 1 : null
    if (next === null) return
    event.preventDefault()
    setSelected(records[next])
    listRef.current?.querySelectorAll('[role="option"]')[next]?.focus({ preventScroll: true })
  }
  useEffect(() => {
    const list = listRef.current
    const button = list?.querySelector('[aria-selected="true"]')
    if (!list || !button) return
    const listBox = list.getBoundingClientRect()
    const buttonBox = button.getBoundingClientRect()
    if (buttonBox.top < listBox.top) list.scrollTop -= listBox.top - buttonBox.top
    if (buttonBox.bottom > listBox.bottom) list.scrollTop += buttonBox.bottom - listBox.bottom
  }, [selected])

  return <div className="tny-explorer">
    <div className="tny-explorer-head"><span>Interactive sample</span><button type="button" onClick={reset}>Reset filters</button></div>
    <div className="tny-explorer-layout">
      <div className="tny-plot-panel">
        <CoordinatePlot records={records} selected={selected} onSelect={setSelected} borough={borough} />
        <div className="tny-plot-legend" aria-label="Borough colors">{BOROUGHS.map(b => <span key={b.name}><i style={{ background: b.color }} />{b.name}</span>)}</div>
        <div className="tny-mobile-selection">{selected
          ? <><strong>{selected.address}</strong><span>{selected.borough}, {selected.seating}</span></>
          : <span>Select a point to inspect a record.</span>}</div>
      </div>
      <div className="tny-explorer-rail">
        <label>Search address<input type="search" placeholder="Address or borough" value={query} onChange={update(setQuery)} /></label>
        <div className="tny-explorer-filters">
          <label>Borough<select value={borough} onChange={update(setBorough)}><option>All boroughs</option>{BOROUGHS.map(b => <option key={b.name}>{b.name}</option>)}</select></label>
          <label>Category<select value={category} onChange={update(setCategory)}><option>All categories</option>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
        </div>
        <p className="tny-explorer-count" role="status">{records.length} sample {records.length === 1 ? 'record' : 'records'}</p>
        <div className="tny-explorer-list" ref={listRef} role={records.length ? 'listbox' : undefined} aria-label="Matching sample records">
          {records.length ? records.map((record, index) => <button type="button" role="option" key={record.id}
            aria-selected={selected?.id === record.id} tabIndex={(selected ? selected.id === record.id : index === 0) ? 0 : -1}
            onKeyDown={event => moveSelection(event, index)} onClick={() => setSelected(record)}>
            <strong>{record.address}</strong><span>{record.borough}, {record.seating}</span>
          </button>) : <p>No matching sample records. Try a broader filter.</p>}
        </div>
        <div className="tny-explorer-detail" aria-live="polite">
          {selected ? <><strong>{selected.address}</strong><span>{selected.borough}, {selected.category}</span><span>{selected.lat.toFixed(4)}, {selected.lng.toFixed(4)}</span></> :
            <span>Select a point or a record to inspect its details.</span>}
        </div>
      </div>
    </div>
    <p className="tny-explorer-note">75 records from the project’s NYC seating CSV. Outlines simplified from <a href="https://data.cityofnewyork.us/City-Government/Borough-Boundaries/gthc-hcne" target="_blank" rel="noreferrer">NYC borough boundaries</a>. Seat availability is unverified.</p>
  </div>
}
