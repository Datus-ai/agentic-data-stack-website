# DataHub and OpenMetadata catalog additions

Reviewed on December 10, 2026. These entries extend the existing Data Catalog category and selection guide; their canonical profiles remain under `/resources/catalog-service/` in both languages. OpenMetadata also appears in the Ontology category without a duplicate profile URL.

## Product and capability boundaries

- **DataHub:** Apache-2.0 Core plus commercial DataHub Cloud. The official self-hosted MCP server can serve Core, while Cloud provides managed access. Context Platform custom scoped MCP servers are private beta. Catalog context does not automatically grant execution permissions in source systems.
- **OpenMetadata:** Apache-2.0 core, separately licensed ingestion/CLI package under the source-available Collate Community License, and the separate commercial Collate managed platform. The versioned ontology documentation describes ontology entities and marks the RDF knowledge graph and Ontology Explorer Beta. RDF projection is disabled by default and required for graph-wide MCP tools. Collate Ontology Studio is a commercial addition.
- Neither entry infers an Agent Skills package from an SDK, MCP interface or vendor plugin.
- Startup examples distinguish local evaluation services from client installation. The DataHub Docker quickstart follows the CLI guide. OpenMetadata uses the published 2.1.1 Compose asset; its documented SDK range is `openmetadata-ingestion~=2.1.0.0`. The `metadata` entry point and help parser were checked in that release's Python source.
- The ontology audit now preserves individual review dates. It also carries forward the existing NVIDIA Auto Ontology profile's December 9 evidence into the audit registry, which previously omitted that tool. No new NVIDIA capability claim is introduced.

## Sources and maintenance

First-party sources are recorded in `content/project-research-sources.json`; bilingual features and references live in `lib/catalog-additions.ts` and `content/zh/project-details.json`. Product classification evidence lives in `content/tool-offerings.json`. Official SVG sources are recorded in `docs/ASSET-SOURCES.md`.

Each profile uses the existing designer layout, localized metadata, social image, integration notes, examples, reference links and catalog-guide link. Existing directory, category, comparison selector and sitemap generation include the entries automatically. No additional static comparison pairs are created.

## Validation

Validate a fresh production export with the designer integration and link audit, existing profile/discovery/offering/sharing/catalog/comparison checks, then inspect English and Chinese desktop/mobile profiles, directory filters and no-JavaScript content. Source commands were reviewed but the vendor services, model endpoints and full ingestion runtimes were not started.
