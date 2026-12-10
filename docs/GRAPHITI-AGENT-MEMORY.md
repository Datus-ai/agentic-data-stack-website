# Graphiti Agent Memory profile

Reviewed December 10, 2026 against the official repository, released Python package source, documentation and release records.

## Scope

Graphiti is a framework for temporal context graphs. It belongs under Agent Memory because it supports contextual recall, and also under Ontology because it explicitly supports custom Pydantic entity/edge types and entity-pair mappings. It is not classified as a graph database or a commercial product merely because Zep uses it.

The directory has one canonical profile in each language under `/resources/agent-memory/graphiti`. The existing memory guide gives Zep and Graphiti separate rows and links to their own profiles. Long repository link text can wrap in the existing sidebar without widening the page. Zep also links to the framework profile.

## Boundaries verified

- Stable `graphiti-core==0.32.1` requires Python 3.10+. The local install and synthetic episode examples use that SDK version and parameter signatures.
- `1.0.0rc1`, published December 9, is a prerelease with breaking APIs. It requires Python 3.11+, mandatory group identifiers and a migration review. It is linked separately and is not substituted for the stable examples.
- Graph backends, inference and embedding providers are separately configured dependencies. No backend or model was started during this website change.
- MCP and REST servers are reference implementations. The official README states that they omit caller authentication, authorization and prompt-injection protection. Namespaces scope graph operations; applications must authorize namespace values.
- Custom entity/edge mappings do not constitute an allowlist-only relationship policy: an unmatched entity pair can keep an extracted predicate without a custom edge schema.
- No standalone application CLI or separate official distributable Agent Skills package was verified. The migration prompt is not treated as an Agent Skills package.
- The framework is Apache-2.0. Zep is a separate commercial platform; graph and model services have separate licenses/terms.
- The official Graphiti README uses the Zep brand mark. The profile uses that unchanged source asset, with provenance in `docs/ASSET-SOURCES.md`.

Sources are recorded in `content/project-research-sources.json`. The ontology registry preserves per-project review dates and carries forward the existing NVIDIA profile's recorded December 9 evidence, previously absent from the registry.

## Verification

Use a fresh production export, designer integration and link audit. Check bilingual profiles, directory and ontology placement, the memory-guide links, SDK examples, source links and social images at desktop and mobile widths. Website tests and source-level example checks do not imply that vendor services or model calls were executed.
