"""Check the actual GitHub Pages files and the published introduction."""
from pathlib import Path
from html.parser import HTMLParser
import unittest
import xml.etree.ElementTree as ET
import json

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'out'
ORIGIN = 'https://agenticdatastack.org'
ARTICLE = 'blog/what-is-agentic-data-stack'
NS = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9', 'x': 'http://www.w3.org/1999/xhtml'}


class Head(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.refresh = []
        self.noindex = False
        self.alternates = {}
        self.images = {}
        self.h1 = 0
        self.jsonld = []
        self.in_jsonld = False
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and a.get('rel') == 'canonical': self.canonicals.append(a.get('href'))
        if tag == 'link' and a.get('rel') == 'alternate': self.alternates[a.get('hreflang', a.get('hrefLang'))] = a.get('href')
        if tag == 'meta' and a.get('http-equiv', '').lower() == 'refresh': self.refresh.append(a.get('content'))
        if tag == 'meta' and a.get('name') == 'robots' and 'noindex' in a.get('content', ''): self.noindex = True
        if tag == 'meta' and (a.get('property') == 'og:image' or a.get('name') == 'twitter:image'):
            self.images[a.get('property', a.get('name'))] = a.get('content')
        if tag == 'h1': self.h1 += 1
        if tag == 'script' and a.get('type') == 'application/ld+json': self.in_jsonld = True

    def handle_data(self, value):
        if self.in_jsonld: self.jsonld.append(json.loads(value))

    def handle_endtag(self, tag):
        if tag == 'script': self.in_jsonld = False


class StaticRoutes(unittest.TestCase):
    def test_chinese_directory_entry_serves_full_homepage(self):
        page = OUT / 'zh/index.html'
        self.assertEqual(page.read_bytes(), (OUT / 'zh.html').read_bytes())
        h = Head(page.read_text())
        self.assertEqual(h.canonicals, [ORIGIN + '/zh'])
        self.assertFalse(h.noindex)
        self.assertEqual(h.refresh, [])
        self.assertIn('id="architecture"', page.read_text())

    def test_both_article_languages_publish_real_pages_without_redirects(self):
        for prefix, locale in [('', 'en'), ('zh/', 'zh')]:
            with self.subTest(locale=locale):
                page = OUT / (prefix + ARTICLE + '.html')
                html = page.read_text()
                self.assertFalse((OUT / (prefix + ARTICLE + '/index.html')).exists())
                h = Head(html)
                self.assertEqual(h.canonicals, [ORIGIN + '/' + prefix + ARTICLE])
                self.assertEqual(h.refresh, [])
                self.assertFalse(h.noindex)
                self.assertEqual(h.h1, 1)
                self.assertEqual(h.alternates['en'], ORIGIN + '/' + ARTICLE)
                self.assertEqual(h.alternates['zh-CN'], ORIGIN + '/zh/' + ARTICLE)
                posts = [x for x in h.jsonld if x.get('@type') == 'BlogPosting']
                self.assertEqual(len(posts), 1)
                self.assertEqual(posts[0]['datePublished'], '2026-12-08')
                self.assertEqual(posts[0]['inLanguage'], 'zh-CN' if locale == 'zh' else 'en')
                for image in ('og:image', 'twitter:image'):
                    self.assertTrue(h.images[image].endswith(f'/images/blog/agentic-data-stack-introduction-{locale}.png'))
                self.assertTrue(posts[0]['image'].endswith(f'agentic-data-stack-introduction-{locale}.png'))
                self.assertIn('Agent Infra' if locale == 'en' else 'Agent 基础设施', html)
                self.assertIn('Modern Data Stack', html)
                self.assertIn('400', html)
                self.assertIn('920', html)
                self.assertIn('blog-subscribe-box', html)
                for obsolete in ['79%', '96%', '50-80%', 'AgenticDataTown', 'Five-layer architecture']:
                    self.assertNotIn(obsolete, html)

    def test_article_is_discoverable_in_sitemap_feeds_and_insights(self):
        entries = {x.findtext('s:loc', namespaces=NS): x for x in ET.parse(OUT / 'sitemap.xml').findall('s:url', NS)}
        self.assertIn(ORIGIN + '/zh', entries)
        self.assertNotIn(ORIGIN + '/zh/', entries)
        for prefix in ['', 'zh/']:
            url = ORIGIN + '/' + prefix + ARTICLE
            self.assertEqual(entries[url].findtext('s:lastmod', namespaces=NS), '2026-12-08')
            self.assertIn('/' + prefix + ARTICLE, (OUT / (prefix + 'insights.html')).read_text())
            feed = ET.parse(OUT / (prefix + 'feed.xml'))
            self.assertIn(url, [x.findtext('link') for x in feed.findall('channel/item')])
        # This evergreen introduction is not an issue of the biweekly digest.
        self.assertNotIn(ORIGIN + '/' + ARTICLE, [x.findtext('link') for x in ET.parse(OUT / 'digest.xml').findall('channel/item')])

    def test_aliases_remain_scoped_to_known_routes(self):
        for path in ['about/index.html', '404/index.html', 'does-not-exist/index.html']:
            self.assertFalse((OUT / path).exists())


if __name__ == '__main__':
    unittest.main()
