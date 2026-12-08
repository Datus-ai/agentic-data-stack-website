import speakers from "@/content/speakers.json";
import type { MetadataRoute } from "next";
import { getEvents } from "@/lib/events";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllNewsletterIssues } from "@/lib/newsletter";
import { categories } from "@/lib/categories";
import { siteUrl, localPath } from "@/lib/community";
import { getTranslation } from "@/lib/translated-content";
import { articleLastModified, type AuthoredDates } from "@/lib/sitemap-dates";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllBlogPosts();
  const issues = getAllNewsletterIssues();
  const articleDates = new Map<string, AuthoredDates>([
    ...posts.map((post): [string, AuthoredDates] => [`/blog/${post.slug}`, post.frontmatter]),
    ...issues.map((issue): [string, AuthoredDates] => [`/newsletter/${issue.slug}`, issue.frontmatter]),
  ]);
  const paths = [
    "/",
    "/about",
    "/events",
    "/cfp",
    "/newsletter",
    "/resources",
    "/agentic-data-tools",
    "/compare-tools",
    "/stack",
    "/insights",
    "/semantic-layer-example",
    "/ontology-example",
    "/resources/events",
    ...speakers.map(s=>`/speakers/${s.slug}`),
    "/resources/events/hangzhou/2026",
    ...getEvents().flatMap((e) => [
      `/events/${e.slug}`,
      ...(e.recap ? [`/events/${e.slug}/recap`] : []),
    ]),
    ...posts.map((p) => `/blog/${p.slug}`),
    ...issues.map((p) => `/newsletter/${p.slug}`),
    ...categories.flatMap((c) => [
      `/resources/${c.slug}`,
      ...c.components.map((t) => `/resources/${c.slug}/${t.slug}`),
    ]),
  ];
  return paths.flatMap((path) => {
    const parts = path.split("/").filter(Boolean);
    const article = articleDates.has(path);
    const translation = article
      ? getTranslation(parts[0] as "blog" | "newsletter", parts[1])
      : null;
    const translated = !article || !!translation;
    const languages = {
      en: siteUrl + path,
      ...(translated ? { "zh-CN": siteUrl + localPath(path, "zh") } : {}),
    };
    return (translated ? (["en", "zh"] as const) : (["en"] as const)).map(
      (locale) => {
        const lastModified = article
          ? articleLastModified(locale === "zh" ? translation ?? undefined : articleDates.get(path))
          : undefined;
        return {
          url: siteUrl + localPath(path, locale),
          ...(lastModified ? { lastModified } : {}),
          alternates: { languages },
          changeFrequency:
            path === "/" || path === "/events"
              ? ("weekly" as const)
              : ("monthly" as const),
          priority: path === "/" ? 1 : 0.7,
        };
      },
    );
  });
}
