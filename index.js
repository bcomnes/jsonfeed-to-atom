import { jsonfeedToAtom as convert } from 'jsonfeed-to-rss'
import { atomArguments } from './lib/atom-arguments.js'

/** @import { CompatibilityFeed, CompatibilityOptions } from './lib/atom-arguments.js' */
/** @import { Attachment as FeedAttachment, Author as FeedAuthor, Item as FeedItem, JSONFeed as Feed } from 'jsonfeed-to-rss/types.js' */

/** @typedef {Feed} JSONFeed */
/** @typedef {CompatibilityFeed} AtomJSONFeed */
/** @typedef {FeedAttachment} Attachment */
/** @typedef {FeedAuthor} Author */
/** @typedef {FeedItem} Item */
/** @typedef {CompatibilityOptions} JsonFeedToAtomOptions */

/**
 * @param {AtomJSONFeed} feed
 * @param {JsonFeedToAtomOptions} [options]
 * @returns {string}
 */
export function jsonfeedToAtom (feed, options) {
  return convert(...atomArguments(feed, options))
}

export { jsonfeedToAtom as default, jsonfeedToAtom as 'module.exports' }
