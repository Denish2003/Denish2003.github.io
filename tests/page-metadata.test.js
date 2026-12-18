import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { PROJECTS } from '../src/data/content.js'
import { getPageMetadata, SITE_ORIGIN } from '../src/data/page-metadata.js'

test('case studies have distinct share metadata and existing images', () => {
  for (const project of PROJECTS.filter(item => item.caseStudy)) {
    const metadata = getPageMetadata('/work/' + encodeURIComponent(project.id))
    assert.ok(metadata.title.includes(project.title))
    assert.equal(metadata.description, project.desc)
    assert.equal(new URL(metadata.url).origin, SITE_ORIGIN)
    assert.ok(existsSync(resolve('public', project.img.slice(1))))
    assert.equal(new URL(metadata.image).pathname, project.img)
  }
})

test('unknown routes do not inherit homepage metadata', () => {
  assert.match(getPageMetadata('/missing').title, /not found/i)
  assert.equal(getPageMetadata('/work/').title, 'Work | Denish Patel')
})
