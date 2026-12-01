import {EventResourceCard} from "@/components/community/EventRecapContent";
import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/resources/CategoryCard";
import FAQ from "@/components/FAQ";
import { categories } from "@/lib/categories";
import { resourcesFAQ } from "@/lib/faq-data";

export const metadata: Metadata = {
  alternates: { canonical: "/resources", languages: { en: "/resources", "zh-CN": `/zh${"/resources"}` } },
  title: "27+ Free Agentic Data Stack Tools | Open Source Directory",
  description:
    "Compare 27+ open-source tools for building agentic data stacks: MCP catalogs, lake formats (Iceberg, Delta), SQL engines (Trino, DuckDB), semantic layers, and data agents. Start free.",
  openGraph: {
    title: "27+ Free Agentic Data Stack Tools | Open Source Directory",
    description:
      "Compare 27+ open-source tools for agentic data stacks: MCP catalogs, lake formats (Iceberg, Delta), SQL engines (Trino, DuckDB), semantic layers, ETL tools, and data agents.",
    type: "website",
  },
};

export default function ResourcesPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: resourcesFAQ.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main id="main-content" className="min-h-screen pt-24 pb-16">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <EventResourceCard locale="en" compact/>
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
                Resource Hub
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">
              Explore the open-source ecosystem powering the agentic data stack.
              Discover components, their agent integrations, and real-world patterns.
              Learn what makes a data component truly agent-ready in our{" "}
              <Link href="/blog/agentic-data-stack-evaluation-framework" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">
                6-Principle Evaluation Framework
              </Link>.
            </p>
          </div>
        </section>

        {/* Category Grid */}
        <section className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <CategoryCard
                key={cat.slug}
                title={cat.title}
                slug={cat.slug}
                description={cat.description}
                icon={cat.icon}
                componentCount={cat.components.length}
              />
            ))}
          </div>
        </section>

        {/* Featured components overview */}
        <section className="mx-auto max-w-6xl px-6 pt-20">
          <h2 className="mb-8 text-center text-2xl font-bold">
            Agent Integration Landscape
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted">
            The modern data stack is evolving to support autonomous agents.
            Components across every layer are adding MCP servers, CLI interfaces, and
            agent-specific skills.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-card-border bg-card-bg/50 p-6 text-center">
              <div className="mb-2 text-3xl font-bold text-green-400">
                {categories.reduce(
                  (acc, cat) =>
                    acc + cat.components.filter((t) => t.mcpSupport).length,
                  0
                )}
              </div>
              <div className="text-sm text-muted">MCP-Enabled Components</div>
            </div>
            <div className="rounded-xl border border-card-border bg-card-bg/50 p-6 text-center">
              <div className="mb-2 text-3xl font-bold text-blue-400">
                {categories.reduce(
                  (acc, cat) =>
                    acc + cat.components.filter((t) => t.cliSupport).length,
                  0
                )}
              </div>
              <div className="text-sm text-muted">CLI-Enabled Components</div>
            </div>
            <div className="rounded-xl border border-card-border bg-card-bg/50 p-6 text-center">
              <div className="mb-2 text-3xl font-bold text-violet-400">
                {categories.reduce((acc, cat) => acc + cat.components.length, 0)}
              </div>
              <div className="text-sm text-muted">Total Components Tracked</div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ 
          items={resourcesFAQ} 
          title="Common Questions About Agentic Data Stack Tools"
          description="Everything you need to know about building with open-source agentic components."
        />
      </main>
      <Footer />
    </>
  );
}
