import type {ComponentInfo} from './categories';

const repository = 'https://github.com/NVIDIA/auto-ontology';

// Documentation review only; no model endpoint or database was contacted.
export const nvidiaAutoOntology: ComponentInfo = {
  name: 'NVIDIA Auto Ontology',
  slug: 'nvidia-auto-ontology',
  description: 'Open-source ontology generation and governed business context for data agents, with metadata mappings, reviewed metrics and MCP access.',
  overview: {
    en: 'NVIDIA Auto Ontology drafts business concepts and data relationships from enterprise metadata, then lets experts review and certify their meaning. Agents use the resulting context to ground structured-data questions and inspect the SQL and evidence behind an answer. The library is Apache-2.0; configured model endpoints and external services have their own terms and costs.',
    zh: 'NVIDIA Auto Ontology 根据企业元数据起草业务概念与数据关系，再由领域专家审阅并认证其业务含义。Agent 使用这些上下文回答结构化数据问题，并检查答案对应的 SQL 与证据。项目采用 Apache-2.0；配置的模型端点及外部服务另有条款与费用。',
  },
  categorySlugs: ['semantic-layer'],
  categoryDescriptions: {
    'semantic-layer': {en: 'Reviewed business definitions and SQL metrics ground analytical questions; existing models can be exchanged through Apache Ossie.', zh: '通过审阅后的业务定义与 SQL 指标支撑分析问题，并借助 Apache Ossie 交换已有模型。'},
  },
  stackBlocks: ['ontology', 'semantic-layer', 'metadata', 'context-building-tools'],
  logo: '/images/projects/nvidia-auto-ontology.svg',
  github: repository,
  license: 'Apache-2.0',
  docsUrl: repository + '#quickstart',
  apiDocsUrl: repository + '/blob/main/docs/openapi/auto-ontology-api.json',
  reviewedAt: '2026-12-09',
  mcpSupport: true,
  mcpRole: 'server',
  mcpServerUrl: repository + '/blob/main/docs/mcp.md',
  cliSupport: false,
  agentSkills: ['setup', 'management', 'query'].map(name => ({name: 'nvidia-ontology-' + name, url: repository + '/tree/main/skills/nvidia-ontology-' + name})),
  integrationNotes: {
    mcp: {en: 'The documented MCP server offers read-only context and question tools, using the signed-in user’s permissions against an existing deployment.', zh: '官方 MCP 服务提供只读上下文与问答工具，按登录用户权限连接已有部署。'},
    cli: {en: 'Use the documented REST API, Compose deployment and agent skills. A standalone application CLI was not verified; the uvx MCP launcher starts a client-facing server, not the full application.', zh: '可使用官方 REST API、Compose 部署及 Agent Skills。本次未核实独立应用 CLI；uvx MCP 启动命令运行的是对客户端的服务，不会启动完整应用。'},
    skills: {en: 'Official skills cover setup, ontology management and querying. Follow their prerequisites and review changes before publishing a model.', zh: '官方 Skills 覆盖安装接入、本体管理与查询；按各自前置条件配置，并在发布模型前审阅变更。'},
  },
  mainFeatures: [
    'Draft concepts, mappings and relationships from schemas, metadata and query history, with expert review and certification',
    'Connect business terms to source tables, columns, reviewed SQL metrics and lineage',
    'Ground analytical questions in retrieved definitions, validate generated queries and return SQL and execution steps',
    'Import and export semantic models through Apache Ossie-compatible YAML',
    'Expose read-only MCP tools and a token-authenticated REST API to external agents',
    'Self-host with Docker Compose or the documented Helm deployment; models and source databases require separate configuration',
  ],
  externalLinks: [
    {title: 'Official project and quickstart', url: repository, description: 'Project scope, expert certification, model prerequisites and the Compose quickstart.'},
    {title: 'Architecture and grounding workflow', url: repository + '/blob/main/docs/architecture.md', description: 'Ontology generation, question answering, source mappings and query validation.'},
    {title: 'MCP integration', url: repository + '/blob/main/docs/mcp.md', description: 'Read-only tools, authentication and connection to an existing deployment.'},
    {title: 'REST API schema', url: repository + '/blob/main/docs/openapi/auto-ontology-api.json', description: 'Documented public API operations and request schemas.'},
    {title: 'Deployment guide', url: repository + '/blob/main/DEPLOYMENT.md', description: 'Helm deployment and configuration boundaries.'},
    {title: 'Source license and released versions', url: repository + '/releases/tag/v1.3.0', description: 'Released v1.3.0; check its source license and release-specific setup before deployment.'},
  ],
  ontologyEvidence: {
    reviewedAt: '2026-12-09', mode: 'native', status: 'released',
    release: {status: 'released', sourceUrl: repository + '/releases/tag/v1.3.0', note: 'Published v1.3.0; a release tag is not a managed-service GA claim.'},
    sources: [{url: repository, title: {en: 'Official project and quickstart', zh: '官方项目与快速入门'}, description: {en: 'Project scope, expert certification, model prerequisites and the Compose quickstart.', zh: '项目范围、专家认证、模型前置条件与 Compose 快速入门。'}}],
  },
  relatedResources: [
    {href: '/resources/ontology#ontology-guide-title', title: {en: 'Choose an ontology layer', zh: '选择本体层工具'}, description: {en: 'Compare modeling, mappings, validation and access boundaries.', zh: '比较建模、映射、验证与访问边界。'}},
    {href: '/ontology-example', title: {en: 'Explore ontology relationships in a retail scenario', zh: '在零售场景中理解本体关系'}, description: {en: 'A separate teaching example of business roles, mappings and evidence, not an Auto Ontology integration.', zh: '通过独立教学示例理解业务角色、映射与证据；该示例不是 Auto Ontology 的集成演示。'}},
  ],
};
