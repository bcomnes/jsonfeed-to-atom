/** @import { AtomJSONFeed, JsonFeedToAtomOptions } from 'jsonfeed-to-rss/types.js' */

/** @typedef {{ [K in keyof AtomJSONFeed as K extends 'version' ? never : K]: AtomJSONFeed[K] } & { version: AtomJSONFeed['version'] | 'https://jsonfeed.org/version/1' }} CompatibilityFeed */
/** @typedef {{ feedURLFn?: (url: string, feed: CompatibilityFeed) => string }} CompatibilityOptions */

/**
 * @param {CompatibilityFeed} feed
 * @param {CompatibilityOptions} [options]
 * @returns {[AtomJSONFeed, JsonFeedToAtomOptions | undefined]}
 */
export function atomArguments (feed, options) {
  const { feedURLFn } = options ?? {}
  return [
    feed.version === 'https://jsonfeed.org/version/1'
      ? { ...feed, version: 'https://jsonfeed.org/version/1.1' }
      : /** @type {AtomJSONFeed} */ (feed),
    feedURLFn && { feedURLFn: url => feedURLFn(url, feed) }
  ]
}
