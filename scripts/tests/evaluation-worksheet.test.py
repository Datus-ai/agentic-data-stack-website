"""Validate the public templates and their entry points in the final export."""
import csv
import io
from pathlib import Path
import sys
import unittest
from urllib.parse import unquote
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts/designer-theme'))
import dom

SLUG = 'agentic-data-stack-evaluation-framework'
ASSETS = Path('downloads/agent-readiness')


class EvaluationWorksheetTests(unittest.TestCase):
    def test_bilingual_entry_points_reach_real_ungated_assets(self):
        for locale, prefix, fragment in (('en', '', 'download-the-evaluation-worksheet'), ('zh', 'zh/', '下载评估工作表')):
            with self.subTest(locale=locale):
                article = dom.parse(str(ROOT / f'out/{prefix}blog/{SLUG}.html'))
                main = article.find('main')
                self.assertTrue(main.find(pred=lambda node: node.attrs.get('id') == fragment))
                links = [a.attrs.get('href', '') for a in main.find_all('a')]
                for stem, extension in (('agent-readiness', 'zip'), ('assessment', 'csv'), ('mission-log', 'csv'), ('worksheet', 'md')):
                    href = f'/{ASSETS}/{stem}-{locale}.{extension}'
                    self.assertIn(href, links)
                    self.assertTrue((ROOT / 'out' / href.lstrip('/')).is_file())
                self.assertIn('/' + prefix + 'newsletter', links)
                for file in (f'out/{prefix}resources.html', f'out/{prefix}blog/agentic-data-stack-evaluation-faq.html'):
                    page = dom.parse(str(ROOT / file))
                    self.assertIn('/' + prefix + f'blog/{SLUG}#{fragment}', [unquote(a.attrs.get('href', '')) for a in page.find_all('a')])

    def test_assessments_have_six_unverified_principles_and_no_observed_results(self):
        for locale, headers, status in (
            ('en', ('Principle ID', 'Status', 'Actual result', 'Evidence reference'), 'Unverified'),
            ('zh', ('原则 ID', '状态', '实际结果', '证据引用'), '未验证'),
        ):
            data = (ROOT / 'out' / ASSETS / f'assessment-{locale}.csv').read_bytes()
            if locale == 'zh':
                self.assertTrue(data.startswith(b'\xef\xbb\xbf'))
            rows = list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'), newline='')))
            self.assertEqual([row[headers[0]] for row in rows], [f'P{i}' for i in range(1, 7)])
            self.assertTrue(all(row[headers[1]] == status for row in rows))
            self.assertTrue(all(row[headers[2]] == row[headers[3]] == '' for row in rows))
            self.assertTrue(all(None not in row for row in rows), 'multiline cells must stay within their columns')

    def test_mission_logs_are_blank_and_packages_match_their_individual_files(self):
        for locale in ('en', 'zh'):
            folder = ROOT / 'out' / ASSETS
            data = (folder / f'mission-log-{locale}.csv').read_bytes().decode('utf-8-sig')
            rows = list(csv.reader(io.StringIO(data, newline='')))
            self.assertEqual(len(rows), 6, 'one header and five blank task rows')
            self.assertTrue(all(len(row) == len(rows[0]) and not any(row) for row in rows[1:]))
            with ZipFile(folder / f'agent-readiness-{locale}.zip') as package:
                expected = {f'{stem}.{extension}': folder / f'{stem}-{locale}.{extension}' for stem, extension in (('assessment', 'csv'), ('mission-log', 'csv'), ('worksheet', 'md'))}
                self.assertEqual(set(package.namelist()), set(expected))
                for name, source in expected.items():
                    self.assertEqual(package.read(name), source.read_bytes())

    def test_all_generated_public_assets_survive_theme_export(self):
        files = sorted((ROOT / 'public' / ASSETS).iterdir())
        self.assertEqual(len(files), 9)
        for source in files:
            self.assertEqual(source.read_bytes(), (ROOT / 'out' / ASSETS / source.name).read_bytes(), source.name)
        for locale in ('en', 'zh'):
            text = (ROOT / 'out' / ASSETS / f'worksheet-{locale}.md').read_text()
            self.assertIn('https://agenticdatastack.org/' + ('zh/' if locale == 'zh' else '') + f'blog/{SLUG}', text)
            self.assertIn('2026-12-04', text)
            for i in range(1, 7):
                self.assertIn(f'| P{i} |', text)


if __name__ == '__main__':
    unittest.main()
