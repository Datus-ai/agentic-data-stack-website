# Agentic Data Stack

[社区网站](https://agenticdatastack.org/zh) · [English](README.md) · [订阅双周简报](https://agenticdatastack.org/zh/newsletter)

一个开放、厂商中立、实践驱动的技术社区，探索 Data Agent 与下一代数据基础设施。

Agentic Data Stack 指面向 AI Agent 设计和演进的数据技术栈，使 Agent 能够理解数据与业务上下文，并在受治理、可验证的条件下完成数据发现、开发、分析和运维等任务。我们连接 Data Agent 开发者、数据工程师、架构师、AI 研究者、企业实践团队和开源社区，分享真实架构、生产经验，也讨论遇到的问题与失败的尝试。

## 从这里开始

| 你想了解什么 | 入口 |
| --- | --- |
| 技术栈的整体架构 | [按类别浏览 The Stack](https://agenticdatastack.org/zh/stack) |
| 工作流可以使用哪些工具 | [Agentic Data Stack 工具目录](https://agenticdatastack.org/zh/agentic-data-tools)，按能力、层次或技术板块筛选 |
| 一个具体的业务分析示例 | [交互式语义层示例](https://agenticdatastack.org/zh/semantic-layer-example)，用虚构数据检查指标定义、粒度与重复计数 |
| 产品进展与实践洞察 | [动态与洞察](https://agenticdatastack.org/zh/insights) |
| 社区分享与活动资料 | [学习资源](https://agenticdatastack.org/zh/resources)与[活动](https://agenticdatastack.org/zh/events) |
| 通过邮件接收双周精选 | [阅读往期并订阅双周简报](https://agenticdatastack.org/zh/newsletter) |

## 沿着工作流理解技术栈

- **[Data Agents](https://agenticdatastack.org/zh/agentic-data-tools?layer=data-agents)**：面向数据发现、开发、分析和运维的规划与执行，以及帮助 Agent 理解任务的元数据、语义与业务上下文。
- **[Modern Data Stack](https://agenticdatastack.org/zh/agentic-data-tools?layer=modern-data-stack)**：Agent 处理数据所依赖的存储、查询、湖表格式与流水线。
- **[Agent 基础设施](https://agenticdatastack.org/zh/agentic-data-tools?layer=agent-infra)**：支撑 Agent 工作流的编排、记忆、沙箱、工具接入与可观测性。

治理、验证和人的协作贯穿以上三层。一个工具可以覆盖多种能力，目录页会列出相关来源与可用状态。

可以从[语义层](https://agenticdatastack.org/zh/resources/semantic-layer)、[数据目录](https://agenticdatastack.org/zh/resources/catalog-service)或 [Agentic BI](https://agenticdatastack.org/zh/resources/bi-tools) 指南开始，也可以查看 [Agent Memory 工具](https://agenticdatastack.org/zh/resources/agent-memory)。

## 提交工具或分享经验

[提交工具到目录](https://agenticdatastack.org/zh/agentic-data-tools#submit-tool)。页面提供带填写指引的 GitHub Issue 入口，以及一段可交给 Agent 的提示词，帮助整理完整的工具资料。也可以[直接打开工具提交表单](https://github.com/Datus-ai/agentic-data-stack-website/issues/new?template=tool-entry-zh.yml)。

请提供官方来源、与数据工作流相关的能力、安装或访问方式，以及功能的可用范围。产品动态为选填项。维护者核查资料后，再准备网站改动。字段如何对应工具页，见[提交说明](docs/TOOL-SUBMISSIONS.md)。

如果你想交流真实架构、生产经验或尚未解决的问题，可以[提交社区分享提案](https://agenticdatastack.org/zh/cfp)。如需修正现有页面，请在 [Issue](https://github.com/Datus-ai/agentic-data-stack-website/issues) 中提供页面地址与支持来源。

## 保持联系

[双周简报](https://agenticdatastack.org/zh/newsletter) · [Luma 活动日历](https://luma.com/AgenticDataStack) · [LinkedIn](https://www.linkedin.com/company/agentic-data-stack/)

也可以通过 RSS 阅读：[中文动态与洞察](https://agenticdatastack.org/zh/feed.xml)、[英文动态与洞察](https://agenticdatastack.org/feed.xml)、[仅英文双周简报](https://agenticdatastack.org/digest.xml)。订阅 RSS 不会同时订阅邮件。

## 参与网站开发

新建或修改页面前，请先阅读 [Agent 指引](AGENTS.md)和[网站设计规范](docs/DESIGN-STANDARDS.md)。

本仓库保存社区网站的源文件，使用 Next.js 静态导出，再应用设计师提供的主题。需要 Node.js、npm，以及 Python 3.9 或以上版本的标准库。

```sh
npm ci
npm run dev
```

设计主题预览地址为 `http://localhost:8001`。开发命令会先构建再启动预览；内容修改后，需要重新构建以刷新此预览。

- `npm run build`：导出 Next.js 内容，应用设计主题并检查站内链接。部署产物位于 `out/`。
- `npm run dev:prototype`：在 8002 端口运行原始 Next.js 开发视图，用于修改内容与组件。
- 主题源文件位于 `scripts/designer-theme/`。请修改源文件，不要直接编辑 `out/` 或 `.designer-source/`。
- [内容与分类](docs/STACK-CONTENT.md) · [工具提交](docs/TOOL-SUBMISSIONS.md) · [RSS](docs/rss.md) · [设计主题集成说明](docs/DESIGN-MERGE-REVIEW.md)

由 [Datus.ai](https://datus.ai) 赞助。
