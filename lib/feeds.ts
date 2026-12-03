import { getAllBlogPosts } from '@/lib/blog';
import { getEvents } from '@/lib/events';
import { getTranslation } from '@/lib/translated-content';
import { localPath, siteUrl, type Locale } from '@/lib/community';
import { renderRss, type RssEntry } from '@/lib/rss';

export function buildFeed(locale: Locale, digestOnly = false): string {
  const zh = locale === 'zh';
  const entries: RssEntry[] = getAllBlogPosts()
    .filter(post => !post.isDraft && (!digestOnly || post.frontmatter.series === 'biweekly-digest'))
    .map(post => {
      const translation = zh ? getTranslation('blog', post.slug) : null;
      return {
        title: translation?.title || (zh ? '[English] ' : '') + post.frontmatter.title,
        description: translation?.description || post.frontmatter.description,
        url: siteUrl + localPath(`/blog/${post.slug}`, translation ? 'zh' : 'en'),
        publishedAt: post.frontmatter.date,
        author: post.frontmatter.author,
        language: translation ? 'zh-CN' : 'en',
        tags: post.frontmatter.tags || [],
      };
    });
  if (!digestOnly) {
    for (const event of getEvents()) {
      if (!event.recap || Date.parse(event.endAt) > Date.now()) continue;
      entries.push({
        title: event.recap.title[locale],
        description: (event.recap.seoDescription || event.recap.summary)[locale],
        // The event page is the canonical home of the recap article.
        url: siteUrl + localPath(`/events/${event.slug}`, locale),
        // No publication date is recorded for recaps. RSS pubDate is optional;
        // the event's end time must not masquerade as the article publish time.
        author: event.recap.article?.author || 'Agentic Data Stack Community',
        language: zh ? 'zh-CN' : 'en',
        tags: ['Event recap'],
      });
    }
  }
  const title = digestOnly ? 'Agentic Data Stack Biweekly Digest' :
    zh ? 'Agentic Data Stack 动态与洞察' : 'Agentic Data Stack News & Insights';
  const description = digestOnly ? 'A biweekly digest of data agent trends, business context, data infrastructure and reliable agent workflows.' :
    zh ? 'Data Agent、业务上下文与数据基础设施的动态、实践和活动回顾。中文优先，未译文章保留英文。' :
      'Product releases, open-source developments, technical practice and event recaps across the Agentic Data Stack.';
  return renderRss({
    title, description,
    url: siteUrl + localPath('/insights', locale),
    feedUrl: siteUrl + (digestOnly ? '/digest.xml' : localPath('/feed.xml', locale)),
    language: zh ? 'zh-CN' : 'en',
    newsletterUrl: siteUrl + localPath('/newsletter', locale),
  }, entries);
}
