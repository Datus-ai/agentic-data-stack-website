# Shared vendor and project updates

A dated update is stored once, with English and Chinese content. A digest renders the record's full text; an explicitly associated tool page renders its title and summary. The digest keeps its introduction, Stack section headings and closing analysis.

## Publish an update

1. Create `content/updates/<id>.mdx` and `content/zh/updates/<id>.mdx`. Use the same stable, lowercase ID for both. The November migration uses announcement date, organization and subject, such as `2026-11-24-langsmith-agent-lake`.
2. Fill in English metadata and both localized titles, summaries and complete bodies. Retain original sources, figure attribution and internal links in the relevant language. Keep a record as `draft: true` while preparing it.
3. Add `<DigestUpdate id="2026-11-24-langsmith-agent-lake" />` under the appropriate Stack heading in both versions of its primary digest. The English record's `digestSlug` identifies that digest. Mark the update and digest ready together.
4. Run `npm run build` and `node --test scripts/tests/shared-vendor-updates.test.cjs scripts/tests/digest.test.cjs`. Open both language versions, follow the tool-to-digest anchors and inspect the original-source links before requesting review.

Example English frontmatter, followed by the full MDX body:

```yaml
---
title: "A precise description of the development"
summary: "A short description suitable for the tool's update list."
date: "2026-11-24"
kind: "architecture"
organizations: [{id: "langchain", name: "LangChain"}]
projectIds: ["agent-observability/langsmith"]
stackBlocks: ["agent-observability"]
sourceUrl: "https://www.langchain.com/blog/the-agent-lake"
digestSlug: "data-agent-workflows-mcp-observability-digest-november-2026-part-2"
draft: true
---
```

Chinese frontmatter supplies `title` and `summary`; the remaining canonical metadata comes from the English record. Its full body follows the frontmatter. Both languages are required. `legacyAnchor` is optional and used on migrated records to preserve existing heading links; new links use the stable `#update-<id>` section anchor in both languages.

## Editorial rules

- Keep announcement headlines as plain text. Attach official announcement links to informative product or capability phrases inside the body, rather than linking the headline or appending a generic source-link paragraph. Figure captions retain the product credit; full-size figure links open the local original.
- Set `date` to the development's documented announcement/publication date, not the digest's website publication date. When that date is genuinely unknown, omit it. The UI then explicitly labels the digest inclusion date; it does not invent a release date.
- Choose an accurate `kind`: `product-announcement`, `product-release`, `product-update`, `framework-update`, `platform-announcement`, `research`, `demonstration`, `open-source-update` or `architecture`. A demonstration or architectural account should retain that distinction.
- Organizations identify the vendor, foundation or open-source project. They are not automatic tool-page matches. `projectIds` explicitly names existing `category-slug/tool-slug` pairs. Unknown IDs fail validation. Use an empty array when the subject has no corresponding tool page.
- For example, a Deep Agents update does not automatically become a LangGraph or LangSmith update. Collate-specific capabilities do not become OpenMetadata capabilities. Associate only the product actually covered.
- Use existing Stack block IDs. Keep the primary source a public HTTPS URL, and retain additional evidence in the body.
- Reference an update once in its primary digest. A later mention can link to the existing update anchor. A genuinely new development receives a new ID, preventing old announcements from appearing repeatedly as fresh news.

## Project capabilities and update topics

A project has one canonical entry in `Category.components`, which defines its existing detail URL. Optional `categorySlugs` adds secondary capability categories without copying the project or creating extra detail pages. `getCategoryProjects(category)` composes a category's members and returns each project's canonical owning category for links; `projectCategorySlugs(category, component)` supplies all directory filters and capability labels. Optional bilingual `categoryDescriptions` explains the capability within a secondary category.

A project may be listed under Ontology before GA if its concrete capability is documented. Keep canonical profiles unchanged and mark maturity for the specific ontology feature, rather than the whole platform. Snowflake Business Ontology remains Private Preview; Gravitino ontology remains in development; both are included with explicit non-GA labels.

The December 7 review screens all 70 existing projects; 20 documented capabilities are included. `ontologyEvidence.status` is mandatory and shown on directory cards, category cards and profile heroes using shared localized labels. GA requires feature-specific evidence. Released experimental, preview, early-access, development and unconfirmed statuses are allowed when clearly labeled; validation rejects missing/unknown maturity and missing public evidence URLs, not non-GA status. Four capabilities retain follow-up gates in `docs/ONTOLOGY-WATCHLIST.md` while remaining listed. `ontologyEvidence.release` records published artifacts where available but is not an eligibility gate.

An update's `stackBlocks` describe that development rather than every capability of its vendor. The Snowflake Business Ontology, Databricks Genie Ontology and Collate Ontology Studio records include `ontology`; they retain their original canonical `projectIds`. Their tool-page labels link to the matching Insights topic. Do not inherit warehouse, catalog or other platform topics into an unrelated announcement.

## Tool-page behavior

Only explicitly associated updates referenced by a published, non-future digest are eligible. Draft or future-dated records are excluded. Chinese tool pages also require the update's actual reference in the Chinese digest. Both language versions validate duplicate references, primary-digest ownership and draft status. Entries are ordered by announcement date, falling back to a clearly labeled inclusion date, with a stable ID tie-breaker. The default limit is three.

Each entry shows its date/type, title, summary, source and digest coverage. The digest link lands on that update's stable section anchor. The panel follows the technical features and reference resources, and is omitted when no eligible updates exist. The tool's page navigation includes a Latest updates link only when the panel is present. The original technical details, references and Continue learning panel remain intact.

The November backfill has ten records. Exact current tool associations are Snowflake, Databricks and LangSmith; the other announcements remain available in the digests without being attached to neighboring tools.

## Tool RSS

Publishing an eligible record also updates its explicitly associated tools’ localized RSS feeds on the next build. No additional feed field is required. Draft, future and Chinese-edition checks match the profile updates section; the feed includes at most 50 selected records. See [Tool update RSS](TOOL-UPDATE-RSS.md).
