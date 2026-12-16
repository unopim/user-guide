import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = page => readFileSync(`.vitepress/dist/3.0/data-transfer/${page}.html`, 'utf8')
const html = read('import')

test('the first task precedes screenshots and reference material', () => {
  assert.match(html, /Create an import[\s\S]*import-listing.png[\s\S]*import-types.png/)
  assert.match(html, /class="page-actions"/)
  assert.doesNotMatch(read('export'), /class="page-actions"/)
})

test('existing section links still resolve', () => {
  for (const id of [
    'import', 'what-you-can-import-in-3-0', 'steps-to-add-bulk-import-in-unopim',
    'drag-and-drop-file-upload', 'dynamic-import-job-filters', 'import-export-tracker',
    'pause-resume-and-cancel-controls'
  ]) assert.ok(html.includes(`id="${id}"`), id)
})
