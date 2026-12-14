"""Keep the native newsletter contract intact across every exported tool profile."""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'designer-theme'))
from dom import Node, frag


class ToolSubscribeExportTests(unittest.TestCase):
    def test_every_tool_profile_retains_two_responsive_native_entry_points(self):
        profiles = []
        for prefix in ('', 'zh/'):
            for page in (Path('out') / (prefix + 'resources')).glob('*/*.html'):
                root = Node('root')
                root.children = frag(page.read_text())
                aside = root.find('aside', 'tool-aside')
                if not aside:
                    continue
                profiles.append(page)
                mobile = root.find('div', 'tool-subscribe-mobile')
                self.assertIsNotNone(mobile, str(page))
                nodes = list(root.iter())
                features = root.find('section', 'project-features')
                if features:
                    self.assertLess(nodes.index(mobile), nodes.index(features), str(page))
                for area in (mobile, aside):
                    boxes = area.find_all('section', 'tool-subscribe-box')
                    self.assertEqual(len(boxes), 1, str(page))
                    form = boxes[0].find('form')
                    self.assertEqual(form.attrs.get('method'), 'post')
                    self.assertEqual(form.attrs.get('action'), 'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack')
                    fields = {n.attrs.get('name'): n for n in form.find_all('input')}
                    self.assertIn('required', fields['email'].attrs)
                    self.assertEqual(fields['metadata__newsletter_consent'].attrs.get('value'), 'agreed')
                    self.assertEqual(fields['metadata__lang'].attrs.get('value'), 'chinese' if prefix else 'english')
                    self.assertNotIn('target', form.attrs)
                    self.assertTrue(form.find('a', pred=lambda n: 'buttondown.com/refer/' in n.attrs.get('href', '')))
        self.assertGreaterEqual(len(profiles), 148)

    def test_forms_do_not_leak_onto_other_page_families(self):
        for prefix in ('', 'zh/'):
            for path in ('newsletter.html', 'agentic-data-tools.html', 'resources.html', 'blog.html'):
                html = (Path('out') / (prefix + path)).read_text()
                self.assertNotIn('tool-subscribe-box', html, prefix + path)


if __name__ == '__main__':
    unittest.main()
