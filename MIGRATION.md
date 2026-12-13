# Migrating from jsonfeed-to-atom

The package is now a compatibility wrapper and requires Node.js `^22.22.2 || ^24.15.0 || ^26.0.0`.
The callable `jsonfeedToAtom(feed, options?)` API is available as a named ESM export or directly via CommonJS `require('jsonfeed-to-atom')`.
The wrapper accepts JSON Feed 1.0 and 1.1 and passes the original feed to `options.feedURLFn(url, feed)`.

## Use the shared package directly

1. Install `jsonfeed-to-rss` and remove `jsonfeed-to-atom`.
2. Set `version` to `https://jsonfeed.org/version/1.1` and prefer `authors` over `author`.
3. Change the import and select Atom output:

   ```js
   import { jsonfeedToRSS } from 'jsonfeed-to-rss'

   const atom = jsonfeedToRSS(feed, { ...options, format: 'atom' })
   ```

Atom requires `title` and `feed_url`, but not `home_page_url`.

## Output changes

Entries now contain one `content` element, with HTML taking precedence when both HTML and plain text are present.
HTML uses escaped XML text instead of CDATA and parses back to the original HTML.
JSON Feed 1.1 authors and language map to Atom authors and `xml:lang`.
The `generator` identifies `jsonfeed-to-rss`.
If you compare raw output, update your snapshots.
