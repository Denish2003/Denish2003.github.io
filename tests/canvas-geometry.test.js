import test from 'node:test'
import assert from 'node:assert/strict'
import { arrange, alignment, fitView, PAD, GAP } from '../src/utils/canvasGeometry.js'

test('wide pieces fit narrow layouts and measured heights prevent overlap', () => {
  const items = [{ id: 'paper', size: 'wide' }, { id: 'note', size: 'small' }]
  const positions = arrange(items, 400, { paper: 900, note: 100 })
  assert.ok(positions.paper.width <= 400 - PAD * 2)
  assert.equal(positions.note.y, PAD + 900 + GAP)
})

test('wide pieces span columns and later pieces occupy available space', () => {
  const items = [{ id: 'paper', size: 'wide' }, { id: 'note', size: 'small' }]
  const positions = arrange(items, 900, { paper: 500, note: 120 })
  assert.ok(positions.paper.width > positions.note.width * 2)
  assert.equal(positions.note.y, PAD)
  assert.ok(positions.note.x >= positions.paper.x + positions.paper.width + GAP - 0.01)
})

test('alignment guides work at zoom and snapping is opt-in', () => {
  const piece = { x: 104, y: 300, width: 50, height: 40 }
  const other = { x: 100, y: 50, width: 80, height: 60 }
  const guided = alignment(piece, [other], 1, false)
  assert.equal(guided.x, 104)
  assert.ok(guided.guides.some(guide => guide.orientation === 'vertical'))
  assert.equal(alignment(piece, [other], 1, true).x, 100)
  assert.equal(alignment(piece, [other], 3, true).x, 104)
})

test('fit handles empty, tiny viewport and very distant pieces', () => {
  assert.equal(fitView([], { width: 800, height: 600 }), null)
  assert.equal(fitView([{ x: 0, y: 0, width: 20, height: 20 }], { width: 20, height: 20 }), null)
  const pieces = [{ x: 20, y: 20, width: 300, height: 100 }, { x: 90000, y: 90000, width: 300, height: 100 }]
  const view = fitView(pieces, { width: 800, height: 600 })
  for (const p of pieces) {
    assert.ok(view.x + p.x * view.zoom >= 0)
    assert.ok(view.y + p.y * view.zoom >= 0)
    assert.ok(view.x + (p.x + p.width) * view.zoom <= 800)
    assert.ok(view.y + (p.y + p.height) * view.zoom <= 600)
  }
})
