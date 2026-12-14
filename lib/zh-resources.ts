import {additionalCategoryZh, additionalComponentZh} from './ecosystem-additions';

export const categoryZh: Record<
  string,
  { title: string; description: string }
> = {
  ...additionalCategoryZh,
  "agent-memory": {title: "Agent Memory", description: "为 Agent 保存长期记忆、管理上下文和跨会话信息。"},
  "agent-sandbox": {title: "Agent Sandbox", description: "为 Agent 运行代码和使用工具提供隔离的执行环境。"},
  "agent-observability": {title: "Agent Observability", description: "追踪、评估和调试 Agent 应用的运行过程。"},
  "catalog-service": {
    title: "目录服务",
    description:
      "统一治理、发现元数据，让不同湖仓引擎与表格式互操作，为 Agent 提供数据上下文。",
  },
  "lake-format": {
    title: "湖表格式",
    description:
      "通过表快照、事务、版本与时间旅行，为 Agent 的安全迭代和数据恢复提供基础。",
  },
  "sql-engine": {
    title: "SQL 引擎",
    description:
      "连接数据源与分析任务，支持从本地探索到大规模分布式查询的执行需求。",
  },
  "semantic-layer": {
    title: "语义层",
    description:
      "统一业务指标与定义，让 Agent 理解业务含义，生成一致、可治理的分析结果。",
  },
  "etl-elt-tools": {
    title: "ETL / ELT 工具",
    description: "接入、转换与处理数据，构建可编排、可验证的数据流水线。",
  },
  "bi-tools": {
    title: "BI 与分析工具",
    description: "了解 AI Agent 如何使用 BI 与分析工具，对比仪表盘、已保存查询、MCP、API 与受治理的指标。",
  },
  "data-agents": {
    title: "Data Agents",
    description:
      "使用大模型、规划、工具与上下文能力，完成数据开发、查询与分析任务。",
  },
  scheduler: {
    title: "调度与编排",
    description:
      "定义任务依赖、安排执行与监控工作流，连接 Agent 与现有数据生产流程。",
  },
  "graph-database": {
    title: "图数据库",
    description:
      "建模实体与关系，为知识图谱、GraphRAG、语义上下文和关联分析提供基础。",
  },
};
export const componentZh: Record<string, string> = {
  ...additionalComponentZh,
  graphiti: "构建随时间更新的上下文图，结合来源、混合检索与领域类型，为 Agent 提供可追溯记忆。",
  datahub: "连接元数据、血缘与业务定义，通过 MCP 向 Data Agent 提供目录上下文。",
  openmetadata: "连接资产、元数据历史与治理，提供内置 MCP 及 Beta 本体与知识图谱能力。",
  "nvidia-auto-ontology": "根据企业元数据生成并审阅本体，为 Data Agent 提供业务概念、数据映射与受治理的查询上下文。",
  dosi: "原生支持 Apache Ossie 的语义层，将统一指标编译为 SQL，并通过 CLI、MCP、REST 和 Python 服务 Agent。",
  evermind: "面向 AI Agent 的记忆基础设施，旗下 EverOS 提供跨会话、模型与平台的持久记忆。",
  memsearch: "以 Markdown 保存记忆，结合 Milvus 混合检索，为编程 Agent 提供跨会话上下文。",
  rill: "以代码维护 BI 与语义指标，通过原生 MCP、CLI 和生成的 Agent Skills 连接数据分析工作流。",
  mem0: "为 Agent 保存跨会话的用户记忆与上下文。",
  letta: "支持持久记忆和可编程上下文管理的有状态 Agent 平台。",
  e2b: "为 Agent 执行代码与使用工具提供隔离的云端环境。",
  modal: "提供云端计算与沙箱，运行 Agent 生成的代码和不受信任的程序。",
  langfuse: "面向大模型与 Agent 应用的开源追踪、评估和提示词管理平台。",
  "arize-phoenix": "面向大模型应用与 Agent 工作流的源码可见可观测性与评估工具。",
  temporal: "为长期 Agent 与数据任务提供持久工作流、故障恢复和人工确认，并提供 CLI 与官方 Skills。",
  "apache-polaris":
    "Apache Iceberg 的开源目录，提供基于 REST 的跨引擎互操作能力。",
  "unity-catalog": "面向数据与 AI 的开源统一目录，支持多格式、多引擎治理。",
  gravitino: "统一多种数据源元数据的高性能元数据湖，服务数据与 AI 应用。",
  "hive-metastore": "Hadoop 生态的基础元数据服务，广泛用于表和 Schema 管理。",
  "apache-iceberg": "面向大规模分析数据集的开放表格式，支持分支与时间旅行。",
  "delta-lake": "为数据湖提供可靠性与性能的开放存储框架。",
  "apache-hudi": "支持增量处理与记录级更新的流式数据湖仓平台。",
  "apache-paimon": "支持高速摄入与变更日志跟踪的流式数据湖平台。",
  trino: "面向大数据分析的分布式 SQL 引擎，可联邦查询多种数据源。",
  duckdb: "进程内 SQL OLAP 数据库，适合 Agent 的本地分析与数据处理。",
  "apache-spark": "统一的大规模数据处理引擎，覆盖 SQL、流处理与机器学习。",
  starrocks: "面向大规模实时与批量分析的高性能分析数据库。",
  clickhouse: "面向 PB 级实时分析的高性能列式 OLAP 数据库。",
  querio: "商业数据分析 Agent 工作区，提供可检查的 SQL／Python Notebook、业务上下文、看板、MCP、CLI 与 Git 审阅流程。",
  cube: "提供一致指标、支持构建数据应用的通用语义层。",
  "dbt-semantic-layer": "集成 dbt 生态、由 MetricFlow 驱动的治理型指标语义层。",
  airbyte: "源码可见的数据集成平台，为 ELT 流水线提供丰富连接器。",
  dbt: "以 SQL 为核心的转换工作流，让分析工程师在数仓中构建数据模型。",
  "streamkap": "商业实时 CDC 与流式流水线平台，提供运维 MCP 和 CLI；处理流式记录的 Streaming Agents 为 Beta。",
  "apache-flink": "面向实时流水线与事件驱动应用的流处理框架。",
  "apache-superset": "支持丰富图表的数据探索与可视化平台。",
  metabase: "开源商业智能平台，提供仪表盘、Metabot AI、原生 MCP 与 Agent API，支持 Data Agent 的分析工作流。",
  redash: "通过可分享仪表盘与协作式探索查询和可视化数据。",
  lightdash: "面向 dbt 用户的开源 BI 工具，基于 dbt 模型提供自助分析。",
  datusai: "通过智能规划与执行自动化数据工程任务的 AI 原生 Data Agent 平台。",
  wrenai: "理解数据语义并生成查询的开源 Text-to-SQL AI Agent。",
  langchain: "通过可组合工具与链构建大模型应用的框架。",
  crewai: "编排多个自主 AI Agent 协作完成复杂任务的框架。",
  "apache-airflow": "通过代码定义、调度和监控工作流的平台。",
  dagster: "围绕数据资产编排任务，提供定时调度、dg CLI 与面向 Agent 的托管 Dagster+ MCP 服务。",
  neo4j: "原生图数据库，提供 Cypher、向量搜索与成熟的 GraphRAG 生态。",
  tigergraph:
    "面向实时深层关联分析的分布式并行图数据库，提供 GSQL 与向量搜索。",
  puppygraph:
    "零 ETL 图查询引擎，使用 openCypher 和 Gremlin 直接查询现有湖仓、数仓与关系数据库。",
  nebulagraph:
    "采用 Shared-nothing 架构的开源分布式图数据库，面向超大规模图与毫秒级查询。",
};
