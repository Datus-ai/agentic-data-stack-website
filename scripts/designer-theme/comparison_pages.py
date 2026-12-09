"""Export only curated comparisons backed by measured keyword demand."""
from pathlib import Path
import hashlib, html, json, re
import dom
from comparison_guides import load_guides, render_guide, render_sources

ORIGIN = 'https://agenticdatastack.org'
ROWS = {'en': ['Overview','Capability categories','Technical features','MCP integration','CLI / SDK access','Agent Skills','Official links','Source review'], 'zh': ['工具概览','能力分类','技术特性','MCP 接入','CLI／SDK 接入','Agent Skills','官方链接','资料核对']}
E = lambda value: html.escape(str(value), quote=True)

def canonical_pair(ids):
    return '-vs-'.join(sorted(ids))

def add_comparison_pages(output: Path):
    catalogs, templates, nodes, controls, scripts = {}, {}, {}, {}, {}
    for locale in ('en','zh'):
        prefix = '/zh' if locale == 'zh' else ''
        root = dom.parse(str(output / (prefix.lstrip('/') + '/compare-tools.html').lstrip('/')))
        packed = root.find('script', pred=lambda n: n.attrs.get('id') == 'comparison-catalog-data')
        catalogs[locale] = json.loads(packed.inner_html())
        nodes[locale] = {key: dom.frag(value)[0] for key,value in catalogs[locale].items()}
        controls[locale] = root.find('form', cls='comparison-controls').outer_html()
        scripts[locale] = root.find('script', pred=lambda n: 'tool-comparison.js' in n.attrs.get('src','')).attrs['src']
        head = root.find('head')
        dom.set_inner(head.find('title'), '__TITLE__')
        for node in head.find_all('meta'):
            key = node.attrs.get('name') or node.attrs.get('property')
            if key in ('description','og:description','twitter:description'): node.attrs['content'] = '__DESCRIPTION__'
            elif key in ('og:title','twitter:title'): node.attrs['content'] = '__TITLE__'
            elif key == 'og:url': node.attrs['content'] = '__CANONICAL__'
        for node in head.find_all('link'):
            if node.attrs.get('rel') == 'canonical': node.attrs['href'] = '__CANONICAL__'
            elif node.attrs.get('rel') == 'alternate' and node.attrs.get('hreflang'):
                node.attrs['href'] = '__ZH__' if node.attrs['hreflang'].lower().startswith('zh') else '__EN__'
        for node in root.find('header').find_all('a'):
            if node.attrs.get('href') == ('/compare-tools' if locale == 'zh' else '/zh/compare-tools'):
                node.attrs['href'] = '__OTHER__'
        for node in list(root.find_all('script')):
            if 'tool-comparison.js' in node.attrs.get('src',''): dom.remove(node)
        dom.set_inner(root.find('main'), '__MAIN__')
        templates[locale] = '<!doctype html>\n' + root.inner_html()
    keys = sorted(catalogs['en'])
    if set(keys) != set(catalogs['zh']): raise ValueError('Comparison catalog locales differ')
    if any(not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',k) or '-vs-' in k for k in keys): raise ValueError('Ambiguous comparison tool ID')
    selection = json.loads((Path(__file__).resolve().parents[2] / 'content/comparison-pages.json').read_text())
    pairs = []
    for entry in selection['pairs']:
        ids = entry['tools']
        if len(ids) != 2 or len(set(ids)) != 2 or not set(ids).issubset(keys): raise ValueError('Invalid curated pair')
        pair = tuple(sorted(ids))
        if pair in pairs: raise ValueError('Duplicate curated pair')
        if not entry.get('keyword') or not isinstance(entry.get('monthlySearches'), (int, float)) or entry['monthlySearches'] <= 0: raise ValueError('Curated pair requires positive measured search demand')
        pairs.append(pair)
    if not pairs: raise ValueError('At least one researched comparison is required')
    guides = load_guides({canonical_pair(pair) for pair in pairs})
    payload = json.dumps([canonical_pair(pair) for pair in pairs])
    # Reruns must not leave obsolete generated combinations accessible.
    for prefix in ('', 'zh/'):
        directory = output / (prefix + 'compare-tools')
        if directory.exists():
            for stale in directory.rglob('*.html'): stale.unlink()
        directory.mkdir(parents=True, exist_ok=True)
        (directory / 'catalog.json').write_text(json.dumps(catalogs['zh' if prefix else 'en'], ensure_ascii=False))
        hub = output / (prefix + 'compare-tools.html')
        source = re.sub(r'<script id="comparison-permalink-data"[^>]*>[\s\S]*?</script>', '', hub.read_text())
        source = source.replace('</main>', '<script id="comparison-permalink-data" type="application/json">' + payload + '</script></main>')
        hub.write_text(source)
    entries = []
    def render(locale,title,description,path,body):
        prefix = '/zh' if locale == 'zh' else ''
        values={'__TITLE__':E(title+' | Agentic Data Stack'),'__DESCRIPTION__':E(description),'__CANONICAL__':ORIGIN+prefix+path,'__ZH__':ORIGIN+'/zh'+path,'__EN__':ORIGIN+path,'__OTHER__':('' if locale=='zh' else '/zh')+path,'__MAIN__':body}
        text=templates[locale]
        # Body is inserted last; names cannot become template replacements.
        for key,value in values.items(): text=text.replace(key,value)
        target=output/(prefix+path+'.html').lstrip('/');target.parent.mkdir(parents=True,exist_ok=True);target.write_text(text)
        entries.append(prefix+path)
    for locale in ('en','zh'):
        zh=locale=='zh';prefix='/zh' if zh else '';local=lambda p:prefix+p
        names={k:n.find('h2').t() for k,n in nodes[locale].items()}
        links={k:n.find('h2').inner_html() for k,n in nodes[locale].items()}
        fields={k:[n.find(cls='comparison-field-'+str(i)).inner_html() for i in range(8)] for k,n in nodes[locale].items()}
        cats={k:{a.attrs['href']:a.t() for a in n.find(cls='comparison-field-1').find_all('a')} for k,n in nodes[locale].items()}
        catalog_revision=hashlib.sha256((output/(prefix+'/compare-tools/catalog.json').lstrip('/')).read_bytes()).hexdigest()[:12]
        for a,b in pairs:
            na,nb=names[a],names[b];slug=canonical_pair((a,b));path='/compare-tools/'+slug
            title=f'{na} vs {nb}'+('：功能、接入与选型对比' if zh else ': Features & Data Agent Integration Compared')
            description=(f'对比 {na} 与 {nb} 的能力分类、技术特性、MCP、CLI、Agent Skills 和官方资料，结合具体数据工作流评估两者。' if zh else f'Compare {na} vs {nb}: capabilities, technical features, MCP, CLI, Agent Skills and official sources for data agent workflows.')
            guide = guides.get(slug)
            if guide:
                title, description = guide[locale]['title'], guide[locale]['description']
            editorial = render_guide(guide, locale, (na,nb)) if guide else ''
            sources = render_sources(guide, locale) if guide else ''
            reference_heading = ('目录技术资料与接入方式' if zh else 'Directory technical reference') if guide else ('能力范围与使用场景' if zh else 'Scope and workflow fit')
            common=sorted(set(cats[a]) & set(cats[b]))
            context=(f'{na} 与 {nb} 的共同分类：' if zh else f'{na} and {nb} share these directory categories: ') + ' · '.join(f'<a href="{E(k)}">{E(cats[a][k])}</a>' for k in common) if common else (f'{na} 与 {nb} 主要位于数据栈的不同位置。先查看下方能力分类，判断它们是替代方案，还是同一工作流中的互补组件。' if zh else f'{na} and {nb} primarily occupy different parts of the stack. Compare their categories below to decide whether they are alternatives or complementary components in your workflow.')
            rows=''.join(f'<tr class="comparison-row-{i}"><th scope="row">{label}</th><td class="comparison-value">{fields[a][i]}</td><td class="comparison-value">{fields[b][i]}</td></tr>' for i,label in enumerate(ROWS[locale]))
            back=local('/compare-tools')+'?tools='+a+','+b
            chooser=dom.frag(controls[locale])[0]
            chooser.attrs['id']='comparison-controls'
            for index,select in enumerate(chooser.find_all('select')):
                for option in select.find_all('option'):
                    option.attrs.pop('selected',None)
                    if option.attrs.get('value') == ((a,b)[index] if index < 2 else ''): option.attrs['selected']=None
            chooser_html=chooser.outer_html()
            picker=f'''{chooser_html}<p class="comparison-status" role="status" aria-live="polite"></p><p class="comparison-fallback">{'可直接阅读以下对比；也可打开' if zh else 'Read the comparison below, or open'} <a href="{E(back)}#edit">{'工具选择页' if zh else 'the tool picker'}</a>{'。' if zh else '.'}</p><label class="comparison-copy-fallback" hidden>{'复制此对比链接' if zh else 'Copy this comparison link'}<input class="comparison-copy-url" type="text" readonly></label><script id="comparison-permalink-data" type="application/json">{payload}</script>'''
            body=f'''<section class="page-hero site-width comparison-hero"><nav class="breadcrumb"><a href="{local('/compare-tools')}">{'工具对比' if zh else 'Compare tools'}</a> / {E(na)} vs {E(nb)}</nav><h1>{E(title)}</h1><p class="hero-copy">{E(description)}</p><div class="button-row"><a class="button button-outline" href="#comparison-controls">{'更换或添加工具' if zh else 'Change or add tools'}</a><a class="text-link" href="{local('/compare-tools/pairs')}">{'浏览工具对比' if zh else 'Browse comparisons'} →</a></div></section>
<section class="site-section comparison-workspace"><div class="site-width tool-comparison" data-comparison-tools="{a},{b}" data-comparison-catalog-url="{local('/compare-tools/catalog.json')}?v={catalog_revision}">{picker}{editorial}<h2 id="directory-reference">{reference_heading}</h2><p>{context}</p><p>{'以下内容来自工具目录与所列来源。功能是否可用取决于具体版本、部署方式和权限；请结合官方资料验证同一业务任务。' if zh else 'Details come from directory profiles and their linked sources. Availability depends on edition, deployment and permissions; use the official references to validate the same business task.'}</p>
<div class="comparison-results"><div class="comparison-table-wrap" role="region" tabindex="0" aria-label="{E(na)} vs {E(nb)}"><table class="comparison-table"><caption>{E(na)} vs {E(nb)}</caption><thead><tr><th scope="col">{'对比项目' if zh else 'Compare'}</th><th scope="col">{links[a]}</th><th scope="col">{links[b]}</th></tr></thead><tbody>{rows}</tbody></table></div></div>{sources}</div></section><script src="{E(scripts[locale])}" defer></script>'''
            render(locale,title,description,path,body)
        pages=(len(pairs)+99)//100
        for page in range(pages):
            path='/compare-tools/pairs'+('' if page==0 else '/'+str(page+1))
            title=('工具对比目录' if zh else 'Tool comparison directory')+f' — {page+1} / {pages}'
            items=''.join(f'<li><a href="{local("/compare-tools/"+canonical_pair((a,b)))}">{E(names[a])} vs {E(names[b])}</a></li>' for a,b in pairs[page*100:(page+1)*100])
            nav=' '.join(f'<a href="{local("/compare-tools/pairs"+("" if i==0 else "/"+str(i+1)))}"'+(' aria-current="page"' if i==page else '')+f'>{i+1}</a>' for i in range(pages))
            body=f'<section class="page-hero site-width"><h1>{E(title)}</h1><p><a href="{local("/compare-tools")}">{"选择工具并对比" if zh else "Choose tools to compare"} →</a></p></section><section class="site-section"><div class="site-width"><ul class="comparison-pair-links">{items}</ul><nav class="comparison-pair-pagination" aria-label="{"分页" if zh else "Pagination"}">{nav}</nav></div></section>'
            render(locale,title,('浏览两个工具的功能与接入方式对比，第 '+str(page+1)+' 页。' if zh else f'Browse feature and integration comparisons between two tools, page {page+1}.'),path,body)
        # A normal HTML entry lets people and crawlers discover the paginated list.
        hub=output/(prefix+'/compare-tools.html').lstrip('/')
        text=hub.read_text();text=text.replace('<div class="site-width tool-comparison">',f'<div class="site-width tool-comparison"><p><a class="text-link" href="{local("/compare-tools/pairs")}">{"浏览精选工具对比" if zh else "Browse selected comparisons"} →</a></p>',1);hub.write_text(text)
    sitemap=output/'sitemap.xml';xml=sitemap.read_text()
    xml=re.sub(r'<url>\s*<loc>https://agenticdatastack\.org/(?:zh/)?compare-tools/[^<]+</loc>[\s\S]*?</url>', '', xml)
    additions=[]
    for path in entries:
        bare=path.removeprefix('/zh') if path.startswith('/zh/') else path
        additions.append(f'<url><loc>{ORIGIN}{path}</loc><xhtml:link rel="alternate" hreflang="en" href="{ORIGIN}{bare}"/><xhtml:link rel="alternate" hreflang="zh-CN" href="{ORIGIN}/zh{bare}"/></url>')
    xml=xml.replace('</urlset>',''.join(additions)+'</urlset>');sitemap.write_text(xml)
    (output/'comparison-pages-report.json').write_text(json.dumps({'tools':len(keys),'pairs':len(pairs),'localizedPages':len(entries),'paths':entries},indent=2)+'\n')
    print(f'Exported {len(pairs)} curated two-tool comparisons in English and Chinese.')
