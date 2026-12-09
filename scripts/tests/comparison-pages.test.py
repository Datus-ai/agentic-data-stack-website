import unittest, json, re, sys
from pathlib import Path
from xml.etree import ElementTree as ET
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'designer-theme'))
import dom
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'out'
class ComparisonPages(unittest.TestCase):
 def test_all_pairs_are_complete_unique_and_indexable(self):
  report=json.loads((OUT/'comparison-pages-report.json').read_text());self.assertEqual(report['pairs'],report['tools']*(report['tools']-1)//2)
  sitemap=ET.parse(OUT/'sitemap.xml');locations={x.text for x in sitemap.findall('.//{*}loc')}
  titles=set();descriptions=set()
  for path in report['paths']:
   content=(OUT/(path.lstrip('/')+'.html')).read_text();root=dom._P();root.feed(content);head=root.root.find('head')
   title=head.find('title').t();self.assertNotIn(title,titles);titles.add(title)
   desc=head.find('meta',pred=lambda n:n.attrs.get('name')=='description').attrs['content'];self.assertNotIn(desc,descriptions);descriptions.add(desc)
   self.assertEqual(head.find('link',pred=lambda n:n.attrs.get('rel')=='canonical').attrs['href'],'https://agenticdatastack.org'+path)
   self.assertIn('https://agenticdatastack.org'+path,locations);self.assertNotIn('noindex',content);self.assertNotIn('tool-comparison.js',content)
   if '-vs-' in path:
    main=root.root.find('main');self.assertEqual(len(main.find_all('td',cls='comparison-value')),16)
    self.assertNotIn('comparison-catalog-data',content);self.assertIn('comparison-table',content)
    self.assertTrue(main.find('table').find('a'));self.assertNotIn(' hidden',main.find('table').outer_html())
 def test_pair_order_and_references(self):
  from comparison_pages import canonical_pair
  self.assertEqual(canonical_pair(['gravitino','basedash']),'basedash-vs-gravitino')
  self.assertEqual(canonical_pair(['basedash','gravitino']),'basedash-vs-gravitino')
  for prefix in ('','zh/'):
   path=OUT/(prefix+'compare-tools/cube-vs-dbt-semantic-layer.html');text=path.read_text()
   for name in ('Cube','dbt Semantic Layer'):self.assertIn(name,text)
   self.assertIn('/'+prefix+'resources/semantic-layer/cube',text)
   self.assertIn('/'+prefix+'compare-tools?tools=cube,dbt-semantic-layer#edit',text)
   self.assertTrue((OUT/(prefix+'compare-tools/pairs.html')).exists())
if __name__=='__main__':unittest.main()
