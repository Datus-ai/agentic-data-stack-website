"""Compatibility routes for the directory-based GitHub Pages static host."""
from html import escape
from pathlib import Path
from urllib.parse import urlsplit
import re

SITE = 'https://agenticdatastack.org'
# This historical article is intentionally still a draft. Its current public
# replacement is the homepage's definition and architecture section.
LEGACY_ROUTES = {'/blog/what-is-agentic-data-stack': '/#architecture'}


def add_static_routes(output: Path) -> None:
    for route, destination in LEGACY_ROUTES.items():
        canonical = SITE + destination.split('#')[0]
        target = output / (destination.split('#')[0].strip('/') or 'index')
        target = target.with_suffix('.html')
        if not target.is_file():
            raise ValueError(f'Missing legacy route destination: {destination}')
        fragment = urlsplit(destination).fragment
        if fragment and not re.search(r'\bid=[\"\']' + re.escape(fragment) + r'[\"\']', target.read_text()):
            raise ValueError(f'Missing legacy route anchor: {destination}')
        html = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Agentic Data Stack: definition and architecture</title>
<link rel="canonical" href="{escape(canonical, quote=True)}">
<meta http-equiv="refresh" content="0; url={escape(destination, quote=True)}">
</head><body><main><h1>Agentic Data Stack: definition and architecture</h1>
<p>This introduction has moved to the current definition and architecture overview.</p>
<p><a href="{escape(destination, quote=True)}">Read the Agentic Data Stack introduction</a></p>
</main></body></html>'''
        path = output / (route.lstrip('/') + '.html')
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(html, encoding='utf-8')

    # Keep compatibility entry files limited to these known routes. Adding
    # directories for every page could change the host's slashless redirects.
    aliases = {'zh.html': 'zh/index.html'}
    for route in LEGACY_ROUTES:
        aliases[route.lstrip('/') + '.html'] = route.lstrip('/') + '/index.html'
    for source, destination in aliases.items():
        page = output / source
        alias = output / destination
        alias.parent.mkdir(parents=True, exist_ok=True)
        alias.write_bytes(page.read_bytes())
