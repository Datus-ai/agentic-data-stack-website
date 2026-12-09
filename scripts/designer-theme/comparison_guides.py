"""Render reviewed, pair-specific selection guides above catalog comparisons."""
import html
import json
from pathlib import Path
from urllib.parse import urlparse


def escape(value):
    return html.escape(str(value), quote=True)


def load_guides(curated_slugs):
    guides = json.loads((Path(__file__).resolve().parents[2] / 'content/comparison-guides.json').read_text())
    for slug, guide in guides.items():
        if slug not in curated_slugs or '-vs-'.join(sorted(guide['tools'])) != slug:
            raise ValueError('Editorial guide must match a researched pair: ' + slug)
        ids = [source['id'] for source in guide['sources']]
        if len(ids) != len(set(ids)):
            raise ValueError('Duplicate source ID in ' + slug)
        for source in guide['sources']:
            if urlparse(source['url']).scheme != 'https':
                raise ValueError('Comparison sources must use HTTPS')
        for locale in ('en', 'zh'):
            for field in ('title', 'description', 'verdict', 'scope', 'choices', 'dimensions', 'workflow', 'tradeoffs', 'checks', 'faqs'):
                if not guide[locale].get(field):
                    raise ValueError('Incomplete localized guide: ' + slug + '/' + locale + '/' + field)
    return guides


def citations(guide, refs, locale):
    if not refs:
        return ''
    if isinstance(refs, str):
        refs = [refs]
    sources = {source['id']: (index + 1, source) for index, source in enumerate(guide['sources'])}
    links = []
    for key in refs:
        number, source = sources[key]
        label = source['label'][locale]
        links.append(f'<a href="{escape(source["url"])}" target="_blank" rel="noopener noreferrer" aria-label="{escape(label)}" title="{escape(label)}">[{number}]</a>')
    return '<sup class="comparison-citations">' + ' '.join(links) + '</sup>'


def render_guide(guide, locale, names):
    zh = locale == 'zh'
    copy = guide[locale]
    cite = lambda item: citations(guide, item.get('refs', []), locale)
    sections = [
        ('quick-answer', '如何选择' if zh else 'Which should you choose?'),
        ('key-differences', '关键差异' if zh else 'Key differences'),
        ('worked-example', '同一任务示例' if zh else 'One task, two designs'),
        ('deployment-costs', '部署、成本与迁移' if zh else 'Deployment, cost & adoption'),
        ('evaluation-checklist', '评估清单' if zh else 'What to test'),
        ('comparison-faq', '常见问题' if zh else 'FAQ'),
        ('directory-reference', '目录技术资料' if zh else 'Directory reference'),
        ('comparison-sources', '官方依据' if zh else 'Official sources'),
    ]
    nav = '<nav class="comparison-guide-nav" aria-label="' + ('本页导航' if zh else 'On this page') + '">' + ''.join(f'<a href="#{id}">{label}</a>' for id, label in sections) + '</nav>'
    choices = ''.join(f'<div><h3>{escape(item["title"])}</h3><p>{escape(item["text"])}{cite(item)}</p></div>' for item in copy['choices'])
    rows = ''.join(f'<tr><th scope="row">{escape(item["label"])}{cite(item)}</th><td>{escape(item["a"])}</td><td>{escape(item["b"])}</td></tr>' for item in copy['dimensions'])
    matrix = f'<div class="comparison-table-wrap" role="region" tabindex="0" aria-label="{escape(sections[1][1])}"><table class="comparison-table comparison-guide-matrix"><caption>{escape(names[0])} vs {escape(names[1])}</caption><thead><tr><th scope="col">{"选型维度" if zh else "Decision dimension"}</th><th scope="col">{escape(names[0])}</th><th scope="col">{escape(names[1])}</th></tr></thead><tbody>{rows}</tbody></table></div>'
    workflow = copy['workflow']
    lanes = ''.join(f'<div class="comparison-flow-lane"><h3>{escape(lane["label"])}</h3><ol>' + ''.join(f'<li>{escape(step)}</li>' for step in lane['steps']) + f'</ol><p>{escape(lane["note"])}</p></div>' for lane in workflow['lanes'])
    diagram = f'<figure class="comparison-flow" aria-labelledby="comparison-flow-caption">{lanes}<figcaption id="comparison-flow-caption">{escape(workflow["caption"])}{cite(workflow)}</figcaption></figure>'
    code = ''
    if workflow.get('code'):
        code = f'<p><strong>{escape(workflow["codeLabel"])}</strong></p><pre class="comparison-example-code"><code>{escape(workflow["code"])}</code></pre><p class="comparison-guide-note">{escape(workflow["codeNote"])}</p>'
    tradeoffs = ''.join(f'<section><h3>{escape(item["title"])}</h3><p>{escape(item["text"])}{cite(item)}</p></section>' for item in copy['tradeoffs'])
    checks = '<ol>' + ''.join(f'<li>{escape(item)}</li>' for item in copy['checks']) + '</ol>'
    faqs = ''.join(f'<details><summary>{escape(item["question"])}</summary><p>{escape(item["answer"])}{cite(item)}</p></details>' for item in copy['faqs'])
    return f'''<article class="comparison-guide" aria-labelledby="quick-answer">{nav}
<section id="quick-answer"><h2>{sections[0][1]}</h2><p class="comparison-verdict">{escape(copy['verdict'])}</p><p>{escape(copy['scope'])}{citations(guide, copy.get('scopeRefs', []), locale)}</p><div class="comparison-choice-grid">{choices}</div></section>
<section id="key-differences"><h2>{sections[1][1]}</h2>{matrix}</section>
<section id="worked-example"><h2>{escape(workflow['title'])}</h2><p>{escape(workflow['intro'])}</p>{diagram}{code}</section>
<section id="deployment-costs"><h2>{sections[3][1]}</h2>{tradeoffs}</section>
<section id="evaluation-checklist"><h2>{sections[4][1]}</h2>{checks}</section>
<section id="comparison-faq"><h2>{sections[5][1]}</h2><div class="comparison-guide-faq">{faqs}</div></section></article>'''


def render_sources(guide, locale):
    zh = locale == 'zh'
    sources = ''.join(f'<li><a href="{escape(source["url"])}" target="_blank" rel="noopener noreferrer">{escape(source["label"][locale])} ↗</a></li>' for source in guide['sources'])
    date = escape(guide['reviewedAt'])
    return f'<section class="comparison-guide-sources" id="comparison-sources"><h2>{"官方依据与核对日期" if zh else "Official sources and review date"}</h2><p>{"整理：Agentic Data Stack · 官方资料核对：" if zh else "Prepared by Agentic Data Stack · Official sources reviewed: "}<time datetime="{date}">{date}</time></p><p>{"场景和流程图为本站整理的设计示意，选型建议是基于所列资料的判断；没有把示例当作已运行的性能测试。" if zh else "Scenarios and diagrams are original design illustrations. Recommendations are our interpretation of the linked sources; the examples are not executed performance tests."}</p><ol>{sources}</ol></section>'
