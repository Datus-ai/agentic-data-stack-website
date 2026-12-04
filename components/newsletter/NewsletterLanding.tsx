import { Shell } from '@/components/community/Pages';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import { getAllBlogPosts } from '@/lib/blog';
import { getAllNewsletterIssues } from '@/lib/newsletter';
import { getTranslation } from '@/lib/translated-content';
import { localPath, pageMetadata, type Locale } from '@/lib/community';

export function newsletterMetadata(locale: Locale) {
  return pageMetadata(
    { en: 'Data Agent Newsletter & Biweekly Digest', zh: 'Data Agent 双周简报订阅' },
    {
      en: 'Subscribe to a free biweekly digest of data agent releases, business context, semantic layers and reliable data infrastructure. Read recent digests before signing up.',
      zh: '免费订阅 Agentic Data Stack 双周简报，关注 Data Agent、业务上下文、语义层与可靠的数据基础设施。订阅前可阅读最近发布的简报。',
    },
    '/newsletter', locale,
  );
}

function formatDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(value));
}

export default function NewsletterLanding({ locale }: { locale: Locale }) {
  const zh = locale === 'zh';
  const now = Date.now();
  const digests = getAllBlogPosts()
    .filter(post => !post.isDraft && post.frontmatter.series === 'biweekly-digest' && Date.parse(post.frontmatter.date) <= now)
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date) ||
      (b.frontmatter.coverageEnd || '').localeCompare(a.frontmatter.coverageEnd || ''));
  const issues = getAllNewsletterIssues().filter(issue => Date.parse(issue.frontmatter.date) <= now);
  const benefits = zh ? [
    ['知道发生了什么', '精选与 Data Agent 有关的产品发布、开源进展和技术实践，附原始资料链接。'],
    ['理解为什么相关', '从 Agent 的规划与执行，到元数据、语义、业务上下文，再到存储、查询与流水线。'],
    ['找到下一步方向', '关注治理、验证、可观测性与人的协作，连接相关工具、架构讨论和社区实践。'],
  ] : [
    ['Know what changed', 'Selected product releases, open-source developments and technical practice relevant to data agents, with original sources.'],
    ['Understand the stack', 'From agent planning and execution through metadata, semantics and business context to storage, queries and pipelines.'],
    ['Find what to explore next', 'Governance, verification, observability and human collaboration connect the updates to tools, architecture and community practice.'],
  ];

  return <Shell locale={locale}>
    <section className="page-hero site-width newsletter-landing">
      <div className="definition-grid newsletter-signup-grid">
        <div>
          <p className="eyebrow">{zh ? '免费 · 双周精选' : 'FREE · EVERY TWO WEEKS'}</p>
          <h1>{zh ? 'Agentic Data Stack 双周简报' : 'Agentic Data Stack Biweekly Digest'}</h1>
          <p className="hero-copy">{zh ? '跟进 Data Agent 与数据基础设施的变化，理解业务上下文和可靠执行如何连接整个技术栈。' : 'Follow the changes in data agents and data infrastructure, and how business context and reliable execution connect the stack.'}</p>
          <p className="fine-print">{zh ? '开放社区 · 厂商中立 · 实践驱动' : 'Open community · Vendor-neutral · Practice-driven'}</p>
          {digests.length > 0 && <a className="text-link" href="#latest-digests">{zh ? '先阅读最近的简报 ↓' : 'Read recent digests first ↓'}</a>}
        </div>
        <section className="subscribe-card newsletter-signup-card" aria-labelledby="newsletter-signup-title">
          <div className="subscribe-card-head"><div>
            <h2 id="newsletter-signup-title">{zh ? '通过邮件接收双周简报' : 'Get the biweekly digest by email'}</h2>
            <p>{zh ? '每两周精选 Data Agent、业务上下文与数据基础设施的行业进展和实践洞察。' : 'Selected releases, open-source updates and practical insights across the Agentic Data Stack, every two weeks.'}</p>
          </div></div>
          <SubscribeForm compact locale={locale} />
          <p className="fine-print">{zh ? '免费订阅，可随时退订。首次订阅时，请按确认邮件中的提示完成邮箱验证。' : 'Free to subscribe. Unsubscribe at any time. If this is your first signup, follow the confirmation email to verify your address.'}</p>
        </section>
      </div>
    </section>

    <section className="site-section newsletter-benefits" aria-labelledby="newsletter-benefits-title">
      <div className="site-width">
        <div className="section-heading"><h2 id="newsletter-benefits-title">{zh ? '每期关注什么' : 'What you can expect'}</h2></div>
        <div className="topic-grid">{benefits.map(([title, description]) => <article className="topic-card" key={title}>
          <h3>{title}</h3><p>{description}</p>
        </article>)}</div>
      </div>
    </section>

    {digests.length > 0 && <section className="site-section newsletter-digests" id="latest-digests" aria-labelledby="latest-digests-title">
      <div className="site-width">
        <div className="section-heading"><h2 id="latest-digests-title">{zh ? '最近发布的双周简报' : 'Recent published digests'}</h2>
          <p>{zh ? '订阅前先看看内容。以下是网站已发布的简报；尚无中文译文的内容会链接到英文原文。' : 'Read before you subscribe. These are digests published on the website, with links to the full articles.'}</p>
        </div>
        <div className="article-list">{digests.map(post => {
          const translation = zh ? getTranslation('blog', post.slug) : null;
          const href = localPath(`/blog/${post.slug}`, translation ? 'zh' : 'en');
          const { coverageStart, coverageEnd, date } = post.frontmatter;
          return <a className="article-card" href={href} key={post.slug}>
            <p className="eyebrow">{translation ? '中文' : (zh ? '英文原文' : 'ENGLISH')}</p>
            <h3>{translation?.title || post.frontmatter.title}</h3>
            <p>{translation?.description || post.frontmatter.description}</p>
            {coverageStart && coverageEnd && <p className="newsletter-coverage">{zh ? '覆盖时间：' : 'Coverage: '}<time dateTime={coverageStart}>{formatDate(coverageStart, locale)}</time>{' – '}<time dateTime={coverageEnd}>{formatDate(coverageEnd, locale)}</time></p>}
            <p>{zh ? '网站发布时间：' : 'Published on the website: '}<time dateTime={date}>{formatDate(date, locale)}</time></p>
            <span className="text-link">{zh ? '阅读全文 →' : 'Read the digest →'}</span>
          </a>;
        })}</div>
      </div>
    </section>}

    {issues.length > 0 && <section className="site-section newsletter-archive" aria-labelledby="newsletter-archive-title">
      <div className="site-width reading-width">
        <div className="section-heading"><h2 id="newsletter-archive-title">{zh ? '早期 Newsletter 档案' : 'Earlier newsletter archive'}</h2></div>
        <div>{issues.map(issue => {
          const translation = zh ? getTranslation('newsletter', issue.slug) : null;
          return <a className="call-list-item" href={localPath(`/newsletter/${issue.slug}`, translation ? 'zh' : 'en')} key={issue.slug}>
            <span><strong>{translation?.title || issue.frontmatter.title}</strong><small><time dateTime={issue.frontmatter.date}>{formatDate(issue.frontmatter.date, locale)}</time></small></span>
            <span>{zh ? '阅读 →' : 'Read →'}</span>
          </a>;
        })}</div>
      </div>
    </section>}
  </Shell>;
}
