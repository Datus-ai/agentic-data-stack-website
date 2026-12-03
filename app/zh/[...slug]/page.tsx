import { notFound } from "next/navigation";
import ChineseContent, {
  chinesePaths,
  chineseTitle,
} from "@/components/community/ChineseContent";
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
  const t = chineseTitle(slug);
  if (!t) return {};
  return pageMetadata(
    { en: t.title, zh: t.title },
    { en: t.description, zh: t.description },
    `/${slug.join("/")}`,
    "zh",
  );
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!chinesePaths().some((p) => p.join("/") === slug.join("/"))) notFound();
  return <ChineseContent slug={slug} />;
}
