# jsonfeed-to-atom

`jsonfeed-to-atom` is a thin compatibility wrapper around [`jsonfeed-to-rss`](https://github.com/bcomnes/jsonfeed-to-rss).
**Use `jsonfeed-to-rss` directly for new code.**
It generates both RSS 2.0 and Atom 1.0 from JSON Feed 1.1:

```js
import { jsonfeedToRSS } from 'jsonfeed-to-rss'

const atom = jsonfeedToRSS(feed, { format: 'atom' })
```

![JSON Feed icon](./icon.png)

## Compatibility API

Existing callers can keep using `jsonfeedToAtom(feed, options?)`:

```js
import { jsonfeedToAtom } from 'jsonfeed-to-atom'

const atom = jsonfeedToAtom(feed, {
  feedURLFn: url => url.replace(/\.json\b/, '.xml')
})
```

CommonJS callers can continue to use `const jsonfeedToAtom = require('jsonfeed-to-atom')` on supported Node.js versions (`^22.22.2 || ^24.15.0 || ^26.0.0`).
The wrapper accepts legacy JSON Feed 1.0 and JSON Feed 1.1.
See [the migration guide](MIGRATION.md) for output changes and how to switch to the shared package.
