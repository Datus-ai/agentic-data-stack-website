import { notFound } from "next/navigation";
import ChineseContent, {
  chinesePaths,
  chineseTitle,
} from "@/components/community/ChineseContent";
import {categories} from "@/lib/categories";
import {toolProfileMetadata} from "@/lib/tool-sharing";
import { pageMetadata } from "@/lib/community";
export const dynamicParams = false;
export function generateStaticParams() {
  return chinesePaths().map((slug) => ({ slug }));
}
type Props = { params: Promise<{ slug: string[] }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (slug.length === 1 && slug[0] === 'blog') {
    return pageMetadata(
      { en: 'Data Agent News & Insights', zh: 'Data Agent 动态与技术洞察' },
      {
        en: 'Explore data agent news, open-source developments and technical insights on semantic layers, ontology, business context and agent-ready infrastructure.',
        zh: '关注 Data Agent、语义层、本体、业务上下文与 Agent-ready 数据基础设施的产品发布、开源进展和技术实践。',
      },
      '/insights',
      'zh',
    );
  }
  if(slug.length===3&&slug[0]==="resources"){
    const category=categories.find(c=>c.slug===slug[1]);
    const component=category?.components.find(p=>p.slug===slug[2]);
    if(category&&component)return toolProfileMetadata(category,component,"zh");
  }
  const t = chineseTitle(slug);
  if (!t) return {};
  const metadata = pageMetadata(
    { en: t.title, zh: t.title },
    { en: t.description, zh: t.description },
    `/${slug.join("/")}`,
    "zh",
  );
  if ("image" in t && typeof t.image === "string") {
    metadata.openGraph = { ...metadata.openGraph, images: [t.image] };
    metadata.twitter = { ...metadata.twitter, images: [t.image] };
  }
  return metadata;
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!chinesePaths().some((p) => p.join("/") === slug.join("/"))) notFound();
  return <ChineseContent slug={slug} />;
}
