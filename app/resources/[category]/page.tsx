import type { Metadata } from "next";
import AgenticBiGuide, {biGuideMeta, BiGuideJump} from '@/components/resources/AgenticBiGuide';
import CatalogGuide, {catalogGuideMeta, CatalogGuideJump} from '@/components/resources/CatalogGuide';
import AgentMemoryGuide, {memoryGuideMeta, MemoryGuideJump} from '@/components/resources/AgentMemoryGuide';
import OntologyGuide, {ontologyGuideMeta, OntologyGuideJump} from '@/components/resources/OntologyGuide';
import SemanticLayerGuide, {semanticGuideMeta, SemanticGuideJump} from '@/components/resources/SemanticLayerGuide';
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResourceBreadcrumb from "@/components/resources/ResourceBreadcrumb";
import ComponentCard from "@/components/resources/ComponentCard";
import { getCategoryBySlug, getAllCategorySlugs, getCategoryProjects } from "@/lib/categories";
import { getResourcesByCategory, getCategoryOverview } from "@/lib/resources";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  const guideMeta = slug === 'bi-tools' ? biGuideMeta.en : slug === 'catalog-service' ? catalogGuideMeta.en : slug === 'semantic-layer' ? semanticGuideMeta.en : slug === 'agent-memory' ? memoryGuideMeta.en : slug === 'ontology' ? ontologyGuideMeta.en : undefined;

  return {
    alternates: { canonical: `/resources/${slug}`, languages: { en: `/resources/${slug}`, "zh-CN": `/zh${`/resources/${slug}`}` } },
    title: guideMeta?.title || `${category.title} — Agentic Data Stack Resources`,
    description: guideMeta?.description || category.description,
    openGraph: {
      title: guideMeta?.title || `${category.title} — Agentic Data Stack Resources`,
      description: guideMeta?.description || category.description,
      type: "website",
    },
    ...(['semantic-layer','agent-memory','ontology'].includes(slug) && guideMeta ? {twitter: {card: 'summary_large_image' as const, title: guideMeta.title, description: guideMeta.description}} : {}),
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const projects = getCategoryProjects(category);
  const overview = getCategoryOverview(slug);
  const resources = getResourcesByCategory(slug);
  const guideMeta = slug === 'bi-tools' ? biGuideMeta.en : slug === 'catalog-service' ? catalogGuideMeta.en : slug === 'semantic-layer' ? semanticGuideMeta.en : slug === 'agent-memory' ? memoryGuideMeta.en : slug === 'ontology' ? ontologyGuideMeta.en : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: guideMeta?.title || `${category.title} — Agentic Data Stack Resources`,
    description: guideMeta?.description || category.description,
    url: `https://agenticdatastack.org/resources/${slug}`,
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen pt-24 pb-16">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="mx-auto max-w-6xl px-6">
          <ResourceBreadcrumb
            items={[
              { label: "Resources", href: "/resources" },
              { label: category.title },
            ]}
          />

          {/* Category Header */}
          <div className="mb-12 mt-6">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {slug === 'bi-tools' ? 'Agentic BI & Analytics Tools' : slug === 'catalog-service' ? catalogGuideMeta.en.heading : slug === 'semantic-layer' ? semanticGuideMeta.en.heading : slug === 'agent-memory' ? memoryGuideMeta.en.heading : slug === 'ontology' ? ontologyGuideMeta.en.heading : category.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-muted">
              {slug === 'catalog-service' ? catalogGuideMeta.en.lead : slug === 'semantic-layer' ? semanticGuideMeta.en.lead : slug === 'agent-memory' ? memoryGuideMeta.en.lead : slug === 'ontology' ? ontologyGuideMeta.en.lead : category.description}
            </p>
            {overview && !['catalog-service','semantic-layer','agent-memory','ontology'].includes(slug) && (
              <div className="mt-6 max-w-3xl text-muted leading-relaxed">
                {overview.content.split("\n").filter(Boolean).map((p, i) => (
                  <p key={i} className="mt-3">
                    {p}
                  </p>
                ))}
              </div>
            )}
            {slug==='bi-tools'&&<BiGuideJump locale="en"/>}
            {slug==='catalog-service'&&<CatalogGuideJump locale="en"/>}
            {slug==='semantic-layer'&&<SemanticGuideJump locale="en"/>}
            {slug==='agent-memory'&&<MemoryGuideJump locale="en"/>}
            {slug==='ontology'&&<OntologyGuideJump locale="en"/>}
          </div>

          {/* Tools Section */}
          <section>
            <h2 className="mb-6 text-xl font-semibold">
              Components & Frameworks
              <span className="ml-2 text-sm font-normal text-muted">
                ({projects.length})
              </span>
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {projects.map(({component:comp,category:canonicalCategory}) => (
                <ComponentCard
                  key={comp.slug}
                  name={comp.name}
                  slug={comp.slug}
                  description={comp.categoryDescriptions?.[slug]?.en||comp.description}
                  website={comp.website}
                  github={comp.github}
                  license={comp.license}
                  mcpSupport={comp.mcpSupport}
                  cliSupport={comp.cliSupport}
                  agentSkills={comp.agentSkills}
                  categorySlug={canonicalCategory.slug}
                  ontologyStatus={comp.ontologyEvidence?.status}
                />
              ))}
            </div>
          </section>

          {/* Articles & Case Studies */}
          {resources.length > 0 && (
            <section className="mt-16">
              <h2 className="mb-6 text-xl font-semibold">
                Articles & Case Studies
              </h2>
              <div className="grid gap-4">
                {resources.map((r) => (
                  <a
                    key={r.frontmatter.slug}
                    href={
                      r.frontmatter.externalUrl ||
                      `/resources/${slug}/${r.frontmatter.slug}`
                    }
                    target={r.frontmatter.externalUrl ? "_blank" : undefined}
                    rel={
                      r.frontmatter.externalUrl
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group rounded-xl border border-card-border bg-card-bg/50 p-5 transition-all hover:border-violet-500/30 hover:bg-card-bg"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-medium group-hover:text-violet-400 transition-colors">
                          {r.frontmatter.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted">
                          {r.frontmatter.description}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-card-bg px-2.5 py-0.5 text-xs text-muted border border-card-border">
                        {r.frontmatter.type}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {/* Placeholder for future content */}
          {resources.length === 0 && !['semantic-layer','bi-tools','catalog-service','ontology','agent-memory'].includes(slug) && (
            <section className="mt-16 rounded-xl border border-dashed border-card-border p-8 text-center">
              <p className="text-muted">
                Articles and case studies for {category.title} are coming soon.
              </p>
            </section>
          )}
        </div>
        {slug === 'bi-tools' && <AgenticBiGuide locale="en"/>}
        {slug === 'catalog-service' && <CatalogGuide locale="en"/>}
        {slug === 'semantic-layer' && <SemanticLayerGuide locale="en"/>}
        {slug === 'agent-memory' && <AgentMemoryGuide locale="en"/>}
        {slug === 'ontology' && <OntologyGuide locale="en"/>}
      </main>
      <Footer />
    </>
  );
}
