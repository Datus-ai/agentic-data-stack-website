"""Generate/check the self-hosted CJK subset from the final exported HTML.
Generation requires fonttools[woff]==4.61.1; checking uses Python stdlib only.
"""
from pathlib import Path
from html.parser import HTMLParser
import argparse, hashlib, json, re, sys
ROOT=Path(__file__).resolve().parents[1]
ASSETS=ROOT/'scripts/designer-theme/assets/fonts'
FONT=ASSETS/'ads-han-sans-sc.woff2'
MANIFEST=ASSETS/'ads-han-sans-sc.json'
SOURCE_URL='https://raw.githubusercontent.com/adobe-fonts/source-han-sans/a4f7cf94edfb9d7ffbdfc4841de276358bd7e0f2/Variable/OTF/SourceHanSansSC-VF.otf'
class Text(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.skip=0;self.values=[]
 def handle_starttag(self,tag,attrs):
  if tag in ('script','style'):self.skip+=1
  if not self.skip:self.values.extend(v for k,v in attrs if v and k in ('alt','title','placeholder','aria-label'))
 def handle_endtag(self,tag):
  if tag in ('script','style'):self.skip=max(0,self.skip-1)
 def handle_data(self,value):
  if not self.skip:self.values.append(value)
def is_cjk(c):
 n=ord(c);return 0x2E80<=n<=0x9FFF or 0xF900<=n<=0xFAFF or 0xFF00<=n<=0xFFEF or 0x20000<=n<=0x323AF
def characters(directory):
 pages=list(directory.rglob('*.html'))
 if not pages:raise ValueError('No exported HTML to check')
 chars=set()
 for p in pages:
  parser=Text();parser.feed(p.read_text());chars.update(c for c in ''.join(parser.values) if is_cjk(c))
 return chars,len(pages)
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--html-dir',type=Path,default=ROOT/'out');p.add_argument('--source',type=Path);p.add_argument('--check',action='store_true');a=p.parse_args()
 chars,pages=characters(a.html_dir)
 if a.check:
  m=json.loads(MANIFEST.read_text());missing=chars-set(m['characters'])
  if hashlib.sha256(FONT.read_bytes()).hexdigest()!=m['sha256']:raise ValueError('Font does not match coverage manifest')
  if missing:raise ValueError('Regenerate Source Han subset: missing '+''.join(sorted(missing)))
  if '/assets/fonts/ads-han-sans-sc.woff2?v='+m['sha256'][:12] not in (ASSETS.parent/'site.css').read_text():raise ValueError('Font URL must match the subset revision')
  print(f'Source Han font covers all {len(chars)} CJK characters across {pages} exported pages.');return
 if not a.source:p.error('Provide --source with the official SourceHanSansSC-VF.otf; see docs/CJK-FONT.md')
 from fontTools.ttLib import TTFont
 from fontTools import subset
 font=TTFont(a.source,recalcTimestamp=False);cmap=font.getBestCmap();missing={c for c in chars if ord(c) not in cmap}
 # Full-width ASCII forms may intentionally use Latin fallback; never omit a Han ideograph.
 missing_han={c for c in missing if 0x3400<=ord(c)<=0x9FFF or 0x20000<=ord(c)<=0x323AF}
 if missing_han:raise ValueError('Official font lacks Han characters: '+''.join(sorted(missing_han)))
 chars-=missing
 options=subset.Options();options.flavor='woff2';options.recalc_timestamp=False;options.name_IDs=['*'];options.name_legacy=True;options.name_languages=['*']
 sub=subset.Subsetter(options=options);sub.populate(unicodes={ord(c) for c in chars});sub.subset(font)
 for record in font['name'].names:
  if record.nameID in (1,4,6,16,17):
   value={1:'ADS Han Sans SC',4:'ADS Han Sans SC',6:'ADSHanSansSC',16:'ADS Han Sans SC',17:'Regular'}[record.nameID]
   record.string=value.encode(record.getEncoding(),errors='replace')
 font.flavor='woff2';font.save(FONT)
 # Read the generated cmap, not the requested list, for the coverage declaration.
 with TTFont(FONT) as generated:covered=set(generated.getBestCmap())
 assert all(ord(c) in covered for c in chars)
 m={'family':'ADS Han Sans SC','upstream':'Adobe Source Han Sans SC VF 2.005','sourceUrl':SOURCE_URL,'sourceSha256':hashlib.sha256(a.source.read_bytes()).hexdigest(),'sha256':hashlib.sha256(FONT.read_bytes()).hexdigest(),'characters':''.join(sorted(chars)),'characterCount':len(chars),'weights':'250 900','license':'SIL Open Font License 1.1'}
 MANIFEST.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
 css=ASSETS.parent/'site.css';css.write_text(re.sub(r'(/assets/fonts/ads-han-sans-sc[.]woff2)(?:[?]v=[a-f0-9]+)?',lambda match:match[1]+'?v='+m['sha256'][:12],css.read_text()))
 print(f'Generated {len(chars)} characters, {FONT.stat().st_size} bytes.')
if __name__=='__main__':main()
