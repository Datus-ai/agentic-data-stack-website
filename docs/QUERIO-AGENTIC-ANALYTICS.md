# Querio directory review — 2026-12-10

## Scope

Add one complete English/Chinese profile at `/resources/data-agents/querio` and `/zh/resources/data-agents/querio`. Secondary category: BI & Analytics Tools, retaining the Data Agents canonical URL. Stack blocks: Data Analytic Agents, BI and Context Building Tools. Use the existing designer cards, profile layout, sidebar, sharing and newsletter entry points.

## Capability and product boundaries

- Querio is a commercial analytics platform with free and paid plans. The public CLI installer/release repository is not the complete platform source and has no detected license. Do not infer an open-source platform from a public client, a free plan or the workspace template.
- Analysis uses inspectable SQL/Python notebooks. Boards present selected notebook results; live filters require a runtime and the reader's datasource access. Public links/iframes show saved results, not live database interaction.
- Shared datasource catalogs, joins, knowledge and workspace rules guide analysis. Catalog visibility and relationship descriptions are not database access restrictions or constraints. They do not independently establish a dedicated metric layer or ontology product.
- Workspace `memory/MEMORY.md` stores durable instructions. This does not establish a standalone Agent Memory service. Hosted notebook execution is not a separately offered agent sandbox.
- The authenticated MCP endpoint is `https://app.querio.ai/mcp`. It uses the connected account's access. Discover its actual tools and parameter schemas; not all CLI/API operations are MCP tools. Its two bundled authoring resources are distinct from documentation search and from template Skills.
- Three real template Skills were inspected: `apply-data-rules`, `compare-periods`, `validate-answer`. Each has an actual `SKILL.md` with matching metadata and a first-party link. Templates guide reasoning; loading one does not execute an analysis or prove its answer.
- GitHub and Bitbucket context workflows are documented. Importing committed bytes, opening a provider PR, merging it, syncing CI and publishing workspace files have separate effects. A working-copy ID is not a Git branch; an open PR is not a merged publication.
- Notebook source, stored output, live variables, session readiness and accepted runs are different states. Saved output may be stale. Keep result checks and save outcomes separate from HTTP success or a ready environment.
- Roles and database credentials govern access through the app, CLI and MCP. Sharing a board does not assign datasource credentials. No blanket read-only or permission-bypass claim is made.

## CLI review

Official public release: **v0.0.4**, published November 24, 2026, non-prerelease; macOS/Linux, AMD64/ARM64. The installer downloads a selected version, verifies SHA-256, checks the binary version and installs to `~/.local/bin` by default (or `QUERIO_INSTALL_DIR`). It can replace an existing regular-file installation. The example pins v0.0.4; readers need curl and sha256sum or shasum.

Current CLI reference is newer than the quickstart: `init` copies a workspace template, while `workspace create` and `workspace link` are separate. The older quickstart's `init --name` / `workspace use` examples are not reproduced. Listed examples only install, show help/bundled guidance, sign in and list accessible workspaces. No example creates a notebook or compute environment. Client installation is not server startup. The current reference can evolve beyond an installed release; check that client's help.

Evidence includes the official CLI repository README, `install.sh`, latest release metadata, current Markdown CLI reference and the three official template Skills. First-party URLs and the template revision are recorded in `content/project-research-sources.json`. Official logo attribution is in `docs/ASSET-SOURCES.md`.

## Registry consistency

The existing Data Agents capability-review register is extended with a dated Querio record and BI evidence, retaining the earlier records and original review date. Its membership total becomes 17. The existing test's expected total changes accordingly; exhaustive canonical coverage, unique identities, scope/source verification and rendered category checks remain in force.

## Validation boundary

Website build, links, bilingual content, offering labels, category/filter behavior, social cards and responsive layout are checked separately from vendor functionality. No Querio executable, browser login, warehouse query, model call, live notebook or compute environment is run in this review. Source inspection is not a claim of runtime compatibility or independent product benchmarking.

### Completed website checks

- Production Next.js webpack export and designer integration passed.
- 16,859 internal links checked; no broken links.
- 47 existing Node checks and six Python comparison checks passed.
- 150 social cards passed freshness verification; English card and Chinese mobile page inspected.
- Both languages checked at 1440 px and 390 px: commercial-only classification, category/layer filters, canonical secondary links, three real Skills, working anchors, no horizontal overflow or page errors. Static content remains available with JavaScript disabled.
- Targeted lint and whitespace checks passed.
