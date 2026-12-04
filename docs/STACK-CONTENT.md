# Shared Stack taxonomy

`content/stack-taxonomy.json` is the shared taxonomy for the three homepage architecture groups and 26 blocks. Keep IDs stable. Localized labels can evolve without changing content IDs. The final homepage diagram reads the same manifest for its ecosystem destinations.

- `/agentic-data-tools` and `/zh/agentic-data-tools`: existing project directory, organized by original project categories, with shared Stack layers and blocks as supplementary tags. Existing detail URLs under `/resources/<category>/<project>` remain valid.
- `/insights` and `/zh/insights`: shared listing for industry updates, practice, perspectives and recaps. Existing `/blog/<slug>` articles retain their URLs. Legacy `/blog` listings expose the same content.
- `/resources` and `/zh/resources`: learning materials, including event slides, recordings and guides. Type filters include papers, with an honest empty state until material is added.

Filters use `category`, `layer`, `block`, `type` and `q` query parameters, combine with AND, and are shareable. Without JavaScript, all entries remain visible. Filters must never be converted into newsletter forms by designer postprocessing.

## Article metadata

```yaml
contentType: industry # industry | practice | perspective | recap
stackBlocks: [semantic-layer, data-context-store]
sourceUrl: https://official-source.example/path
```

Use `sourceUrl` for an industry update's primary source. Keep source publication date distinct from the article date in its text. Do not publish an update without checking the original source. Existing articles have initial explicit tags; no unverified news has been generated.

Projects currently inherit conservative category mappings in `lib/stack-taxonomy.ts`. For projects spanning several blocks, set `stackBlocks` and, if needed, `stackLayers` on its entry in `lib/categories.ts`. Do not infer product capabilities merely from its category. A project can have several block tags, including blocks belonging to different layers. Blocks from categories with no exact homepage equivalent remain unassigned rather than being mislabeled.

## Current scope

This branch builds the hubs and shared filtering using existing content. Further vendor expansion, independent article detail URLs for industry updates, and scheduled content collection are subsequent editorial work. No publishing automation is enabled.

## Project logos and categories

The ecosystem retains the original categories and adds Agent Memory, Agent Sandbox and Agent Observability. DOSI belongs to Semantic Layer. Each project card uses a local PNG in `public/images/projects/<slug>.png`; source URLs are recorded in `sources.json`. Replace icons with official brand assets when updating entries. New projects require a logo and Chinese description as well as category metadata. Logo assets are not fetched from third-party services at page-view time.

## December 3 directory expansion

`lib/ecosystem-additions.ts` contains 30 curated additions: 11 selected from the supplied a16z market map and 19 additional projects from the supplied Stack table. Existing projects (including dbt / dbt Semantic Layer, Airbyte, Flink, Mem0, Cube, E2B and Modal) are not duplicated. `content/ecosystem-sources.json` records each new project's official reference, discovery source and review date. The source article was published March 10, 2026; product descriptions were checked December 3, 2026. Do not present the map as an endorsement or a complete market list.

The original categories remain intact. Data Platforms, Vector Databases, Agent Frameworks and Tool Integrations fill gaps without replacing the homepage's three layers or 26 blocks. Generic frameworks and tool connectors are assigned to Agent Infra; vector databases to Modern Data Stack. When a project has no exact corresponding homepage block, leave its block list empty rather than labeling it as memory or a sandbox. This directory's categories are editorial mappings, not the a16z category scheme.

The supplied table is a discovery list, not a licensing reference. Do not infer a project's license, free pricing, MCP support or CLI support from its placement in that table. Named protocols (MCP, A2A, AG-UI) are standards rather than individual vendor entries. Models and routing, extra BI tools and the remaining companies in the market map can be researched in a later batch. Store checked brand assets locally and record substitutions: pgvector uses the PostgreSQL parent-project mark.

## Stack views and complete localized project pages

The Stack navigation offers `/stack` (designer category cards) and `/agentic-data-tools` (individual project cards). Both have Chinese counterparts and share the designer's contiguous bordered grids, typography and hover treatment. Project cards use a stretched native detail link; category and Stack-tag links remain separate interactive targets. Learning resources remain under `/resources`; event resources have no separate navigation item.

