import BlogSubscribeBox from '@/components/blog/BlogSubscribeBox';
import TableOfContents from '@/components/blog/TableOfContents';
import {expandUpdateReferences} from '@/lib/update-records';
import ProjectDetail from '@/components/resources/ProjectDetail';
import AgenticBiGuide, {biGuideMeta, BiGuideJump} from '@/components/resources/AgenticBiGuide';
import CatalogGuide, {catalogGuideMeta, CatalogGuideJump} from '@/components/resources/CatalogGuide';
import AgentMemoryGuide, {memoryGuideMeta, MemoryGuideJump} from '@/components/resources/AgentMemoryGuide';
import OntologyGuide, {ontologyGuideMeta, OntologyGuideJump} from '@/components/resources/OntologyGuide';
import SemanticLayerGuide, {semanticGuideMeta, SemanticGuideJump} from '@/components/resources/SemanticLayerGuide';
import StackHub from '@/components/discovery/StackHub';
import {EventResourceCard} from "./EventRecapContent";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { Shell } from "./Pages";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { getAllNewsletterIssues, getNewsletterBySlug } from "@/lib/newsletter";
import { categories, getCategoryProjects } from "@/lib/categories";
import { categoryZh, componentZh } from "@/lib/zh-resources";
import { getTranslation } from "@/lib/translated-content";
import SubscribeForm from "@/components/newsletter/SubscribeForm";
import DigestUpdate from '@/components/blog/DigestUpdate';
import DigestCategory from '@/components/blog/DigestCategory';
import {validateDigestUpdateReferences} from '@/lib/update-records';
import OntologyStatus from '@/components/resources/OntologyStatus';
import ToolOffering from '@/components/resources/ToolOffering';
export function chinesePaths(): string[][] {
  return [
    ["blog"],
    ...getAllBlogPosts()
      .filter((p) => getTranslation("blog", p.slug))
      .map((p) => ["blog", p.slug]),
    ...getAllNewsletterIssues()
      .filter((p) => getTranslation("newsletter", p.slug))
      .map((p) => ["newsletter", p.slug]),
    ...categories.flatMap((c) => [
      ["resources", c.slug],
      ...c.components.map((t) => ["resources", c.slug, t.slug]),
    ]),
  ];
}
export function chineseTitle(slug: string[]) {
  if (slug[0] === "blog" && slug[1]) return getTranslation("blog", slug[1]);
  if (slug[0] === "newsletter" && slug[1])
    return getTranslation("newsletter", slug[1]);
  if (slug[0] === "resources" && slug[1]) {
    if(slug[1]==='bi-tools' && slug.length===2) return biGuideMeta.zh;
    if(slug[1]==='catalog-service' && slug.length===2) return catalogGuideMeta.zh;
    if(slug[1]==='semantic-layer' && slug.length===2) return semanticGuideMeta.zh;
    if(slug[1]==='agent-memory' && slug.length===2) return memoryGuideMeta.zh;
    if(slug[1]==='ontology' && slug.length===2) return ontologyGuideMeta.zh;
    const c = categories.find((c) => c.slug === slug[1]);
    const t = c?.components.find((t) => t.slug === slug[2]);
    return t
      ? { title: t.seoTitle?.zh || t.name, description: componentZh[t.slug] }
      : categoryZh[slug[1]];
  }
  return {
    title: (
      {
        blog: "社区博客",
        resources: "资源中心",
        newsletter: "订阅与往期",
      } as Record<string, string>
    )[slug[0]],
    description: "探索 Agentic Data Stack 的架构、技术组件与社区实践。",
  };
}
export default function ChineseContent({ slug }: { slug: string[] }) {
  const [section, key, tool] = slug;
  if ((section === "blog" || section === "newsletter") && key) {
    const post = section === "blog" ? getBlogPostBySlug(key) : null;
    const original = post || (section === "newsletter" ? getNewsletterBySlug(key) : null);
    const translation = getTranslation(section, key);
    if (!original || !translation) notFound();
    const digest = post?.frontmatter.series === "biweekly-digest";
    if(digest)validateDigestUpdateReferences(translation.content,key,post.isDraft,'zh');
    const jsonLd = post && {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: translation.title,
      description: translation.description,
      datePublished: post.frontmatter.date,
      dateModified: post.frontmatter.updated || post.frontmatter.date,
      author: { "@type": "Organization", name: post.frontmatter.author },
      publisher: { "@type": "Organization", name: "Agentic Data Stack", url: "https://agenticdatastack.org" },
      image: translation.image || post.frontmatter.image,
      inLanguage: "zh-CN",
      mainEntityOfPage: `https://agenticdatastack.org/zh/blog/${key}`,
      ...(digest ? {
        isPartOf: { "@type": "CreativeWorkSeries", name: "Agentic Data Stack 双周简报", url: "https://agenticdatastack.org/zh/newsletter" },
        temporalCoverage: `${post.frontmatter.coverageStart}/${post.frontmatter.coverageEnd}`,
      } : {}),
    };
    const articleBody = <>
          <Link href={section === "blog" ? "/zh/insights" : "/zh/newsletter"} className="text-link">
            ← {section === "blog" ? "全部文章" : "全部期刊"}
          </Link>
          <p className="eyebrow spaced">
            {original.frontmatter.date} / AGENTIC DATA STACK
          </p>
          <h1>{translation.title}</h1>
          <p className="hero-copy">{translation.description}</p>
          {post && <div className="blog-subscribe-mobile"><BlogSubscribeBox locale="zh" /></div>}
          <div className="prose  prose-lg max-w-none prose-headings:tracking-tight prose-p:text-muted prose-li:text-muted prose-a:text-violet-300 prose-pre:bg-card-bg prose-img:rounded-xl prose-table:text-sm">
            <MDXRemote
              source={translation.content}
              components={{DigestCategory:({slug}:{slug:string})=><DigestCategory slug={slug} locale="zh"/>,DigestUpdate:({id}:{id:string})=><DigestUpdate id={id} locale="zh"/>}}
              options={{
                mdxOptions: {
                  format: translation.format,
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </div>
          {digest && <section className="digest-subscribe" aria-label="订阅双周简报"><SubscribeForm locale="zh" /></section>}
          <Link className="text-link block-link" href={`/${section}/${key}`}>
            查看英文原文 →
          </Link>
    </>;
    return (
      <Shell locale="zh">
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
        <article className={post?"site-width translated-article has-toc blog-with-subscribe":"site-width translated-article"}>
          {post?<><div className="article-main">{articleBody}</div><aside className="blog-sidebar"><TableOfContents content={expandUpdateReferences(translation.content,'zh')} maxLevel={digest?2:3} locale="zh"/><BlogSubscribeBox locale="zh"/></aside></>:articleBody}
        </article>
      </Shell>
    );
  }
  if (section === "blog") return <StackHub kind="insights" locale="zh"/>;
  if (section !== "resources") notFound();
  const category = categories.find((c) => c.slug === key);
  if (key && !category) notFound();
  const component = category?.components.find((c) => c.slug === tool);
  if (tool && !component) notFound();
  if (component && category) return <ProjectDetail component={component} category={category} locale="zh"/>;
  return (
    <Shell locale="zh">
      <section className="page-hero site-width">
        {!category && <EventResourceCard locale="zh" compact/>}
        <p className="eyebrow">RESOURCE HUB</p>
        <h1>
          {category
            ? (key==='bi-tools'?'Agentic BI 与分析工具':key==='catalog-service'?catalogGuideMeta.zh.heading:key==='semantic-layer'?semanticGuideMeta.zh.heading:key==='agent-memory'?memoryGuideMeta.zh.heading:key==='ontology'?ontologyGuideMeta.zh.heading:categoryZh[category.slug].title)
            : "探索 Agent-ready\n数据技术栈。"}
        </h1>
        <p className="hero-copy">
          {category
            ? (key==='catalog-service'?catalogGuideMeta.zh.lead:key==='semantic-layer'?semanticGuideMeta.zh.lead:key==='agent-memory'?memoryGuideMeta.zh.lead:key==='ontology'?ontologyGuideMeta.zh.lead:categoryZh[category.slug].description)
            : "从目录、湖表、计算与语义层，到 Data Agent 与图数据库，了解数据组件及其 MCP、CLI 和 Skills 能力。"}
        </p>
      </section>
      {key==='bi-tools'&&<div className="site-width"><BiGuideJump locale="zh"/></div>}
      {key==='catalog-service'&&<div className="site-width"><CatalogGuideJump locale="zh"/></div>}
      {key==='semantic-layer'&&<div className="site-width"><SemanticGuideJump locale="zh"/></div>}
      {key==='agent-memory'&&<div className="site-width"><MemoryGuideJump locale="zh"/></div>}
      {key==='ontology'&&<div className="site-width"><OntologyGuideJump locale="zh"/></div>}
      <section className="site-section">
        <div className="site-width topic-grid">
          {category
            ? getCategoryProjects(category).map(({component:c,category:canonicalCategory}) => (
                <Link
                  className="topic-card"
                  key={c.slug}
                  href={`/zh/resources/${canonicalCategory.slug}/${c.slug}`}
                >
                  <h3>{c.name}</h3>
                  <p>{c.categoryDescriptions?.[category.slug]?.zh||componentZh[c.slug]}</p>
                  <ToolOffering component={c} locale="zh"/>{c.ontologyEvidence&&<OntologyStatus status={c.ontologyEvidence.status} locale="zh"/>}
                  <span className="text-link">查看组件 →</span>
                </Link>
              ))
            : categories.map((c) => (
                <Link
                  className="topic-card"
                  key={c.slug}
                  href={`/zh/resources/${c.slug}`}
                >
                  <span className="topic-index">
                    {getCategoryProjects(c).length} 个组件
                  </span>
                  <h3>{categoryZh[c.slug].title}</h3>
                  <p>{categoryZh[c.slug].description}</p>
                  <span className="text-link">探索组件 →</span>
                </Link>
              ))}
        </div>
      </section>
      {key==='bi-tools'&&<AgenticBiGuide locale="zh"/>}
      {key==='catalog-service'&&<CatalogGuide locale="zh"/>}
      {key==='semantic-layer'&&<SemanticLayerGuide locale="zh"/>}
      {key==='agent-memory'&&<AgentMemoryGuide locale="zh"/>}
      {key==='ontology'&&<OntologyGuide locale="zh"/>}
    </Shell>
  );
}
