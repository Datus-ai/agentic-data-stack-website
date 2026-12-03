import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetail from "@/components/resources/ProjectDetail";
import {
  categories,
  getCategoryBySlug,
  getAllCategorySlugs,
} from "@/lib/categories";
import { getResourceBySlug } from "@/lib/resources";

interface Props {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateStaticParams() {
  const params: { category: string; slug: string }[] = [];
  for (const cat of categories) {
    for (const comp of cat.components) {
      params.push({ category: cat.slug, slug: comp.slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: catSlug, slug } = await params;
  const category = getCategoryBySlug(catSlug);
  if (!category) return {};

  const component = category.components.find((t) => t.slug === slug);
  const resource = getResourceBySlug(catSlug, slug);

  const title = resource?.frontmatter.title || component?.name || slug;
  const description =
    resource?.frontmatter.description ||
    component?.description ||
    `${title} — ${category.title} component in the agentic data stack ecosystem.`;

  return {
    alternates: { canonical: `/resources/${catSlug}/${slug}`, languages: { en: `/resources/${catSlug}/${slug}`, "zh-CN": `/zh${`/resources/${catSlug}/${slug}`}` } },
    title: component?.seoTitle?.en ? `${component.seoTitle.en} | Agentic Data Stack` : `${title} — ${category.title} — Agentic Data Stack`,
    description,
    openGraph: {
      title: `${component?.seoTitle?.en || title} — Agentic Data Stack`,
      description,
      type: "article",
    },
  };
}

export default async function ResourcePage({ params }: Props) {
  const { category: catSlug, slug } = await params;
  const category = getCategoryBySlug(catSlug);
  if (!category) notFound();

  const comp =category.components.find((t) => t.slug === slug);
  const resource = getResourceBySlug(catSlug, slug);

  if (!comp && !resource) notFound();

  const title = resource?.frontmatter.title || comp?.name || slug;
  const description =
    resource?.frontmatter.description || comp?.description || "";

  const jsonLd = comp
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: comp.name,
        description: comp.description,
        url: comp.website,
        applicationCategory: "DeveloperApplication",
        license: comp.license,
      }
    : {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        author: {
          "@type": "Organization",
          name:
            resource?.frontmatter.author?.name || "Agentic Data Stack",
        },
        datePublished: resource?.frontmatter.date,
      };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Resources",
        item: "https://agenticdatastack.org/resources",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.title,
        item: `https://agenticdatastack.org/resources/${catSlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
      },
    ],
  };

  if (!comp) notFound();
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumbJsonLd)}}/><ProjectDetail component={comp} category={category} locale="en"/></>;
}
