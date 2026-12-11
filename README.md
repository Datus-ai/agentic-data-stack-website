# Agentic Data Stack

[Website](https://agenticdatastack.org/) · [中文介绍](README.zh-CN.md) · [Biweekly newsletter](https://agenticdatastack.org/newsletter)

An open, vendor-neutral, practice-driven community exploring Data Agents and the next generation of data infrastructure.

The Agentic Data Stack is a data technology stack designed and evolved for AI agents, enabling them to understand data and business context and carry out discovery, development, analysis, and operations under governed, verifiable conditions. We connect developers, data engineers, architects, researchers, enterprise teams, and open-source communities to exchange architectures, production lessons, and open questions.

## Start here

| If you want to… | Explore |
| --- | --- |
| Understand the architecture | [The Stack, by category](https://agenticdatastack.org/stack) |
| Find a tool for your workflow | [Agentic Data Stack tools directory](https://agenticdatastack.org/agentic-data-tools) — filter by capability, layer, or Stack block |
| Try a concrete example | [Interactive semantic layer example](https://agenticdatastack.org/semantic-layer-example) — inspect metric definitions, grain, and duplicate counting with fictional data |
| Read releases and practical insights | [Insights](https://agenticdatastack.org/insights) |
| Learn from community talks | [Learning resources](https://agenticdatastack.org/resources) and [events](https://agenticdatastack.org/events) |
| Receive the digest by email | [Preview and subscribe to the biweekly newsletter](https://agenticdatastack.org/newsletter) |

## Follow a workflow through the Stack

- **[Data Agents](https://agenticdatastack.org/agentic-data-tools?layer=data-agents):** planning and execution for data discovery, development, analysis, and operations; metadata, semantics, and business context that make those tasks understandable.
- **[Modern Data Stack](https://agenticdatastack.org/agentic-data-tools?layer=modern-data-stack):** storage, query, lake formats, and pipelines that agents use to work with data.
- **[Agent Infra](https://agenticdatastack.org/agentic-data-tools?layer=agent-infra):** orchestration, memory, sandboxes, tool access, and observability supporting agent workflows.

Governance, verification, and human collaboration run across all three. A tool can cover several capabilities; directory pages include sources and availability notes.

For a closer look, start with the guides to [semantic layers](https://agenticdatastack.org/resources/semantic-layer), [data catalogs](https://agenticdatastack.org/resources/catalog-service), or [agentic BI](https://agenticdatastack.org/resources/bi-tools), or browse [memory tools](https://agenticdatastack.org/resources/agent-memory).

## Contribute a tool or share a lesson

[Submit a tool to the directory](https://agenticdatastack.org/agentic-data-tools#submit-tool). The page offers a guided GitHub issue and a prompt you can give your agent to prepare a complete submission. You can also [open the tool-entry form directly](https://github.com/Datus-ai/agentic-data-stack-website/issues/new?template=tool-entry-en.yml).

Provide official sources, the capabilities relevant to data workflows, setup or access instructions, and any availability limits. Product updates are optional. Maintainers review submissions before preparing a website change. For the field-to-page mapping, see the [submission guide](docs/TOOL-SUBMISSIONS.md).

Have an architecture, production lesson, or difficult question to discuss? [Propose a community talk](https://agenticdatastack.org/cfp). For a correction to an existing page, [open an issue](https://github.com/Datus-ai/agentic-data-stack-website/issues) with the page URL and supporting source.

## Stay connected

[Newsletter](https://agenticdatastack.org/newsletter) · [Upcoming events on Luma](https://luma.com/AgenticDataStack) · [LinkedIn](https://www.linkedin.com/company/agentic-data-stack/)

Prefer a feed reader? Subscribe to [all English Insights](https://agenticdatastack.org/feed.xml), [Chinese Insights](https://agenticdatastack.org/zh/feed.xml), or [the English biweekly digest only](https://agenticdatastack.org/digest.xml). RSS and email are separate subscriptions.

## Work on the website

Before changing UI, read [the agent guide](AGENTS.md) and [website design standards](docs/DESIGN-STANDARDS.md).

This repository contains the community website. It uses Next.js with a static export and a supplied designer theme. You need Node.js and npm, plus Python 3.9 or later with its standard library.

```sh
npm ci
npm run dev
```

The designer preview opens at `http://localhost:8001`. The development command builds the site before serving it; rebuild after content changes to refresh this preview.

- `npm run build`: export the Next.js content, apply the designer theme, and audit internal links. The deployable output is `out/`.
- `npm run dev:prototype`: run the original Next.js development view on port 8002 for content and component work.
- Theme source: `scripts/designer-theme/`. Edit source files rather than `out/` or `.designer-source/`.
- [Content and taxonomy](docs/STACK-CONTENT.md) · [Tool submissions](docs/TOOL-SUBMISSIONS.md) · [RSS feeds](docs/rss.md) · [Designer integration notes](docs/DESIGN-MERGE-REVIEW.md)

Article sitemap dates use each language version's frontmatter: `date` is its publication date and optional `updated` is its latest substantive content update, both in `YYYY-MM-DD` format. Update `updated` when revising an article's main content, including referenced digest updates; cosmetic changes do not need a new date. Rebuilding does not refresh these dates. Pages without a reliable authored date omit `lastmod`; source-review dates and event dates are not publication timestamps.

Sponsored by [Datus.ai](https://datus.ai).
