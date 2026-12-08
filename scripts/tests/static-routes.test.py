"""Check the real deployment files, not the preview server's URL fallback."""
from pathlib import Path
from html.parser import HTMLParser
import unittest
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'out'

class Head(HTMLParser):
    def __init__(self, html):
        super().__init__(); self.canonicals=[]; self.refresh=[]; self.noindex=False
        self.feed(html)
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=='link' and a.get('rel')=='canonical': self.canonicals.append(a.get('href'))
        if tag=='meta' and a.get('http-equiv','').lower()=='refresh': self.refresh.append(a.get('content'))
        if tag=='meta' and a.get('name')=='robots' and 'noindex' in a.get('content',''): self.noindex=True

class StaticRoutes(unittest.TestCase):
    def test_chinese_directory_entry_serves_full_homepage_and_original_canonical(self):
        alias=OUT/'zh/index.html'
        self.assertEqual(alias.read_bytes(),(OUT/'zh.html').read_bytes())
        h=Head(alias.read_text());self.assertEqual(h.canonicals,['https://agenticdatastack.org/zh']);self.assertFalse(h.noindex)
        self.assertIn('id="architecture"',alias.read_text())
        self.assertEqual(h.refresh,[])

    def test_aliases_do_not_change_other_routes_or_unknown_url_handling(self):
        self.assertEqual((OUT/'blog/what-is-agentic-data-stack/index.html').read_bytes(),
                         (OUT/'blog/what-is-agentic-data-stack.html').read_bytes())
        self.assertFalse((OUT/'about/index.html').exists())
        self.assertFalse((OUT/'404/index.html').exists())
        self.assertFalse((OUT/'does-not-exist/index.html').exists())

    def test_historical_article_redirects_without_publishing_draft_or_sitemap_entry(self):
        old=OUT/'blog/what-is-agentic-data-stack.html'
        h=Head(old.read_text())
        self.assertEqual(h.canonicals,['https://agenticdatastack.org/'])
        self.assertEqual(h.refresh,['0; url=/#architecture'])
        self.assertIn('href="/#architecture"',old.read_text())
        self.assertIn('id="architecture"',(OUT/'index.html').read_text())
        self.assertNotIn('BlogPosting',old.read_text())
        self.assertIn('draft: true',(ROOT/'content/blog/what-is-agentic-data-stack.md').read_text())
        urls=[node.text for node in ET.parse(OUT/'sitemap.xml').iter() if node.tag.endswith('}loc')]
        self.assertIn('https://agenticdatastack.org/zh',urls)
        self.assertNotIn('https://agenticdatastack.org/zh/',urls)
        self.assertNotIn('https://agenticdatastack.org/blog/what-is-agentic-data-stack',urls)

if __name__=='__main__': unittest.main()
