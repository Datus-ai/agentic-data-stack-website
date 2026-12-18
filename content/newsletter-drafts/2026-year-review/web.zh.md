# 2026 Agentic Data Stack 年度回顾：Data Agent、本体、语义层与记忆

**Agentic Data Stack 双周简报 · 2026 年度回顾特刊 · 资料核实截至 2026 年 12 月 18 日（Asia/Shanghai）**

双周简报关注 Agentic Data Stack 的市场趋势与工程进展。本期年度回顾选择从 1 月至 12 月 18 日资料截止时的代表性变化。[订阅 Newsletter](https://agenticdatastack.org/zh/newsletter)，通过邮件接收后续简报。

2026 年一个重要变化，是交给 Agent 的工作范围不断扩大：调查指标、构建流水线、准备上下文图，或提出模型修复方案。每增加一项职责，就会暴露聊天界面之下的依赖：经过批准的定义、可访问的数据、持久执行，以及人能够检查的证据。

下面的进展呈现出三条线索：业务上下文成为需要持续维护的产品能力；数据系统提供覆盖任务全过程的操作接口；评估和人的审核进入产生变更的同一个循环。同时，产品边界仍然重要：文档插件、本体管理器和查询引擎，分别承担不同职责。

## Data Agent：从辅助回答到操作工作流

### Anthropic Cowork

**1 月 12 日 · 发布时为研究预览**

Anthropic 在 1 月 13 日的 [Labs 公告](https://www.anthropic.com/news/introducing-anthropic-labs)中记录，Cowork 已于前一天推出研究预览版，将 Agent 工作方式带到桌面。它扩大了编码环境之外的使用人群，也给数据团队提出了一个实际问题：通用 Agent 应当能够访问哪些经过批准的数据和工具？

### Snowflake Cortex Code CLI

**2 月 23 日 · CLI 当月已 GA，本次为工作流扩展**

Snowflake 在 [2 月的扩展公告](https://www.snowflake.com/en/blog/cortex-code-cli-expands-support/)中，为当月早些时候已 GA 的 Cortex Code CLI 增加了 dbt 和 Apache Airflow 工作流支持。Schema、依赖关系和调度上下文进入了编码过程。评估这类 Agent 时，值得检查它能否跨工具解释流水线失败，而不只是生成一条查询。

工具介绍：[Snowflake](https://agenticdatastack.org/zh/resources/data-platforms/snowflake)。

### Databricks Genie Code

**3 月 11 日 · 公告明确 GA**

[Genie Code 的 3 月公告](https://www.databricks.com/blog/introducing-genie-code)介绍了一个已 GA 的 Agent，用于构建流水线、排查失败和维护数据工作负载。Unity Catalog 提供权限和数据上下文，版本历史及修改表数据前的确认提供审核节点。变化在于任务范围：从起草代码延伸到理解代码实际运行的环境。

工具介绍：[Databricks](https://agenticdatastack.org/zh/resources/data-platforms/databricks)。

### OpenAI Data agent

**9 月 10 日 · 产品推出，管理员控制访问**

OpenAI 于 9 月推出 [ChatGPT Work 中的 Data agent](https://openai.com/index/put-data-to-work/)，连接获批的企业数据源，结合业务定义进行分析并生成交互式看板。管理员负责配置连接和访问范围。语义上下文因此进入更多员工熟悉的界面，而业务定义质量和底层权限仍然是不可缺少的基础。

### Datus Agent 0.4.7

**12 月 11 日 · 已发布版本**

[Datus Agent 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7) 增加 Databricks SQL、SQL Server 和 MongoDB 适配器，并在语义建模中采用 Ossie 0.3／DOSI 0.2.3。MongoDB SQL 仍限单集合只读查询。升级独立 API、Web 或网络 MCP 服务时，也需要检查该版本的 Token 认证要求。

工具介绍：[Datus Agent](https://agenticdatastack.org/zh/resources/data-agents/datusai)。

## 本体与目录：业务上下文成为基础设施

### Google Cloud Knowledge Catalog

**4 月 22 日／10 月 22 日 · 架构公告／上下文增强预览**

Google 在 [4 月的 Agentic Data Cloud 公告](https://cloud.google.com/blog/products/data-analytics/whats-new-in-the-agentic-data-cloud)中，将 Knowledge Catalog 定位为上下文引擎。10 月，[自学习上下文增强和 Knowledge Studio 进入预览](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)：通过交互发现上下文缺口，由数据负责人检查建议变更。目录建设由此延伸到持续维护 Agent 在实际任务中需要的定义。

![Knowledge Studio 中连接业务知识和数据资产的上下文图产品界面](https://storage.googleapis.com/gweb-cloudblog-publish/original_images/4-Navigating_the_context_graph_visually_in_Knowledge_Studio.gif)

*[Knowledge Studio 上下文图，预览功能。来源：Google Cloud。](https://cloud.google.com/blog/products/data-analytics/knowledge-catalog-self-learning-context-enrichment-for-ai-agents)*

### NVIDIA Auto Ontology 1.4

**12 月 9 日 · 已发布项目版本**

[Auto Ontology 1.4](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.4.0) 增加 BigQuery 连接、更强的外键推断，以及查询结果和引用检查。可选的会话检索能够从转录内容中查找决策，但默认关闭，需要按 API 请求启用，聊天界面不会启用它。这些能力属于 Auto Ontology 项目，不能泛化为 NVIDIA 整个平台的能力。

工具介绍：[NVIDIA Auto Ontology](https://agenticdatastack.org/zh/resources/ontology/nvidia-auto-ontology)。

### Databricks Genie Ontology

**11 月 11 日 · 宣布 GA**

[Genie Ontology 于 11 月宣布 GA](https://www.databricks.com/blog/announcing-ga-genie-ontology)，结合从查询、Notebook 和 BI 资产中学习的上下文与明确治理的定义，并按权威性排序。这里有一个关键区分：发现团队如何使用数据，与认证业务指标的含义彼此相关，但承担的权威责任不同。

工具介绍：[Databricks](https://agenticdatastack.org/zh/resources/data-platforms/databricks)。

![Databricks 图示：Genie Ontology 中学习得到的知识与建模知识](https://agenticdatastack.org/images/blog/biweekly-digest/databricks-genie-ontology.png)

*[Genie Ontology 中学习得到的知识与建模知识。来源：Databricks。](https://www.databricks.com/blog/announcing-ga-genie-ontology)*

### Snowflake Business Ontology

**11 月 3 日 · 已公告，公开预览仍标为即将推出**

Snowflake [宣布 Business Ontology](https://www.snowflake.com/en/blog/business-ontology-context/)，将获批的术语、实体、关系和指标连接到对应实现。在本稿资料截止时，该公告仍将公开预览描述为即将推出。其重点是跨业务域共享含义的所有权和审批，需要与生产账号中已经 GA 的功能区别看待。

工具介绍：[Snowflake](https://agenticdatastack.org/zh/resources/data-platforms/snowflake)。

### Zep Setup Agent

**12 月 8 日 · 账号可用，存在发布限制**

Zep 的 [Setup Agent](https://www.getzep.com/blog/context-graph-setup-agent/)提出本体和摄取流水线，并用问题比较试验图，再由用户保存结果。上下文准备本身也成为了 Agent 的任务。发布时的限制仍需关注：BYOK 账号不能使用，且不支持上传 PDF。这项托管能力也不代表开源 Graphiti 具有相同功能。

工具介绍：[Zep](https://agenticdatastack.org/zh/resources/agent-memory/zep)。

### Apache Gravitino 2.0

**12 月 7 日 · 已发布开源版本**

[Gravitino 2.0](https://gravitino.apache.org/blog/gravitino-2-0-0-release-notes/)将业务域、术语、语义模型和本体引入目录，支持 Apache Ossie 交换，并扩展治理能力。这是 12 月的正式项目发布，已不同于 11 月的开发变更。登记和治理定义，与在数仓中执行定义，是集成时需要分别核实的能力。

工具介绍：[Apache Gravitino](https://agenticdatastack.org/zh/resources/catalog-service/gravitino)。

## 语义层：维护定义，并一致地执行

### Cube Automations

**12 月 10 日 · 产品发布**

[Cube Automations](https://cube.dev/blog/cube-automations)将生产信号转为语义模型变更建议。例如 Agent 检查慢查询，并在独立开发分支上准备预聚合。发布仍需使用现有权限合并变更请求。这里形成了从真实查询行为返回可审核模型变更的反馈循环。

工具介绍：[Cube](https://agenticdatastack.org/zh/resources/semantic-layer/cube)。

### DOSI 0.2.3 / Python 0.2.4

**12 月 10 日／14 日 · 引擎版本／Python 包发布；Ossie 输入为开发修订版**

[DOSI 0.2.3](https://dosi.datus.ai/release-notes/#023)引入默认查询规划器及 Ossie 0.3.0.dev0 模型的可移植表达式，在执行前拒绝不支持的计算。迁移会影响已有模型。[Python 包 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/)于 12 月 14 日随后发布；包版本记录与 0.2.3 的功能说明是不同证据。升级前应检查模型兼容性和结果正确性。

工具介绍：[DOSI](https://agenticdatastack.org/zh/resources/semantic-layer/dosi)。

## Agent Memory：相关性、新鲜度与实现指导

### Mem0 Memory Decay

**5 月 8 日 · 功能公告，文章于 9 月 3 日更新**

Mem0 在 5 月的 [Memory Decay 公告](https://mem0.ai/blog/introducing-memory-decay-in-mem0)中处理了记忆积累后的排序问题：近期访问的记忆获得提升，长期未用的记忆排序下降。旧记忆不会因此被删除或隐藏。检索新鲜度与保留策略由此被区分开，适合需要兼顾当前偏好和历史证据的 Agent 场景。

工具介绍：[Mem0](https://agenticdatastack.org/zh/resources/agent-memory/mem0)。

### Zep Build with Zep plugin

**7 月 30 日 · 插件发布**

Zep 在 7 月推出的[编码 Agent 插件](https://www.getzep.com/blog/coding-agents-can-design-your-zep-implementation/)将记忆设计 Skill 与文档 MCP Server 组合，支持 Claude Code、Codex 和 Cursor。它帮助 Agent 设计和评估实现，但不会自行创建服务。读取产品文档与读取用户记忆是不同接口，该插件不能与 Memory MCP 服务混为一谈。

工具介绍：[Zep](https://agenticdatastack.org/zh/resources/agent-memory/zep)。

## 存储与查询：支撑 Agent 应用的操作状态

### Databricks Lakebase

**2 月 2 日公告 · 部分 AWS 区域 GA，Azure Beta**

[2 月的 Lakebase 公告](https://www.databricks.com/blog/databricks-lakebase-generally-available)记录了部分 AWS 区域 GA、Azure Beta 的状态，并介绍分支、自动伸缩和时间点恢复。这些是 Agent 应用的操作型数据库基础。分支可以支持受控实验，但应用仍需定义 Agent 可以修改什么，以及结果如何进入生产。

工具介绍：[Databricks](https://agenticdatastack.org/zh/resources/data-platforms/databricks)。

## 摄取与编排：Agent 需要完整的运维接口

### MotherDuck Flights

**6 月 10 日 · 发布时为公开预览**

MotherDuck 于 6 月以公开预览形式[推出 Flights](https://motherduck.com/blog/flights-agent-native-ingest/)。Agent 可以通过 MCP 创建、运行、调度和检查 Python 流水线，SQL 函数与界面也提供对应操作。这个架构把 Agent 指令连接到托管执行、日志和版本管理；这些运维接口与生成摄取代码同样重要。

工具介绍：[MotherDuck](https://agenticdatastack.org/zh/resources/data-platforms/motherduck)。

![MotherDuck Flights 架构：数据源、Python 运行环境、数据库和客户端之间的连接](https://motherduck-com-web-prod.s3.us-east-1.amazonaws.com/assets/img/articles/introducing-flights/images/flights_architecture_v3_6436d8e01c.png)

*[Flights 公开预览发布时的执行架构。来源：MotherDuck。](https://motherduck.com/blog/flights-agent-native-ingest/)*

### Dagster 1.13 and Dagster skills

**4 月 9 日 · 框架与配套开源 Skills 发布**

[Dagster 1.13](https://dagster.io/blog/dagster-1-13-octopuss-garden)同时引入可复用的编码 Agent Skills 和分区感知资产检查。这对应两个互补需求：为 Agent 提供特定项目的调度指导，并在实际变更的分区上校验数据。Skills 是配套项目，不会替代 Dagster 自身的调度器和执行系统。

工具介绍：[Dagster](https://agenticdatastack.org/zh/resources/scheduler/dagster)。

## 运行时与沙箱：让工作跨运行持续

### LangSmith Managed Deep Agents

**8 月简报 · 托管产品公开 Beta**

LangChain 的 [8 月简报](https://www.langchain.com/blog/august-2026-langchain-newsletter)记录 Managed Deep Agents 进入公开 Beta，将持久执行、沙箱和追踪纳入托管运行环境。开源 Harness 与托管环境承担不同职责。评估组合体验时，除了答案质量，也需要检查中断前后的持久性、隔离和可检查性。

## 可观测性与评估：从失败走向经过测试的变更

### LangSmith Engine v2

**9 月 24 日 · 产品更新**

[Engine v2](https://www.langchain.com/blog/langsmith-engine-v2-redteam)于 9 月增加红队测试，以及对建议修复的自动测试。生产轨迹成为诊断与评估的输入，候选变更先经过检查，再交由人审核和部署。这缩短了从观察 Agent 失败，到为修复方案提供有效性证据的距离。

工具介绍：[LangSmith](https://agenticdatastack.org/zh/resources/agent-observability/langsmith)。

![LangSmith 的 Agent 开发生命周期图](https://cdn.prod.website-files.com/65c81e88c254bb0f97633a71/6ab3f15f85ef091b655a542b_agent%20development%20lifecycle.png)

*[Agent 开发生命周期。来源：LangChain。](https://www.langchain.com/blog/langsmith-engine-v2-redteam)*

## 下一轮评估可以从哪里开始

选一个业务工作流，跟踪四次交接：从问题到获批定义，从定义到允许访问的数据，从建议操作到可检查的执行，再从实际结果到经过审核的改进。逐项确认由谁负责，以及更换 Agent、模型或数据源后，哪些证据仍然保留。

以收入调查为例，仅检查 Agent 能否写出合法 SQL 还不够。它能否区分预订收入与确认收入？能否展示采用的定义、遵守用户权限、复现计算并解释失败运行？今年的产品公告提供了更多落地这些控制的位置，但不代表每一种集成都已经具备全部能力。

## 社区精选：通过具体例子理解全栈

- [语义层交互示例](https://agenticdatastack.org/zh/semantic-layer-example)：切换报表场景，观察共享指标定义如何影响结果。
- [本体交互示例](https://agenticdatastack.org/zh/ontology-example)：从零售业务问题出发，跟踪概念、关系与证据。
- [杭州 Meetup 回顾与回放](https://agenticdatastack.org/zh/events/hangzhou/2026)：重温社区对上下文、本体和记忆的讨论。演讲及[活动资料](https://agenticdatastack.org/zh/resources/events/hangzhou/2026)均为中文。
- [Lakeshore 本地 Demo](https://github.com/Datus-ai/lakeshore-retail-dosi-demo)：结合 DuckDB 数据和 DOSI 探索零售调查；执行新查询需要按仓库文档完成配置。

[按能力探索工具](https://agenticdatastack.org/zh/agentic-data-tools) · [订阅双周简报](https://agenticdatastack.org/zh/newsletter)