`components/resources/ProjectDetail.tsx` renders both languages. `content/zh/project-details.json` contains localized technical features and reference titles/descriptions, with parity checked against the source project data. Chinese pages must never redirect readers to the English page for missing content. Source URLs and code identifiers remain unchanged. New detail content needs a Chinese translation; common reference labels for curated vendor additions are localized in `lib/project-details.ts`.

Gravitino examples distinguish binary installation prerequisites, `gravitino.sh` server startup and `gcli.sh` metadata management. They cite the 1.1.0 official guides; these are documentation-checked examples, not an installed or runtime-tested Gravitino instance. Prose setup instructions are not executable commands. A CLI or client installation must not be described as starting its server.

Project detail layout must preserve the published designer structure: hero with integration badges, a `tool-layout` grid with `tool-main` and sticky `tool-aside`, overview/features/reference sections, and sidebar cards for links, MCP, CLI, Skills and Playground as applicable. Both languages use this structure; localization is not a reason to simplify or remove the sidebar. Regression checks cover every project in both languages, including the published Cube section layout.

## Researched detail enrichment

`content/project-enrichment.json` adds bilingual overviews, technical features and integration notes for the 38 additions beyond the original 32 projects. It is merged by slug without rewriting the original entries. `content/zh/project-details.json` keeps feature and reference translations in the same order. Both languages retain the Cube layout and all applicable sidebar sections; unverified integrations are described explicitly rather than given a supported badge.

`content/project-research-sources.json` records official documentation URLs and review dates. MCP roles distinguish servers, consuming clients and gateways. Documentation MCP and product-data MCP are not interchangeable; neither are Zep and Graphiti. Archived repositories must be labeled. Skill-runtime support must be distinguished from a published development skill pack. CLI installation examples install a client/development tool, not a running service. These integrations are documentation-checked, not runtime-tested. Do not imply a missing verified source proves an integration does not exist.

The tool directory is named “Agentic Data Stack Tools” / “Agentic Data Stack 工具目录” and uses `/agentic-data-tools` with a `/zh` counterpart. Canonical, hreflang, Open Graph, sitemap, homepage destinations and filters all use the new URLs. Legacy `/ecosystem` pages are noindex aliases that redirect while preserving search parameters and fragments. Static hosting uses a client redirect with a fallback link; no server-side 301 is claimed.

Insights and Resources now expose topic filters from the union of actual content frontmatter tags and assigned Stack blocks. `lib/content-topics.ts` normalizes stable tag IDs and translates shared labels. Only topics used by visible entries appear in their topic nav and selector. `tag` combines with content `type`, search and legacy `layer`/`block` parameters; card topic chips link to the same filter. The tool directory continues to use project categories and Stack blocks. Do not replace topic tags with the three broad architecture layers.

## Biweekly industry digest

The November 2026 digests are blog posts with `contentType: industry` and `series: biweekly-digest`, with complete Chinese translations at the same slugs under `content/zh/blog`. Translations may use `.md` or `.mdx`; MDX retains source figures, captions and accessible full-size image links. `coverageStart` and `coverageEnd` describe the reporting window; `date` is the article publication date, not the vendor release date or coverage end. Both languages appear in Insights, the homepage, newsletter previews and sitemap; the Chinese RSS feed links to the translations. Posts without a translation still use honest English fallback links. Each digest explains the editorial scope and offers a Buttondown signup with explicit consent and the matching language. Adding posts does not itself send an email or configure a publishing schedule.

The designer export preserves JSON-LD from both document head and body, including article series and temporal coverage, as well as Open Graph article publication metadata.

Digest articles use MDX for semantic `figure` / `figcaption` markup. Seven original publisher figures are hosted under `public/images/blog/biweekly-digest`; `content/digest-image-sources.json` records their original page, asset URL, credit, retrieval date, checksum and article association. Keep captions and source links visible. Preserve original images and aspect ratios, supply descriptive alt text and intrinsic dimensions, and make dense figures openable at full size. Contextual links use specific official documentation and relevant existing tool/category pages rather than linking every repeated keyword.
