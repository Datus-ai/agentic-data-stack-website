"""Validate published blog signup placement and locale after designer integration."""
from pathlib import Path
import sys
import unittest
from urllib.parse import unquote

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'designer-theme'))
from dom import Node, frag


def parse(page):
    root = Node('root')
    root.children = frag(page.read_text())
    return root


class BlogSubscribeExportTests(unittest.TestCase):
    def test_published_blogs_offer_early_forms_with_explicit_language_and_consent(self):
        pages = list(Path('out/blog').glob('*.html')) + list(Path('out/zh/blog').glob('*.html'))
        self.assertGreaterEqual(len(pages), 6)
        for page in pages:
            with self.subTest(page=str(page)):
                root = parse(page)
                sidebar = root.find('aside', 'blog-sidebar')
                mobile = root.find('div', 'blog-subscribe-mobile')
                self.assertIsNotNone(sidebar)
                self.assertIsNotNone(mobile)
                self.assertIsNotNone(sidebar.find('section', 'blog-subscribe-box'))
                # The mobile form precedes the article, not the existing bottom signup.
                nodes = list(root.iter())
                self.assertLess(nodes.index(mobile), nodes.index(root.find('div', 'prose')))
                language = 'chinese' if '/zh/' in str(page) else 'english'
                for area in (sidebar, mobile):
                    form = area.find('form')
                    self.assertEqual(form.attrs.get('method'), 'post')
                    self.assertEqual(form.attrs.get('action'), 'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack')
                    fields = {n.attrs.get('name'): n for n in form.find_all('input')}
                    self.assertIn('required', fields['email'].attrs)
                    self.assertEqual(fields['metadata__lang'].attrs.get('value'), language)
                    self.assertEqual(fields['metadata__newsletter_consent'].attrs.get('value'), 'agreed')
                    self.assertTrue(form.find('a', pred=lambda n: 'buttondown.com/refer/' in n.attrs.get('href', '')))
                ids = {n.attrs['id'] for n in nodes if n.attrs.get('id')}
                toc = sidebar.find('nav', 'toc')
                if toc:
                    for link in toc.find_all('a'):
                        self.assertIn(unquote(link.attrs['href'].removeprefix('#')), ids)

    def test_newsletter_pages_keep_their_existing_layout(self):
        for page in list(Path('out/newsletter').glob('*.html')) + list(Path('out/zh/newsletter').glob('*.html')):
            root = parse(page)
            self.assertIsNone(root.find('section', 'blog-subscribe-box'), str(page))


if __name__ == '__main__':
    unittest.main()
