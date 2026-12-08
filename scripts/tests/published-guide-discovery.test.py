"""Check permanent entry points for guides that are already published."""
from pathlib import Path
import sys
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'designer-theme'))
from dom import Node, frag

OUT = Path('out')
INTRO = '/blog/what-is-agentic-data-stack'


def page(path):
    root = Node('root')
    root.children = frag((OUT / path).read_text())
    return root


class PublishedGuideDiscovery(unittest.TestCase):
    def test_every_rendered_navigation_has_one_localized_getting_started_entry(self):
        checked = 0
        for path in OUT.rglob('*.html'):
            rel = path.relative_to(OUT)
            root = page(rel)
            menu = root.find('div', pred=lambda n: n.attrs.get('id') == 'learn-menu')
            if not menu:
                continue
            zh = str(rel) == 'zh.html' or str(rel).startswith('zh/')
            target = ('/zh' if zh else '') + INTRO
            entries = [a for a in menu.find_all('a') if a.attrs.get('href') == target]
            self.assertEqual(len(entries), 1, str(rel))
            self.assertEqual(entries[0].find('strong').t(), '入门指南' if zh else 'Getting started')
            self.assertEqual(len(menu.find_all('a')), 4)
            self.assertTrue((OUT / (target.lstrip('/') + '.html')).is_file())
            checked += 1
        self.assertGreater(checked, 200)

    def test_introduction_has_a_single_current_link_in_the_learning_menu(self):
        for prefix in ['', 'zh/']:
            root = page(prefix + INTRO.lstrip('/') + '.html')
            menu = root.find('div', pred=lambda n: n.attrs.get('id') == 'learn-menu')
            current = [a for a in menu.find_all('a') if a.attrs.get('aria-current') == 'page']
            self.assertEqual([a.attrs['href'] for a in current], ['/' + prefix + INTRO.lstrip('/')])

    def test_resources_offer_both_guides_with_topics_and_real_targets(self):
        for prefix in ['', 'zh/']:
            root = page(prefix + 'resources.html')
            hub = root.find('section', 'hub-resources')
            cards = hub.find_all('article', 'discovery-card')
            for suffix in [INTRO, '/resources/agent-memory#memory-guide-title']:
                target = '/' + prefix + suffix.lstrip('/')
                matching = [c for c in cards if c.find('h2').find('a').attrs.get('href') == target]
                self.assertEqual(len(matching), 1)
                card = matching[0]
                self.assertTrue(card.has('kind-guide'))
                self.assertTrue(card.has('tag-architecture'))
                self.assertTrue(card.find('p').t())
                route, _, anchor = target.partition('#')
                target_page = page(route.lstrip('/') + '.html')
                if anchor:
                    self.assertIsNotNone(target_page.find(pred=lambda n: n.attrs.get('id') == anchor))
            intro = next(c for c in cards if c.has('tag-fundamentals'))
            for layer in ['data-agents', 'modern-data-stack', 'agent-infra']:
                self.assertTrue(intro.has('layer-' + layer))
            topic = hub.find('select', pred=lambda n: n.attrs.get('name') == 'tag')
            self.assertIn('fundamentals', [o.attrs.get('value') for o in topic.find_all('option')])


if __name__ == '__main__':
    unittest.main()
