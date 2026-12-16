# December 16, 2026 tool additions

The owner approved this discovery batch for the bilingual directory. Each profile reuses the existing tool template and includes eight technical features, primary references, integration notes, a licensing record and localized share images.

| Profile | Canonical category | Availability and licensing |
| --- | --- | --- |
| Aiven Context | Catalog service | Early availability; commercial managed service |
| Posit MCP Console | Agent Sandbox | Development preview; MIT; formerly mcp-repl |
| Grafana Cloud Agent Observability | Agent Observability | Commercial Cloud product; its human-review feature is Public Preview |
| Gedo Memory | Agent Memory | Initial v0.1.0; engine/kernel AGPL-3.0-only with commercial licensing; .gmp specification Apache-2.0 |

Source evidence is recorded in `content/project-research-sources.json`, with localized feature and reference copy in `content/zh/project-details.json`. Publisher icon provenance is in `docs/ASSET-SOURCES.md`. No ontology capability was established for these entries, so none is listed under Ontology.

## Core positioning review

- Aiven Context is a feature within Aiven, covering supported Aiven-managed services. Its primary category is Catalog service; using MCP does not make it a general-purpose protocol platform or a separate database.
- Posit MCP Console is an independently distributed interactive data workbench for agents. Persistent execution and OS-level sandboxing place it in the current Agent Sandbox category, with its narrower analytical-workbench scope stated in the card and hero. It does not require a Posit commercial parent product.
- Grafana Cloud Agent Observability is a capability within Grafana Cloud for tracing and evaluating agent applications. The entry covers that capability rather than all of Grafana or its auxiliary gcx CLI.
- Gedo Memory is the independently deployable memory engine extracted from Gedo. The entry covers the published engine, rather than the full hosted personal-AI application. Its kernel alone does not justify runtime, model-routing or identity categories.

Integration boundaries are explicit: Aiven Context and MCP Console expose documented MCP tools; Grafana's shared `gcx` client does not make the managed product open source; Gedo's initial standalone release provides REST rather than an MCP endpoint. MCP Console recordings preserve analysis output rather than live state across restarts. Gedo's hosted application is outside the standalone release.

## Validation

- Production build completed; 18,557 internal links checked with none broken.
- All 18 profile reference URLs returned HTTP 200.
- 25 targeted tests passed, including content completeness, licensing, integrations and exported pages.
- Browser checks passed for eight bilingual profiles at 1440, 768, 390 and 360 pixels (32 cases), plus eight directory cases. No horizontal overflow or page errors were observed.
- Actual Source Han Sans SC rendering was verified for Chinese hero copy; all 1,121 CJK characters in 329 exported HTML files are covered by the existing subset.
- Directory cards navigate to the correct profile; Gedo appears in both commercial and open-source filters.
- Newsletter field language and explicit consent were checked locally with submission cancelled; no provider subscription or analytics write was made.
- All 166 localized share cards validate, including the eight new images; existing image bytes were preserved.
- Hosted accounts, model integrations and the published startup examples were not executed. Commands and integration claims were reviewed against the linked primary documentation.
