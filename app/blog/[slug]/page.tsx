import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogSubscribeBox from "@/components/blog/BlogSubscribeBox";
import TableOfContents from "@/components/blog/TableOfContents";
import TagBadge from "@/components/TagBadge";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/blog";
import SubscribeForm from "@/components/newsletter/SubscribeForm";
import { getTranslation } from "@/lib/translated-content";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import DigestUpdate from '@/components/blog/DigestUpdate';
import DigestCategory from '@/components/blog/DigestCategory';

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getBlogPostSlugs();
  if (slugs.length === 0) {
    return [{ slug: "__placeholder" }];
  }
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return {
    alternates: { canonical: `/blog/${slug}`, languages: { en: `/blog/${slug}`, ...(getTranslation("blog", slug) ? { "zh-CN": `/zh/blog/${slug}` } : {}) } },
    title: `${post.frontmatter.title} — Agentic Data Stack Blog`,
    description: post.frontmatter.description,
    keywords: post.frontmatter.keywords,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      url: `/blog/${slug}`,
      locale: "en_US",
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated || post.frontmatter.date,
      authors: [post.frontmatter.author],
      images: post.frontmatter.image
        ? [{ url: post.frontmatter.image, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      ...(post.frontmatter.image ? { images: [post.frontmatter.image] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.frontmatter.date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated || post.frontmatter.date,
    author: {
      "@type": "Organization",
      name: post.frontmatter.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Agentic Data Stack",
      url: "https://agenticdatastack.org",
    },
    image: post.frontmatter.image,
    inLanguage: "en",
    mainEntityOfPage: `https://agenticdatastack.org/blog/${slug}`,
    ...(post.frontmatter.series === "biweekly-digest" ? {
      isPartOf: { "@type": "CreativeWorkSeries", name: "Agentic Data Stack Biweekly Digest", url: "https://agenticdatastack.org/newsletter" },
      temporalCoverage: `${post.frontmatter.coverageStart}/${post.frontmatter.coverageEnd}`,
    } : {}),
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-24 pb-16">
        {post.isDraft && (
          <div className="mx-auto mb-6 max-w-6xl px-6">
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-center text-sm font-medium text-amber-400">
              Draft — This post is only visible in development mode
            </div>
          </div>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article className="mx-auto max-w-6xl px-6">
          <div className="blog-reading-layout relative lg:grid lg:grid-cols-[1fr_200px] lg:gap-12">
            {/* Main column: header + body at consistent width */}
            <div className="mx-auto w-full max-w-3xl lg:mx-0 lg:max-w-none">
              {/* Header */}
              <header className="pb-8 border-b border-card-border">
                <div className="mb-4 flex items-center gap-3 text-sm text-muted">
                  <a
                    href="/insights"
                    className="text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    Insights
                  </a>
                  <span className="text-card-border">/</span>
                  <time dateTime={post.frontmatter.date}>{formattedDate}</time>
                  <span className="h-1 w-1 rounded-full bg-card-border" />
                  <span>{post.readingTime} min read</span>
                </div>

                <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {post.frontmatter.title}
                </h1>

                <p className="mt-4 text-lg leading-relaxed text-muted">
                  {post.frontmatter.description}
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blue-500 text-sm font-bold text-white">
                    {post.frontmatter.author.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-medium">
                      {post.frontmatter.author}
                    </div>
                    <div className="text-xs text-muted">{formattedDate}</div>
                  </div>
                </div>
              </header>

              {/* Content */}
              <div className="blog-subscribe-mobile"><BlogSubscribeBox locale="en" /></div>
              <div className="mt-10  prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-muted prose-p:leading-relaxed prose-a:text-violet-400 prose-a:no-underline hover:prose-a:text-violet-300 prose-strong:text-foreground prose-code:text-violet-300 prose-code:bg-violet-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-pre:bg-card-bg prose-pre:border prose-pre:border-card-border prose-img:rounded-xl prose-img:border prose-img:border-card-border prose-li:text-muted prose-blockquote:border-violet-500/50 prose-blockquote:text-muted">
                <MDXRemote
                  source={post.content}
                  components={{DigestCategory:({slug}:{slug:string})=><DigestCategory slug={slug} locale="en"/>,DigestUpdate:({id}:{id:string})=><DigestUpdate id={id} locale="en"/>}}
                  options={{
                    mdxOptions: {
                      format: post.format,
                      remarkPlugins: [remarkGfm],
                      rehypePlugins: [
                        rehypeSlug,
                        [
                          rehypePrettyCode,
                          { theme: "github-dark-dimmed", keepBackground: true },
                        ],
                      ],
                    },
                  }}
                />
              </div>

              {post.frontmatter.series === "biweekly-digest" && (
                <section className="digest-subscribe" aria-label="Subscribe to the biweekly digest">
                  <SubscribeForm locale="en" />
                </section>
              )}

              {/* Tags */}
              {post.frontmatter.tags && post.frontmatter.tags.length > 0 && (
                <div className="mt-12 flex flex-wrap gap-2 border-t border-card-border pt-8">
                  {post.frontmatter.tags.map((tag) => (
                    <TagBadge key={tag} tag={tag} />
                  ))}
                </div>
              )}

              {/* Back link */}
              <div className="mt-8">
                <a
                  href="/insights"
                  className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
                >
                  &larr; All articles
                </a>
              </div>
            </div>

            {/* TOC sidebar */}
            <aside className="blog-sidebar">
              <TableOfContents content={post.readingContent} maxLevel={post.frontmatter.series === 'biweekly-digest' ? 2 : 3} />
              <BlogSubscribeBox locale="en" />
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
