import type {ComponentInfo} from './categories';

// First-party review: December 10, 2026. Streaming Agents is explicitly Beta.
export const streamkap: ComponentInfo = {
  name: 'Streamkap',
  slug: 'streamkap',
  description: 'Managed CDC and streaming pipelines for fresh agent data, with operational MCP and CLI; record-processing Streaming Agents are Beta.',
  overview: {
    en: 'Streamkap moves database changes into analytical destinations and Kafka topics, with snapshots, schema handling and in-flight transforms. For a Data Agent, it can keep operational data current or expose pipeline operations through authenticated MCP and CLI access. Its separate Streaming Agents feature processes records with models and tools and is Beta. The platform is commercial, including BYOC; installing the client tools does not start the data platform.',
    zh: 'Streamkap 将数据库变更送入分析目标与 Kafka topic，提供快照、Schema 处理和流内转换。它可为 Data Agent 保持业务数据更新，也可通过经过身份验证的 MCP 与 CLI 开放流水线操作。另有使用模型和工具处理记录的 Streaming Agents，目前为 Beta。平台为商业产品，包含 BYOC 部署；安装客户端工具不会启动数据平台。',
  },
  seoTitle: {
    en: 'Streamkap: Real-Time CDC, Streaming Agents, MCP & CLI',
    zh: 'Streamkap：实时 CDC、Streaming Agents、MCP 与 CLI',
  },
  website: 'https://streamkap.com/',
  license: 'Commercial platform; Elastic-2.0 tools',
  logo: '/images/projects/streamkap.svg',
  docsUrl: 'https://docs.streamkap.com/',
  apiDocsUrl: 'https://docs.streamkap.com/api-reference',
  reviewedAt: '2026-12-10',
  mcpSupport: true,
  mcpRole: 'server',
  mcpServerUrl: 'https://docs.streamkap.com/mcp-server',
  cliSupport: true,
  cliName: 'streamkap',
  cliDocsUrl: 'https://docs.streamkap.com/cli',
  cliInstall: 'npm install -g @streamkap/tools@0.11.0',
  agentSkills: [],
  categorySlugs: ['data-agents'],
  categoryDescriptions: {
    'data-agents': {
      en: 'Streaming Agents (Beta) consume a Kafka topic, call a model and optional tools, then write results or failed records to output topics. This is separate from external assistants operating pipelines through MCP.',
      zh: 'Streaming Agents（Beta）消费 Kafka topic，调用模型和可选工具，将结果或失败记录写入输出 topic；与通过 MCP 管理流水线的外部助手分别提供。',
    },
  },
  stackBlocks: ['etl-tools', 'streaming-engine', 'data-analytic-agents'],
  stackLayers: ['modern-data-stack', 'data-agents'],
  integrationNotes: {
    mcp: {
      en: 'The authenticated operational server wraps platform APIs. OAuth permits selected reads and operations but blocks deletion and connector resets. Project Key tool scope is enforced by the server. The credential-free docs MCP only searches documentation; Beta Streaming Agents can also call external MCP tools.',
      zh: '经过身份验证的运维 MCP 封装平台 API。OAuth 允许选定的读取和操作，但阻止删除及连接器重置；Project Key 的工具范围由服务端执行。免凭据的文档 MCP 仅检索文档；Beta Streaming Agents 还可调用外部 MCP 工具。',
    },
    cli: {
      en: 'The reviewed 0.11.0 package requires Node.js 22.12.0 or newer, stricter than the CLI page’s Node 20 text. The CLI manages an existing account; it does not launch Kafka, Flink or Streamkap. Piped destructive commands skip confirmations, so scope credentials and review writes separately.',
      zh: '本次核对的 0.11.0 工具包要求 Node.js 22.12.0 或更新版本，高于 CLI 页面写的 Node 20。CLI 管理现有账户，不启动 Kafka、Flink 或 Streamkap。破坏性命令在管道输出模式下跳过确认，需限制凭据范围并单独审核写操作。',
    },
    skills: {
      en: 'No Agent Skills package was verified in this review. MCP workflow prompts are operational guidance exposed by the server, not verified SKILL.md packages.',
      zh: '本次未核实到 Agent Skills 包。MCP 工作流提示词是服务端提供的操作指导，不作为已核实的 SKILL.md 包展示。',
    },
  },
  mainFeatures: [
    'Capture database changes and deliver them to supported warehouses, lakehouses, object stores or Kafka destinations; connector requirements and delivery semantics vary.',
    'Backfill historical rows using source snapshots, with incremental, blocking and parallel options subject to connector and key requirements.',
    'Propagate supported schema changes with destination-specific behavior; historical values for newly added columns can require a separate snapshot.',
    'Filter, enrich, join and route streaming records with the available transform types; Un Nesting and Toast Handling remain listed as coming soon.',
    'Use authenticated REST, CLI, Terraform or operational MCP to inspect and manage resources, logs, lag, schemas and usage; direct Kafka access has separate credentials.',
    'Run Streaming Agents (Beta) over one input topic with model/tool calls, optional output-schema checks and a dead-letter topic for failed records.',
    'Preview a Beta agent on one record before deployment; preview makes real model/tool calls, while memory and Script tools only execute after deployment.',
    'Choose commercial Streamkap Cloud or BYOC. BYOC places the managed data plane in your cloud account while Streamkap hosts the control plane.',
  ],
  externalLinks: [
    {title: 'Connectors and platform documentation', url: 'https://docs.streamkap.com/', description: 'Source and destination setup, prerequisites and supported integrations.'},
    {title: 'Snapshots and backfilling', url: 'https://docs.streamkap.com/snapshots', description: 'Snapshot modes, primary-key requirements and historical backfill behavior.'},
    {title: 'Schema evolution', url: 'https://docs.streamkap.com/schema-evolution-support', description: 'Destination-specific behavior for added, removed, renamed and retyped columns.'},
    {title: 'Streaming transforms and availability', url: 'https://docs.streamkap.com/transforms', description: 'Available transforms versus those still marked coming soon.'},
    {title: 'External agents and integration paths', url: 'https://docs.streamkap.com/agents', description: 'Separate platform operations from record-processing Streaming Agents.'},
    {title: 'Operational MCP and documentation MCP', url: 'https://docs.streamkap.com/mcp-server', description: 'OAuth, API credentials, tool restrictions and the separate read-only documentation endpoint.'},
    {title: 'Project Keys and server-side tool scoping', url: 'https://docs.streamkap.com/project-keys', description: 'API roles, MCP tool profiles and separate Kafka access capabilities.'},
    {title: 'Streamkap CLI', url: 'https://docs.streamkap.com/cli', description: 'Authentication, read commands, JSON output and non-interactive destructive behavior.'},
    {title: 'Published tools package 0.11.0', url: 'https://www.npmjs.com/package/@streamkap/tools/v/0.11.0', description: 'Package version, Node engine requirement, executable names and Elastic-2.0 tool license.'},
    {title: 'Streaming Agents (Beta)', url: 'https://docs.streamkap.com/streaming-agents', description: 'Kafka-record processing, model/tool loops, output validation and feature maturity.'},
    {title: 'Build and preview a streaming agent', url: 'https://docs.streamkap.com/streaming-agents-build', description: 'Input fields, tool choices, scalar output schemas and preview-versus-deployment limits.'},
    {title: 'BYOC architecture', url: 'https://docs.streamkap.com/bring-your-own-cloud-byoc', description: 'Hosted control plane and managed data plane in the customer cloud account.'},
    {title: 'Commercial plans and service boundaries', url: 'https://streamkap.com/pricing', description: 'Free and paid service plans; quotas and deployment options depend on the plan.'},
  ],
  commandExamples: [
    {
      title: {en: 'Install the reviewed client tools and inspect help', zh: '安装已核对的客户端工具并查看帮助'},
      description: {
        en: 'Requires Node.js 22.12.0+ according to the published 0.11.0 package. Installs CLI/MCP executables, not the platform. Version and help commands do not need account credentials.',
        zh: '依据已发布的 0.11.0 工具包，要求 Node.js 22.12.0+。安装 CLI／MCP 可执行工具，不部署平台；查看版本和帮助不需要账户凭据。',
      },
      code: 'npm install -g @streamkap/tools@0.11.0\nstreamkap --version\nstreamkap --help',
      sourceUrl: 'https://www.npmjs.com/package/@streamkap/tools/v/0.11.0',
    },
    {
      title: {en: 'List existing pipelines as JSON', zh: '以 JSON 列出现有流水线'},
      description: {
        en: 'First configure a scoped account credential through the documented authentication flow. This reads existing pipelines; it neither creates one nor starts a service. No credentials are included in the example.',
        zh: '先按官方身份验证流程配置限制权限的账户凭据。此命令读取现有流水线，不创建流水线或启动服务；示例不包含凭据。',
      },
      code: 'streamkap pipelines list --json',
      sourceUrl: 'https://docs.streamkap.com/cli',
    },
  ],
  relatedResources: [
    {
      href: '/resources/etl-elt-tools',
      title: {en: 'Explore data ingestion and transformation tools', zh: '查看数据接入与转换工具'},
      description: {en: 'Compare the surrounding connectors and transformation projects in the Stack.', zh: '查看 Stack 中的连接器与转换项目，区分数据移动和模型调用。'},
    },
    {
      href: '/resources/data-agents',
      title: {en: 'Explore Data Agents', zh: '查看 Data Agents'},
      description: {en: 'Distinguish streaming record processing from conversational analysis and database development.', zh: '区分流式记录处理、对话式分析与数据库开发等使用场景。'},
    },
    {
      href: '/blog/agentic-data-stack-evaluation-framework',
      title: {en: 'Evaluate freshness, permissions and recovery', zh: '评估数据新鲜度、权限与恢复'},
      description: {en: 'Test source lag, schema changes, rejected output and authorized actions against a real task.', zh: '结合具体任务验证源端延迟、Schema 变化、输出拒绝和操作授权。'},
    },
  ],
};
