# Data Agents capability review

Reviewed: 2026-12-07. Scope: the seven canonical projects in `data-agents`, checked against official product documentation and public release material. This batch adds 18 secondary memberships; it does not introduce projects or change canonical profile URLs.

This is an internal editorial record. Classification rationale and exclusions are not rendered as article or directory copy. Existing ontology evidence and maturity badges are preserved. New memberships establish documented functionality, not a blanket GA assertion.

| Project | Added capabilities | Availability / limits |
| --- | --- | --- |
| DatusAI | Semantic layer; BI; ETL/ELT | Built-in semantic modeling, HTML report/dashboard and gen_job agents are present in published v0.4.6. Cross-database transfer requires compatible adapters. Live dashboards require the Datus web backend. |
| WrenAI | Semantic layer; BI; Agent memory | MDL semantic engine, current GenBI CLI dashboards and Markdown project memory. LanceDB indexing is optional; this is data-agent project memory, not a hosted vector database. |
| LangChain | Agent frameworks | create_agent and middleware; LangGraph supplies execution. No inheritance of separate LangSmith or Deep Agents capabilities. |
| CrewAI | Agent frameworks; Agent memory | Crews/Flows plus unified Memory API, also usable independently in scripts/notebooks. Replaces the stale feature description of separate short/long/entity memory APIs. |
| Basedash | BI; Semantic layer; Data platforms; ETL/ELT | Warehouse is a Basedash Cloud service powered by MotherDuck/DuckDB. Cloud-only ingestion is powered by Fivetran and writes to Basedash Warehouse, not arbitrary external warehouses. |
| Julius AI | BI | Visual/shareable analytical output and recurring report delivery; scheduling is an analytics feature, not a separate orchestrator. |
| TextQL | Semantic layer; BI; Agent sandbox; Agent memory | .tql semantic definitions, Streamlit Data Apps and public Sandcastle sessions. Agent loops can run outside the sandbox; an in-sandbox loop is not a packaged managed template. Memory is permission-scoped business context with reviewed Git writeback. |

## Sources and exclusions

### datusai

