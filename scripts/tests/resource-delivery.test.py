"""Check the published artifact, where designer conversion can alter forms."""
import sys, json, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'scripts/designer-theme'))
import dom
class ResourceDeliveryTests(unittest.TestCase):
    def test_native_form_and_fallback(self):
        for prefix in ('','zh/'):
            with self.subTest(locale=prefix):
                page=dom.parse(str(ROOT/f'out/{prefix}resources/events/hangzhou/2026.html'))
                form=page.find('form','resource-request-form')
                self.assertEqual(form.attrs.get('method'),'post')
                self.assertEqual(form.attrs.get('action'),'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack')
                self.assertEqual(form.attrs.get('target'),'_blank')
                inputs={n.attrs.get('name'):n for n in form.find_all('input')}
                for key in ('metadata__full_name','email','metadata__company','metadata__newsletter_consent'):
                    self.assertIn('required',inputs[key].attrs)
                self.assertNotIn('metadata__phone',inputs)
                self.assertNotIn('checked',inputs['metadata__newsletter_consent'].attrs)
                self.assertEqual(inputs['metadata__resource_url'].attrs['value'],'https://agenticdatastack.org/downloads/hangzhou-2026-slides.pdf')
                self.assertEqual(inputs['tag'].attrs['value'],'hangzhou-2026-resources')
                self.assertEqual(form.find('button').attrs['type'],'submit')
                fallback=page.find('details','resource-download-fallback')
                self.assertEqual(fallback.find('a').attrs['href'],'/downloads/hangzhou-2026-slides.pdf')
                self.assertNotIn('open',fallback.attrs)
    def test_exported_pdf_and_no_demo_interception(self):
        self.assertEqual((ROOT/'public/downloads/hangzhou-2026-slides.pdf').read_bytes(),(ROOT/'out/downloads/hangzhou-2026-slides.pdf').read_bytes())
        self.assertTrue((ROOT/'out/downloads/hangzhou-2026-slides.pdf').read_bytes().startswith(b'%PDF'))
        js=(ROOT/'out/assets/site.js').read_text()
        self.assertNotIn('resource-preview-submit',js)
        self.assertNotIn('resource-demo-resend',js)
    def test_help_pages_make_no_false_success_claim(self):
        for prefix in ('','zh/'):
            page=dom.parse(str(ROOT/f'out/{prefix}resources/events/hangzhou/2026/request/success.html'))
            self.assertNotIn('已发送',page.find('h1').t())
            self.assertTrue(page.find('details','resource-download-fallback'))
if __name__=='__main__':unittest.main()
