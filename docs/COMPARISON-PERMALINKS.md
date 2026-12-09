# Indexable two-tool comparisons

The export now creates `/compare-tools/<sorted-slug>-vs-<sorted-slug>` and `/zh/compare-tools/<sorted-slug>-vs-<sorted-slug>` for every distinct unordered pair in the current catalog. With 71 tools this is 2,485 pairs in each language. Generated HTML stays in `out`, not source control. Unknown, repeated, reversed and arbitrary three-tool paths are not generated.

Each page has a self canonical, localized title/description/social metadata, reciprocal language alternates and a visible eight-row comparison table. The server HTML contains only the two selected tools and their existing localized information and source links. No JavaScript is needed to read it. Category overlap and role differences are derived from the existing catalog; the pages add no invented benchmarks, prices or winner claims. Directory content, including edition labels added in another PR, is reused on the next build.

The designer export's packed comparison catalog is the single source of fields. A post-export generator writes compact HTML without packing the full catalog into every page. A paginated HTML comparison directory (100 pairs per page) and normal links connect the pages; they and their localized alternates are included in the sitemap. No build-time lastmod dates are fabricated.

The picker remains available for two or three tools. Compare and Copy produce the canonical permalink for two selections. Changing choices stays in the picker until submit. Existing two-tool query links navigate to the static permalink; `#edit` explicitly reopens the picker with the same choices. Three-tool comparisons continue using their existing query URL and base-page canonical. Reverse selection order uses the same permalink. The URL change alone does not guarantee search indexing or rankings.

This is compatible with the GitHub Pages static deployment; it requires no server, database or subscription changes. Static generation does not claim an HTTP 301 response for legacy query links: migration happens in the browser. Normal discovery links and sitemap entries point directly to the new pages.