- **semantic-layer**: Author semantic datasets, relationships and metrics, then validate and query them through the DOSI engine. [Official source 1](https://docs.datus.ai/dev/subagent/semantic_modeling/), [Official source 2](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.6)
- **bi-tools**: Generate self-contained HTML reports or live HTML dashboards with query-backed filters through built-in subagents. [Official source 1](https://docs.datus.ai/dev/subagent/gen_visual_report/), [Official source 2](https://docs.datus.ai/dev/subagent/gen_visual_dashboard/), [Official source 3](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.6)
- **etl-elt-tools**: Use the built-in gen_job agent for SQL transformations and cross-database transfers, with adapter-dependent migration checks. [Official source 1](https://docs.datus.ai/dev/subagent/gen_job/), [Official source 2](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.6)
- Not added: **scheduler** — External Airflow adapters do not establish a native general scheduler.
- Not added: **agent-memory** — Internal MEMORY.md is not a standalone developer memory interface.
- Not added: **agent-frameworks** — Configurable data subagents do not establish a general-purpose agent framework.

### wrenai

- **semantic-layer**: Use MDL models, relationships, calculated fields and cubes to compile reusable measures and dimensions into SQL. [Official source 1](https://docs.getwren.ai/oss/reference/mdl)
- **bi-tools**: Build and publish browser dashboards with the GenBI CLI, semantic queries and interactive filters. [Official source 1](https://docs.getwren.ai/oss/guides/genbi)
- **agent-memory**: Store and recall reviewed SQL examples and business rules as project memory, with Markdown files and optional LanceDB retrieval. [Official source 1](https://docs.getwren.ai/oss/concepts/memory_system)
- Not added: **vector-databases** — Optional LanceDB retrieval is a backend integration, not a Wren vector database product.

### langchain

- **agent-frameworks**: Build agents with create_agent, configurable models, tools and middleware, with LangGraph providing the underlying execution runtime. [Official source 1](https://docs.langchain.com/oss/python/langchain/overview)
- Not added: **agent-memory** — Long-term stores belong to the separately documented LangGraph runtime; no separate LangChain memory service is claimed.
- Not added: **agent-observability** — LangSmith is a separate product, not inherited by this LangChain record.
- Not added: **agent-sandbox** — Deep Agents sandbox integrations are not inherited by this LangChain record.

### crewai

- **agent-frameworks**: Compose role-based Crews and event-driven Flows for multi-agent collaboration and controlled workflows. [Official source 1](https://docs.crewai.com/en/introduction)
- **agent-memory**: Use the unified Memory API independently or with Crews, with remember/recall operations and scoped memory views. [Official source 1](https://docs.crewai.com/en/concepts/memory)
- Not added: **agent-observability** — Hosted enterprise tracing is not treated as a standalone observability product in this framework record.
- Not added: **scheduler** — Task sequencing alone does not establish a general scheduling product.

### basedash

- **bi-tools**: Create shared, automatically refreshed dashboards with filters, tabs and embedded charts over connected data. [Official source 1](https://www.basedash.com/docs/features/dashboards)
- **semantic-layer**: Define SQL-backed Models with reusable measures, segments and relationships for dashboards and AI analysis. [Official source 1](https://www.basedash.com/features/models)
- **data-platforms**: Basedash Cloud provides a managed warehouse powered by MotherDuck and DuckDB, with provisioning, scaling and backups. [Official source 1](https://www.basedash.com/features/warehouse)
- **etl-elt-tools**: Basedash Cloud manages Fivetran-powered SaaS ingestion into its own warehouse; this service is unavailable in self-hosted deployments. [Official source 1](https://www.basedash.com/features/data-ingestion)
- Not added: **sql-engine** — MotherDuck/DuckDB supplies the underlying engine; Basedash is not listed as a new SQL engine.
- Not added: **agent-memory** — Reusing conversational context does not establish a developer-facing memory product.

### julius-ai

- **bi-tools**: Produce visual reports and shareable analysis artifacts, with Scheduled Runs delivering recurring analytical results. [Official source 1](https://julius.ai/product/scheduled-runs), [Official source 2](https://julius.ai/use-case/marketing)
- Not added: **scheduler** — Scheduled analytics is a BI feature, not a general-purpose workflow scheduler.
- Not added: **agent-sandbox** — Internal code execution does not establish a public sandbox service.
- Not added: **semantic-layer** — Contextual analysis is not evidence of a governed semantic modeling contract.

### textql

- **semantic-layer**: Define metrics, entities and join paths in Git-backed .tql business definitions that compile into governed SQL. [Official source 1](https://docs.textql.com/core/ontology/overview)
- **bi-tools**: Publish persistent Streamlit Data Apps and dashboards with interactive filters and refreshable analytical results. [Official source 1](https://docs.textql.com/core/how-it-works/dashboards)
- **agent-sandbox**: Run your own agent loop against the Sandcastle API, with stateful Python, Bash, files and permission-scoped data access. [Official source 1](https://docs.textql.com/core/guides/agent-loop-sandcastles)
- **agent-memory**: Reuse permission-scoped, Git-backed business memory across Threads and agent loops, with reviewed writeback to canonical definitions. [Official source 1](https://docs.textql.com/core/ontology/overview), [Official source 2](https://docs.textql.com/core/guides/agent-loop-sandcastles)
- Not added: **graph-database** — An entity graph in semantic definitions is not a standalone graph database.
- Not added: **sql-engine** — Compiling queries does not make TextQL the database execution engine.

For pinned Datus release evidence, the [v0.4.6 source tree](https://github.com/Datus-ai/Datus-agent/tree/v0.4.6/docs/subagent) includes `semantic_modeling.md`, `gen_visual_report.md`, `gen_visual_dashboard.md` and `gen_job.md`.

## Validation

- Bilingual category pages, capability navigation, directory category/block/layer filters and localized feature/reference parity are checked on the static export.
- The canonical directory remains at 70 tools, with seven Data Agents; unrelated project records and existing ontology evidence remain unchanged.
- Each new membership has a category-specific English/Chinese summary and official source links in the tool profile.
