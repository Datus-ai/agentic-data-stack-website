"""Check the published artifact, where designer conversion can alter forms."""
import sys, json, unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'scripts/designer-theme'))
import dom
class ResourceDeliveryTests(unittest.TestCase):
    def test_native_form_without_pre_submission_download(self):
        for prefix in ('','zh/'):
            with self.subTest(locale=prefix):
                page=dom.parse(str(ROOT/f'out/{prefix}resources/events/hangzhou/2026.html'))
                form=page.find('form','resource-request-form')
                self.assertEqual(form.attrs.get('method'),'post')
                self.assertEqual(form.attrs.get('action'),'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack')
                self.assertNotIn('target',form.attrs)
                inputs={n.attrs.get('name'):n for n in form.find_all('input')}
                for key in ('metadata__name','email','metadata__company'):
                    self.assertIn('required',inputs[key].attrs)
                self.assertIn('metadata__role',inputs)
                for obsolete in ('metadata__phone','metadata__full_name','metadata__job_title','metadata__preferred_language'):
                    self.assertNotIn(obsolete,inputs)
                self.assertIsNone(form.find('select'))
                language=inputs['metadata__lang']
                self.assertEqual(language.attrs['type'],'hidden')
                self.assertEqual(language.attrs['value'],'chinese' if prefix else 'english')
                self.assertNotIn('checked',inputs['metadata__newsletter_consent'].attrs)
                self.assertNotIn('required',inputs['metadata__newsletter_consent'].attrs)
                self.assertEqual(inputs['metadata__resource_url'].attrs['value'],'https://agenticdatastack.org/downloads/hangzhou-2026-slides.pdf')
                self.assertEqual(inputs['tag'].attrs['value'],'hangzhou-2026-resources')
                self.assertEqual(form.find('button').attrs['type'],'submit')
                self.assertIsNone(page.find('details','resource-download-fallback'))
                self.assertFalse(any('/downloads/' in a.attrs.get('href','') for a in page.find_all('a')))
                self.assertIsNone(form.find('p','resource-submit-note'))
                self.assertNotIn('姓名、公司和职位用于了解资料领取者',form.t())
                self.assertNotIn('Your name, company and role help us understand our readers',form.t())
    def test_newsletter_consent_on_all_exported_pages(self):
        count=0
        for path in (ROOT/'out').rglob('*.html'):
            page=dom.parse(str(path))
            for form in page.find_all('form'):
                if form.has('resource-request-form') or 'embed-subscribe/' not in form.attrs.get('action',''):
                    continue
                count+=1
                fields={n.attrs.get('name'):n for n in form.find_all('input')}
                consent=fields['metadata__newsletter_consent']
                self.assertEqual(consent.attrs['type'],'hidden',str(path))
                self.assertEqual(consent.attrs['value'],'agreed',str(path))
                self.assertEqual(fields['email'].attrs['type'],'email',str(path))
                zh=path.relative_to(ROOT/'out').parts[0] in ('zh','zh.html')
                self.assertEqual(fields['metadata__lang'].attrs['value'],'chinese' if zh else 'english',str(path))
        self.assertGreater(count,100)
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
