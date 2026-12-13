import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { jsonfeedToAtom } from 'jsonfeed-to-atom'

const feed = {
  version: /** @type {const} */ ('https://jsonfeed.org/version/1'),
  title: 'Example feed',
  feed_url: 'https://example.com/feed.json',
  items: [{ id: 'test', content_html: '<p>Before]]>after</p>', date_published: '2026-01-01T00:00:00Z' }]
}

assert.match(jsonfeedToAtom(feed), /<feed\b/)
const require = createRequire(import.meta.url)
assert.equal(require('jsonfeed-to-atom'), jsonfeedToAtom)
