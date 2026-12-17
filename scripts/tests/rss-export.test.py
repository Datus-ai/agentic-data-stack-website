import html
from pathlib import Path
import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urlsplit

ROOT = Path('out')
ORIGIN = 'https://agenticdatastack.org'
FEEDS = ('/feed.xml', '/zh/feed.xml', '/digest.xml')
DC = '{http://purl.org/dc/elements/1.1/}'
ATOM = '{http://www.w3.org/2005/Atom}'


class Links(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.rss = []
        self.anchors = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'link' and attrs.get('type') == 'application/rss+xml':
            self.rss.append(attrs)
        if tag == 'a':
            self.anchors.append(attrs.get('href'))


class RssExportTests(unittest.TestCase):
    def test_every_html_page_exposes_all_three_feeds(self):
        pages = list(ROOT.rglob('*.html'))
        self.assertGreater(len(pages), 200)
        for page in pages:
            text = page.read_text()
            # Retired pair-index redirects are not content pages with feed discovery.
            if page.relative_to(ROOT).as_posix() in ('compare-tools/pairs.html','zh/compare-tools/pairs.html'):
                self.assertIn('noindex', text)
                self.assertIn('http-equiv="refresh"', text)
                continue
            links = Links(text)
            self.assertTrue(set(FEEDS).issubset({x['href'] for x in links.rss}), str(page))
            extra=[x['href'] for x in links.rss if x['href'] not in FEEDS]
            self.assertLessEqual(len(extra),1,str(page))
            for href in extra:
                parsed=urlsplit(href)
                self.assertIn(parsed.netloc, ('','agenticdatastack.org'))
                self.assertTrue(parsed.path.startswith('/feeds/tools/') or parsed.path.startswith('/zh/feeds/tools/'),str(page))
                self.assertTrue((ROOT/parsed.path.lstrip('/')).is_file(),href)
            self.assertTrue(all(x.get('rel') == 'alternate' for x in links.rss))

    def test_insights_and_footer_provide_visible_feed_and_email_links(self):
        for prefix in ('', '/zh'):
            links = Links((ROOT / (prefix.strip('/') + '/insights.html').lstrip('/')).read_text())
            for href in (prefix + '/feed.xml', '/digest.xml', prefix + '/newsletter'):
                self.assertIn(href, links.anchors)
            home = ROOT / ('zh.html' if prefix else 'index.html')
            self.assertIn(prefix + '/feed.xml', Links(home.read_text()).anchors)

    def test_exported_feeds_have_unique_canonical_links_and_reader_compatible_excerpts(self):
        for route in FEEDS:
            channel = ET.parse(ROOT / route.lstrip('/')).getroot().find('channel')
            self.assertEqual(channel.find(ATOM + 'link').attrib['href'], ORIGIN + route)
            items = channel.findall('item')
            self.assertGreater(len(items), 0)
            guids = [item.findtext('guid') for item in items]
            self.assertEqual(len(guids), len(set(guids)))
            for item in items:
                url = item.findtext('link')
                self.assertEqual(item.findtext('guid'), url)
                self.assertEqual(item.find('guid').attrib['isPermaLink'], 'true')
                parsed = urlsplit(url)
                self.assertEqual(parsed.netloc, 'agenticdatastack.org')
                target = ROOT / (parsed.path.lstrip('/') + '.html')
                self.assertTrue(target.is_file(), url)
                self.assertIn('rel="canonical" href="' + url + '"', target.read_text(), url)
                description = item.findtext('description')
                self.assertIn(url, Links(description).anchors)
                self.assertIn(ORIGIN + ('/zh' if route.startswith('/zh/') else '') + '/newsletter', Links(description).anchors)
                self.assertNotIn('<script', html.unescape(description))

    def test_digest_is_a_subset_and_chinese_feed_preserves_real_translation_fallback(self):
        english = ET.parse(ROOT / 'feed.xml').getroot().findall('channel/item')
        digest = ET.parse(ROOT / 'digest.xml').getroot().findall('channel/item')
        self.assertGreaterEqual(len(digest), 2)
        for item in digest:
            self.assertIn('Biweekly Digest', [x.text for x in item.findall('category')])
        self.assertTrue({x.findtext('guid') for x in digest}.issubset({x.findtext('guid') for x in english}))
        chinese = ET.parse(ROOT / 'zh/feed.xml').getroot().findall('channel/item')
        self.assertEqual(len(chinese), len(english))
        for item in chinese:
            if '/zh/' in item.findtext('link'):
                self.assertEqual(item.findtext(DC + 'language'), 'zh-CN')
            else:
                self.assertEqual(item.findtext(DC + 'language'), 'en')
                self.assertTrue(item.findtext('title').startswith('[English] '))


if __name__ == '__main__':
    unittest.main()
