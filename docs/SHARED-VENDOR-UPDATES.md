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

- Set `date` to the development's documented announcement/publication date, not the digest's website publication date. When that date is genuinely unknown, omit it. The UI then explicitly labels the digest inclusion date; it does not invent a release date.
- Choose an accurate `kind`: `product-announcement`, `product-release`, `product-update`, `framework-update`, `platform-announcement`, `research`, `demonstration`, `open-source-update` or `architecture`. A demonstration or architectural account should retain that distinction.
- Organizations identify the vendor, foundation or open-source project. They are not automatic tool-page matches. `projectIds` explicitly names existing `category-slug/tool-slug` pairs. Unknown IDs fail validation. Use an empty array when the subject has no corresponding tool page.
- For example, a Deep Agents update does not automatically become a LangGraph or LangSmith update. Collate-specific capabilities do not become OpenMetadata capabilities. Associate only the product actually covered.
- Use existing Stack block IDs. Keep the primary source a public HTTPS URL, and retain additional evidence in the body.
- Reference an update once in its primary digest. A later mention can link to the existing update anchor. A genuinely new development receives a new ID, preventing old announcements from appearing repeatedly as fresh news.

## Tool-page behavior

Only explicitly associated updates referenced by a published, non-future digest are eligible. Draft or future-dated records are excluded. Chinese tool pages also require the update's actual reference in the Chinese digest. Both language versions validate duplicate references, primary-digest ownership and draft status. Entries are ordered by announcement date, falling back to a clearly labeled inclusion date, with a stable ID tie-breaker. The default limit is three.

Each entry shows its date/type, title, summary, source and digest coverage. The digest link lands on that update's stable section anchor. The panel follows the technical features and reference resources, and is omitted when no eligible updates exist. The tool's page navigation includes a Latest updates link only when the panel is present. The original technical details, references and Continue learning panel remain intact.

The November backfill has ten records. Exact current tool associations are Snowflake, Databricks and LangSmith; the other announcements remain available in the digests without being attached to neighboring tools.
