# 2026 in review: the data systems behind more capable agents

This year, agents took on more than answering questions: they began building pipelines, preparing business context and proposing repairs. The foundations underneath became easier to see—definitions, data access, execution state and evidence for review.

This is the year-in-review edition of our biweekly market trends and engineering digest. Coverage runs from January through **December 18, 2026**. Here are the developments we selected across the stack.

## Data Agents: from assistance to operating workflows

- [Cowork](https://www.anthropic.com/news/introducing-anthropic-labs) reached desktop users as a January research preview.

- [Cortex Code CLI](https://www.snowflake.com/en/blog/cortex-code-cli-expands-support/) expanded into dbt and Airflow workflows in February.

- [Genie Code](https://www.databricks.com/blog/introducing-genie-code) brought agentic pipeline development and maintenance into Databricks in March.

- OpenAI introduced a [Data agent](https://openai.com/index/put-data-to-work/) connecting company data, definitions and dashboards in September.

- [Datus 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7) adds adapters; its MongoDB SQL path is single-collection and read-only.

## Ontology and catalogs: business context becomes infrastructure

- Google moved from an [April context-engine announcement](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud) to [enrichment previews](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents) in October.

- [Auto Ontology 1.4](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0) adds BigQuery and validation checks; conversation search is opt-in.

- [Genie Ontology reached GA](https://www.databricks.com/blog/announcing-ga-genie-ontology), combining learned context with governed definitions.

- Snowflake [announced Business Ontology](https://www.snowflake.com/en/blog/business-ontology-context/); its source still describes public preview as forthcoming.

- Zep [Setup Agent](https://www.getzep.com/blog/context-graph-setup-agent/) tests ontology and pipeline proposals on pilot graphs; BYOK/PDF restrictions remain.

- [Gravitino 2.0](https://gravitino.apache.org/blog/gravitino-2-0-0-release-notes/) ships catalog governance for semantic models and ontologies with Ossie interchange.

## Semantic layers: maintain definitions and execute them consistently

- [Cube Automations](https://cube.dev/blog/cube-automations) proposes model-maintenance changes on branches, with publishing subject to review.

- [DOSI 0.2.3](https://dosi.datus.ai/release-notes/#023) updates planning and portable models; [Python 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/) followed December 14.

## Agent Memory: relevance, freshness and implementation guidance

- Mem0 [Memory Decay](https://mem0.ai/blog/introducing-memory-decay-in-mem0) changes retrieval ranking, without deleting older memories.

- Zep's [July plugin](https://www.getzep.com/blog/coding-agents-can-design-your-zep-implementation/) packages memory-design guidance and current documentation for coding agents.

## Storage and query: operational state for agent applications

- [Lakebase](https://www.databricks.com/blog/databricks-lakebase-generally-available) documented regional AWS GA and Azure beta in February, with database branching and recovery.

## Ingestion and orchestration: agents need operating interfaces

- MotherDuck [Flights](https://motherduck.com/blog/flights-agent-native-ingest/) put pipeline creation and operation behind MCP in a June public preview.

- [Dagster 1.13](https://dagster.io/blog/dagster-1-13-octopuss-garden) combined companion agent skills with partition-aware checks in April.

## Runtime and sandbox: preserve work across runs

- Managed Deep Agents entered [public beta](https://www.langchain.com/blog/august-2026-langchain-newsletter), combining a harness with managed execution and inspection.

## Observability and evaluation: connect failures to tested changes

- [LangSmith Engine v2](https://www.langchain.com/blog/langsmith-engine-v2-redteam) connects production traces, proactive tests and validation of proposed fixes.

## Community picks

Try our [semantic layer example](<https://agenticdatastack.org/semantic-layer-example?via=biweekly-newsletter>) and [ontology example](<https://agenticdatastack.org/ontology-example?via=biweekly-newsletter>). Revisit the [Hangzhou Meetup recap and recording](<https://agenticdatastack.org/events/hangzhou/2026?via=biweekly-newsletter>); the talks and [materials](<https://agenticdatastack.org/resources/events/hangzhou/2026?via=biweekly-newsletter>) are in Chinese.

For your next evaluation, follow one business question all the way through its definition, data access, execution and review. Which part can your current system demonstrate with evidence?

[Explore the tool directory](<https://agenticdatastack.org/agentic-data-tools?via=biweekly-newsletter>) · [Get future biweekly editions](<https://agenticdatastack.org/newsletter?via=biweekly-newsletter>)
