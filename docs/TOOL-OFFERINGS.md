# Product and project labels

The English and Chinese directory, category cards, profile heroes, profile sidebars and comparison summaries use shared, non-exclusive offering labels. The directory's existing type selector filters these labels (a dual offering appears in either matching filter) and keeps the selection in the URL.

`content/tool-offerings.json` records a dated classification, license scope, first-party source and bilingual edition note for every current tool. Labels refer to the listed project or product, not the vendor as a whole:

- **Open-source project:** the listed project has an open-source license. An accompanying note distinguishes commercial enterprise or hosted editions where relevant.
- **Commercial product:** the entry covers a commercial platform/service or separately licensed product. An open-source SDK, MCP client or companion project does not make the complete service open source. Free tiers do not change this label.
- **Source-available:** the reviewed public code has license restrictions; it is not presented as an unrestricted open-source project.

Review date: 2026-12-09. Official repository license files were checked for projects with public source; product sources describe service scope. Airbyte and Phoenix currently use Elastic-2.0. Correct the previous Airbyte MIT label. DOSI is an Elastic-2.0 distributed runtime; its open model format does not establish an open-source runtime. dbt Semantic Layer, Zep and Composio are labeled by their service scope, independently of MetricFlow/dbt MCP, Graphiti and Composio SDK licenses. Deepnote's local Apache-2.0 project is distinguished from Deepnote Cloud.

Missing classifications do not silently default to commercial or open source. `toolOffering` accepts a future entry with a specific recognized open license and a project-level GitHub repository; otherwise export fails until the entry is reviewed. This also lets the independent NVIDIA Auto Ontology entry show its Apache-2.0 project label regardless of PR merge order.

No subscription, analytics, form submission or download behavior changes. Classification records describe the reviewed sources, not a certification of every package or a claim that all vendor features share the same license.

## Company-maintained project review

The 2026-12-09 follow-up audits every non-Apache open-source or source-available entry against its project identity and official commercial offering. The initial single-label model is replaced by non-exclusive labels. Cube Core and Cube Cloud are the motivating example: both labels are visible on the card, in categories, in the hero and in comparisons, with separate source links in the sidebar.

Positive commercial evidence is stored as `commercialEdition.name` and `commercialEdition.sourceUrl`; it is required for every additional commercial label. Project licenses remain separate from commercial-service terms. No prices are copied into the directory.

- **unity-catalog**: open-source only for the listed project. This entry covers the Apache-2.0 Unity Catalog project, not the entire commercial Databricks platform. The Linux Foundation open-source project is separate from the managed Unity Catalog implementation in the commercial Databricks platform.
- **delta-lake**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use.
- **trino**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use.
- **duckdb**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use.
- **starrocks**: dual labels; [PhoenixAI Cloud / Anywhere (formerly CelerData)](https://www.phoenixdata.ai/).
- **clickhouse**: dual labels; [ClickHouse Cloud](https://clickhouse.com/pricing).
- **cube**: dual labels; [Cube Cloud](https://cube.dev/pricing).
- **airbyte**: dual labels; [Airbyte Cloud / Enterprise](https://airbyte.com/pricing).
- **dbt**: dual labels; [dbt platform](https://www.getdbt.com/pricing).
- **unstructured**: dual labels; [Unstructured platform](https://unstructured.io/pricing).
- **sqlmesh**: dual labels; [Tobiko Cloud](https://www.tobikodata.com/).
- **metabase**: dual labels; [Metabase Cloud / Pro / Enterprise](https://www.metabase.com/pricing/).
- **redash**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use.
- **lightdash**: dual labels; [Lightdash Cloud / Enterprise](https://www.lightdash.com/pricing).
- **deepnote**: dual labels; [Deepnote Cloud](https://deepnote.com/pricing).
- **datusai**: open-source only for the listed project. This label covers the Apache-2.0 Datus-agent project, not every Datus service or the separately licensed DOSI runtime. This entry covers Datus-agent. DOSI and Datus Studio have separate licensing and are not commercial editions of this repository.
- **wrenai**: dual labels; [Wren AI Cloud / Enterprise](https://www.getwren.ai/pricing).
- **langchain**: dual labels; [LangSmith deployment platform](https://www.langchain.com/pricing).
- **crewai**: dual labels; [CrewAI Enterprise](https://www.crewai.com/pricing).
- **dagster**: dual labels; [Dagster+](https://dagster.io/pricing).
- **prefect**: dual labels; [Prefect Cloud](https://www.prefect.io/pricing).
- **neo4j**: dual labels; [Neo4j Enterprise / Aura](https://neo4j.com/pricing/).
- **nebulagraph**: dual labels; [NebulaGraph Enterprise / Cloud](https://nebula-graph.io/pricing).
- **evermind**: dual labels; [EverOS hosted service](https://evermind.ai/everos-pricing).
- **memsearch**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use. No separate commercial memsearch edition was verified. Zilliz Cloud is a different product.
- **mem0**: dual labels; [Mem0 managed platform](https://mem0.ai/pricing).
- **letta**: dual labels; [Letta Cloud](https://www.letta.com/pricing).
- **e2b**: dual labels; [E2B hosted sandboxes](https://e2b.dev/pricing).
- **langfuse**: dual labels; [Langfuse Cloud / Enterprise](https://langfuse.com/pricing).
- **arize-phoenix**: source-available only for the listed project. The current Phoenix main repository uses Elastic-2.0. Client packages may have separate licenses. Arize AX is a separate commercial platform, not an open-source Phoenix edition.
- **ragas**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use. The reviewed Ragas project is Apache-2.0; a paid edition of this project was not established by the reviewed official page.
- **qdrant**: dual labels; [Qdrant Cloud](https://qdrant.tech/pricing/).
- **pgvector**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use.
- **weaviate**: dual labels; [Weaviate Cloud / Enterprise](https://weaviate.io/pricing).
- **langgraph**: dual labels; [LangSmith deployment platform](https://www.langchain.com/pricing).
- **pydanticai**: open-source only for the listed project. The label describes the listed product or project; check the linked official terms for the edition you use. Pydantic AI is the MIT framework; Logfire and its AI Gateway are separate optional services, not a commercial edition of the framework.

Phoenix remains source-available under its reviewed Elastic-2.0 license; Arize AX is a separate platform. Memsearch is not given a commercial label merely because Zilliz sells another product. Pydantic AI, Datus-agent and Ragas retain their reviewed project scopes; optional or separately named vendor services are explained rather than relabeled as paid editions of these repositories. Foundation projects and independent libraries are not labeled commercial merely because commercial vendors use them.

The Jina Reader route timed out during this follow-up; official pages were verified with the web reader instead. License evidence from the preceding review is retained.
