const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const settings = require('../../content/newsletter-settings.json');
const slugs = [
  'data-agent-workflows-mcp-observability-digest-november-2026-part-2',
  'data-agent-ontology-memory-digest-november-2026-part-1',
];

test('both newsletter pages preview actual published digests, newer coverage first, with honest language fallback', () => {
  for (const prefix of ['', 'zh/']) {
    const html = fs.readFileSync(`out/${prefix}newsletter.html`, 'utf8');
    const section = html.match(/<section[^>]*class="site-section newsletter-digests"[\s\S]*?<\/section>/)?.[0];
    assert(section);
    for (const slug of slugs) {
      assert(section.includes('href="/blog/' + slug + '"'));
      assert(!section.includes('href="/zh/blog/' + slug + '"'));
    }
    assert(section.indexOf(slugs[0]) < section.indexOf(slugs[1]));
    for (const date of ['2026-11-01', '2026-11-15', '2026-11-16', '2026-11-30', '2026-12-03']) {
      assert(section.includes('datetime="' + date + '"'));
    }
    assert(section.includes(prefix ? '英文原文' : 'Published on the website:'));
    assert(html.includes('href="/' + prefix + 'newsletter/2026-03-14"'));
    assert(html.includes('href="#latest-digests"'));
  }
});

test('the hero signup retains native Buttondown consent and language fields', () => {
  for (const prefix of ['', 'zh/']) {
    const html = fs.readFileSync(`out/${prefix}newsletter.html`, 'utf8');
    const hero = html.match(/<section class="page-hero site-width newsletter-landing">[\s\S]*?<\/form>/)?.[0];
    assert(hero);
    assert(hero.includes('action="https://buttondown.com/api/emails/embed-subscribe/' + settings.buttondownUsername + '"'));
    assert(hero.includes('method="post"'));
    assert(hero.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(hero.includes('name="metadata__lang" value="' + (prefix ? 'chinese' : 'english') + '"'));
    assert(hero.includes('type="email"') && hero.includes('required'));
    assert(!hero.includes('type="checkbox"'));
    assert(html.includes('rel="canonical" href="https://agenticdatastack.org/' + prefix + 'newsletter"'));
    assert(html.includes('hrefLang="en" href="https://agenticdatastack.org/newsletter"'));
    assert(html.includes('hrefLang="zh-CN" href="https://agenticdatastack.org/zh/newsletter"'));
  }
});
