import type {ComponentInfo} from './categories';

// Reviewed against first-party sources and the 0.93.0 release on December 10, 2026.
export const rill: ComponentInfo = {
  "name": "Rill",
  "slug": "rill",
  "description": "Code-first BI and metrics views for governed Agent analytics, with native MCP, CLI and generated Agent Skills; Rill Cloud provides managed collaboration.",
  "overview": {
    "en": "Rill puts SQL models, reusable metrics and dashboards in a versioned project. A Data Agent can discover an orders metric, select its dimensions and time range, and query the same definition used by a dashboard. Rill Developer supports local project development; Rill Cloud adds shared deployment and collaboration. The project is Apache-2.0, while Cloud service access and AI/API usage follow commercial plans.",
    "zh": "Rill 将 SQL 模型、可复用指标与仪表盘放入可版本管理的项目。Data Agent 可以发现订单指标、选择维度与时间范围，并查询仪表盘使用的同一套定义。Rill Developer 用于本地项目开发，Rill Cloud 提供共享部署与协作。项目采用 Apache-2.0；Cloud 服务及 AI／API 使用按商业方案管理。"
  },
  "seoTitle": {
    "en": "Rill: Agentic BI, Semantic Metrics, MCP & Agent Skills",
    "zh": "Rill：Agentic BI、语义指标、MCP 与 Agent Skills"
  },
  "website": "https://www.rilldata.com/",
  "github": "https://github.com/rilldata/rill",
  "license": "Apache-2.0",
  "logo": "/images/projects/rill.svg",
  "docsUrl": "https://docs.rilldata.com",
  "apiDocsUrl": "https://docs.rilldata.com/developers/build/custom-apis",
  "reviewedAt": "2026-12-10",
  "mcpSupport": true,
  "mcpRole": "server",
  "mcpServerUrl": "https://docs.rilldata.com/guide/ai/mcp",
  "cliSupport": true,
  "cliName": "rill",
  "cliDocsUrl": "https://docs.rilldata.com/reference/cli/start",
  "cliInstall": "curl -fsSL https://rill.sh | sh",
  "agentSkills": [
    {
      "name": "rill-development",
      "url": "https://github.com/rilldata/rill/blob/v0.93.0/runtime/ai/instructions/data/development.md"
    },
    {
      "name": "rill-analysis",
      "url": "https://github.com/rilldata/rill/blob/v0.93.0/runtime/ai/instructions/data/analysis.md"
    },
    {
      "name": "rill-metrics-view",
      "url": "https://github.com/rilldata/rill/blob/v0.93.0/runtime/ai/instructions/data/resources/metrics_view.md"
    }
  ],
  "categorySlugs": [
    "semantic-layer"
  ],
  "categoryDescriptions": {
    "semantic-layer": {
      "en": "Metrics views define shared measures, dimensions, time series and access policies over one model/table for dashboards and Agent queries.",
      "zh": "指标视图在单个模型／表之上定义共享度量、维度、时间序列与访问策略，供仪表盘及 Agent 查询使用。"
    }
  },
  "stackBlocks": [
    "bi",
    "semantic-layer",
    "context-building-tools"
  ],
  "integrationNotes": {
    "mcp": {
      "en": "A running local project exposes http://localhost:9009/mcp. Cloud supports OAuth or scoped tokens, project endpoints and an organization-wide endpoint. Available tools differ by endpoint and deployed release; verify editing tools separately from metric queries.",
      "zh": "运行中的本地项目提供 http://localhost:9009/mcp。Cloud 支持 OAuth 或指定范围的令牌，提供单项目及组织统一入口。工具集随入口和部署版本变化；项目编辑工具需与指标查询分别核对。"
    },
    "cli": {
      "en": "The rill CLI creates projects and starts the local service. rill version only checks the installed version. The examples use a new project; --pull-env=false skips loading Cloud environment variables during local startup.",
      "zh": "rill CLI 用于创建项目和启动本地服务；rill version 仅检查版本。示例使用新项目；本地启动加 --pull-env=false，以跳过读取 Cloud 环境变量。"
    },
    "skills": {
      "en": "rill init --agent generates genuine SKILL.md files for supported agents plus MCP configuration. The linked development, analysis and metrics-view templates are packaged in the reviewed release. Regeneration in an existing project replaces generated agent instructions.",
      "zh": "rill init --agent 可为受支持的 Agent 生成真实 SKILL.md 文件与 MCP 配置；所列开发、分析和指标视图模板包含在本次核对的发行版中。在已有项目中重新生成会替换对应的生成指令。"
    }
  },
  "mainFeatures": [
    "Keep connectors, SQL models, metrics views and dashboards in versioned YAML/SQL project files.",
    "Define measures, dimensions and time series in a metrics view over one underlying model or table, and reuse those definitions across analysis surfaces.",
    "Use Explore and Canvas dashboards for interactive analysis; Rill Cloud also provides an in-product AI Chat interface.",
    "Expose metrics to external agents through native MCP, with local, project-scoped Cloud and unified Cloud endpoints serving different connection needs.",
    "Apply metrics-view policies to metric queries through dashboards, MCP and Metrics SQL APIs; direct SQL APIs need their own access rules.",
    "Generate real Agent Skills and MCP configuration with rill init --agent; external coding agents can use them to maintain project files.",
    "Separate local Rill Developer from the commercial Rill Cloud collaboration, deployment and plan-specific AI/API quotas."
  ],
  "externalLinks": [
    {
      "title": "Metrics views and the semantic layer",
      "url": "https://docs.rilldata.com/developers/build/metrics-view/what-are-metrics-views",
      "description": "Measures, dimensions, time series and a single underlying model/table."
    },
    {
      "title": "Native MCP server",
      "url": "https://docs.rilldata.com/guide/ai/mcp",
      "description": "Local, project and unified endpoints, authentication and available tools."
    },
    {
      "title": "Data access policies",
      "url": "https://docs.rilldata.com/developers/build/metrics-view/security",
      "description": "Metric, row and visible-field access for dashboards, MCP and APIs."
    },
    {
      "title": "Install generated Agent Skills",
      "url": "https://docs.rilldata.com/developers/agent-skills/install",
      "description": "Generate supported agent formats; adding to an existing project replaces generated instruction files."
    },
    {
      "title": "Agent Skills reference",
      "url": "https://docs.rilldata.com/developers/agent-skills/skills",
      "description": "The supported development, analysis and resource skills and their generated paths."
    },
    {
      "title": "Agentic quickstart",
      "url": "https://docs.rilldata.com/developers/get-started/ai-quickstart",
      "description": "Initialize a project, start Rill Developer and connect a coding agent."
    },
    {
      "title": "Rill Developer and Rill Cloud",
      "url": "https://docs.rilldata.com/developers/deploy/cloud-vs-developer",
      "description": "Local project development versus shared Cloud deployment and collaboration."
    },
    {
      "title": "Rill Cloud plans",
      "url": "https://www.rilldata.com/pricing",
      "description": "Commercial service boundaries, compute, AI and API quotas; consult current plans."
    },
    {
      "title": "Published 0.93.0 release",
      "url": "https://github.com/rilldata/rill/releases/tag/v0.93.0",
      "description": "The stable source and CLI baseline reviewed for this entry."
    },
    {
      "title": "Cloud Admin API",
      "url": "https://docs.rilldata.com/api/admin",
      "description": "Organization, project and deployment administration, separate from runtime metric queries."
    },
    {
      "title": "Runtime custom APIs",
      "url": "https://docs.rilldata.com/developers/build/custom-apis",
      "description": "Metrics SQL APIs inherit metric policies; direct SQL APIs require their own access rules."
    }
  ],
  "commandExamples": [
    {
      "title": {
        "en": "Install the CLI and inspect its version",
        "zh": "安装 CLI 并检查版本"
      },
      "description": {
        "en": "Official installer for macOS and Linux. The reviewed stable baseline is 0.93.0; check the installed version before following version-sensitive instructions. This step does not start a project.",
        "zh": "官方安装器适用于 macOS 与 Linux。本次核对的稳定基线为 0.93.0；按版本相关说明操作前先检查已安装版本。此步骤不会启动项目。"
      },
      "code": "curl -fsSL https://rill.sh | sh\nrill version",
      "sourceUrl": "https://docs.rilldata.com/developers/get-started/install"
    },
    {
      "title": {
        "en": "Create a new local project with Agent Skills",
        "zh": "创建带 Agent Skills 的本地新项目"
      },
      "description": {
        "en": "Run from the parent directory of a new project. Generates a DuckDB project and supported agent instruction formats; no Cloud deployment is created. Use a new path to avoid replacing existing instructions.",
        "zh": "在新项目的上级目录执行，生成 DuckDB 项目及支持的 Agent 指令格式，不会创建 Cloud 部署。使用新的路径，避免替换已有指令。"
      },
      "code": "rill init ads-orders-demo --olap duckdb --agent all --interactive=false",
      "sourceUrl": "https://github.com/rilldata/rill/blob/v0.93.0/cli/cmd/initialize/init.go"
    },
    {
      "title": {
        "en": "Start Rill Developer locally",
        "zh": "在本地启动 Rill Developer"
      },
      "description": {
        "en": "Starts the local project and its MCP endpoint on the default port 9009, without opening a browser or pulling Cloud environment variables. Add connectors, models and a metrics view before querying data; no model provider is configured by this command.",
        "zh": "在默认端口 9009 启动项目及 MCP 入口，不打开浏览器，也不拉取 Cloud 环境变量。查询数据前需添加连接器、模型及指标视图；该命令不会配置模型服务。"
      },
      "code": "rill start ads-orders-demo --no-open --pull-env=false",
      "sourceUrl": "https://docs.rilldata.com/reference/cli/start"
    }
  ],
  "relatedResources": [
    {
      "href": "/resources/bi-tools#bi-integration-paths",
      "title": {
        "en": "Compare BI integration paths for Agents",
        "zh": "对照面向 Agent 的 BI 接入路径"
      },
      "description": {
        "en": "Evaluate metric discovery, caller identity, data freshness and reproducibility.",
        "zh": "核对指标发现、调用身份、数据时效与可复现性。"
      }
    },
    {
      "href": "/resources/semantic-layer#semantic-tool-paths",
      "title": {
        "en": "Choose a semantic layer for Data Agents",
        "zh": "为 Data Agent 选择语义层"
      },
      "description": {
        "en": "Compare maintained definitions, query interfaces and permission boundaries.",
        "zh": "对照可维护定义、查询接口与权限边界。"
      }
    },
    {
      "href": "/semantic-layer-example",
      "title": {
        "en": "Inspect a metric before asking an Agent",
        "zh": "先检查指标，再向 Agent 提问"
      },
      "description": {
        "en": "Use the independent fictional-orders teaching example to inspect grain, filtering and joins; it is not a Rill integration.",
        "zh": "通过独立的虚构订单教学示例检查粒度、过滤与关联；该示例不代表 Rill 集成。"
      }
    }
  ]
};
