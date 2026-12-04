import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evaluate } from '../../public/semantic-layer-example-model.mjs';

// Run after `npm run build`: these are the files served to social crawlers,
// including the final theme integration, rather than Next's metadata objects.
const root = new URL('../../', import.meta.url);
const origin = 'https://agenticdatastack.org';
const result = evaluate();
const read = (relative, encoding) => readFileSync(new URL(relative, root), encoding);
const pagePath = (route, locale) => `/${locale === 'zh' ? 'zh/' : ''}${route}`;

function decodeEntities(value) {
  const named = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: '\u00a0' };
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi, (entity, name) => {
    if (name[0] !== '#') return named[name.toLowerCase()];
    const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return code <= 0x10ffff ? String.fromCodePoint(code) : entity;
  });
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([^\s=<>/"']+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)]
    .map(([, name, doubleQuoted, singleQuoted, unquoted]) => [
      name.toLowerCase(), decodeEntities(doubleQuoted ?? singleQuoted ?? unquoted),
    ]));
}

function exportedPage(route) {
  const html = read(`out/${route}.html`, 'utf8');
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  assert.ok(head, `${route}: final HTML has a head`);
  const tags = [...head.matchAll(/<(meta|link)\b[^>]*>/gi)]
    .map(([tag, element]) => ({ element: element.toLowerCase(), ...attributes(tag) }));
  return {
    meta(key) {
      const values = tags.filter(tag => tag.element === 'meta' && (tag.name === key || tag.property === key));
      assert.equal(values.length, 1, `${route}: exactly one ${key}`);
      assert.ok(values[0].content?.trim(), `${route}: nonempty ${key}`);
      return values[0].content;
    },
    links(rel) {
      return tags.filter(tag => tag.element === 'link' && tag.rel?.split(/\s+/).includes(rel));
    },
  };
}

function checkPageCopy(page, home, title) {
  assert.equal(page.meta('og:title'), title);
  assert.equal(page.meta('twitter:title'), title);
  const description = page.meta('description');
  assert.equal(page.meta('og:description'), description);
  assert.equal(page.meta('twitter:description'), description);
  for (const platform of ['og', 'twitter']) {
    assert.notEqual(title, home.meta(`${platform}:title`), 'uses this page title rather than the homepage title');
    assert.notEqual(description, home.meta(`${platform}:description`), 'uses this page description rather than homepage copy');
  }
  assert.equal(page.meta('twitter:card'), 'summary_large_image');
}

const exampleTitles = {
  en: 'Semantic Layer Example for AI Agents',
  zh: '面向 AI Agent 的语义层交互示例',
};
const provenance = {
  en: [/\bdefault\b/i, /\bfictional\b/i, /\bsample units\b/i],
  zh: [/默认/, /虚构/, /样例单位/],
};

for (const locale of ['en', 'zh']) {
  const route = pagePath('semantic-layer-example', locale).slice(1);
  const imagePath = `/images/semantic-layer-example/share-${locale}.png`;

  test(`${locale} exported example has unique, page-specific OG and Twitter metadata`, () => {
    const page = exportedPage(route);
    const home = exportedPage(locale === 'zh' ? 'zh' : 'index');
    checkPageCopy(page, home, exampleTitles[locale]);
    assert.equal(page.meta('og:image'), origin + imagePath);
    assert.equal(page.meta('twitter:image'), page.meta('og:image'));
    assert.equal(page.meta('og:image:width'), '1200');
    assert.equal(page.meta('og:image:height'), '630');
    const alt = page.meta('og:image:alt');
    assert.equal(page.meta('twitter:image:alt'), alt);
    for (const label of provenance[locale]) assert.match(alt, label);
    for (const value of [result.valueAtOrderGrain, result.joinedValue]) {
      assert.match(alt, new RegExp(`(?:^|\\D)${value}(?!\\d)`), 'alt describes current default model values');
    }
  });

  test(`${locale} example retains its canonical and reciprocal language URLs without filter state`, () => {
    const page = exportedPage(route);
    assert.deepEqual(page.links('canonical').map(tag => tag.href), [origin + '/' + route]);
    assert.equal(page.meta('og:url'), origin + '/' + route);
    const languages = page.links('alternate').filter(tag => tag.hreflang)
      .map(tag => [tag.hreflang, tag.href]).sort();
    assert.deepEqual(languages, [
      ['en', origin + '/semantic-layer-example'],
      ['zh-CN', origin + '/zh/semantic-layer-example'],
      ['x-default', origin + '/semantic-layer-example'],
    ].sort());
    // A static crawler gets the default card even when a visitor shares filters.
    const imageUrl = new URL(page.meta('og:image'));
    assert.equal(imageUrl.search, '');
    assert.equal(imageUrl.hash, '');
  });

  test(`${locale} social image is a real 1200×630 PNG copied unchanged into the export`, () => {
    const png = read('out' + imagePath);
    assert.ok(png.length >= 33, 'PNG includes its complete IHDR chunk');
    assert.deepEqual(png.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    assert.equal(png.readUInt32BE(8), 13, 'IHDR data length');
    assert.equal(png.toString('ascii', 12, 16), 'IHDR');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
    assert.deepEqual(png, read('public' + imagePath), 'published PNG bytes match the source asset');
  });

  test(`${locale} editable card visibly labels the default fictional sample and matches the model`, () => {
    const svgPath = imagePath.replace(/\.png$/, '.svg');
    const svg = read('out' + svgPath, 'utf8');
    assert.equal(svg, read('public' + svgPath, 'utf8'), 'editable SVG is also exported unchanged');
    const dimensions = attributes(svg.match(/<svg\b[^>]*>/i)?.[0] ?? '');
    assert.deepEqual([Number(dimensions.width), Number(dimensions.height)], [1200, 630]);
    // Only visible text counts: a disclosure hidden in <desc> cannot satisfy this.
    const text = [...svg.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/gi)]
      .map(([, value]) => decodeEntities(value.replace(/<[^>]+>/g, '')).trim());
    for (const label of provenance[locale]) assert.match(text.join(' '), label);
    assert.deepEqual(text.filter(value => /^\d+$/.test(value)), [
      String(result.valueAtOrderGrain), String(result.joinedValue),
    ], 'visible card values agree with evaluate() for the default definition');
  });
}

test('English and Chinese examples use distinct localized titles, descriptions and image files', () => {
  const pages = ['semantic-layer-example', 'zh/semantic-layer-example'].map(exportedPage);
  for (const key of ['og:title', 'og:description', 'og:image', 'twitter:title', 'twitter:description', 'twitter:image']) {
    assert.equal(new Set(pages.map(page => page.meta(key))).size, 2, `${key}: one localized value per language`);
  }
  assert.notDeepEqual(
    read('out/images/semantic-layer-example/share-en.png'),
    read('out/images/semantic-layer-example/share-zh.png'),
    'localized cards are different image assets, not copies with renamed files',
  );
});

// Focused coverage of other pageMetadata consumers; independently authored
// article/resource-detail metadata is outside this regression's scope.
for (const [route, titles] of [
  ['about', { en: 'About the community', zh: '关于社区' }],
  ['events', { en: 'Community events', zh: '社区活动' }],
]) {
  for (const locale of ['en', 'zh']) {
    test(`${locale} ${route} exports its own matching OG and Twitter copy`, () => {
      checkPageCopy(
        exportedPage(pagePath(route, locale).slice(1)),
        exportedPage(locale === 'zh' ? 'zh' : 'index'),
        titles[locale],
      );
    });
  }
}
