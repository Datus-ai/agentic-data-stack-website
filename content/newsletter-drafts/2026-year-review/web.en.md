# 2026 Agentic Data Stack Year in Review: Data Agents, Ontology, Semantic Layers and Memory

**Agentic Data Stack Biweekly Digest · 2026 year-in-review edition · Sources checked December 18, 2026 (Asia/Shanghai)**

Our biweekly digest follows market trends and engineering developments across the Agentic Data Stack. This year-in-review edition looks back at selected developments from January through our December 18 cutoff. [Subscribe](https://agenticdatastack.org/newsletter) to receive future editions by email.

The most consequential change in 2026 was the expanding job assigned to an agent. It could investigate a metric, build a pipeline, prepare a context graph or propose a model repair. Each additional responsibility exposed a dependency below the chat interface: approved definitions, accessible data, durable execution and evidence a person can inspect.

Three patterns connect the developments below. Business context is becoming a maintained product surface. Data systems are exposing operational interfaces that agents can use throughout a task. Evaluation and human review are moving into the same loops that produce changes. Product boundaries still matter: a documentation plugin, an ontology manager and a query engine solve different parts of that work.

## Data Agents: from assistance to operating workflows

### Anthropic Cowork

**January 12, 2026 · Research preview at launch**

Anthropic's January 13 [Labs announcement](https://www.anthropic.com/news/introducing-anthropic-labs) records Cowork's research-preview launch the previous day. Bringing agentic work to the desktop widened the audience beyond coding environments. For data teams, it raised a practical integration question: which approved data and tools should a general-purpose agent be able to reach?

### Snowflake Cortex Code CLI

**February 23, 2026 · CLI GA; February expansion**

Snowflake's [February expansion](https://www.snowflake.com/en/blog/cortex-code-cli-expands-support/) added dbt and Apache Airflow workflows to Cortex Code CLI, which had reached GA earlier that month. Schema, dependency and orchestration context became part of the coding workflow. This is a useful evaluation target: can the agent explain a failing pipeline across tools, rather than generate one isolated query?

Explore [Snowflake](https://agenticdatastack.org/resources/data-platforms/snowflake) in the tool directory.

### Databricks Genie Code

**March 11, 2026 · GA in the March announcement**

[Genie Code's March introduction](https://www.databricks.com/blog/introducing-genie-code) described a GA agent for building pipelines, debugging failures and maintaining data workloads. Unity Catalog supplies permissions and data context; revision history and confirmation before table-changing code provide review points. The relevant change is the scope of work: from drafting code to following a task into its operating environment.

Explore [Databricks](https://agenticdatastack.org/resources/data-platforms/databricks) in the tool directory.

### OpenAI Data agent

**September 10, 2026 · Introduced in ChatGPT Work; admin-controlled access**

OpenAI introduced the [Data agent in ChatGPT Work](https://openai.com/index/put-data-to-work/) in September. It connects approved company sources, uses business definitions and produces analysis and interactive dashboards. Administrators configure connections and access. This brings semantic context into an interface many employees already use, while leaving the quality of definitions and underlying permissions as essential dependencies.

### Datus Agent 0.4.7

**December 11, 2026 · Published release**

[Datus Agent 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7) adds Databricks SQL, SQL Server and MongoDB adapters and adopts Ossie 0.3/DOSI 0.2.3 for semantic modeling. MongoDB SQL remains read-only and limited to one collection. Teams upgrading standalone API, web or network MCP services should also review the release's token-authentication requirements.

Explore [Datus Agent](https://agenticdatastack.org/resources/data-agents/datusai) in the tool directory.

## Ontology and catalogs: business context becomes infrastructure

### Google Cloud Knowledge Catalog

**April 22, 2026 · April architecture announcement; October enrichment and Knowledge Studio previews**

Google's [April Agentic Data Cloud announcement](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud) positioned Knowledge Catalog as a context engine. In October, [self-learning enrichment and Knowledge Studio entered preview](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents): interactions help reveal missing context, and stewards can inspect proposed changes. The loop now includes maintaining definitions as agents encounter ambiguity, alongside initial cataloging.

![Knowledge Studio product view of a context graph connecting business knowledge and data assets](https://storage.googleapis.com/gweb-cloudblog-publish/original_images/4-Navigating_the_context_graph_visually_in_Knowledge_Studio.gif)

*[Knowledge Studio context graph, in preview. Source: Google Cloud.](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)*

### NVIDIA Auto Ontology 1.4

**December 9, 2026 · Published project release**

The [Auto Ontology 1.4 release](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0) adds BigQuery connectivity, stronger foreign-key inference and checks on query results and citations. Optional conversation search can retrieve decisions from transcripts; it is off by default and enabled per API request, not by the chat UI. These are capabilities of the specific project, rather than the whole NVIDIA platform.

Explore [NVIDIA Auto Ontology](https://agenticdatastack.org/resources/ontology/nvidia-auto-ontology) in the tool directory.

### Databricks Genie Ontology

**November 11, 2026 · GA announced November 11**

[Genie Ontology reached GA](https://www.databricks.com/blog/announcing-ga-genie-ontology) in November. It combines context learned from queries, notebooks and BI assets with explicitly governed definitions, and ranks sources by authority. The design makes an important distinction: discovering how a team uses data and certifying a business metric are related responsibilities with different levels of authority.

Explore [Databricks](https://agenticdatastack.org/resources/data-platforms/databricks) in the tool directory.

![Databricks diagram showing learned and modeled knowledge in Genie Ontology](https://agenticdatastack.org/images/blog/biweekly-digest/databricks-genie-ontology.png)

*[Learned and modeled knowledge in Genie Ontology. Source: Databricks.](https://www.databricks.com/blog/announcing-ga-genie-ontology)*

### Snowflake Business Ontology

**November 3, 2026 · Announced; public preview forthcoming**

Snowflake [announced Business Ontology](https://www.snowflake.com/en/blog/business-ontology-context/) to connect approved terms, entities, relationships and metrics to their implementations. At this review's cutoff, the announcement describes public preview as forthcoming. Its emphasis is ownership and approval of shared meaning across domains. Treat that intended capability separately from features already generally available in a production account.

Explore [Snowflake](https://agenticdatastack.org/resources/data-platforms/snowflake) in the tool directory.

### Zep Setup Agent

**December 8, 2026 · Available on Zep accounts, with launch restrictions**

Zep's [Setup Agent](https://www.getzep.com/blog/context-graph-setup-agent/) proposes an ontology and ingestion pipelines, then compares pilot graphs against questions before the user saves the result. This makes context preparation itself an agent task. Launch restrictions remain material: BYOK accounts cannot use it, and PDF uploads are unsupported. Availability of this hosted feature says nothing about Graphiti feature parity.

Explore [Zep](https://agenticdatastack.org/resources/agent-memory/zep) in the tool directory.

### Apache Gravitino 2.0

**December 7, 2026 · Published open-source release**

[Gravitino 2.0](https://gravitino.apache.org/blog/gravitino-2-0-0-release-notes/) brings domains, glossary terms, semantic models and ontologies into the catalog, with Apache Ossie interchange and expanded governance. This December release advances beyond the November development work. Cataloging and governing a definition is one responsibility; executing it against a warehouse remains a separate capability to verify in an integration.

Explore [Apache Gravitino](https://agenticdatastack.org/resources/catalog-service/gravitino) in the tool directory.

## Semantic layers: maintain definitions and execute them consistently

### Cube Automations

**December 10, 2026 · Product launch**

[Cube Automations](https://cube.dev/blog/cube-automations) turns production signals into proposed semantic-model changes. An agent can inspect slow queries and prepare pre-aggregations on its own development branch. Publishing still requires merging a change request with existing permissions. The useful feedback loop runs from real query behavior back to a reviewable model change.

Explore [Cube](https://agenticdatastack.org/resources/semantic-layer/cube) in the tool directory.

### DOSI 0.2.3 / Python 0.2.4

**December 10, 2026 · Published engine/package releases; Ossie input revision is 0.3.0.dev0**

[DOSI 0.2.3](https://dosi.datus.ai/release-notes/#023) introduces a default planner and portable expressions for Ossie 0.3.0.dev0 models, rejecting unsupported calculations before execution. Migration affects existing models. [Python package 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/) followed on December 14; its package version is separate evidence from the 0.2.3 feature description. Evaluate model compatibility and result correctness before upgrading.

Explore [DOSI](https://agenticdatastack.org/resources/semantic-layer/dosi) in the tool directory.

## Agent Memory: relevance, freshness and implementation guidance

### Mem0 Memory Decay

**May 8, 2026 · Announced feature; article updated September 3**

Mem0's May [Memory Decay announcement](https://mem0.ai/blog/introducing-memory-decay-in-mem0) addresses ranking as memory accumulates: recently accessed memories receive a boost, while idle memories move down. It does not delete or hide old memories. This separates freshness in retrieval from retention policy, an important distinction when an agent must recall both current preferences and historical evidence.

Explore [Mem0](https://agenticdatastack.org/resources/agent-memory/mem0) in the tool directory.

### Zep Build with Zep plugin

**July 30, 2026 · Published integration plugin**

Zep's July [coding-agent plugin](https://www.getzep.com/blog/coding-agents-can-design-your-zep-implementation/) combines a memory-design skill with a documentation MCP server for Claude Code, Codex and Cursor. It helps an agent design and evaluate an implementation, without provisioning one itself. Documentation access and a user's memory access are different interfaces; the plugin should not be mistaken for the Memory MCP service.

Explore [Zep](https://agenticdatastack.org/resources/agent-memory/zep) in the tool directory.

## Storage and query: operational state for agent applications

### Databricks Lakebase

**February 2, 2026 · February announcement: GA in selected AWS regions; Azure beta**

The [February Lakebase announcement](https://www.databricks.com/blog/databricks-lakebase-generally-available) documented AWS GA in selected regions and Azure beta, with branching, autoscaling and point-in-time recovery. These are operational-database building blocks for agent applications. A branch can support controlled experiments, but the application must still define what an agent may change and how a result reaches production.

Explore [Databricks](https://agenticdatastack.org/resources/data-platforms/databricks) in the tool directory.

## Ingestion and orchestration: agents need operating interfaces

### MotherDuck Flights

**June 10, 2026 · Public preview at June launch**

MotherDuck [introduced Flights](https://motherduck.com/blog/flights-agent-native-ingest/) in June public preview. Agents can create, run, schedule and inspect Python pipelines through MCP, with SQL functions and a UI exposing corresponding operations. The architecture connects agent instructions to managed execution, logs and versions. That operational surface matters as much as generating the ingestion code.

Explore [MotherDuck](https://agenticdatastack.org/resources/data-platforms/motherduck) in the tool directory.

![MotherDuck Flights architecture connecting sources, the Python runtime, databases and clients](https://motherduck-com-web-prod.s3.us-east-1.amazonaws.com/assets/img/articles/introducing-flights/images/flights_architecture_v3_6436d8e01c.png)

*[Flights execution architecture at its public-preview launch. Source: MotherDuck.](https://motherduck.com/blog/flights-agent-native-ingest/)*

### Dagster 1.13 and Dagster skills

**April 9, 2026 · Released framework features and open-source skills; virtual assets separately preview**

[Dagster 1.13](https://dagster.io/blog/dagster-1-13-octopuss-garden) paired reusable coding-agent skills with partition-aware asset checks. The combination points to two complementary needs: give an agent project-specific orchestration guidance, and validate data at the partition actually being changed. The skills are a companion project, rather than a replacement for Dagster's scheduler or execution system.

Explore [Dagster](https://agenticdatastack.org/resources/scheduler/dagster) in the tool directory.

## Runtime and sandbox: preserve work across runs

### LangSmith Managed Deep Agents

**August 26, 2026 · Public beta reported in August newsletter; May private beta**

LangChain's [August newsletter](https://www.langchain.com/blog/august-2026-langchain-newsletter) reported Managed Deep Agents in public beta, bringing durable execution, sandboxes and tracing into the managed runtime. The open-source harness and the hosted operating environment serve different purposes. Teams evaluating the combined experience should check persistence, isolation and inspection across interrupted runs, as well as the agent's answer quality.

## Observability and evaluation: connect failures to tested changes

### LangSmith Engine v2

**September 24, 2026 · Published product update**

[Engine v2](https://www.langchain.com/blog/langsmith-engine-v2-redteam) added red teaming and automated testing of proposed fixes in September. Production traces become inputs to diagnosis and evaluation, with candidate changes checked before human review and deployment. This closes part of the distance between observing an agent's failure and producing evidence that a proposed repair actually helps.

Explore [LangSmith](https://agenticdatastack.org/resources/agent-observability/langsmith) in the tool directory.

![LangSmith diagram showing the agent development lifecycle](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6ab3f15f85ef091b655a542b_agent%20development%20lifecycle.png)

*[The agent development lifecycle. Source: LangChain.](https://www.langchain.com/blog/langsmith-engine-v2-redteam)*

## What to carry into the next evaluation

Start with one business workflow and follow four handoffs: from a question to an approved definition; from that definition to permitted data; from a proposed action to an inspectable execution; and from observed results to a reviewed improvement. Ask who owns each handoff and which evidence survives when the agent, model or data source changes.

For a revenue investigation, that means more than checking whether an agent writes valid SQL. Can it distinguish booked from recognized revenue? Can it show which definition it used, respect the user's scope, reproduce the calculation and explain a failed run? The year's product announcements suggest more places to implement those controls. They do not establish that every integration already supplies them.

## Community picks: explore the stack through concrete examples

- [Semantic layer interactive example](https://agenticdatastack.org/semantic-layer-example): change a reporting scenario and inspect the effect of shared metric definitions.
- [Ontology interactive example](https://agenticdatastack.org/ontology-example): follow a retail business question through concepts, relationships and evidence.
- [Hangzhou Meetup recap and recording](https://agenticdatastack.org/events/hangzhou/2026): revisit the community's discussions of context, ontology and memory. The talks and [event materials](https://agenticdatastack.org/resources/events/hangzhou/2026) are in Chinese.
- [Lakeshore local demo](https://github.com/Datus-ai/lakeshore-retail-dosi-demo): explore a retail investigation with DuckDB data and DOSI; fresh queries require the setup documented in the repository.

[Explore tools by capability](https://agenticdatastack.org/agentic-data-tools) · [Subscribe to the biweekly digest](https://agenticdatastack.org/newsletter)
