# Streamkap directory review — 2026-12-10

## Scope and classification

- Add one canonical bilingual profile at `/resources/etl-elt-tools/streamkap` and `/zh/resources/etl-elt-tools/streamkap`.
- Primary category: ETL/ELT. Secondary: Data Agents, explicitly scoped to **Streaming Agents (Beta)**.
- Stack blocks: ETL Tools, Streaming Engine and Data Analytic Agents (record classification, enrichment and summarization).
- Do not infer Ontology, standalone Agent Memory, Sandbox or general agent-observability membership from connector schemas, optional vector context, script tools or internal traces.
- Use the existing designer profile, directory, category and social-preview components. No new framework or category introduced.

## Reviewed boundaries

1. The commercial platform includes a free service plan. BYOC is a managed customer-cloud data plane with a Streamkap-hosted control plane, not a downloadable open-source platform.
2. The published `@streamkap/tools` **0.11.0** archive declares **Elastic-2.0**. Its `package/LICENSE` confirms hosted-service restrictions. This tooling license does not make the complete platform open source.
3. The package `engines.node` requires **>=22.12.0**, although the CLI documentation says Node 20+. Use the stricter published package requirement and pin the reviewed installation example.
4. `streamkap` is the CLI executable; `streamkap-tools` / `tools` start the MCP entry point. Installing or listing pipelines does not launch a Streamkap, Kafka or Flink service. Package `exports` intentionally prevents importing the self-starting server as a library.
5. Operational MCP at `mcp.streamkap.com/mcp` uses account authentication. OAuth has a curated tool set that blocks deletion and connector resets; API credentials / Project Keys differ. Project Key MCP tool scoping is server-enforced. Do not claim these MCP filters also restrict the REST API or CLI: underlying API role permissions must be configured independently.
6. Documentation MCP at `docs.streamkap.com/mcp` is separate, credential-free and read-only. Operational MCP calls the platform API, not Kafka or Schema Registry directly.
7. Streaming Agents is explicitly **Beta**. It consumes one topic and may use an LLM/tool loop, optional output validation and a dead-letter topic. It is not the same as an external assistant managing pipelines.
8. Beta preview performs real model/MCP/HTTP calls; memory and Script tools are omitted until deployment. It is not a free or side-effect-free simulation. Output schema currently supports scalar fields, not nested objects/arrays.
9. CLI piping changes output to JSON and destructive commands skip interactive confirmations. The profile provides read-only commands and explains credential scope.
10. Schema propagation is destination-dependent. It does not automatically backfill historical values for new columns. No universal exactly-once, latency, cost or compliance guarantee is adopted from marketing.
11. MCP workflow prompts are not Agent Skills. No verified `SKILL.md` package is listed.

## Evidence

The profile and `content/project-research-sources.json` contain the first-party documentation references. Package archive examined: `https://registry.npmjs.org/@streamkap/tools/-/tools-0.11.0.tgz`; npm integrity `sha512-0AMDnWgEjtfN0qh7EmESAIFm2jG7jpswu0LCRjojzbOVSPo+gi+KXS1knNhPO6kh7pERoqeucPjZJwVPTvnjFg==`.

Inspected archive entries include `package/package.json`, `package/LICENSE`, `package/dist/cli/index.js`, and `package/dist/cli/commands/pipelines.js` (registered `list` command). The package metadata supplies the executable names and Node requirement. Logo is an unchanged official homepage icon; attribution is recorded in `docs/ASSET-SOURCES.md`.

## Validation scope

Validate the website build, both language variants, canonical links, directory/category membership, commercial classification, social cards and responsive layout. This review does **not** execute vendor binaries, authenticate an account, deploy the platform, call a model, or exercise a live pipeline. Those require a separate runtime evaluation; website tests are not evidence of vendor runtime behavior.

### Completed website checks

- Production Next.js webpack export and designer integration passed.
- 16,857 internal links checked; no broken links.
- 47 existing Node checks and six Python comparison checks passed.
- 150 tool social images passed freshness verification; new English/Chinese cards inspected.
- Both languages checked at 1440 px and 390 px, including commercial-only filters, canonical secondary-category links, explicit Beta scope, working anchors, no overflow and no browser page errors. Static content also checked with JavaScript disabled.
- Targeted lint and whitespace checks passed.
