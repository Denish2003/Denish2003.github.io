import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { ART_ITEMS } from '../src/data/content.js'
import { artThumbnails } from '../src/data/optimized-media.js'

test('gallery originals and thumbnails are available', () => {
  for (const item of ART_ITEMS) {
    const thumbnail = artThumbnails[item.src]
    assert.ok(thumbnail, `Missing thumbnail for ${item.src}`)
    for (const asset of [item.src, thumbnail]) {
      assert.ok(existsSync(resolve('public', asset.slice(1))), asset)
    }
  }
})

test('gallery entries retain a supported filter category', () => {
  for (const item of ART_ITEMS) {
    assert.ok(['drawing', 'digital', 'architecture'].includes(item.cat), item.src)
  }
})
