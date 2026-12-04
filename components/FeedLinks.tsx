import { localPath, type Locale } from '@/lib/community';

export function FeedDiscovery() {
  return <>
    <link rel="alternate" type="application/rss+xml" title="Agentic Data Stack News & Insights (English)" href="/feed.xml" />
    <link rel="alternate" type="application/rss+xml" title="Agentic Data Stack 动态与洞察（中文优先，含英文原文）" href="/zh/feed.xml" />
    <link rel="alternate" type="application/rss+xml" title="Agentic Data Stack Biweekly Digest (English)" href="/digest.xml" />
  </>;
}

export default function FeedLinks({ locale }: { locale: Locale }) {
  const zh = locale === 'zh';
  return <div className="insights-subscriptions">
    <p className="muted-copy">{zh ? '复制 RSS 链接到阅读器中关注更新，或通过邮件接收双周简报。RSS 提供摘要及原文链接。' : 'Copy an RSS link into your reader to follow updates, or get the biweekly digest by email. RSS includes excerpts and links to the full articles.'}</p>
    <nav className="button-row" aria-label={zh ? '订阅动态与洞察' : 'Follow News & Insights'}>
      <a className="text-link" href={localPath('/feed.xml', locale)}>{zh ? '全部动态 RSS（中文优先，含英文）' : 'All updates RSS'}</a>
      <a className="text-link" href="/digest.xml">{zh ? '双周简报 RSS（英文）' : 'Biweekly digest RSS'}</a>
      <a className="text-link" href={localPath('/newsletter', locale)}>{zh ? '通过邮件订阅 →' : 'Subscribe by email →'}</a>
    </nav>
  </div>;
}
