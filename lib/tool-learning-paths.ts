import type { ComponentInfo } from './categories';

type Bilingual = { en: string; zh: string };
export type ToolLearningLink = { href: string; title: Bilingual; description: Bilingual };

const framework = '/blog/agentic-data-stack-evaluation-framework';
const memoryDigest = '/blog/data-agent-ontology-memory-digest-november-2026-part-1';
const workflowDigest = '/blog/data-agent-workflows-mcp-observability-digest-november-2026-part-2';

// These are reading paths, not claims that a guide demonstrates this product.
export const toolLearningPaths: Record<string, ToolLearningLink[]> = {
  'catalog-service': [{
    href: '/resources/catalog-service#catalog-guide-title',
    title: { en: 'Choose a catalog for agent workflows', zh: '为 Agent 工作流选择数据目录' },
    description: { en: 'Separate metadata discovery, table access and credentials with a practical selection guide.', zh: '通过选型指南，区分元数据发现、表访问与凭据交付的职责。' },
  }],
  'lake-format': [{
    href: framework,
    title: { en: 'Evaluate versioning and recovery', zh: '评估版本管理与恢复能力' },
    description: { en: 'Use the framework to examine data snapshots, rollback and repeatable agent operations.', zh: '借助评估框架，检查数据快照、回滚与 Agent 操作的可重复性。' },
  }],
  'sql-engine': [{
    href: framework,
    title: { en: 'Evaluate agent-facing query execution', zh: '评估面向 Agent 的查询执行' },
    description: { en: 'Review query interfaces, structured errors, interactive latency and batch cost in the evaluation framework.', zh: '通过评估框架检查查询接口、结构化错误、交互延迟与批处理成本。' },
  }],
  'semantic-layer': [{
    href: '/semantic-layer-example',
    title: { en: 'Try a semantic layer teaching example', zh: '体验语义层教学示例' },
    description: { en: 'Inspect definitions, SQL and results with fictional data. A general teaching example, not a product integration or benchmark.', zh: '用虚构数据检查指标定义、SQL 与结果。通用教学示例，不代表本工具的集成或性能评测。' },
  }],
  'ontology': [{
    href: memoryDigest,
    title: { en: 'Explore ontology and business context', zh: '了解本体与业务上下文' },
    description: { en: 'Read the November 1–15 digest on business ontology developments and their implications for data agents.', zh: '阅读 11 月 1–15 日简报，了解业务本体进展及其对 Data Agent 的意义。' },
  }],
  'etl-elt-tools': [{
    href: framework,
    title: { en: 'Evaluate repeatable data pipelines', zh: '评估可重复执行的数据流水线' },
    description: { en: 'Examine idempotent operations, versioned jobs and recovery from partial failure with the six-principle framework.', zh: '借助六项原则，检查幂等操作、任务版本管理与部分失败后的恢复。' },
  }],
  'bi-tools': [{
    href: '/resources/bi-tools#bi-guide-title',
    title: { en: 'Compare agent access to BI', zh: '对比 Agent 使用 BI 的路径' },
    description: { en: 'Explore MCP, APIs and analytics as code, then check metric definitions, permissions and reproducible results.', zh: '了解 MCP、API 与分析即代码，并检查指标口径、权限和结果可复现性。' },
  }],
  'data-agents': [{
    href: workflowDigest,
    title: { en: 'Read about data agent workflows', zh: '阅读 Data Agent 工作流进展' },
    description: { en: 'The November 16–30 digest connects analytical agents, business context, tool access and evaluation.', zh: '11 月 16–30 日简报串联分析 Agent、业务上下文、工具访问与评估。' },
  }],
  'scheduler': [{
    href: framework,
    title: { en: 'Evaluate workflow execution and recovery', zh: '评估工作流执行与恢复' },
    description: { en: 'Review repeatable jobs, structured execution status and recovery after partial failure.', zh: '检查任务的可重复执行、结构化执行状态与部分失败后的恢复。' },
  }, {
    href: memoryDigest,
    title: { en: 'Read about long-running agent work', zh: '阅读长时 Agent 任务进展' },
    description: { en: 'The November 1–15 digest examines asynchronous execution, orchestration and resumable work.', zh: '11 月 1–15 日简报讨论异步执行、任务编排与可恢复的工作。' },
  }],
  'graph-database': [{
    href: '/blog/datus-business-context-hangzhou',
    title: { en: 'Explore graphs and business context', zh: '理解图与业务上下文' },
    description: { en: 'A talk write-up examines ontology and reusable business knowledge for data agents; it is not a graph database comparison.', zh: '通过演讲整理，理解本体与可复用业务知识如何帮助 Data Agent；这不是图数据库产品对比。' },
  }],
  'data-platforms': [{
    href: framework,
    title: { en: 'Evaluate an agent-ready data platform', zh: '评估 Agent-ready 数据平台' },
    description: { en: 'Check interfaces, versioning, scalability and execution reliability across six principles.', zh: '从六项原则检查接口、版本管理、弹性与执行可靠性。' },
  }],
  'vector-databases': [{
    href: framework,
    title: { en: 'Evaluate the agent-facing interface', zh: '评估面向 Agent 的接口' },
    description: { en: 'Apply the interface, versioning and recovery checks to a retrieval workflow. This is not a retrieval-quality benchmark.', zh: '把接口、版本管理与恢复检查用于检索工作流；此框架不提供检索质量基准。' },
  }],
  'agent-frameworks': [{
    href: memoryDigest,
    title: { en: 'Explore orchestration and long-running agents', zh: '了解编排与长时 Agent 任务' },
    description: { en: 'Read the November 1–15 digest on memory, asynchronous execution and orchestration updates.', zh: '阅读 11 月 1–15 日简报，了解记忆、异步执行与编排进展。' },
  }],
  'tool-integrations': [{
    href: workflowDigest,
    title: { en: 'Understand workflow guidance over MCP', zh: '理解通过 MCP 提供工作流指导' },
    description: { en: 'The November 16–30 digest separates Skills guidance, tool access, authentication and enforced permissions.', zh: '11 月 16–30 日简报区分 Skills 指导、工具访问、身份认证与实际执行的权限。' },
  }],
  'agent-memory': [{
    href: '/resources/agent-memory#memory-guide-title',
    title: { en: 'Design memory for data workflows', zh: '设计数据工作流中的记忆' },
    description: { en: 'Compare memory, retrieval and checkpoints, then test freshness, isolation and correction in a data analysis task.', zh: '区分记忆、检索与检查点，再用数据分析任务验证时效、隔离与纠错。' },
  }, {
    href: memoryDigest,
    title: { en: 'Read about memory and persistent context', zh: '阅读记忆与持久上下文进展' },
    description: { en: 'The November 1–15 digest explores persistent memory and the boundaries of long-running agent work.', zh: '11 月 1–15 日简报关注持久记忆与长时 Agent 任务的边界。' },
  }],
  'agent-sandbox': [{
    href: framework,
    title: { en: 'Evaluate an agent execution environment', zh: '评估 Agent 执行环境' },
    description: { en: 'Review environment versioning, lightweight setup, scaling and recovery. Check product-specific isolation in its official documentation.', zh: '检查环境版本、轻量接入、弹性与恢复；具体隔离机制仍需核对产品官方文档。' },
  }],
  'agent-observability': [{
    href: workflowDigest,
    title: { en: 'Connect traces to analytical outcomes', zh: '把执行轨迹与分析结果联系起来' },
    description: { en: 'Read the November 16–30 digest on Agent Lake architecture, evaluation evidence and reviewable data agent results.', zh: '阅读 11 月 16–30 日简报，了解 Agent Lake 架构、评估证据与可复核的 Data Agent 结果。' },
  }],
};

const newsletter: ToolLearningLink = {
  href: '/newsletter',
  title: { en: 'Read and subscribe to the biweekly digest', zh: '阅读并订阅双周简报' },
  description: { en: 'Preview recent editions, then choose to receive data agent releases, open-source updates and practical insights every two weeks.', zh: '先阅读最近的简报，再选择订阅邮件，每两周接收 Data Agent 发布、开源进展与实践洞察。' },
};

export function getToolLearningLinks(categorySlug: string, relatedResources: ComponentInfo['relatedResources'] = []): ToolLearningLink[] {
  const destination = (href: string) => href.split('#')[0].replace(/\/$/, '');
  const existing = new Set(relatedResources.map(link => destination(link.href)));
  const reading = toolLearningPaths[categorySlug]?.find(link => !existing.has(destination(link.href)));
  return [...(reading ? [reading] : []), ...(!existing.has(newsletter.href) ? [newsletter] : [])];
}
