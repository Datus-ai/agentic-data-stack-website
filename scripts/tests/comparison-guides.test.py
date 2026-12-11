"""Check that reviewed comparison content survives static export in both languages."""
import json
from pathlib import Path
import sys
import unittest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts/designer-theme'))
import dom
from comparison_guides import load_guides


def parse_output(path):
    parser = dom._P()
    parser.feed(path.read_text())
    return parser.root


class ComparisonGuides(unittest.TestCase):
    def test_reviewed_guides_have_complete_localized_static_content(self):
        selection = json.loads((ROOT / 'content/comparison-pages.json').read_text())
        curated = {'-vs-'.join(sorted(pair['tools'])) for pair in selection['pairs']}
        guides = load_guides(curated)
        self.assertEqual(set(guides), {'langchain-vs-langgraph', 'langfuse-vs-langsmith', 'clickhouse-vs-duckdb', 'databricks-vs-snowflake', 'apache-airflow-vs-dagster', 'apache-superset-vs-metabase'})
        for slug, guide in guides.items():
            for locale in ('en', 'zh'):
                with self.subTest(slug=slug, locale=locale):
                    prefix = 'zh/' if locale == 'zh' else ''
                    root = parse_output(ROOT / 'out' / (prefix + 'compare-tools/' + slug + '.html'))
                    main = root.find('main')
                    article = main.find('article', cls='comparison-guide')
                    self.assertIsNotNone(article)
                    self.assertEqual(main.find('h1').t(), guide[locale]['title'])
                    description = root.find('meta', pred=lambda node: node.attrs.get('name') == 'description')
                    self.assertEqual(description.attrs['content'], guide[locale]['description'])
                    self.assertEqual(len(main.find(cls='comparison-results').find_all('td')), 16)
                    self.assertEqual(len(article.find(cls='comparison-guide-matrix').find_all('td')), 2 * len(guide[locale]['dimensions']))
                    self.assertEqual(len(article.find_all('div', cls='comparison-flow-lane')), 2)
                    self.assertEqual(len(article.find(cls='comparison-guide-faq').find_all('details')), len(guide[locale]['faqs']))
                    self.assertIn(guide[locale]['verdict'], article.t())
                    ids = {node.attrs['id'] for node in main.find_all(pred=lambda node: 'id' in node.attrs)}
                    for anchor in article.find('nav').find_all('a'):
                        self.assertIn(anchor.attrs['href'][1:], ids)
                    source_section = main.find(pred=lambda node: node.attrs.get('id') == 'comparison-sources')
                    urls = {a.attrs['href'] for a in source_section.find_all('a')}
                    self.assertEqual(urls, {source['url'] for source in guide['sources']})
                    for link in article.find_all('a', pred=lambda node: node.attrs.get('href', '').startswith('https:')):
                        self.assertIn(link.attrs['href'], urls)
                        self.assertEqual(link.attrs.get('target'), '_blank')
                    self.assertEqual(source_section.find('time').attrs['datetime'], guide['reviewedAt'])
                    self.assertIsNotNone(main.find('form', cls='comparison-controls'))

    def test_platform_comparison_preserves_feature_maturity_notes(self):
        guides = json.loads((ROOT / 'content/comparison-guides.json').read_text())
        guide = guides['databricks-vs-snowflake']
        for locale in ('en', 'zh'):
            copy = guide[locale]
            self.assertEqual(len(copy['dimensions']), 8)
            self.assertEqual(len(copy['faqs']), 10)
            self.assertIn('2026', copy['dimensions'][4]['a'])
            self.assertIn('Private Preview', copy['dimensions'][4]['b'])
            self.assertIn('Public Preview', copy['dimensions'][4]['b'])
            self.assertIn('Beta', copy['dimensions'][3]['a'])

    def test_orchestration_guide_preserves_approval_and_mcp_boundaries(self):
        for locale in ('en', 'zh'):
            prefix = 'zh/' if locale == 'zh' else ''
            root = parse_output(ROOT / 'out' / (prefix + 'compare-tools/apache-airflow-vs-dagster.html'))
            article = root.find('article', cls='comparison-guide')
            rows = article.find(cls='comparison-guide-matrix').find_all('tr')[1:]
            self.assertEqual(len(rows), 8)
            self.assertIn('Common AI', rows[5].t())
            self.assertIn('Astronomer', rows[5].t())
            self.assertIn('Beta', rows[5].t())
            self.assertIn('Preview', rows[5].t())
            self.assertIn('awaiting_input', rows[6].t())
            self.assertEqual(len(article.find(cls='comparison-guide-faq').find_all('details')), 9)
            source_section = root.find(pred=lambda n: n.attrs.get('id') == 'comparison-sources')
            self.assertTrue(any(a.attrs.get('href') == 'https://github.com/astronomer/agents/tree/main/astro-airflow-mcp' for a in source_section.find_all('a')))
            self.assertTrue(any(a.attrs.get('href') == 'https://airflow.apache.org/docs/apache-airflow/stable/tutorial/hitl.html' for a in source_section.find_all('a')))

    def test_bi_guide_keeps_each_tools_identity_and_sql_boundaries_in_its_own_column(self):
        for prefix in ('', 'zh/'):
            root = parse_output(ROOT / 'out' / (prefix + 'compare-tools/apache-superset-vs-metabase.html'))
            article = root.find('article', cls='comparison-guide')
            rows = article.find(cls='comparison-guide-matrix').find_all('tr')[1:]
            self.assertEqual(len(rows), 8)
            headers = article.find(cls='comparison-guide-matrix').find_all('th')[:3]
            self.assertEqual([cell.t() for cell in headers[1:]], ['Apache Superset', 'Metabase'])
            sql_cells = rows[3].find_all('td')
            self.assertIn('RLS_IN_SQLLAB', sql_cells[0].t())
            self.assertNotIn('RLS_IN_SQLLAB', sql_cells[1].t())
            agent_cells = rows[4].find_all('td')
            self.assertIn('MCP_RBAC_ENABLED', agent_cells[0].t())
            self.assertIn('/api/metabase-mcp', agent_cells[1].t())
            self.assertIn('OAuth', agent_cells[1].t())
            workflow = article.find('figure', cls='comparison-flow')
            self.assertIn('2026-11-16', workflow.t())
            self.assertIn('2026-11-23', workflow.t())
            self.assertEqual(len(article.find(cls='comparison-guide-faq').find_all('details')), 10)

    def test_non_editorial_comparisons_remain_directory_references(self):
        for prefix in ('', 'zh/'):
            root = parse_output(ROOT / 'out' / (prefix + 'compare-tools/cube-vs-dbt-semantic-layer.html'))
            self.assertIsNone(root.find('article', cls='comparison-guide'))
            self.assertEqual(len(root.find(cls='comparison-results').find_all('td')), 16)


if __name__ == '__main__':
    unittest.main()
