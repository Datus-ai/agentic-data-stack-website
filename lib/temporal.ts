import type {ComponentInfo} from './categories';

// First-party review: December 10, 2026. Operational MCP maturity is distinct from core execution.
export const temporal: ComponentInfo = {
  "name": "Temporal",
  "slug": "temporal",
  "description": "Durable workflow execution for long-running Data Agents and pipelines, with retries, human approval, CLI and official Skills; operational MCP is pre-release.",
  "overview": {
    "en": "Temporal coordinates long-running application work using Workflows, Activities and Event History. In a Data Agent workflow, that can mean resuming an interrupted reconciliation, retrying an external tool and waiting for a reviewer before a writeback. The application still defines the agent logic, permissions and idempotent side effects. Run the MIT-licensed server yourself or use Temporal Cloud. Operational MCP is a separate pre-release component.",
    "zh": "Temporal 通过 Workflow、Activity 与 Event History 编排长期应用任务。在 Data Agent 场景中，可用于恢复中断的对账、重试外部工具，并在回写前等待复核。Agent 逻辑、权限与副作用的幂等性仍由应用定义。可自行部署 MIT 许可的服务端，或使用 Temporal Cloud；运维 MCP 是独立的预发行组件。"
  },
  "seoTitle": {
    "en": "Temporal for AI Agents: Durable Workflows, Retries & MCP",
    "zh": "Temporal：AI Agent 持久化工作流、重试与 MCP"
  },
  "website": "https://temporal.io/",
  "github": "https://github.com/temporalio/temporal",
  "license": "MIT",
  "logo": "/images/projects/temporal.png",
  "docsUrl": "https://docs.temporal.io/ai",
  "apiDocsUrl": "https://github.com/temporalio/api",
  "reviewedAt": "2026-12-10",
  "mcpSupport": true,
  "mcpRole": "server",
  "mcpServerUrl": "https://docs.temporal.io/with-ai#temporal-mcp-server",
  "cliSupport": true,
  "cliName": "temporal",
  "cliDocsUrl": "https://docs.temporal.io/cli/setup-cli",
  "cliInstall": "brew install temporal",
  "agentSkills": [
    {
      "name": "temporal-developer",
      "url": "https://github.com/temporalio/skill-temporal-developer/blob/main/SKILL.md"
    },
    {
      "name": "temporal-cloud",
      "url": "https://github.com/temporalio/skill-temporal-cloud/blob/main/SKILL.md"
    }
  ],
  "categorySlugs": [
    "agent-frameworks"
  ],
  "categoryDescriptions": {
    "agent-frameworks": {
      "en": "Durable runtime beneath supported agent SDK integrations: Workflows coordinate runs and Activities execute model/tool calls. Application code supplies the agent loop and business policies.",
      "zh": "为受支持的 Agent SDK 集成提供持久运行基础：Workflow 编排任务，Activity 执行模型／工具调用；Agent 循环和业务策略由应用代码提供。"
    }
  },
  "stackBlocks": [],
  "stackLayers": [
    "modern-data-stack",
    "agent-infra"
  ],
  "integrationNotes": {
    "mcp": {
      "en": "The operational server is pre-release and not ready for production. It reads configured backends by default; selected Workflow starts require opt-in. The OAuth documentation MCP at temporal.mcp.kapa.ai searches docs and does not inspect your running Workflows.",
      "zh": "运维服务处于预发行阶段，尚不适合生产使用；默认读取已配置后端，启动指定 Workflow 需显式开启。temporal.mcp.kapa.ai 的 OAuth 文档 MCP 用于检索文档，不用于查看运行中的 Workflow。"
    },
    "cli": {
      "en": "temporal server start-dev launches the local development Service. temporal workflow list is a client query. Application Workers must run separately. The temporal CLI and Cloud-control tcld CLI have different roles; configure the actual target and authentication explicitly.",
      "zh": "temporal server start-dev 启动本地开发 Service；temporal workflow list 是客户端查询。应用 Worker 需单独运行。temporal 与管理 Cloud 资源的 tcld 职责不同，需明确配置目标与身份。"
    },
    "skills": {
      "en": "The linked Temporal Developer and Temporal Cloud SKILL.md files are official Skills. They supply programming or troubleshooting guidance; operational credentials and service permissions remain separately configured.",
      "zh": "所列 Temporal Developer 与 Temporal Cloud SKILL.md 是官方 Skills，提供编程或排障指导；运行凭据与服务权限仍需单独配置。"
    }
  },
  "mainFeatures": [
    "Use deterministic Workflows and recorded Event History to recover execution state after Worker interruptions.",
    "Put LLM calls, network requests and failure-prone tool work in Activities, with explicit timeouts and retry policies.",
    "Reuse recorded completed Activity results during replay; an Activity whose completion was not recorded can run again, so external writes need idempotency.",
    "Wait durably for external events and human approvals through the application’s Workflow messaging and approval logic.",
    "Run supported agent SDK integrations on durable Workflows and Activities while keeping model choices and business policies in the application.",
    "Separate the Temporal Service, application Workers and Task Queues; starting a development server does not start your Worker code.",
    "Inspect configured backends with the pre-release operational MCP server: reads are enabled by default, and starting selected Workflows requires opt-in configuration.",
    "Use the MIT-licensed server and CLI yourself or choose commercial Temporal Cloud; SDKs, integrations and hosted features have their own setup and release boundaries."
  ],
  "externalLinks": [
    {
      "title": "Durable AI architecture",
      "url": "https://docs.temporal.io/ai",
      "description": "Agent loops, processing pipelines and shared execution infrastructure."
    },
    {
      "title": "Workflows and execution state",
      "url": "https://docs.temporal.io/workflows",
      "description": "Workflow code, executions and recorded state."
    },
    {
      "title": "Activities and idempotency",
      "url": "https://docs.temporal.io/activity-definition#idempotency",
      "description": "Why a failed-to-acknowledge Activity can execute again and how to handle external side effects."
    },
    {
      "title": "Retry policy semantics",
      "url": "https://docs.temporal.io/encyclopedia/retry-policies",
      "description": "Activity retry behavior versus Workflow execution retries; nondeterministic operations belong in Activities."
    },
    {
      "title": "Human approval pattern",
      "url": "https://docs.temporal.io/design-patterns/approval",
      "description": "Durable waits, external approval events and application-defined decisions."
    },
    {
      "title": "Python OpenAI Agents integration",
      "url": "https://docs.temporal.io/develop/python/integrations/openai-agents",
      "description": "Supported SDK integration; check current migration and registration requirements."
    },
    {
      "title": "Install the Temporal CLI",
      "url": "https://docs.temporal.io/cli/setup-cli",
      "description": "Platform-specific installation and client configuration."
    },
    {
      "title": "Local development server",
      "url": "https://docs.temporal.io/cli/command-reference/server",
      "description": "Actual server startup, persistent SQLite state and development-only use."
    },
    {
      "title": "Operational MCP (pre-release)",
      "url": "https://github.com/temporalio/temporal-mcp",
      "description": "Read-only defaults, optional selected Workflow starts, backend configuration and deployment guidance."
    },
    {
      "title": "Coding Skills and documentation MCP",
      "url": "https://docs.temporal.io/with-ai",
      "description": "Real Skills, documentation search and the separate operational MCP server."
    },
    {
      "title": "Temporal Cloud",
      "url": "https://temporal.io/cloud",
      "description": "The commercial managed Temporal Service and its deployment boundary."
    },
    {
      "title": "Service API definitions",
      "url": "https://github.com/temporalio/api",
      "description": "Protocol definitions for Temporal service clients, separate from a model provider or data warehouse API."
    }
  ],
  "commandExamples": [
    {
      "title": {
        "en": "Install the macOS CLI and inspect its version",
        "zh": "安装 macOS CLI 并检查版本"
      },
      "description": {
        "en": "Uses Homebrew on macOS. The reviewed CLI release is 1.10.2; service and SDK versions are released separately. Follow the official install page for Linux or Windows. This does not start a server.",
        "zh": "适用于 macOS Homebrew；本次核对的 CLI 版本为 1.10.2，服务端与 SDK 独立发行。Linux／Windows 请按官方安装页操作。此步骤不会启动服务。"
      },
      "code": "brew install temporal\ntemporal --version",
      "sourceUrl": "https://docs.temporal.io/cli/setup-cli"
    },
    {
      "title": {
        "en": "Start a local development Service with persistent state",
        "zh": "启动带持久状态的本地开发 Service"
      },
      "description": {
        "en": "Run in a new evaluation directory and keep this process running. Uses local loopback, gRPC port 7233 and Web UI port 8233 by default. The SQLite file preserves local state across restarts; application Workers are separate. This development server is not a production deployment.",
        "zh": "在新的评估目录中执行并保持进程运行。默认使用本地回环地址、gRPC 7233 与 Web UI 8233 端口。SQLite 文件在重启间保留本地状态，应用 Worker 需另行运行；开发服务器不用于生产部署。"
      },
      "code": "temporal server start-dev \\\n  --ip 127.0.0.1 \\\n  --db-filename ./temporal-dev.db \\\n  --ui-disable-news-fetch",
      "sourceUrl": "https://docs.temporal.io/cli/command-reference/server"
    },
    {
      "title": {
        "en": "List executions on the running local Service",
        "zh": "列出运行中本地 Service 的执行记录"
      },
      "description": {
        "en": "Run in another terminal while the local Service is running. Queries the explicit local address and default Namespace; an empty list is expected before starting an application Workflow.",
        "zh": "在本地 Service 运行时，于另一终端执行。显式查询本地地址和 default Namespace；尚未启动应用 Workflow 时，列表可以为空。"
      },
      "code": "temporal --address 127.0.0.1:7233 \\\n  --namespace default workflow list",
      "sourceUrl": "https://github.com/temporalio/temporal/blob/main/README.md"
    }
  ],
  "relatedResources": [
    {
      "href": "/blog/agentic-data-stack-evaluation-framework",
      "title": {
        "en": "Evaluate execution and recovery",
        "zh": "评估执行与恢复能力"
      },
      "description": {
        "en": "Use the framework to test interruption recovery, side effects, evidence and access boundaries.",
        "zh": "通过评估框架验证中断恢复、副作用、证据与访问边界。"
      }
    },
    {
      "href": "/resources/agent-frameworks",
      "title": {
        "en": "Compare the surrounding agent frameworks",
        "zh": "查看外围 Agent 框架"
      },
      "description": {
        "en": "Keep agent decisions and model/tool orchestration separate from the durable execution substrate.",
        "zh": "区分 Agent 决策、模型／工具编排与底层持久化执行。"
      }
    },
    {
      "href": "/resources/agent-memory#memory-boundaries",
      "title": {
        "en": "Separate execution state from reusable memory",
        "zh": "区分执行状态与可复用记忆"
      },
      "description": {
        "en": "Inspect run checkpoints, cross-session retrieval and current business definitions.",
        "zh": "对照运行检查点、跨会话检索与当前业务定义。"
      }
    }
  ]
};
