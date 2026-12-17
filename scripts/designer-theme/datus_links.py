"""Fixed, non-personal outbound campaign labels on Datus marketing links."""
import html
import re
from html.parser import HTMLParser
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

HOSTS = {'datus.ai', 'www.datus.ai'}

def campaign_for(path, digests):
    page = re.sub(r'^/zh(?=/|$)', '', path)
    if page.startswith('/newsletter') or page in {'/blog/' + slug for slug in digests}:
        return 'biweekly_digest'
    if page.startswith('/blog/'):
        return 'technical_article'
    if page.startswith(('/resources', '/agentic-data-tools', '/compare-tools')):
        return 'tool_directory'
    return 'community'

def tagged_url(href, path, digests):
    try:
        u = urlsplit(href)
        if u.scheme not in ('http', 'https') or u.hostname not in HOSTS or u.username or u.password or u.port not in (None, 80, 443):
            return href
        query = parse_qsl(u.query, keep_blank_values=True)
        if any(k.lower().startswith('utm_') for k, _ in query):
            return href  # Preserve explicitly authored campaigns as a whole.
        language = 'zh' if path == '/zh' or path.startswith('/zh/') else 'en'
        public_path = re.sub(r'^/zh(?=/|$)', '', path).strip('/') or 'home'
        content = language + '_' + re.sub(r'[^a-zA-Z0-9_-]', '_', public_path)
        query += [('utm_source', 'agentic_data_stack'), ('utm_medium', 'referral'),
                  ('utm_campaign', campaign_for(path, digests)), ('utm_content', content)]
        return urlunsplit((u.scheme, u.netloc, u.path, urlencode(query), u.fragment))
    except ValueError:
        return href

class LinkLabels(HTMLParser):
    def __init__(self, source, path, digests):
        super().__init__(convert_charrefs=False)
        self.source, self.path, self.digests = source, path, digests
        self.lines = [0]
        for match in re.finditer('\n', source): self.lines.append(match.end())
        self.edits, self.blocked = [], []
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style', 'pre', 'code', 'template'): self.blocked.append(tag)
        if tag != 'a' or self.blocked: return
        raw = self.get_starttag_text()
        match = re.search(r"\bhref\s*=\s*([\"'])(.*?)\1", raw, re.I | re.S)
        if not match: return
        href = html.unescape(match.group(2))
        tagged = tagged_url(href, self.path, self.digests)
        if tagged == href: return
        row, col = self.getpos()
        start = self.lines[row-1] + col
        self.edits.append((start + match.start(2), start + match.end(2), html.escape(tagged, quote=True)))
    def handle_endtag(self, tag):
        if self.blocked and tag == self.blocked[-1]: self.blocked.pop()
    def render(self):
        result = self.source
        for start, end, value in reversed(self.edits): result = result[:start] + value + result[end:]
        return result

def tag_html(source, path, digests=()):
    parser = LinkLabels(source, path, digests)
    parser.feed(source)
    return parser.render()

def add_datus_links(output, root):
    digests = set()
    for pattern in ('*.md', '*.mdx'):
        for file in (root/'content/blog').glob(pattern):
            frontmatter = file.read_text().split('---', 2)
            if len(frontmatter) >= 3 and re.search(r'^series: *[\"\']?biweekly-digest', frontmatter[1], re.M): digests.add(file.stem)
    for file in output.rglob('*.html'):
        relative = file.relative_to(output).as_posix()
        path = '/' + (relative[:-5] if relative != 'index.html' else '')
        source = file.read_text()
        rendered = tag_html(source, path, digests)
        if rendered != source: file.write_text(rendered)
