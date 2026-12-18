# 下一期双周简报：Datus Agent 与 DOSI 草稿条目

编辑备注：这是 12 月 10–11 日发布、上期尚未覆盖的补充条目。原始发布日期属于上期覆盖时间；编排下期时保留实际日期，不将其写成下半月新发布。此文件不会自动上线或发送。

## Data Agents

### Datus Agent 0.4.7 扩展数据源并完善语义建模

12 月 11 日发布的 [Datus Agent 0.4.7](https://github.com/Datus-ai/Datus-agent/releases/tag/v0.4.7) 新增 Databricks SQL、SQL Server 和 MongoDB 适配器；MongoDB 的 SQL 查询只读且限单个集合。语义建模升级至 Ossie 0.3 与 DOSI 0.2.3，支持会话内追问及按模型呈现变更。升级时需检查发行说明中的独立 API、Web 与网络 MCP 服务 Token 认证变更。

先了解 [Datus Agent](<https://agenticdatastack.org/zh/resources/data-agents/datusai?via=biweekly-newsletter>)，再查看 [DOSI](<https://agenticdatastack.org/zh/resources/semantic-layer/dosi?via=biweekly-newsletter>) 如何提供语义查询执行。[Lakeshore 示例](https://github.com/Datus-ai/lakeshore-retail-dosi-demo) 包含本地 DuckDB 数据与零售问题调查流程，可供实际体验。

## 语义层

### DOSI 0.2.3 更新查询规划与可移植语义模型

[DOSI 0.2.3 发布说明](https://dosi.datus.ai/release-notes/#023)介绍新的默认规划器与 Ossie 0.3 可移植表达式；仓库不支持的计算会在执行前报错。升级说明还涉及 NULL 分组行为和模型迁移，切换现有工作负载前应先核对。[PyPI 记录 0.2.3 于 12 月 10 日发布](https://pypi.org/project/dosi-engine/0.2.3/)，随后在 12 月 14 日发布 [Python 包 0.2.4](https://pypi.org/project/dosi-engine/0.2.4/)；不要仅凭包版本号推断新增功能。

阅读 [DOSI 产品介绍](<https://agenticdatastack.org/zh/resources/semantic-layer/dosi?via=biweekly-newsletter>)，或体验[本地 Lakeshore 示例](https://github.com/Datus-ai/lakeshore-retail-dosi-demo)。示例中的仪表盘与报告保存了已有查询结果；执行新的语义查询需按 README 安装 DOSI。

[订阅双周简报](<https://agenticdatastack.org/zh/newsletter?via=biweekly-newsletter>)，获取精选 Data Agent 发布与实践洞察。
