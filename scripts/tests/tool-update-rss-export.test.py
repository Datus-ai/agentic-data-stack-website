import unittest,html
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[2]/'out'
class Anchors(HTMLParser):
 def __init__(self,text):super().__init__();self.links=[];self.feed(text)
 def handle_starttag(self,tag,attrs):
  if tag=='a':self.links.append(dict(attrs).get('href',''))
class ToolFeeds(unittest.TestCase):
 def test_every_feed_is_valid_localized_and_returns_to_real_digest_anchors(self):
  feeds=list(ROOT.glob('feeds/tools/*.xml'))+list(ROOT.glob('zh/feeds/tools/*.xml'));self.assertGreater(len(feeds),140)
  populated=0
  for file in feeds:
   with self.subTest(file=str(file)):
    channel=ET.parse(file).getroot().find('channel');self.assertIsNotNone(channel)
    zh='zh' in file.relative_to(ROOT).parts
    self.assertEqual(channel.findtext('language'),'zh-CN' if zh else 'en')
    profile=ROOT/(urlsplit(channel.findtext('link')).path.lstrip('/')+'.html');self.assertTrue(profile.is_file())
    source=profile.read_text();items=channel.findall('item');self.assertEqual(bool(items),'project-updates-feed' in source)
    if items:
     populated+=1;self.assertIn('/feeds/tools/'+file.name,source)
    ids=[x.findtext('guid') for x in items];self.assertEqual(len(ids),len(set(ids)))
    for item in items:
     link=item.findtext('link');parsed=urlsplit(link);self.assertEqual(parsed.netloc,'agenticdatastack.org')
     self.assertTrue(parsed.path.startswith('/zh/blog/' if zh else '/blog/'));self.assertTrue(parsed.fragment.startswith('update-'))
     page=ROOT/(parsed.path.lstrip('/')+'.html');self.assertTrue(page.is_file());self.assertIn('id="'+parsed.fragment+'"',page.read_text())
     anchors=Anchors(item.findtext('description')).links
     self.assertIn('https://agenticdatastack.org'+('/zh' if zh else '')+'/newsletter',anchors)
     self.assertIn(link,anchors);self.assertTrue(all(urlsplit(x).scheme=='https' for x in anchors))
  self.assertGreater(populated,50)
if __name__=='__main__':unittest.main()
