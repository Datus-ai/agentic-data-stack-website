"""Compatibility entry for the Chinese homepage on GitHub Pages."""
from pathlib import Path


def add_static_routes(output: Path) -> None:
    # Preserve /zh as canonical while also serving the reported /zh/ URL.
    # Published articles use their normal .html export without redirects.
    page = output / 'zh.html'
    if not page.is_file():
        raise ValueError('Missing Chinese homepage for compatibility entry')
    alias = output / 'zh/index.html'
    alias.parent.mkdir(parents=True, exist_ok=True)
    alias.write_bytes(page.read_bytes())
