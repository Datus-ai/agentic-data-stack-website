# Agentic Data Stack Website

Before UI work, read [AGENTS.md](AGENTS.md) and the current [website design standards](docs/DESIGN-STANDARDS.md). They describe the production designer baseline; historical prototype styling is not the reference for new pages.

Community-driven content platform exploring how modern data stacks evolve to serve AI agents. Targeting data engineers and data team leaders.

**Live site**: https://agenticdatastack.org

## Tech Stack

- **Framework**: Next.js 16.1.6 (static export, `output: "export"`)
- **Language**: TypeScript 5, React 19
- **Styling**: Tailwind CSS 4, `@tailwindcss/typography` for prose
- **Content**: Markdown/MDX files in `content/`, parsed with `gray-matter` + `next-mdx-remote`
- **Code highlighting**: `rehype-pretty-code` + `shiki` (theme: `github-dark-dimmed`)
- **Hosting**: Static files (GitHub Pages via CNAME), no server runtime
- **Newsletter backend**: Cloudflare Worker → Buttondown API (key server-side only)

## Build & Dev

```bash
npm run dev          # dev server
npm run build        # static export to out/
npx serve out        # preview static build locally (no `next start` — static export)
```

## Architecture

```
app/                    Next.js App Router pages
  blog/                 Blog listing + [slug] post pages
  newsletter/           Newsletter archive + [slug] issue pages
  resources/            Resource hub + [category] + [category]/[slug]
components/             React components
  blog/                 BlogCard, TableOfContents
  newsletter/           NewsletterCard, SubscribeForm
  resources/            CategoryCard, ToolCard, ToolInfoPanel, AgentBadges, etc.
content/                Markdown/MDX content (source of truth)
  blog/                 Blog posts (.md/.mdx, one file per post)
  newsletter/           Newsletter issues (.md, named by date: 2026-03-14.md)
  resources/            Tool docs organized by category (_index.mdx + tool.mdx per folder)
lib/                    Content loading & utilities
  blog.ts               getAllBlogPosts, getBlogPostBySlug, etc.
  newsletter.ts         getAllNewsletterIssues, getNewsletterBySlug, etc.
  resources.ts          getResourceBySlug, getResourcesByCategory, etc.
  categories.ts         Hardcoded tool registry (name, MCP/CLI support, agent skills)
  mdx.ts                Shared MDX compilation with remark/rehype plugins
  reading-time.ts       Word count based reading time
api/
  subscribe-worker.ts   Cloudflare Worker proxy for Buttondown subscribe API
```

## Three Content Pillars

### 1. Blog (`/blog`, `/blog/[slug]`)
- Deep-dive articles on agentic data architecture
- Content in `content/blog/` — one `.md` or `.mdx` file per post
- Frontmatter: `title`, `description`, `date`, `author`, `keywords`, `tags`, `image`, `draft`
- `.md` files use `format: "md"` in MDXRemote to avoid JSX parsing issues with `<` characters

### 2. Newsletter (`/newsletter`, `/newsletter/[slug]`)
- Curated weekly digest of data infrastructure news
- Content in `content/newsletter/` — files named by date (e.g., `2026-03-14.md`)
- Frontmatter: `title`, `description`, `date`, `issue` (number), `tags`, `draft`
- Body structured in sections: Top Stories, Tools & Releases, Community, Worth Reading
- Crawler integration: crawler writes `draft: true` files, human curates then sets `draft: false`
- Subscription via Cloudflare Worker → Buttondown API. Env: `NEXT_PUBLIC_SUBSCRIBE_API_URL`

### 3. Resources (`/resources`, `/resources/[category]`, `/resources/[category]/[slug]`)
- Living wiki of agentic data stack tooling — 9 categories, 30+ tools
- Tool metadata in `lib/categories.ts` (structured data: MCP support, CLI support, agent skills)
- Tool documentation in `content/resources/[category]/[tool].mdx`
- Category overviews in `content/resources/[category]/_index.mdx`

