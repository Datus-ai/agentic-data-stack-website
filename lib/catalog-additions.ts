import type {ComponentInfo} from './categories';

// Reviewed against versioned first-party sources on 2026-12-10.
export const catalogAdditions: ComponentInfo[] = [
  {
    "name": "DataHub",
    "slug": "datahub",
    "description": "Open-source metadata catalog with lineage, business context and MCP access for Data Agents; DataHub Cloud provides managed commercial services.",
    "overview": {
      "en": "DataHub connects technical metadata, ownership, lineage and business definitions so people and Data Agents can find and understand data assets. Run DataHub Core yourself or choose DataHub Cloud. MCP and the Agent Context Kit supply catalog context; permissions and execution against the underlying data systems remain separate responsibilities.",
      "zh": "DataHub 将技术元数据、负责人、血缘和业务定义连接起来，帮助人和 Data Agent 发现并理解数据资产。可自行部署 DataHub Core，也可选择 DataHub Cloud。MCP 与 Agent Context Kit 提供目录上下文；底层数据系统的查询执行与权限仍需分别配置。"
    },
    "seoTitle": {
      "en": "DataHub for Data Agents: Metadata Catalog, MCP & Core vs Cloud",
      "zh": "DataHub：面向 Data Agent 的元数据目录、MCP 与 Core／Cloud"
    },
    "website": "https://datahub.com/",
    "github": "https://github.com/datahub-project/datahub",
    "license": "Apache-2.0",
    "logo": "/images/projects/datahub.svg",
    "docsUrl": "https://docs.datahub.com/docs/features",
    "apiDocsUrl": "https://docs.datahub.com/docs/metadata-ingestion/as-a-library",
    "reviewedAt": "2026-12-10",
    "mcpSupport": true,
    "mcpRole": "server",
    "mcpServerUrl": "https://docs.datahub.com/docs/features/feature-guides/mcp",
    "cliSupport": true,
    "cliName": "datahub",
    "cliDocsUrl": "https://docs.datahub.com/docs/cli",
    "cliInstall": "python3 -m pip install --upgrade acryl-datahub",
    "agentSkills": [],
    "stackBlocks": [
      "metadata",
      "data-context-store",
      "context-building-tools"
    ],
    "integrationNotes": {
      "mcp": {
        "en": "Core can use the official self-hosted MCP server; Cloud also offers managed access. Authentication and enabled mutation tools determine what an agent can change. Context Platform custom servers are private beta.",
        "zh": "Core 可使用官方自建 MCP 服务，Cloud 另有托管接入。身份与已开启的修改工具决定 Agent 的操作范围；Context Platform 定制服务为私有 Beta。"
      },
      "cli": {
        "en": "The datahub CLI installs separately. The Docker quickstart launches a local evaluation service; datahub version and --help only inspect the client.",
        "zh": "datahub CLI 需单独安装。Docker quickstart 用于启动本地评估服务；datahub version 和 --help 仅检查客户端。"
      },
      "skills": {
        "en": "The Agent Context Kit is a Python integration and MCP is a protocol interface. Cloud connector/plugins are not treated here as a separately verified Agent Skills package.",
        "zh": "Agent Context Kit 是 Python 集成，MCP 是协议接口；这里不将 Cloud 连接器或插件视为已独立核实的 Agent Skills 包。"
      }
    },
    "commandExamples": [
      {
        "title": {
          "en": "Install the CLI in an isolated Python environment",
          "zh": "在独立 Python 环境中安装 CLI"
        },
        "description": {
          "en": "Requires Python 3.10+. Activate this environment whenever using its CLI.",
          "zh": "需要 Python 3.10 及以上；使用该 CLI 时需激活对应环境。"
        },
        "code": "python3 -m venv .venv\nsource .venv/bin/activate\npython3 -m pip install --upgrade acryl-datahub\ndatahub version",
        "sourceUrl": "https://docs.datahub.com/docs/cli"
      },
      {
        "title": {
          "en": "Start a local evaluation service",
          "zh": "启动本地评估服务"
        },
        "description": {
          "en": "Requires a running Docker engine and Compose v2. Follow the official resource and authentication prerequisites before using the instance.",
          "zh": "需要运行中的 Docker 和 Compose v2；按官方说明配置资源与身份验证。"
        },
        "code": "datahub docker quickstart",
        "sourceUrl": "https://docs.datahub.com/docs/quickstart"
      },
      {
        "title": {
          "en": "Inspect client commands",
          "zh": "查看客户端命令"
        },
        "description": {
          "en": "Lists CLI options; this does not start DataHub or connect to a production catalog.",
          "zh": "列出 CLI 选项；此命令不会启动 DataHub，也不会连接生产目录。"
        },
        "code": "datahub --help",
        "sourceUrl": "https://docs.datahub.com/docs/cli"
      }
    ],
    "relatedResources": [
      {
        "title": {
          "en": "Choose a catalog for Agent workflows",
          "zh": "为 Agent 工作流选择数据目录"
        },
        "description": {
          "en": "Compare metadata discovery, data access, credentials and change tracking.",
          "zh": "对照元数据发现、数据访问、凭据与变更追踪的职责。"
        },
        "href": "/resources/catalog-service#catalog-guide-title"
      }
    ],
    "mainFeatures": [
      "Find datasets, dashboards and other assets with their ownership, documentation and business terms.",
      "Traverse table and column lineage to understand dependencies and the impact of a change.",
      "Use the self-hosted MCP server with DataHub Core or choose the managed DataHub Cloud endpoint.",
      "Supply schema and query context through MCP tools or the Python Agent Context Kit.",
      "Keep catalog mutations explicitly enabled and scoped to the identity used by the agent.",
      "Operate metadata ingestion and common catalog tasks with the datahub CLI and APIs.",
      "Distinguish Core from Cloud-only services; custom scoped MCP servers belong to the Context Platform private beta."
    ],
    "externalLinks": [
      {
        "title": "DataHub concepts",
        "url": "https://docs.datahub.com/docs/features",
        "description": "Catalog entities, business context, ownership and discovery."
      },
      {
        "title": "MCP server guide",
        "url": "https://docs.datahub.com/docs/features/feature-guides/mcp",
        "description": "Core self-hosting, Cloud hosting, authentication and read/write tools."
      },
      {
        "title": "Agent Context Kit",
        "url": "https://docs.datahub.com/docs/dev-guides/agent-context/agent-context",
        "description": "Use metadata tools from Python agent frameworks."
      },
      {
        "title": "DataHub lineage",
        "url": "https://docs.datahub.com/docs/features/feature-guides/lineage",
        "description": "Inspect upstream and downstream dependencies at table and column level."
      },
      {
        "title": "CLI and local quickstart",
        "url": "https://docs.datahub.com/docs/quickstart",
        "description": "Install the CLI and launch a local Docker evaluation instance."
      },
      {
        "title": "CLI reference",
        "url": "https://docs.datahub.com/docs/cli",
        "description": "CLI configuration, named profiles, ingestion and metadata operations."
      },
      {
        "title": "Core and Cloud boundaries",
        "url": "https://docs.datahub.com/docs/managed-datahub/managed-datahub-overview",
        "description": "Separate the open-source project from managed commercial features."
      },
      {
        "title": "Python metadata API",
        "url": "https://docs.datahub.com/docs/metadata-ingestion/as-a-library",
        "description": "Programmatic metadata integration and emission."
      }
    ]
  },
  {
    "name": "OpenMetadata",
    "slug": "openmetadata",
    "description": "Open-source metadata catalog with asset history, lineage, built-in MCP and Beta ontology / knowledge graph features; Collate is the separate commercial platform.",
    "overview": {
      "en": "OpenMetadata brings asset discovery, metadata history, lineage and governance into one catalog. Its built-in MCP server gives Agents access to that context. Ontology entities connect business concepts with assets; the RDF knowledge graph and Ontology Explorer are Beta. The ingestion/CLI package has its own Collate Community License. Collate adds a separate commercial platform and Ontology Studio.",
      "zh": "OpenMetadata 将资产发现、元数据历史、血缘和治理放入统一目录，通过内置 MCP 服务向 Agent 提供上下文。本体实体将业务概念与数据资产关联；RDF 知识图谱和 Ontology Explorer 处于 Beta。采集／CLI 包另用 Collate Community License；Collate 另行提供商业平台与 Ontology Studio。"
    },
    "seoTitle": {
      "en": "OpenMetadata for AI Agents: MCP, Catalog & Beta Ontology",
      "zh": "OpenMetadata：AI Agent 数据目录、MCP 与 Beta 本体能力"
    },
    "website": "https://open-metadata.org/",
    "github": "https://github.com/open-metadata/OpenMetadata",
    "license": "Apache-2.0 (core); Collate Community License (ingestion)",
    "logo": "/images/projects/openmetadata.svg",
    "docsUrl": "https://docs.open-metadata.org/v2.1.x",
    "apiDocsUrl": "https://docs.open-metadata.org/v2.1.x/api-reference",
    "reviewedAt": "2026-12-10",
    "mcpSupport": true,
    "mcpRole": "server",
    "mcpServerUrl": "https://docs.open-metadata.org/v2.1.x/how-to-guides/mcp",
    "cliSupport": true,
    "cliName": "metadata (ingestion CLI)",
    "cliDocsUrl": "https://docs.open-metadata.org/v2.1.x/api-reference",
    "cliInstall": "python3 -m pip install \"openmetadata-ingestion~=2.1.0.0\"",
    "agentSkills": [],
    "stackBlocks": [
      "metadata",
      "data-context-store",
      "context-building-tools",
      "ontology"
    ],
    "categorySlugs": [
      "ontology"
    ],
    "categoryDescriptions": {
      "ontology": {
        "en": "Ontology APIs link versioned business concepts and typed relationships to assets. The RDF graph and Ontology Explorer are Beta; Collate Ontology Studio is separate.",
        "zh": "本体 API 将可版本化的业务概念及类型化关系关联到资产。RDF 图和 Ontology Explorer 为 Beta；Collate Ontology Studio 单独提供。"
      }
    },
    "ontologyEvidence": {
      "reviewedAt": "2026-12-10",
      "mode": "native",
      "status": "beta",
      "availability": "preview",
      "sources": [
        {
          "url": "https://docs.open-metadata.org/v2.1.x/how-to-guides/ontology",
          "title": {
            "en": "Ontology and knowledge graph",
            "zh": "本体与知识图谱"
          },
          "description": {
            "en": "Ontology entities and the Beta RDF graph / Explorer; Collate Studio is separate.",
            "zh": "本体实体及 Beta RDF 图／Explorer；Collate Studio 单独提供。"
          }
        }
      ]
    },
    "integrationNotes": {
      "mcp": {
        "en": "The server is built in. Use the documented OAuth, personal-token or bot-token path. RDF graph tools require the separately enabled Beta graph projection.",
        "zh": "服务内置于平台。按文档选择 OAuth、个人令牌或 Bot 令牌；RDF 图工具需要另行启用 Beta 图投影。"
      },
      "cli": {
        "en": "The metadata command belongs to the ingestion/SDK package. Docker Compose starts the evaluation server; installing the Python package alone does not. Match the SDK to your server version; the ingestion package uses the Collate Community License.",
        "zh": "metadata 命令属于采集／SDK 包。Docker Compose 用于启动评估服务；只安装 Python 包不会启动平台。SDK 版本需与服务端匹配；采集包采用 Collate Community License。"
      },
      "skills": {
        "en": "MCP and SDK interfaces are documented. No separate distributable Agent Skills package was verified for this entry.",
        "zh": "已核实 MCP 与 SDK 接口；本条目尚未核实独立分发的 Agent Skills 包。"
      }
    },
    "commandExamples": [
      {
        "title": {
          "en": "Start the published 2.1.1 Docker evaluation environment",
          "zh": "启动已发行的 2.1.1 Docker 评估环境"
        },
        "description": {
          "en": "In a new working directory, use the published Compose file with Docker and Compose installed. Follow the linked setup requirements before starting.",
          "zh": "在新的工作目录中，使用正式发行的 Compose 文件；需先安装 Docker、Compose 并满足所链接文档的运行要求。"
        },
        "code": "curl -fL -o docker-compose.yml https://github.com/open-metadata/OpenMetadata/releases/download/2.1.1-release/docker-compose.yml\ndocker compose -f docker-compose.yml up --detach",
        "sourceUrl": "https://github.com/open-metadata/OpenMetadata/releases/tag/2.1.1-release"
      },
      {
        "title": {
          "en": "Install the client SDK and inspect the ingestion CLI",
          "zh": "安装客户端 SDK 并查看采集 CLI"
        },
        "description": {
          "en": "Run in an activated Python virtual environment. This follows the documented 2.1-compatible package range; it does not start the server.",
          "zh": "在已激活的 Python 虚拟环境中执行；采用官方文档的 2.1 兼容包范围，此步骤不会启动服务端。"
        },
        "code": "python3 -m pip install \"openmetadata-ingestion~=2.1.0.0\"\nmetadata --help",
        "sourceUrl": "https://docs.open-metadata.org/v2.1.x/api-reference"
      }
    ],
    "relatedResources": [
      {
        "title": {
          "en": "Choose a catalog for Agent workflows",
          "zh": "为 Agent 工作流选择数据目录"
        },
        "description": {
          "en": "Compare metadata discovery, data access, credentials and change tracking.",
          "zh": "对照元数据发现、数据访问、凭据与变更追踪的职责。"
        },
        "href": "/resources/catalog-service#catalog-guide-title"
      }
    ],
    "mainFeatures": [
      "Connect metadata for tables, dashboards, pipelines and other assets in a shared catalog.",
      "Record changes to asset schemas, descriptions, tags and ownership as metadata versions.",
      "Expose catalog context through the built-in MCP server, using OAuth for interactive access or a bot token for unattended agents.",
      "Use REST APIs and client SDKs to integrate discovery, lineage and governance workflows.",
      "Represent business concepts, typed relationships and releases with ontology entities; the Ontology Explorer is Beta.",
      "The Beta RDF knowledge graph projects catalog metadata into Fuseki; RDF is disabled by default and required for graph-wide MCP tools.",
      "Distinguish Apache-2.0 core, the separately licensed ingestion/CLI package, and Collate’s commercial Ontology Studio workspace."
    ],
    "externalLinks": [
      {
        "title": "OpenMetadata documentation",
        "url": "https://docs.open-metadata.org/v2.1.x",
        "description": "Versioned concepts, ingestion, discovery, quality and governance."
      },
      {
        "title": "Built-in MCP server",
        "url": "https://docs.open-metadata.org/v2.1.x/how-to-guides/mcp",
        "description": "Connect with OAuth, personal tokens or a bot identity."
      },
      {
        "title": "API and client SDKs",
        "url": "https://docs.open-metadata.org/v2.1.x/api-reference",
        "description": "REST interfaces and supported SDK installation."
      },
      {
        "title": "Asset version history",
        "url": "https://docs.open-metadata.org/v2.1.x/how-to-guides/guide-for-data-users/versions",
        "description": "Metadata revisions for schemas, descriptions, tags and ownership."
      },
      {
        "title": "Ontology and knowledge graph",
        "url": "https://docs.open-metadata.org/v2.1.x/how-to-guides/ontology",
        "description": "Ontology entities and the Beta RDF graph / Explorer; Collate Studio is separate."
      },
      {
        "title": "Local Docker deployment",
        "url": "https://docs.open-metadata.org/v2.1.x/quick-start/local-docker-deployment",
        "description": "Compose-based evaluation setup and prerequisites."
      },
      {
        "title": "OpenMetadata 2.1.1 release",
        "url": "https://github.com/open-metadata/OpenMetadata/releases/tag/2.1.1-release",
        "description": "Published compose files and release artifacts used by the startup example."
      },
      {
        "title": "OpenMetadata and Collate",
        "url": "https://www.getcollate.io/comparison",
        "description": "The vendor explains managed commercial additions to the open-source project."
      },
      {
        "title": "Ingestion and CLI component license",
        "url": "https://github.com/open-metadata/OpenMetadata/blob/2.1.1-release/ingestion/LICENSE",
        "description": "The ingestion/CLI package uses the Collate Community License, separately from the Apache-2.0 core."
      }
    ]
  }
];
