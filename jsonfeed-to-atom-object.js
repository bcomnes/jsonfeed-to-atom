import { jsonfeedToAtomObject as convert } from 'jsonfeed-to-rss/jsonfeed-to-atom-object.js'
import { atomArguments } from './lib/atom-arguments.js'

/** @import { AtomJSONFeed, JsonFeedToAtomOptions } from './index.js' */

/**
 * @param {AtomJSONFeed} feed
 * @param {JsonFeedToAtomOptions} [options]
 */
function jsonfeedToAtomObject (feed, options) {
  return convert(...atomArguments(feed, options))
}

export { jsonfeedToAtomObject, jsonfeedToAtomObject as 'module.exports' }
