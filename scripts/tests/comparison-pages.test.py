import unittest, json, re, sys
from pathlib import Path
from xml.etree import ElementTree as ET
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'designer-theme'))
import dom
ROOT=Path(__file__).resolve().parents[2];OUT=ROOT/'out'
class ComparisonPages(unittest.TestCase):
 def test_curated_pairs_are_complete_unique_and_indexable(self):
  report=json.loads((OUT/'comparison-pages-report.json').read_text());selection=json.loads((ROOT/'content/comparison-pages.json').read_text());self.assertEqual(report['pairs'],len(selection['pairs']))
  sitemap=ET.parse(OUT/'sitemap.xml');locations={x.text for x in sitemap.findall('.//{*}loc')}
  expected=set(report['paths'])
  generated={'/'+p.relative_to(OUT).as_posix()[:-5] for prefix in ('','zh/') for p in (OUT/(prefix+'compare-tools')).rglob('*.html') if p.name!='pairs.html'}
  self.assertEqual(generated,expected)
  sitemap_pairs={url.removeprefix('https://agenticdatastack.org') for url in locations if re.match(r'https://agenticdatastack.org/(?:zh/)?compare-tools/',url)}
  self.assertEqual(sitemap_pairs,expected)
  titles=set();descriptions=set()
  for path in report['paths']:
   content=(OUT/(path.lstrip('/')+'.html')).read_text();root=dom._P();root.feed(content);head=root.root.find('head')
   title=head.find('title').t();self.assertNotIn(title,titles);titles.add(title)
   desc=head.find('meta',pred=lambda n:n.attrs.get('name')=='description').attrs['content'];self.assertNotIn(desc,descriptions);descriptions.add(desc)
   self.assertEqual(head.find('link',pred=lambda n:n.attrs.get('rel')=='canonical').attrs['href'],'https://agenticdatastack.org'+path)
   bare=path.removeprefix('/zh') if path.startswith('/zh/') else path
   alternates={n.attrs.get('hreflang'):n.attrs['href'] for n in head.find_all('link') if n.attrs.get('rel')=='alternate' and n.attrs.get('hreflang')}
   self.assertEqual(alternates.get('en'),'https://agenticdatastack.org'+bare);self.assertEqual(alternates.get('zh-CN'),'https://agenticdatastack.org/zh'+bare)
   self.assertIn('https://agenticdatastack.org'+path,locations);self.assertNotIn('noindex',content)
   if '-vs-' in path:
    main=root.root.find('main');self.assertEqual(len(main.find_all('td',cls='comparison-value')),16)
    self.assertNotIn('comparison-catalog-data',content);self.assertIn('comparison-table',content)
    reference=main.find(cls='comparison-results').find('table')
    self.assertTrue(reference.find('a'));self.assertNotIn(' hidden',reference.outer_html())
    controls=main.find('form',cls='comparison-controls');self.assertIsNotNone(controls)
    panel=main.find(cls='tool-comparison');ids=panel.attrs['data-comparison-tools'].split(',')
    catalog_path=panel.attrs['data-comparison-catalog-url'].split('?')[0]
    catalog=json.loads((OUT/catalog_path.lstrip('/')).read_text());self.assertEqual(len(catalog),report['tools'])
    for index,select in enumerate(controls.find_all('select')):
     selected=select.find('option',pred=lambda n:'selected' in n.attrs).attrs['value']
     self.assertEqual(selected,ids[index] if index<2 else '')
     self.assertEqual(len(select.find_all('option')),report['tools']+1)
    self.assertRegex(content,r'src="/tool-comparison\.js\?v=[a-f0-9]{12}"')
 def test_comparisons_are_discoverable_from_each_related_profile(self):
  selection=json.loads((ROOT/'content/comparison-pages.json').read_text())['pairs']
  for prefix in ('','zh/'):
   catalog=json.loads((OUT/(prefix+'compare-tools/catalog.json')).read_text())
   expected={key:set() for key in catalog}
   for pair in selection:
    path='/'+prefix+'compare-tools/'+'-vs-'.join(sorted(pair['tools']))
    for key in pair['tools']: expected[key].add(path)
   for key,fragment in catalog.items():
    profile=dom.frag(fragment)[0].find('h2').find('a').attrs['href']
    parser=dom._P();parser.feed((OUT/(profile.lstrip('/')+'.html')).read_text());root=parser.root
    section=root.find('section',pred=lambda n:n.attrs.get('id')=='tool-comparisons')
    navigation=root.find('nav',cls='project-page-nav')
    if not expected[key]:
     self.assertIsNone(section,key+' should not show an empty comparison section')
     self.assertFalse(any(a.attrs.get('href')=='#tool-comparisons' for a in navigation.find_all('a')))
     continue
    self.assertIsNotNone(section,key)
    links=section.find_all('a');self.assertEqual(len(links),len(expected[key]))
    self.assertEqual({a.attrs['href'] for a in links},expected[key])
    self.assertEqual(section.attrs['aria-labelledby'],section.find('h2').attrs['id'])
    self.assertTrue(any(a.attrs.get('href')=='#tool-comparisons' for a in navigation.find_all('a')))
    for link in links:
     self.assertTrue(link.has('link-card'));self.assertIn(' vs ',link.find('strong').t())
     parser=dom._P();parser.feed((OUT/(link.attrs['href'].lstrip('/')+'.html')).read_text());target=parser.root
     # Each comparison also returns to both complete profiles without JavaScript.
     table=target.find(cls='comparison-results')
     self.assertTrue(any(a.attrs.get('href')==profile for a in table.find_all('a')))
 def test_pair_order_and_references(self):
  from comparison_pages import canonical_pair
  self.assertEqual(canonical_pair(['gravitino','basedash']),'basedash-vs-gravitino')
  self.assertEqual(canonical_pair(['basedash','gravitino']),'basedash-vs-gravitino')
  for prefix in ('','zh/'):
   self.assertFalse((OUT/(prefix+'compare-tools/basedash-vs-gravitino.html')).exists())
   hub=(OUT/(prefix+'compare-tools.html')).read_text();self.assertIn('comparison-permalink-data',hub)
   self.assertNotIn('basedash-vs-gravitino',hub)
  metrics=json.loads((ROOT/'content/comparison-keyword-research-2026-12-09.json').read_text());rows={r['keyword']:r for r in metrics['returned']}
  for pair in json.loads((ROOT/'content/comparison-pages.json').read_text())['pairs']:
   self.assertEqual(pair['monthlySearches'],rows[pair['keyword']]['search_volume']);self.assertGreater(pair['monthlySearches'],0)
  for prefix in ('','zh/'):
   path=OUT/(prefix+'compare-tools/cube-vs-dbt-semantic-layer.html');text=path.read_text()
   for name in ('Cube','dbt Semantic Layer'):self.assertIn(name,text)
   self.assertIn('/'+prefix+'resources/semantic-layer/cube',text)
   self.assertIn('/'+prefix+'compare-tools?tools=cube,dbt-semantic-layer#edit',text)
   legacy=(OUT/(prefix+'compare-tools/pairs.html')).read_text()
   target='/'+prefix+'agentic-data-tools'
   self.assertIn('content="noindex, follow"',legacy);self.assertIn('content="0; url='+target+'"',legacy)
   self.assertIn('href="https://agenticdatastack.org'+target+'"',legacy)
   self.assertNotIn('/compare-tools/pairs', (OUT/'sitemap.xml').read_text())
   for file in [OUT/(prefix+'compare-tools.html'),path,OUT/(prefix+'agentic-data-tools.html')]:
    self.assertNotRegex(file.read_text(),r'href="[^"]*/compare-tools/pairs(?:[/?#"]|$)')
if __name__=='__main__':unittest.main()
