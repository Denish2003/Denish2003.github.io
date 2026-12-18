// Coordinates are in canvas units, independent of the current zoom.
export const GAP = 24
export const PAD = 20
export const MIN_ZOOM = 0.08
export const MAX_ZOOM = 2
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export function arrange(items, width, heights) {
  const columns = width >= 720 ? 3 : width >= 560 ? 2 : 1
  const columnWidth = (width - PAD * 2 - GAP * (columns - 1)) / columns
  const bottoms = Array(columns).fill(PAD)
  const result = {}
  for (const item of items) {
    const span = item.size === 'wide' ? Math.min(2, columns) : 1
    const itemWidth = (columnWidth * span + GAP * (span - 1)) * (columns === 1 ? 0.96 : 1)
    let column = 0
    let top = Infinity
    for (let i = 0; i <= columns - span; i++) {
      const candidate = Math.max(...bottoms.slice(i, i + span))
      if (candidate < top) { top = candidate; column = i }
    }
    const height = heights[item.id] || itemWidth * 0.8
    result[item.id] = { x: PAD + column * (columnWidth + GAP), y: top, width: itemWidth, height, z: 1 }
    for (let i = column; i < column + span; i++) bottoms[i] = top + height + GAP
  }
  return result
}

export function alignment(position, others, zoom, snapping) {
  const threshold = 7 / zoom
  const result = { x: position.x, y: position.y, guides: [] }
  const axes = [
    { key: 'x', size: 'width', orientation: 'vertical' },
    { key: 'y', size: 'height', orientation: 'horizontal' },
  ]
  for (const { key, size, orientation } of axes) {
    let best = null
    for (const other of others) {
      for (const target of [other[key], other[key] + other[size] / 2, other[key] + other[size]]) {
        for (const offset of [0, position[size] / 2, position[size]]) {
          const delta = target - (position[key] + offset)
          if (Math.abs(delta) <= threshold && (!best || Math.abs(delta) < Math.abs(best.delta))) best = { delta, target }
        }
      }
    }
    if (best) {
      if (snapping) result[key] += best.delta
      result.guides.push({ orientation, at: best.target })
    }
  }
  return result
}

export function fitView(pieces, viewport) {
  if (!pieces.length || viewport.width <= 32 || viewport.height <= 32) return null
  const left = Math.min(...pieces.map(p => p.x))
  const top = Math.min(...pieces.map(p => p.y))
  const width = Math.max(...pieces.map(p => p.x + p.width)) - left
  const height = Math.max(...pieces.map(p => p.y + p.height)) - top
  const zoom = Math.min(MAX_ZOOM, Math.max(1 / 100000, Math.min(
    (viewport.width - 32) / Math.max(1, width),
    (viewport.height - 32) / Math.max(1, height),
  )))
  return { zoom, x: (viewport.width - width * zoom) / 2 - left * zoom,
    y: (viewport.height - height * zoom) / 2 - top * zoom }
}
