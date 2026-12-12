import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'
import jsonfeedToRSS, { jsonfeedToAtom as convert } from 'jsonfeed-to-rss'
import jsonfeedToAtom, { jsonfeedToAtom as namedConverter } from './index.js'
import jsonfeedToAtomObject from './jsonfeed-to-atom-object.js'

/** @import { AtomJSONFeed } from './index.js' */

/** @type {AtomJSONFeed} */
const feed = {
  version: 'https://jsonfeed.org/version/1',
  title: 'Example',
  feed_url: 'https://example.com/feed.json',
  items: [{ id: 'example-post', content_html: '<p>Test ]]></p>', date_published: '2026-01-01T00:00:00Z' }]
}

const modernFeed = { ...feed, version: /** @type {const} */ ('https://jsonfeed.org/version/1.1') }

test('delegates both feed versions to the shared Atom generator', () => {
  assert.equal(namedConverter, jsonfeedToAtom)
  const expected = convert(modernFeed)
  assert.equal(jsonfeedToAtom(feed), expected)
  assert.equal(jsonfeedToAtom(modernFeed), expected)
  assert.equal(jsonfeedToRSS(modernFeed, { format: 'atom' }), expected)
})

test('passes the original feed to the existing feedURLFn callback', () => {
  const xml = jsonfeedToAtom(feed, {
    feedURLFn (url, original) {
      assert.equal(url, feed.feed_url)
      assert.equal(original, feed)
      return 'https://example.com/custom.atom'
    }
  })
  assert.match(xml, /<id>https:\/\/example\.com\/custom\.atom<\/id>/)
  assert.equal(feed.version, 'https://jsonfeed.org/version/1')
})

test('preserves callable CommonJS and object-converter entry points', () => {
  const require = createRequire(import.meta.url)
  assert.equal(require('jsonfeed-to-atom'), jsonfeedToAtom)
  assert.equal(require('jsonfeed-to-atom/jsonfeed-to-atom-object'), jsonfeedToAtomObject)
  assert.equal(jsonfeedToAtomObject(feed).feed.id, 'https://example.com/feed.xml')
})
