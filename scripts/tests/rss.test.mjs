import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { renderRss } from '../../lib/rss.ts';

const channel = {
  title: 'Data Agents & Context', description: '业务上下文与数据基础设施',
  url: 'https://agenticdatastack.org/insights', feedUrl: 'https://agenticdatastack.org/feed.xml',
  language: 'en', newsletterUrl: 'https://agenticdatastack.org/newsletter',
};
const entry = {
  title: 'Memory & Context <Agent>', description: 'A "quoted" example & 中文 context.',
  url: 'https://agenticdatastack.org/blog/context', publishedAt: '2026-11-20',
  author: 'Community', language: 'en', tags: ['Memory & Context', 'Memory & Context'],
};

test('RSS remains well-formed with punctuation, Chinese and embedded excerpt links', () => {
  const xml = renderRss(channel, [entry], Date.parse('2026-12-03'));
  const parsed = JSON.parse(execFileSync('python3', ['-c', `
import json,sys,xml.etree.ElementTree as ET
r=ET.fromstring(sys.stdin.read()); i=r.find('channel/item')
print(json.dumps({'title':i.findtext('title'),'description':i.findtext('description'),'categories':[x.text for x in i.findall('category')]}))
`], {input: xml, encoding: 'utf8'}));
  assert.equal(parsed.title, entry.title);
  assert(parsed.description.includes('A &quot;quoted&quot; example &amp; 中文 context.'));
  assert(parsed.description.includes('href="https://agenticdatastack.org/blog/context"'));
  assert(parsed.description.includes('href="https://agenticdatastack.org/newsletter"'));
  assert.equal(parsed.categories.length, 1);
});

test('future and invalid publication dates stay out; order and stable GUIDs do not depend on build time', () => {
  const entries = [entry, {...entry, url: entry.url + '-future', publishedAt: '2027-01-01'},
    {...entry, url: entry.url + '-invalid', publishedAt: 'invalid'},
    {...entry, url: entry.url + '-newer', publishedAt: '2026-12-01'}];
  const xml = renderRss(channel, entries, Date.parse('2026-12-03'));
  assert(!xml.includes('-future'));
  assert(!xml.includes('-invalid'));
  assert(xml.indexOf(entry.url + '-newer') < xml.indexOf('<link>' + entry.url + '</link>'));
  assert(xml.includes('<guid isPermaLink="true">' + entry.url + '</guid>'));
  assert.equal(xml, renderRss(channel, entries, Date.parse('2026-12-04')));
});

test('recaps without a recorded publication date do not invent a pubDate', () => {
  const xml = renderRss(channel, [{...entry, publishedAt: undefined}], Date.parse('2026-12-03'));
  assert(xml.includes('<item>'));
  assert(!xml.includes('<pubDate>'));
  assert(!xml.includes('<lastBuildDate>'));
});
