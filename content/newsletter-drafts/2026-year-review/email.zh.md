# 2026 年度回顾：更强 Agent 背后的数据系统

今年，Agent 的工作不再局限于回答问题，也开始构建流水线、准备业务上下文和提出修复建议。支撑这些工作的基础更加清晰：定义、数据访问、执行状态，以及可供审核的证据。

这是双周市场趋势与工程进展简报的年度回顾特刊，覆盖从 1 月至 **2026 年 12 月 18 日**核实到的资料。下面是我们从全栈选出的代表性进展。

## Data Agent：从辅助回答到操作工作流

- [Cowork](https://www.anthropic.com/news/introducing-anthropic-labs) 在 1 月以研究预览形式进入桌面工作场景。

- [Cortex Code CLI](https://www.snowflake.com/en/blog/cortex-code-cli-expands-support/) 在 2 月扩展到 dbt 和 Airflow 工作流。

- [Genie Code](https://www.databricks.com/blog/introducing-genie-code) 在 3 月将 Agent 式开发与维护引入 Databricks 数据工作流。

- OpenAI 在 9 月推出连接企业数据、定义和看板的 [Data agent](https://openai.com/index/put-data-to-work/)。

- [Datus 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7) 增加适配器；MongoDB SQL 路径限单集合只读。

## 本体与目录：业务上下文成为基础设施

- Google 从 [4 月的上下文引擎公告](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud)推进到 [10 月的上下文增强预览](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)。

- [Auto Ontology 1.4](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0) 增加 BigQuery 和校验能力；会话检索需主动启用。

- [Genie Ontology 宣布 GA](https://www.databricks.com/blog/announcing-ga-genie-ontology)，结合学习得到的上下文与治理后的定义。

- Snowflake [宣布 Business Ontology](https://www.snowflake.com/en/blog/business-ontology-context/)；当前来源仍称公开预览即将推出。

- Zep [Setup Agent](https://www.getzep.com/blog/context-graph-setup-agent/)用试验图测试本体和流水线方案；仍有 BYOK／PDF 限制。

- [Gravitino 2.0](https://gravitino.apache.org/blog/gravitino-2-0-0-release-notes/)发布语义模型和本体目录治理，支持 Ossie 交换。

## 语义层：维护定义，并一致地执行

- [Cube Automations](https://cube.dev/blog/cube-automations)在分支上提出模型维护变更，发布仍需审核。

- [DOSI 0.2.3](https://dosi.datus.ai/release-notes/#023)更新规划与可移植模型；[Python 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/)于 12 月 14 日随后发布。

## Agent Memory：相关性、新鲜度与实现指导

- Mem0 [Memory Decay](https://mem0.ai/blog/introducing-memory-decay-in-mem0)调整检索排序，而不删除旧记忆。

- Zep 的 [7 月插件](https://www.getzep.com/blog/coding-agents-can-design-your-zep-implementation/)为编码 Agent 提供记忆设计指导和当前文档。

## 存储与查询：支撑 Agent 应用的操作状态

- [Lakebase](https://www.databricks.com/blog/databricks-lakebase-generally-available)在 2 月记录部分 AWS 区域 GA、Azure Beta，以及数据库分支和恢复能力。

## 摄取与编排：Agent 需要完整的运维接口

- MotherDuck [Flights](https://motherduck.com/blog/flights-agent-native-ingest/)在 6 月公开预览中通过 MCP 提供流水线创建和运行接口。

- [Dagster 1.13](https://dagster.io/blog/dagster-1-13-octopuss-garden)在 4 月结合配套 Agent Skills 与分区感知检查。

## 运行时与沙箱：让工作跨运行持续

- Managed Deep Agents 进入[公开 Beta](https://www.langchain.com/blog/august-2026-langchain-newsletter)，结合 Harness 与托管执行和检查能力。

## 可观测性与评估：从失败走向经过测试的变更

- [LangSmith Engine v2](https://www.langchain.com/blog/langsmith-engine-v2-redteam)连接生产轨迹、主动测试和建议修复的验证。

## 社区精选

体验[语义层示例](<https://agenticdatastack.org/zh/semantic-layer-example?via=biweekly-newsletter>)与[本体示例](<https://agenticdatastack.org/zh/ontology-example?via=biweekly-newsletter>)，或重温[杭州 Meetup 回顾与回放](<https://agenticdatastack.org/zh/events/hangzhou/2026?via=biweekly-newsletter>)。演讲和[活动资料](<https://agenticdatastack.org/zh/resources/events/hangzhou/2026?via=biweekly-newsletter>)均为中文。

下一轮评估，可以从一个业务问题出发，一路跟踪它的定义、数据访问、执行和审核。你现在的系统，能为哪些环节展示可验证的证据？

[探索工具目录](<https://agenticdatastack.org/zh/agentic-data-tools?via=biweekly-newsletter>) · [订阅后续双周简报](<https://agenticdatastack.org/zh/newsletter?via=biweekly-newsletter>)
