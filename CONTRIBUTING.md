# Contributing

Use the current Node.js LTS and npm 11 for development.
Run `npm install` and `npm test` to lint, type-check, and test the wrapper.
Make generator changes and update snapshots in `jsonfeed-to-rss`.

Normal development does not require emitting declarations.
To inspect the published types, run `npm run build`, then `npm run clean` to remove the build output.

## Release order

Publish `jsonfeed-to-rss` v4 before publishing this wrapper.
Until v4 is on npm, test the wrapper against a local tarball built from the `jsonfeed-to-rss` checkout.
Do not commit the local dependency override.

Use the `Version and Release` GitHub Actions workflow to publish a major release of the wrapper because the minimum Node.js version has changed.
The workflow uses npm trusted publishing, which must be configured for this repository and workflow on npm.
