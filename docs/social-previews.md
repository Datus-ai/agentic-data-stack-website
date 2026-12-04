# Social previews

Pages using `pageMetadata` in `lib/community.ts` provide their own localized
Open Graph and Twitter title, description and image. This prevents those pages
from inheriting the homepage's generic Twitter copy. Pages that construct their
own metadata, including English tool details, are outside this helper's scope.

The English and Chinese semantic-layer examples use separate 1200×630 PNG cards
at `/images/semantic-layer-example/share-en.png` and `share-zh.png`. Editable SVG
sources live beside them. The cards use the existing brand colors, wordmark and
fonts, and their values come from `evaluate()` in the teaching model.

The website is statically exported: URL filters change the client-side example,
not its metadata. Both cards explicitly describe the **default fictional
example**, in sample units. They do not claim to show the current filtered state
or a product benchmark.

## Regenerate the cards

Use Node 22+ and an isolated headless Chromium debugging session bound to
localhost, with a blank page open. Do not connect this script to a personal
browser session. For example, on macOS:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-background-networking --user-data-dir=/tmp/ads-share-card-browser --remote-debugging-port=9234 about:blank
```

In a second terminal, run:

```sh
node scripts/generate-semantic-share-cards.mjs http://127.0.0.1:9234
```

The generator writes both SVG and PNG files. The browser uses the bundled Geist
fonts and a system Chinese font (such as PingFang SC or Noto Sans SC). Inspect
both PNGs after regenerating, including Chinese glyphs and text bounds. Close
the isolated browser afterwards. Production builds only copy the committed
assets; they do not run a browser or call an image-generation service.

Validate the final designer export:

```sh
npm run build
node --test scripts/tests/social-preview.test.mjs scripts/tests/semantic-example.test.mjs
```

These checks establish the exported metadata and image assets. They do not
establish that an external platform has refreshed its preview cache or that
sharing has generated visits or subscriptions.
