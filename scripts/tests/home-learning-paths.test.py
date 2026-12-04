"""Verify the learning paths after the designer replaces the architecture section."""
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts/designer-theme'))
import dom


class HomeLearningPathsTests(unittest.TestCase):
    def test_architecture_offers_two_real_localized_paths(self):
        for prefix, home in (('', 'index.html'), ('/zh', 'zh.html')):
            with self.subTest(locale=prefix or 'en'):
                page = dom.parse(str(ROOT / 'out' / home))
                architecture = page.find('section', 'definition-section')
                self.assertEqual(architecture.attrs['id'], 'architecture')
                paths = architecture.find_all('nav', 'architecture-start')
                self.assertEqual(len(paths), 1)
                self.assertTrue(paths[0].attrs.get('aria-label'))
                links = paths[0].find_all('a', 'link-card')
                self.assertEqual([link.attrs['href'] for link in links], [
                    prefix + '/semantic-layer-example',
                    prefix + '/blog/agentic-data-stack-evaluation-framework',
                ])
                for link in links:
                    self.assertTrue(link.find('strong').t())
                    self.assertTrue(link.find('span').t())
                    target = ROOT / 'out' / (link.attrs['href'].lstrip('/') + '.html')
                    self.assertTrue(target.is_file(), link.attrs['href'])
                self.assertIn(prefix + '/agentic-data-tools', [a.attrs.get('href') for a in architecture.find_all('a')])

    def test_faq_intro_links_reach_the_definition_instead_of_the_community_page(self):
        for prefix, expected in (('', 2), ('/zh', 1)):
            with self.subTest(locale=prefix or 'en'):
                page = dom.parse(str(ROOT / 'out' / (prefix.lstrip('/') + '/blog/agentic-data-stack-evaluation-faq.html').lstrip('/')))
                links = page.find('main').find_all('a')
                destination = (prefix or '/') + '#architecture'
                self.assertEqual(sum(a.attrs.get('href') == destination for a in links), expected)
                self.assertFalse(any(a.attrs.get('href') in ('/about', '/zh/about') and ('What Is the Agentic Data Stack' in a.t() or '社区定义' in a.t()) for a in links))


if __name__ == '__main__':
    unittest.main()
