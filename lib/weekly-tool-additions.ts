import type {ComponentInfo} from './categories';

// Owner-approved December 16, 2026 discovery batch; canonical identities only.
export const weeklyToolAdditions: Record<string, ComponentInfo[]> = {
  "catalog-service": [
    {
      "name": "Aiven Context",
      "slug": "aiven-context",
      "description": "Early availability: an Aiven platform metadata catalog for its managed services, searchable and annotatable through MCP.",
      "overview": {
        "en": "Aiven Context is an early-availability catalog feature within the Aiven platform, covering metadata from supported Aiven-managed services. Agents can discover tables, topics and relationships through Aiven MCP, while administrators maintain descriptions and tags. It suits teams that need context about their Aiven estate. Coverage, daily refresh and organization-wide metadata visibility should be assessed before adoption.",
        "zh": "Aiven Context 是 Aiven 平台内处于早期开放阶段的目录功能，为组织中受支持的 Aiven 托管服务采集元数据。Agent 可通过 Aiven MCP 发现表、主题及其关系，管理员可维护描述与标签。它适合需要了解现有 Aiven 数据资产的团队；采用前应评估服务覆盖、每日刷新与组织范围的元数据可见性。"
      },
      "website": "https://aiven.io/docs/products/context",
      "docsUrl": "https://aiven.io/docs/products/context",
      "logo": "/images/projects/aiven-context.png",
      "reviewedAt": "2026-12-16",
      "stackBlocks": [
        "metadata",
        "context-building-tools"
      ],
      "mainFeatures": [
        "Catalog metadata from supported PostgreSQL, MySQL, ClickHouse, OpenSearch, Kafka and Kafka Connect services in an Aiven organization.",
        "Use search_assets through MCP to find catalog assets with natural-language queries and asset-type filters.",
        "Use get_lineage to inspect relationships between assets, including documented table references.",
        "Let authorized administrators update catalog descriptions and tags; these annotations do not modify source tables or topics.",
        "Refresh the catalog daily; powered-off services are skipped rather than treated as current inventory.",
        "Apply early-availability limits: at most 4,000 assets per service, with separate database-count and Schema Registry limits.",
        "Organization members and their agents can read cataloged metadata once enabled; annotation writes require admin roles and MCP write settings.",
        "Request enablement as an organization administrator. Review service coverage and permissions separately from underlying database access."
      ],
      "externalLinks": [
        {
          "url": "https://aiven.io/docs/products/context",
          "title": "Catalog coverage and limits",
          "description": "Supported services, daily refresh and early-availability limits."
        },
        {
          "url": "https://aiven.io/docs/products/context/use-mcp",
          "title": "Context MCP tools",
          "description": "Search, lineage, descriptions, tags and role requirements."
        },
        {
          "url": "https://aiven.io/docs/products/context/enable",
          "title": "Enable Context",
          "description": "Organization admin request and metadata visibility."
        },
        {
          "url": "https://aiven.io/docs/tools/mcp-server",
          "title": "Aiven MCP access controls",
          "description": "Read-only settings and service scopes for the wider MCP server."
        }
      ],
      "integrationNotes": {
        "mcp": {
          "en": "Use Aiven MCP with the context service scope after organization enablement. Search and lineage are read operations; descriptions and tags require administrator and write permissions.",
          "zh": "组织启用后，通过 Aiven MCP 的 context 作用域接入。搜索和血缘为读取操作；描述与标签需要管理员及写入权限。"
        },
        "cli": {
          "en": "Context-specific CLI commands were not verified. The documented entry points are Aiven Console and the Context tools in Aiven MCP.",
          "zh": "尚未核实 Context 专属 CLI 命令；已记录的入口为 Aiven Console 和 Aiven MCP 中的 Context 工具。"
        },
        "skills": {
          "en": "No separate official Context Agent Skills package was verified. MCP tool availability and organization permissions must be configured independently.",
          "zh": "尚未核实独立的官方 Context Agent Skills 包；MCP 工具可用性与组织权限需要单独配置。"
        }
      },
      "license": "Commercial managed service",
      "mcpSupport": true,
      "mcpRole": "server",
      "mcpServerUrl": "https://aiven.io/docs/products/context/use-mcp",
      "cliSupport": false,
      "seoTitle": {
        "en": "Aiven Context: Capabilities, Access & Availability",
        "zh": "Aiven Context：技术能力、接入与可用状态"
      },
      "relatedResources": [
        {
          "title": {
            "en": "Evaluate agent-ready components",
            "zh": "评估 Agent-ready 数据组件"
          },
          "description": {
            "en": "Check interfaces, permissions, evidence and workflow reliability.",
            "zh": "核对接口、权限、证据及工作流可靠性。"
          },
          "href": "/blog/agentic-data-stack-evaluation-framework"
        }
      ]
    }
  ],
  "agent-sandbox": [
    {
      "name": "Posit MCP Console",
      "slug": "mcp-console",
      "description": "Development preview: a standalone interactive data workbench for agents, with persistent R, Python and SQL sessions and OS-level sandboxing.",
      "overview": {
        "en": "Posit MCP Console, previously mcp-repl, is a standalone interactive data workbench for agents, distributed as a binary and exposed through MCP. R, Python and SQL can share work in one process, while sandbox policies constrain access and recordings retain the analysis. The project is MIT-licensed and in development preview. A recording preserves code and output, not live objects after a restart; host-file reads and client-specific permission defaults require review.",
        "zh": "Posit MCP Console 原名 mcp-repl，是独立分发的 Agent 交互式数据工作台，通过 MCP 提供有状态的数据分析会话。R、Python 与 SQL 可在同一进程中协作，沙箱策略约束访问，录制功能保存分析过程。项目采用 MIT 许可，目前为开发预览。录制保留代码与输出，重启后不会保留活动对象；使用前需核对主机文件读取范围及不同客户端的默认权限。"
      },
      "website": "https://posit-dev.github.io/mcp-console/",
      "docsUrl": "https://posit-dev.github.io/mcp-console/getting-started/",
      "logo": "/images/projects/mcp-console.png",
      "reviewedAt": "2026-12-16",
      "stackBlocks": [
        "agent-sandbox"
      ],
      "mainFeatures": [
        "Keep data and intermediate objects in a running session so follow-up analysis can reuse prior computation.",
        "Move between R, Python and SQL within one process; the default SQL interface uses an in-memory DuckDB database.",
        "Expose an MCP server to compatible clients, including Codex and Claude Code, or integrate through the R and Python packages.",
        "Apply operating-system sandbox policies to runtime code and subprocesses. The built-in read_only policy still permits readable host files.",
        "Prepare package dependencies separately from runtime execution and add compatible packages without discarding session state.",
        "Observe runtime status, inspect plots and use language help or debugging facilities through the agent-oriented interface.",
        "Record code, outputs, plots and notes for review. Saved recordings are local and unredacted; they do not restore live objects after restart.",
        "Evaluate as a development preview with changing interfaces. R requires a separate installation and sandbox prerequisites vary by platform and client."
      ],
      "externalLinks": [
        {
          "url": "https://posit-dev.github.io/mcp-console/getting-started/",
          "title": "Get started",
          "description": "Client registration, an example analysis and recording limitations."
        },
        {
          "url": "https://github.com/posit-dev/mcp-console",
          "title": "Source and support status",
          "description": "Development preview, runtime design and previous mcp-repl name."
        },
        {
          "url": "https://github.com/posit-dev/mcp-console/blob/main/LICENSE",
          "title": "MIT license",
          "description": "License for the Console project."
        },
        {
          "url": "https://opensource.posit.co/blog/2026-12-04_announcing-mcp-console/",
          "title": "Project announcement",
          "description": "Persistent agent sessions, sandbox policies and analysis review."
        }
      ],
      "integrationNotes": {
        "mcp": {
          "en": "Run uvx mcp-console serve as a stdio MCP server or use the documented client registration command. A client remains responsible for its own permissions and approval policy.",
          "zh": "通过 uvx mcp-console serve 启动 stdio MCP 服务，或使用官方客户端注册命令。客户端仍需管理自己的权限及审批策略。"
        },
        "cli": {
          "en": "The CLI configures clients and starts the MCP server. configure-client changes client configuration across projects; restart the client afterward. It does not start a standalone warehouse.",
          "zh": "CLI 用于配置客户端和启动 MCP 服务。configure-client 会修改跨项目的客户端配置，随后需重启客户端；此操作不启动独立数仓。"
        },
        "skills": {
          "en": "No separate distributable Console Agent Skills package was verified. Client setup and tool descriptions are separate from installing a Skill.",
          "zh": "尚未核实独立分发的 Console Agent Skills 包；客户端配置与工具说明不等同于安装 Skill。"
        }
      },
      "github": "https://github.com/posit-dev/mcp-console",
      "license": "MIT",
      "mcpSupport": true,
      "mcpRole": "server",
      "mcpServerUrl": "https://posit-dev.github.io/mcp-console/getting-started/",
      "cliSupport": true,
      "cliName": "mcp-console",
      "cliDocsUrl": "https://posit-dev.github.io/mcp-console/getting-started/",
      "cliInstall": "uvx mcp-console serve",
      "commandExamples": [
        {
          "title": {
            "en": "Register Console with Codex",
            "zh": "为 Codex 注册 Console"
          },
          "description": {
            "en": "Requires uv. This changes the client configuration; review the client permission policy and restart Codex afterward.",
            "zh": "需要 uv。此命令修改客户端配置；请核对权限策略并随后重启 Codex。"
          },
          "code": "uvx mcp-console configure-client codex",
          "sourceUrl": "https://posit-dev.github.io/mcp-console/getting-started/"
        },
        {
          "title": {
            "en": "Start the stdio MCP server",
            "zh": "启动 stdio MCP 服务"
          },
          "description": {
            "en": "For manual MCP client setup, use uvx as the command and mcp-console serve as its arguments.",
            "zh": "手动配置 MCP 客户端时，使用 uvx 命令及 mcp-console serve 参数。"
          },
          "code": "uvx mcp-console serve",
          "sourceUrl": "https://posit-dev.github.io/mcp-console/getting-started/"
        }
      ],
      "seoTitle": {
        "en": "Posit MCP Console: Capabilities, Access & Availability",
        "zh": "Posit MCP Console：技术能力、接入与可用状态"
      },
      "relatedResources": [
        {
          "title": {
            "en": "Evaluate agent-ready components",
            "zh": "评估 Agent-ready 数据组件"
          },
          "description": {
            "en": "Check interfaces, permissions, evidence and workflow reliability.",
            "zh": "核对接口、权限、证据及工作流可靠性。"
          },
          "href": "/blog/agentic-data-stack-evaluation-framework"
        }
      ]
    }
  ],
  "agent-observability": [
    {
      "name": "Grafana Cloud Agent Observability",
      "slug": "grafana-agent-observability",
      "description": "A Grafana Cloud capability for agent tracing and quality evaluation, with public-preview human review queues.",
      "overview": {
        "en": "Grafana Cloud Agent Observability is a tracing and quality-evaluation capability within Grafana Cloud, connecting agent conversations and generations with OpenTelemetry traces and cost data. Teams can compare agent versions and combine automated scores with expert review. This entry covers the managed Cloud product. Human review is in Public Preview; its questions run in review queues rather than directly inside online evaluations or experiments.",
        "zh": "Grafana Cloud Agent Observability 是 Grafana Cloud 内的 Agent 追踪与质量评估能力，将会话和生成记录关联到 OpenTelemetry 追踪与成本数据。团队可比较 Agent 版本，并将自动评分与专家评审结合。本条目介绍 Cloud 托管产品。人工评审目前处于公开预览，其问题用于评审队列，不会直接在在线评估或实验中运行。"
      },
      "website": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/",
      "docsUrl": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/",
      "logo": "/images/projects/grafana-agent-observability.png",
      "reviewedAt": "2026-12-16",
      "stackBlocks": [
        "agent-observability"
      ],
      "mainFeatures": [
        "Collect generations, tool calls, workflow steps, token usage and cost through SDKs and supported framework instrumentation.",
        "Connect conversation inspection with OpenTelemetry traces and metrics to investigate latency, failures and agent behavior.",
        "Compare agent versions, prompt changes, quality scores and cost trends within Grafana Cloud.",
        "Configure online evaluations and guards, and run offline experiments against saved test cases.",
        "Use public-preview human review queues to collect structured expert answers and optional notes alongside automated scores.",
        "Keep human review questions inside review queues; these questions cannot directly execute in online evaluations, guards, experiments or test suites.",
        "Separate telemetry credentials from configuration permissions. Grafana app roles and service-account permissions govern configuration changes.",
        "Review Cloud pricing, collection, retention and regional handling before sending conversations; the service is separate from Grafana OSS licensing."
      ],
      "externalLinks": [
        {
          "url": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/",
          "title": "Agent Observability overview",
          "description": "Instrumentation, conversations, traces and quality workflows."
        },
        {
          "url": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/evaluate-and-improve/set-up-human-review/",
          "title": "Human review documentation",
          "description": "Public-preview status, roles, queues and execution limits."
        },
        {
          "url": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/reference/",
          "title": "API and SDKs",
          "description": "Generation ingest, evaluation, guards and experiment APIs."
        },
        {
          "url": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/pricing/",
          "title": "Cloud pricing",
          "description": "Review the managed service billing model and usage."
        },
        {
          "url": "https://github.com/grafana/gcx",
          "title": "Grafana gcx CLI",
          "description": "Shared Grafana client; configuration remains subject to the product permissions."
        }
      ],
      "integrationNotes": {
        "mcp": {
          "en": "The reviewed Agent Observability sources document SDKs, APIs, Grafana UI and gcx. General Grafana MCP availability does not establish equivalent Agent Observability operations.",
          "zh": "本次核对的 Agent Observability 来源记录了 SDK、API、Grafana 界面和 gcx。Grafana 通用 MCP 的存在不能证明其提供相同的 Agent Observability 操作。"
        },
        "cli": {
          "en": "Official API documentation identifies gcx as a configuration entry point. It is a shared Grafana CLI, not an Agent Observability server, and requires appropriate Grafana identity and permissions.",
          "zh": "官方 API 文档将 gcx 列为配置入口。它是 Grafana 通用 CLI，不是 Agent Observability 服务端，需要相应的 Grafana 身份及权限。"
        },
        "skills": {
          "en": "The gcx project provides general Grafana agent skills. A dedicated Agent Observability Skill was not verified; telemetry SDK integration remains separate.",
          "zh": "gcx 项目提供通用 Grafana Agent Skills；尚未核实 Agent Observability 专属 Skill，遥测 SDK 接入仍需单独配置。"
        }
      },
      "license": "Commercial managed service",
      "apiDocsUrl": "https://grafana.com/docs/grafana-cloud/observe-and-act/agent-observability/reference/",
      "mcpSupport": false,
      "mcpRole": "unverified",
      "cliSupport": true,
      "cliName": "gcx",
      "cliDocsUrl": "https://github.com/grafana/gcx",
      "seoTitle": {
        "en": "Grafana Cloud Agent Observability: Capabilities, Access & Availability",
        "zh": "Grafana Cloud Agent Observability：技术能力、接入与可用状态"
      },
      "relatedResources": [
        {
          "title": {
            "en": "Evaluate agent-ready components",
            "zh": "评估 Agent-ready 数据组件"
          },
          "description": {
            "en": "Check interfaces, permissions, evidence and workflow reliability.",
            "zh": "核对接口、权限、证据及工作流可靠性。"
          },
          "href": "/blog/agentic-data-stack-evaluation-framework"
        }
      ]
    }
  ],
  "agent-memory": [
    {
      "name": "Gedo Memory",
      "slug": "gedo-memory",
      "description": "Initial v0.1.0 release: Gedo's self-hostable memory engine, with provenance, review queues and portable .gmp exports.",
      "overview": {
        "en": "Gedo Memory releases the memory engine behind Gedo as a self-hosted service. It combines a verbatim archive with facts carrying provenance and time, supports reviewed corrections, and exports portable .gmp packs. The initial v0.1.0 engine and kernel use AGPL-3.0-only with commercial licensing available; the format specification uses Apache-2.0. The hosted Gedo application is outside this release.",
        "zh": "Gedo Memory 将 Gedo 的记忆引擎作为可自托管服务发布，结合原始记录存档、带来源与时间信息的事实、人工确认的修订流程及可迁移的 .gmp 导出包。首个开源版本 v0.1.0 的引擎和内核采用 AGPL-3.0-only，并提供商业许可；格式规范采用 Apache-2.0。此次发布不包含 Gedo 托管应用。"
      },
      "website": "https://github.com/GedoLabs/gedo-memory",
      "docsUrl": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/docs/quickstart.md",
      "logo": "/images/projects/gedo-memory.png",
      "reviewedAt": "2026-12-16",
      "stackBlocks": [
        "agent-memory"
      ],
      "mainFeatures": [
        "Preserve original records in an archive and use extracted facts with provenance and temporal information for recall.",
        "Represent changed facts through supersession relationships rather than silently replacing prior values.",
        "Apply admission checks and hold corrections or uncertain material for owner confirmation.",
        "Expose a standalone REST service for recall and session ingestion, with separate owner and agent token roles.",
        "Export and import Gedo Memory Pack files using the Apache-2.0 .gmp format specification.",
        "Run with Docker, Compose or Node.js. Model-free extraction falls back to rules and recall can fall back to keywords.",
        "Evaluate initial-release limits: no MCP endpoint, no built-in encryption at rest, and tests focused on the single-process JSON file store.",
        "Separate the engine, kernel and format licenses from the hosted Gedo app. Validate real-model behavior and deployment isolation before production adoption."
      ],
      "externalLinks": [
        {
          "url": "https://gedo.ai/labs/gedo-memory-open-source",
          "title": "v0.1.0 scope and limitations",
          "description": "December 11 announcement, licensing split and unsupported capabilities."
        },
        {
          "url": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/docs/quickstart.md",
          "title": "Versioned quickstart",
          "description": "Service startup, account tokens, recall and .gmp export."
        },
        {
          "url": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/core/memory/openapi.yaml",
          "title": "OpenAPI reference",
          "description": "Standalone memory-service route contracts."
        },
        {
          "url": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/docs/configuration.md",
          "title": "Service configuration",
          "description": "Storage, model and embedding endpoint settings."
        },
        {
          "url": "https://github.com/GedoLabs/gedo-memory/tree/v0.1.0/specs/gmp",
          "title": "Memory Pack specification",
          "description": "Portable memory format with a separate Apache-2.0 license."
        }
      ],
      "integrationNotes": {
        "mcp": {
          "en": "The v0.1.0 standalone release has no MCP endpoint. Connect over its documented REST API; the hosted Gedo service is a separate offering.",
          "zh": "v0.1.0 独立发布版没有 MCP 端点，应通过文档中的 REST API 连接；Gedo 托管服务为另一项产品。"
        },
        "cli": {
          "en": "No standalone memory-client CLI was verified. The documented startup paths use Docker, Compose or Node, and HTTP examples use curl after the service is running.",
          "zh": "尚未核实独立记忆客户端 CLI。文档通过 Docker、Compose 或 Node 启动服务，HTTP 示例在服务运行后使用 curl。"
        },
        "skills": {
          "en": "No official distributable Gedo Memory Agent Skills package was verified. REST access and token scopes must be configured independently.",
          "zh": "尚未核实官方分发的 Gedo Memory Agent Skills 包；REST 接入与令牌作用域需要独立配置。"
        }
      },
      "github": "https://github.com/GedoLabs/gedo-memory",
      "license": "AGPL-3.0-only; commercial license available",
      "apiDocsUrl": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/core/memory/openapi.yaml",
      "mcpSupport": false,
      "mcpRole": "unverified",
      "cliSupport": false,
      "commandExamples": [
        {
          "title": {
            "en": "Start v0.1.0 from source with Compose",
            "zh": "通过 Compose 从源码启动 v0.1.0"
          },
          "description": {
            "en": "Requires Git, Docker with Compose v2 and OpenSSL. Run in a separate evaluation directory. Creates a local service and data storage; model and embedding endpoints need separate configuration.",
            "zh": "需要 Git、Docker Compose v2 和 OpenSSL。在独立评估目录运行；此操作创建本地服务及数据存储，模型与嵌入端点需另行配置。"
          },
          "code": "git clone --branch v0.1.0 --depth 1 https://github.com/GedoLabs/gedo-memory.git\ncd gedo-memory/core/memory\nexport GEDO_MEMORY_ADMIN_TOKEN=\"$(openssl rand -hex 24)\"\ndocker compose up -d --build",
          "sourceUrl": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/docs/quickstart.md"
        },
        {
          "title": {
            "en": "Check the running service",
            "zh": "检查运行中的服务"
          },
          "description": {
            "en": "Run after startup. A healthy response does not prove that extraction or semantic recall works with your model and embedding provider.",
            "zh": "在服务启动后运行；健康响应不能证明所选模型与嵌入服务的提取或语义召回效果。"
          },
          "code": "curl --fail --silent http://127.0.0.1:8790/healthz",
          "sourceUrl": "https://github.com/GedoLabs/gedo-memory/blob/v0.1.0/docs/quickstart.md"
        }
      ],
      "seoTitle": {
        "en": "Gedo Memory: Capabilities, Access & Availability",
        "zh": "Gedo Memory：技术能力、接入与可用状态"
      },
      "relatedResources": [
        {
          "title": {
            "en": "Evaluate agent-ready components",
            "zh": "评估 Agent-ready 数据组件"
          },
          "description": {
            "en": "Check interfaces, permissions, evidence and workflow reliability.",
            "zh": "核对接口、权限、证据及工作流可靠性。"
          },
          "href": "/blog/agentic-data-stack-evaluation-framework"
        }
      ]
    }
  ]
};

export const weeklyComponentZh: Record<string, string> = {
  "aiven-context": "早期开放：Aiven 平台内的托管服务元数据目录，通过 MCP 提供发现、血缘和目录注释。",
  "mcp-console": "开发预览：独立的 Agent 交互式数据工作台，提供有状态的 R、Python、SQL 会话及操作系统级沙箱。",
  "grafana-agent-observability": "Grafana Cloud 内的 Agent 追踪与质量评估能力，人工评审功能处于公开预览。",
  "gedo-memory": "首个版本 v0.1.0：从 Gedo 独立发布的可自托管记忆引擎，支持来源追溯、确认队列和 .gmp 导出。"
};
