"""Translate text in the original PPT PDF pages without redrawing their graphics.

Requires pymupdf. Example:
  python scripts/translate-memory-slides.py --pdf public/downloads/hangzhou-2026-slides.pdf
The JSON records each translation; only those exact text lines are replaced.
"""
from pathlib import Path
import argparse, json, re, tempfile
import pymupdf as pdf

ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('--pdf',type=Path,default=ROOT/'public/downloads/hangzhou-2026-slides.pdf')
parser.add_argument('--font-dir',type=Path,default=Path('/System/Library/Fonts/Supplemental'))
parser.add_argument('--output',type=Path,default=ROOT/'public/images/guides/agent-memory')
parser.add_argument('--raster-dir',type=Path,default=Path(tempfile.gettempdir())/'ads-memory-slide-translations')
args=parser.parse_args()
args.raster_dir.mkdir(parents=True,exist_ok=True)
translations=json.loads((ROOT/'scripts/assets/memory-slide-translations.json').read_text())
source=pdf.open(args.pdf)
args.output.mkdir(parents=True,exist_ok=True)
for number,name in [(111,'agent-memory-paths'),(121,'memsearch')]:
    doc=pdf.open();doc.insert_pdf(source,from_page=number-1,to_page=number-1);page=doc[0]
    original_graphics=page.get_drawings()
    lines=[line for block in page.get_text('dict')['blocks'] for line in block.get('lines',[])]
    pending=[]
    for record in translations[str(number)]:
        matches=[line for line in lines if ''.join(s['text'] for s in line['spans'])==record['original']]
        if len(matches)!=1:raise ValueError(f'Expected one original line: {record["original"]}')
        spans=matches[0]['spans']
        # Leave the original circled step numerals in place.
        if record['original'].startswith(('①','②')):spans=spans[1:]
        rect=pdf.Rect(spans[0]['bbox'])
        for span in spans[1:]:rect|=pdf.Rect(span['bbox'])
        page.add_redact_annot(rect,fill=False,cross_out=False)
        pending.append((record,spans,rect))
    page.apply_redactions(images=0,graphics=0,text=0)
    # Original shapes, connectors, colors, page numbers, logos and English
    # labels are retained. English replaces text at the same baseline.
    for record,spans,rect in pending:
        font_name='TranslationBold' if record['bold'] else 'TranslationRegular'
        font_file=args.font_dir/('Arial Bold.ttf' if record['bold'] else 'Arial.ttf')
        font=pdf.Font(fontfile=str(font_file));page.insert_font(fontname=font_name,fontfile=str(font_file))
        size=max(s['size'] for s in spans)
        size=min(size,record['maxWidth']/font.text_length(record['english'],fontsize=1))
        x,y=spans[0]['origin']
        # The long-term-memory bar uses centered text in the original slide.
        if record['original']=='长期记忆与原始轨迹':x=page.rect.width/2-font.text_length(record['english'],fontsize=size)/2
        color=spans[0]['color'];rgb=((color>>16&255)/255,(color>>8&255)/255,(color&255)/255)
        page.insert_text((x,y),record['english'],fontsize=size,fontname=font_name,color=rgb)
    # Redaction must not remove or redraw any original vector object.
    after=page.get_drawings()
    def signature(drawings):return [(d['items'],d.get('color'),d.get('fill'),d.get('width')) for d in drawings]
    if signature(after)!=signature(original_graphics):raise ValueError('Original slide graphics changed')
    if re.search(r'[\u3400-\u9fff]',page.get_text()):raise ValueError('Chinese labels remain untranslated')
    svg=page.get_svg_image(text_as_path=True)
    pos=svg.index('>')+1
    svg=svg[:pos]+f'<title>English translation of Zhang Chen / Zilliz slide {number-106}</title><desc>Original PPT layout and graphics retained; Chinese text translated into English.</desc>'+svg[pos:]
    (args.output/f'{name}-en.svg').write_text(svg)
    # Render directly from the edited PDF, keeping the original PDF renderer.
    page.get_pixmap(matrix=pdf.Matrix(2,2),alpha=False).save(str(args.raster_dir/f'{name}-en.png'))
    print(f'{number}: translated {len(pending)} text lines; preserved {len(after)} vector objects.')
