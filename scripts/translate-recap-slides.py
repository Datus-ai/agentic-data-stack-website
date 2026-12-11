"""Localize the editable PDF text of recap figures without redrawing graphics.

Needs PyMuPDF, Arial Regular/Bold, and the website Sharp dependency. Source and translation manifest are
versioned; this is an authoring utility, not a normal website build dependency.
"""
import argparse, hashlib, json, re, subprocess
from pathlib import Path
import pymupdf as pdf
ROOT=Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser()
p.add_argument('--pdf',type=Path,default=ROOT/'public/downloads/hangzhou-2026-slides.pdf')
p.add_argument('--output',type=Path,default=ROOT/'public/images/events/hangzhou-2026/recap')
p.add_argument('--review-dir',type=Path,default=Path('/tmp/ads-english-recap-review'))
p.add_argument('--font-dir',type=Path,default=Path('/System/Library/Fonts/Supplemental'))
a=p.parse_args();a.output.mkdir(parents=True,exist_ok=True);a.review_dir.mkdir(parents=True,exist_ok=True)
raster_records=json.loads((ROOT/'scripts/assets/recap-raster-translations.json').read_text())
def hex_rgb(value):
 return tuple(int(value[i:i+2],16)/255 for i in (1,3,5))
def localize_raster(image_bytes,target):
 original=pdf.Pixmap(image_bytes);r=pdf.Rect(0,0,original.width,original.height)
 doc=pdf.open();page=doc.new_page(width=r.width,height=r.height)
 page.insert_image(page.rect,stream=image_bytes)
 for record in [v for v in raster_records if v['target']==target]:
  rect=pdf.Rect(record['rect']);page.draw_rect(rect,color=None,fill=hex_rgb(record['background']))
  name='RasterBold' if record['bold'] else 'RasterRegular';fontfile=a.font_dir/('Arial Bold.ttf' if record['bold'] else 'Arial.ttf');page.insert_font(fontname=name,fontfile=str(fontfile))
  size=record['size']
  while size>=6:
   shape=page.new_shape();spare=shape.insert_textbox(rect,record['english'],fontsize=size,fontname=name,color=hex_rgb(record['color']),lineheight=1.1)
   if spare>=0:shape.commit();break
   size-=0.5
  else:raise ValueError(f'Raster label does not fit: {record}')
 result=page.get_pixmap(alpha=False).tobytes('png')
 (a.review_dir/(target+'-en.png')).write_bytes(result)
 return result
source=pdf.open(a.pdf);manifest=json.loads((ROOT/'scripts/assets/recap-slide-translations.json').read_text());report=[]
def graphics(page):
 return [(d['items'],d.get('color'),d.get('fill'),d.get('width')) for d in page.get_drawings()]
def images(doc,page):
 return [hashlib.sha256(doc.extract_image(i[0])['image']).hexdigest() for i in page.get_images()]
for spec in manifest:
 doc=pdf.open();doc.insert_pdf(source,from_page=spec['page']-1,to_page=spec['page']-1);page=doc[0]
 before_graphics=graphics(page);before_images=images(doc,page)
 lines=[l for b in page.get_text('dict')['blocks'] for l in b.get('lines',[])];pending=[];used=set()
 original_english=[ ''.join(s['text'] for s in l['spans']) for l in lines if not re.search(r'[\u3400-\u9fff]',''.join(s['text'] for s in l['spans'])) ]
 for rec in spec['lines']:
  matches=[(i,l) for i,l in enumerate(lines) if i not in used and ''.join(s['text'] for s in l['spans'])==rec['original']]
  if not matches:raise ValueError(f"Unmatched source text on page {spec['page']}: {rec['original']}")
  i,line=matches[0];used.add(i);spans=line['spans'];rect=pdf.Rect(line['bbox'])
  page.add_redact_annot(rect,fill=False,cross_out=False);pending.append((rec,spans,rect))
 page.apply_redactions(images=0,graphics=0,text=0)
 sizes=[]
 for rec,spans,rect in pending:
  name='EnglishBold' if rec['bold'] else 'EnglishRegular';fontfile=a.font_dir/('Arial Bold.ttf' if rec['bold'] else 'Arial.ttf')
  font=pdf.Font(fontfile=str(fontfile));page.insert_font(fontname=name,fontfile=str(fontfile))
  size=min(max(s['size'] for s in spans),rec['maxWidth']/font.text_length(rec['english'],fontsize=1));x,y=spans[0]['origin']
  color=spans[0]['color'];rgb=((color>>16&255)/255,(color>>8&255)/255,(color&255)/255)
  page.insert_text((x,y),rec['english'],fontsize=size,fontname=name,color=rgb);sizes.append(round(size,2))
 if graphics(page)!=before_graphics:raise ValueError('Original vector graphics changed')
 if images(doc,page)!=before_images:raise ValueError('Original embedded images changed')
 if spec['page']==81:
  # The three screenshot XObjects are translated in place. Protect background and logo.
  protected={im[2]:hashlib.sha256(doc.extract_image(im[0])['image']).hexdigest() for im in page.get_images() if im[2] in [1333,273]}
  for source_xref,width in [(725,1340),(726,1400),(727,1228)]:
   matches=[im for im in page.get_images() if im[2]==width]
   if len(matches)!=1:raise ValueError('Screenshot identification ambiguous')
   target_xref=matches[0][0];original=doc.extract_image(target_xref)['image']
   page.replace_image(target_xref,stream=localize_raster(original,f'image-{source_xref}'))
  for im in page.get_images():
   if im[2] in protected and hashlib.sha256(doc.extract_image(im[0])['image']).hexdigest()!=protected[im[2]]:raise ValueError('Background or logo changed')
  if graphics(page)!=before_graphics:raise ValueError('Vector geometry changed during screenshot localization')
 text=page.get_text()
 if re.search(r'[\u3400-\u9fff]',text):raise ValueError(f"Chinese text remains on page {spec['page']}")
 for line in original_english:
  if line.strip() and line not in text:raise ValueError(f'Original English/code missing: {line}')
 # A rendered PNG is converted losslessly to WebP by the website asset utility.
 page.get_pixmap(matrix=pdf.Matrix(2,2),alpha=False).save(str(a.review_dir/(spec['name']+'-en.png')))
 doc.save(a.review_dir/(spec['name']+'-en.pdf'))
 report.append({'page':spec['page'],'name':spec['name'],'translatedLines':len(pending),'preservedVectorObjects':len(before_graphics),'preservedImages':len(before_images),'minFontSize':min(sizes)})
 print(report[-1])
# Rasterized MirrorShip page: only the translated text regions are covered.
original=source[21].get_pixmap(matrix=pdf.Matrix(2,2),alpha=False).tobytes('png')
result=localize_raster(original,'pruning')
(a.review_dir/'semantic-view-pruning-en.png').write_bytes(result)
(a.review_dir/'validation.json').write_text(json.dumps(report,indent=2)+'\n')

# Use the existing website image dependency for lossless format conversion.
node_code = "const sharp=require('sharp');const [src,dst]=process.argv.slice(1);sharp(src).webp({lossless:true}).toFile(dst).catch(e=>{console.error(e);process.exit(1)});"
for spec in manifest + [{'name':'semantic-view-pruning'}]:
 name=spec['name']+'-en'
 subprocess.run(['node','-e',node_code,str(a.review_dir/(name+'.png')),str(a.output/(name+'.webp'))],cwd=ROOT,check=True)
