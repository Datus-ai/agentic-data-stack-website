# Chinese webfont

The designer theme serves a self-hosted subset of Adobe Source Han Sans SC VF 2.005 for Chinese characters; Latin text keeps Geist. The SC source uses Simplified Chinese glyph forms. The derived subset is renamed ADS Han Sans SC under the upstream SIL Open Font License, which ships beside it. The font URL is under `/assets/fonts/` and is copied by the normal designer build.

The subset is generated from visible text and relevant accessibility attributes across the complete exported site, including both languages and generated comparisons. Its manifest records the generated font's actual cmap, source hash and output hash. Every designer build checks all final HTML against that manifest and fails on missing Chinese characters, so new copy cannot silently fall back to system Han fonts. Regenerate and commit both font and manifest when new text needs more characters.

Regeneration (development only; normal builds need no extra Python packages or remote font requests):

1. Download the pinned upstream OTF from `sourceUrl` in `scripts/designer-theme/assets/fonts/ads-han-sans-sc.json`.
2. In a Python virtual environment, install `fonttools[woff]==4.61.1`.
3. Run `python scripts/source-han-font.py --source /path/to/SourceHanSansSC-VF.otf --html-dir out` against a fresh final HTML export. If the coverage check fails, the final `out` HTML remains available: regenerate against that directory before rebuilding.
4. Rebuild and run `python scripts/source-han-font.py --check`. Verify Chinese headings such as 与 and 践 in a real browser and inspect the rendered font, not just the computed font-family list.

The initial subset covers the full current site, rather than only four review pages. No claim is made to reproduce the reported 107-character gap: the old designer subset was not present in the repository, so there is no original cmap to compare.
