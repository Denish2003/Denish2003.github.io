import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { PROJECTS } from '../src/data/content.js'
import { PROJECT_ROUTE_IDS } from '../src/data/project-ids.js'

test('project identifiers are unique and completed studies match registered routes', () => {
  const ids = PROJECTS.map(project => project.id)
  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(new Set(PROJECTS.filter(project => project.caseStudy).map(project => project.id)), new Set(PROJECT_ROUTE_IDS))
})

test('paper-only entries have a paper and no case study route', () => {
  for (const project of PROJECTS.filter(item => !item.caseStudy)) {
    assert.ok(project.paper?.href)
    assert.ok(!PROJECT_ROUTE_IDS.includes(project.id))
  }
})

test('project index entries have topics and available preview assets', () => {
  for (const project of PROJECTS) {
    assert.ok(project.topics?.length, project.title)
    assert.ok(existsSync(resolve('public', project.img.slice(1))), project.img)
    if (project.paper) assert.ok(existsSync(resolve('public', project.paper.href.slice(1))), project.paper.href)
  }
})


test('every interactive project preview has a registered project and a local asset', async () => {
  const { PROJECT_PREVIEWS } = await import('../src/data/project-previews.js')
  for (const [id, previews] of Object.entries(PROJECT_PREVIEWS)) {
    assert.ok(PROJECTS.some(project => project.id === id && project.caseStudy), id)
    assert.ok(previews.length > 0, id)
    for (const preview of previews) {
      assert.ok(existsSync(resolve('public', preview.src.slice(1))), preview.src)
    }
  }
})
