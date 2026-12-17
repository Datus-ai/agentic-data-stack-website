import sys,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'scripts/designer-theme'))
import dom

class Signup(unittest.TestCase):
 def test_single_contextual_form_follows_results_and_precedes_technical_details(self):
  for prefix,lang in [('', 'english'),('zh/','chinese')]:
   for page,results,details in [('semantic-layer-example','demo-results','demo-details'),('ontology-example','ontology-results','ontology-query-details')]:
    with self.subTest(page=page,lang=lang):
     html=(ROOT/'out'/f'{prefix}{page}.html').read_text();p=dom._P();p.feed(html);main=p.root.find('main')
     boxes=main.find_all(cls='example-subscribe-box');self.assertEqual(len(boxes),1)
     body_forms=main.find_all('form',cls='compact-subscribe');self.assertEqual(len(body_forms),1)
     form=boxes[0].find('form');self.assertEqual(form.attrs['method'],'post');self.assertTrue(form.attrs['action'].startswith('https://buttondown.com/api/emails/embed-subscribe/'))
     fields={n.attrs.get('name'):n.attrs.get('value') for n in form.find_all('input')}
     self.assertEqual(fields['metadata__lang'],lang);self.assertEqual(fields['metadata__newsletter_consent'],'agreed')
     email=form.find('input',pred=lambda n:n.attrs.get('type')=='email');self.assertIn('required',email.attrs)
     self.assertLess(html.index('class="'+results+'"'),html.index('class="example-subscribe-box"'))
     self.assertLess(html.index('class="example-subscribe-box"'),html.index(details))
     canonical=p.root.find('link',pred=lambda n:n.attrs.get('rel')=='canonical');self.assertEqual(canonical.attrs['href'],'https://agenticdatastack.org/'+prefix+page)

if __name__=='__main__':unittest.main()
