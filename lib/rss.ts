export interface RssEntry {
  title: string;
  description: string;
  url: string;
  publishedAt?: string;
  sourceUrl?: string;
  author: string;
  language: 'en' | 'zh-CN';
  tags: string[];
}

export interface RssChannel {
  title: string;
  description: string;
  url: string;
  feedUrl: string;
  language: 'en' | 'zh-CN';
  newsletterUrl: string;
}

function escapeXml(value: string): string {
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

// Excerpts keep Markdown/MDX out of feed readers. Readers return to the source
// article for diagrams, code, references and the newsletter subscription form.
export function renderRss(channel: RssChannel, entries: RssEntry[], now = Date.now()): string {
  const items = entries.filter(entry => !entry.publishedAt || (Number.isFinite(Date.parse(entry.publishedAt)) && Date.parse(entry.publishedAt) <= now))
    .sort((a, b) => (b.publishedAt ? Date.parse(b.publishedAt) : 0) - (a.publishedAt ? Date.parse(a.publishedAt) : 0) || a.url.localeCompare(b.url));
  const subscribe = channel.language === 'zh-CN' ? '通过邮件接收双周简报' : 'Get the biweekly digest by email';
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${escapeXml(channel.title)}</title>
<link>${escapeXml(channel.url)}</link>
<description>${escapeXml(channel.description)}</description>
<language>${channel.language}</language>
<atom:link href="${escapeXml(channel.feedUrl)}" rel="self" type="application/rss+xml"/>
${items[0]?.publishedAt ? `<lastBuildDate>${new Date(items[0].publishedAt).toUTCString()}</lastBuildDate>` : ''}
${items.map(entry => {
    if(entry.sourceUrl){const source=new URL(entry.sourceUrl);if(source.protocol!=='https:'||source.username||source.password)throw new Error('RSS source requires HTTPS');}
    const sourceLabel=entry.language==='zh-CN'?'原始来源':'Original source';
    const sourceLink=entry.sourceUrl?` · <a href="${escapeXml(entry.sourceUrl)}">${sourceLabel}</a>`:'';
    const read = entry.language === 'zh-CN' ? '阅读全文' : 'Read the full article';
    const summary = `<p>${escapeXml(entry.description)}</p><p><a href="${escapeXml(entry.url)}">${read}</a>${sourceLink} · <a href="${escapeXml(channel.newsletterUrl)}">${subscribe}</a></p>`;
    return `<item>
<title>${escapeXml(entry.title)}</title>
<link>${escapeXml(entry.url)}</link>
<guid isPermaLink="true">${escapeXml(entry.url)}</guid>
<description>${escapeXml(summary)}</description>
${entry.publishedAt ? `<pubDate>${new Date(entry.publishedAt).toUTCString()}</pubDate>` : ''}
<dc:creator>${escapeXml(entry.author)}</dc:creator>
<dc:language>${entry.language}</dc:language>
${[...new Set(entry.tags)].map(tag => `<category>${escapeXml(tag)}</category>`).join('\n')}
</item>`;
  }).join('\n')}
</channel>
</rss>`;
}
