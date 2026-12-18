const base = '/images/projects/touring-nyc'

export const TOURING_MEDIA = {
  original: '/images/projects/touring-nyc/original.png',
  states: [
    { id: 'home', label: 'Citywide', src: `${base}/atlas-home.webp`, title: 'A citywide view', detail: 'The citywide map groups nearby markers. The results list stays visible beside it.' },
    { id: 'borough', label: 'Borough filter', src: `${base}/atlas-manhattan.webp`, title: 'Narrow to a borough', detail: 'Selecting a borough filters the map, results and count together.' },
    { id: 'selected', label: 'Selected place', src: `${base}/atlas-selected.webp`, title: 'Inspect a location', detail: 'Searching for 494 8th Avenue and selecting the result focuses the map and opens its address, seating type, bus route and directions link.' },
  ],
  directions: [
    { id: 'borough-field-atlas', label: 'Borough Field Atlas', note: 'The selected design keeps results beside the map and uses rust to connect the address with its marker.' },
    { id: 'station-wayfinder', label: 'Station Wayfinder', note: 'A top navigation band and compact results rail borrow from transit wayfinding. The selected location sits in a floating map card.' },
    { id: 'airport-sign-bands', label: 'Airport Sign Bands', note: 'Horizontal bands organize search and location information like airport signs.' },
    { id: 'category-standard', label: 'Category Standard', note: 'A conventional category-led layout provides a baseline for comparing the more distinctive directions.' },
  ],
}

export const ATLAS_COLORS = [
  { name: 'Forest rail', hex: '#24574B' },
  { name: 'Deep green', hex: '#285D50' },
  { name: 'Map mist', hex: '#EFF4EE' },
  { name: 'Selection', hex: '#D4784C' },
  { name: 'Ink', hex: '#29342E' },
]
