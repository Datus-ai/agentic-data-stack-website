# RSS distribution

Three global feeds are generated from the existing published content at build time:

| Path | Contents |
| --- | --- |
| `/feed.xml` | English Insights articles and event recaps. |
| `/zh/feed.xml` | Chinese versions when available; explicitly labeled English originals otherwise. |
| `/digest.xml` | English articles in the `biweekly-digest` series only. |

Each entry has an excerpt, a stable permalink, topic tags, author attribution and
links to the full article and newsletter signup. Feed subscriptions do not
subscribe anyone to email. RSS is a distribution option alongside Buttondown.
New posts are included on the next website build; no scheduled job or external
publishing service is needed. Draft and future-dated articles stay out of feeds.
Recaps have no RSS publication date because their source data records the event
time, not the article publication time.

Readers can copy a feed link from Insights or use the RSS link in the footer.
All HTML pages expose RSS autodiscovery links. The designer export copies the XML
files into the final static site, including the Chinese feed directory.

After merging, open each production URL and add it to a feed reader. The URLs
must return XML, not an HTML fallback. Add a new published digest on a later
build and confirm that the reader recognizes its permalink as a new item.

Validation:

```sh
npm run build
node --test scripts/tests/rss.test.mjs
python3 scripts/tests/rss-export.test.py
```

The checks parse the XML, verify permalink destinations and feed discovery,
exercise escaping and publication-date filtering, and confirm language fallback.
They do not establish feed-reader adoption or traffic growth; those need to be
measured after launch. No feed has been submitted to an external directory or
used to trigger email automation by this change.

## Follow one tool

Tool profiles with published updates also expose a localized RSS feed beside Latest updates. See [Tool update RSS](TOOL-UPDATE-RSS.md) for stable URLs, shared publication rules, empty feeds and validation. These feeds reuse the existing update records and return readers to the original digest sections.
