import sys, unittest
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'designer-theme'))
from datus_links import tagged_url, tag_html

class DatusLinks(unittest.TestCase):
 def test_campaigns_and_language(self):
  for page, campaign in [('/zh/resources/data-agents/datusai','tool_directory'),('/blog/issue','biweekly_digest'),('/blog/tutorial','technical_article'),('/about','community')]:
   q=parse_qs(urlsplit(tagged_url('https://datus.ai/',page,{'issue'})).query)
   self.assertEqual(q['utm_source'],['agentic_data_stack']);self.assertEqual(q['utm_medium'],['referral']);self.assertEqual(q['utm_campaign'],[campaign])
   self.assertEqual(q['utm_content'][0].startswith('zh_'),page.startswith('/zh/'))
 def test_preserves_destination_and_existing_campaign(self):
  u=tagged_url('https://www.datus.ai/blog/?view=all#example','/blog/tutorial',())
  self.assertEqual(urlsplit(u).fragment,'example');self.assertEqual(parse_qs(urlsplit(u).query)['view'],['all']);self.assertEqual(tagged_url(u,'/other',()),u)
  u='https://datus.ai/?utm_source=partner&view=all';self.assertEqual(tagged_url(u,'/about',()),u)
 def test_exact_hosts_only(self):
  for u in ['https://docs.datus.ai/','https://dosi.datus.ai/','https://datus.ai.evil.test/','https://datus.ai@evil.test/','https://user@datus.ai/','https://github.com/Datus-ai','/resources','mailto:a@datus.ai','https://datus.ai:abc/']:
   self.assertEqual(tagged_url(u,'/about',()),u)
 def test_real_anchors_only_and_idempotent(self):
  s="<link href='https://datus.ai/'><img src='https://datus.ai/a.png'><script>const x=\"<a href='https://datus.ai/'>x</a>\"</script><pre><a href='https://datus.ai/'>example</a></pre><a href='https://datus.ai/?a=1&amp;b=2#x'>Visit</a>"
  result=tag_html(s,'/blog/tutorial')
  self.assertEqual(result.count('utm_source='),1);self.assertIn('a=1&amp;b=2&amp;utm_source=',result);self.assertEqual(tag_html(result,'/blog/tutorial'),result)

if __name__=='__main__': unittest.main()
