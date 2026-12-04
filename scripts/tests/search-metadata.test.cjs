const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const origin = 'https://agenticdatastack.org';
const read = route => fs.readFileSync(`out/${route}.html`, 'utf8');

test('the ten audited pages have one nonempty, unique rendered meta description each', () => {
  const routes = ['index', 'about', 'cfp', 'events', 'zh', 'zh/about', 'zh/blog', 'zh/cfp', 'zh/events', 'zh/newsletter'];
  const descriptions = new Map();
  for (const route of routes) {
    const html = read(route);
    const tags = [...html.matchAll(/<meta\b[^>]*\bname="description"[^>]*>/gi)].map(match => match[0]);
    assert.equal(tags.length, 1, `${route}: one description tag`);
    const description = tags[0].match(/\bcontent="([^"]*)"/)[1].trim();
    assert(description, `${route}: nonempty description`);
    assert(!descriptions.has(description), `${route}: duplicates ${descriptions.get(description)}`);
    descriptions.set(description, route);
    const og = html.match(/<meta\b[^>]*property="og:description"[^>]*>/i);
    assert(og && og[0].includes(`content="${description}"`), `${route}: social description matches`);
  }
  assert.equal(descriptions.size, routes.length);
});

test('meetup resource pages declare their own canonical and reciprocal language URLs', () => {
  const path = 'resources/events/hangzhou/2026';
  for (const prefix of ['', 'zh/']) {
    const html = read(prefix + path);
    const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map(m => m[0]);
    assert.equal(canonicals.length, 1);
    assert(canonicals[0].includes(`href="${origin}/${prefix}${path}"`));
    for (const [language, target] of [['en', path], ['zh-CN', 'zh/' + path], ['x-default', path]]) {
      assert(html.includes(`hrefLang="${language}" href="${origin}/${target}"`));
    }
    assert(html.includes(`property="og:url" content="${origin}/${prefix}${path}"`));
    assert(html.includes('name="metadata__lang" value="' + (prefix ? 'chinese' : 'english') + '"'));
    assert(html.includes('杭州 Meetup 演讲资料') === Boolean(prefix));
  }
});

test('old blog indexes canonicalize to Insights while article URLs remain in the sitemap', () => {
  const sitemap = fs.readFileSync('out/sitemap.xml', 'utf8');
  for (const prefix of ['', 'zh/']) {
    const html = read(prefix + 'blog');
    assert(html.includes(`rel="canonical" href="${origin}/${prefix}insights"`));
    assert(html.includes('discovery-grid'));
    assert(!sitemap.includes(`<loc>${origin}/${prefix}blog</loc>`));
    assert(sitemap.includes(`<loc>${origin}/${prefix}insights</loc>`));
    assert(sitemap.includes(`<loc>${origin}/${prefix}blog/agentic-data-stack-evaluation-framework</loc>`));
  }
});