## Agent Skills vs MCP — Important Distinction

**Agent Skills** and **MCP servers** are independent concepts. Do NOT conflate them.

- **MCP** (`mcpSupport`, `mcpServerUrl`): Model Context Protocol servers that let AI agents call tool APIs. Stored as boolean + URL on `ToolInfo`.
- **Agent Skills** (`agentSkills`): Packages of instructions/knowledge following the [agentskills.io](https://agentskills.io) open standard (SKILL.md files). They extend AI coding agents with domain expertise. A skill may use MCP, CLI, or pure text internally.

`agentSkills` is typed as `AgentSkill[]` (not `string[]`):
```ts
interface AgentSkill {
  name: string;   // Skill name, e.g. "using-dbt-for-analytics-engineering"
  url: string;    // Real URL to the skill (GitHub repo/directory, skills.rest, etc.)
}
```

**Every skill must have a real, verifiable external link.** Do not invent fake skill names. If a tool has no real agentskills.io-spec skills, set `agentSkills: []`. As of March 2026, only 4 tools have verified skills:
- **dbt**: 8 skills from `github.com/dbt-labs/dbt-agent-skills`
- **dbt Semantic Layer**: 2 skills (subset of dbt's)
- **Apache Spark**: 1 skill (`spark-optimization`)
- **Apache Polaris**: 1 skill from `skills.rest/skill/polaris-catalog`
- **Neo4j**: 10 skills from `github.com/neo4j-contrib/neo4j-skills` (Oct 2026)
- **NebulaGraph**: 1 community skill from `github.com/knqiufan/NebulaGraph-Skill` (Oct 2026)

Sources for finding real skills: `github.com/dbt-labs/dbt-agent-skills`, `github.com/astronomer/agents/skills/`, `github.com/ClickHouse/agent-skills`, `skills.rest`, `github.com/kodustech/awesome-agent-skills`.

## Key Patterns

- **Content loading**: `lib/*.ts` files read from `content/` using `fs` + `gray-matter`. Follow `lib/resources.ts` pattern for new content types.
- **Static generation**: All pages use `generateStaticParams()` for static export. No runtime server.
- **SEO**: Each page has `generateMetadata()`. Structured data (JSON-LD) for blog posts (`BlogPosting`) and tools (`SoftwareApplication`). Global OG/Twitter metadata in `app/layout.tsx`.
- **Visual design**: Use the supplied designer theme and shared ink/paper/signal/tint tokens in `scripts/designer-theme/assets/site.css`, with the integrated overrides documented in [the design standards](docs/DESIGN-STANDARDS.md). Validate the final designer export.
- **Markdown format detection**: Blog/newsletter track file extension (`.md` vs `.mdx`) via `format` field. Pass to `MDXRemote` options to avoid JSX parsing errors in plain markdown.

## Adding Content

**New blog post**: Create `content/blog/my-post.md` with frontmatter, set `draft: true`, rebuild. When ready to publish, set `draft: false`.

**Blog draft/publish workflow**:
- Posts with `draft: true` are filtered out of listing pages and RSS but can be previewed via direct URL during `npm run dev`
- Frontmatter `image` field (e.g. `image: "/images/my-post.png"`) is used for OG/Twitter social cards; place images in `public/images/`
- To publish: set `draft: false` in frontmatter, rebuild and deploy
- A long article can be split into multiple drafts (e.g. main article + FAQ companion) linked via relative blog URLs

**New newsletter issue**: Create `content/newsletter/YYYY-MM-DD.md` with frontmatter (`issue: N`, `draft: false`), rebuild.

**New resource tool**: Add to `lib/categories.ts` tools array, optionally create `content/resources/[category]/[tool].mdx`, rebuild.

## Environment Variables

```
NEXT_PUBLIC_SUBSCRIBE_API_URL    # Cloudflare Worker URL for newsletter subscribe
```

Buttondown API key is stored as a Cloudflare Worker secret (`BUTTONDOWN_API_KEY`), never exposed to the client.
