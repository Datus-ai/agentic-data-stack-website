import type {ComponentInfo} from './categories';

// Source review: December 10, 2026. Stable SDK and 1.0 RC are kept distinct.
export const graphiti: ComponentInfo = {
  "name": "Graphiti",
  "slug": "graphiti",
  "description": "Open-source Python framework for temporal context graphs, Agent memory retrieval and custom entity types, with experimental MCP reference servers.",
  "overview": {
    "en": "Graphiti turns changing source episodes into a temporal context graph. A Data Agent can retrieve a customer preference or a business relationship with its validity time and supporting episode. You provide the graph database, models and application controls. Graphiti is an Apache-2.0 framework; managed Zep is a separate product. The examples below use stable 0.32.1, while 1.0.0rc1 is a prerelease with API changes.",
    "zh": "Graphiti 将持续变化的原始 Episode 整理为时间上下文图。Data Agent 可以结合有效时间及来源，检索客户偏好或业务关系。图数据库、模型与应用控制需自行配置。Graphiti 是 Apache-2.0 框架，托管 Zep 是独立产品。下方示例使用稳定版 0.32.1；1.0.0rc1 为包含 API 变更的预发行版。"
  },
  "seoTitle": {
    "en": "Graphiti: Agent Memory, Temporal Knowledge Graphs & MCP",
    "zh": "Graphiti：Agent Memory、时间知识图谱与 MCP 框架"
  },
  "website": "https://help.getzep.com/graphiti/getting-started/welcome",
  "github": "https://github.com/getzep/graphiti",
  "license": "Apache-2.0",
  "logo": "/images/projects/graphiti.png",
  "docsUrl": "https://help.getzep.com/graphiti/getting-started/welcome",
  "apiDocsUrl": "https://github.com/getzep/graphiti/blob/v0.32.1/graphiti_core/graphiti.py",
  "reviewedAt": "2026-12-10",
  "mcpSupport": true,
  "mcpRole": "server",
  "mcpServerUrl": "https://github.com/getzep/graphiti/blob/main/mcp_server/README.md",
  "cliSupport": false,
  "agentSkills": [],
  "categorySlugs": [
    "ontology"
  ],
  "categoryDescriptions": {
    "ontology": {
      "en": "Custom Pydantic entity/edge types and relationship mappings provide an explicit domain ontology. Unmapped pairs may still retain extracted predicates; this is not an allowlist-only relationship policy.",
      "zh": "通过 Pydantic 实体／边类型及关系映射定义领域本体。未映射的实体对仍可能保留提取谓词，不应将它视为仅允许白名单关系的策略。"
    }
  },
  "stackBlocks": [
    "agent-memory",
    "data-context-store",
    "context-building-tools",
    "ontology"
  ],
  "ontologyEvidence": {
    "reviewedAt": "2026-12-10",
    "mode": "native",
    "status": "released",
    "release": {
      "status": "released",
      "sourceUrl": "https://github.com/getzep/graphiti/releases/tag/v0.32.1",
      "note": "Stable SDK 0.32.1 is released. 1.0.0rc1 is a separate prerelease; neither establishes a managed-service GA claim."
    },
    "sources": [
      {
        "url": "https://help.getzep.com/graphiti/core-concepts/custom-entity-and-edge-types",
        "title": {
          "en": "Custom entity and edge types",
          "zh": "自定义实体与边类型"
        },
        "description": {
          "en": "Pydantic ontology types and entity-pair mappings; unmatched pairs retain extracted predicates without a custom edge schema.",
          "zh": "Pydantic 本体类型与实体对映射；未匹配的实体对可保留提取谓词，但不应用自定义边 Schema。"
        }
      }
    ]
  },
  "integrationNotes": {
    "mcp": {
      "en": "The official MCP server is an experimental reference implementation. It has no caller authentication or authorization; keep it to trusted local experiments and implement application controls for a deployed service.",
      "zh": "官方 MCP 服务是实验性参考实现，不验证或授权调用者；用于可信本地实验，部署服务需自行补充应用控制。"
    },
    "cli": {
      "en": "Install and use the Python library. No standalone Graphiti application CLI was verified. Package installation and version inspection do not start a database or an MCP server.",
      "zh": "通过 Python 库接入；本次未核实独立 Graphiti 应用 CLI。安装包与查看版本不会启动数据库或 MCP 服务。"
    },
    "skills": {
      "en": "No separate official Agent Skills package was verified. The 1.0 migration prompt is upgrade guidance, not a verified distributable Skills package.",
      "zh": "本次未核实独立的官方 Agent Skills 包；1.0 迁移提示词是升级指导，不等于已核实的 Skills 分发包。"
    }
  },
  "commandExamples": [
    {
      "title": {
        "en": "Install the stable SDK in a Python environment",
        "zh": "在 Python 环境中安装稳定版 SDK"
      },
      "description": {
        "en": "The 0.32.1 package requires Python 3.10+. This installs the library; a supported graph backend and inference/embedding configuration are separate prerequisites.",
        "zh": "0.32.1 包需要 Python 3.10 及以上；此步骤安装库，图存储及推理／嵌入配置仍需另行准备。"
      },
      "code": "python3 -m venv .venv\nsource .venv/bin/activate\npython3 -m pip install \"graphiti-core==0.32.1\"",
      "sourceUrl": "https://github.com/getzep/graphiti/blob/v0.32.1/pyproject.toml"
    },
    {
      "title": {
        "en": "Check the installed SDK version",
        "zh": "检查已安装的 SDK 版本"
      },
      "description": {
        "en": "Runs locally in the activated environment without calling a model or starting a service. Use the version-matched quickstart for the first database connection and episode ingestion.",
        "zh": "在已激活环境中本地执行，不调用模型或启动服务。首次连接数据库及写入 Episode 请按对应版本的快速开始示例操作。"
      },
      "code": "python3 -c \"from importlib.metadata import version; print(version('graphiti-core'))\"",
      "sourceUrl": "https://github.com/getzep/graphiti/releases/tag/v0.32.1"
    },
    {
      "title": {
        "en": "Write and retrieve one synthetic episode (0.32.1)",
        "zh": "写入并检索一条虚构 Episode（0.32.1）"
      },
      "description": {
        "en": "Save as a Python file and run in the activated environment, with a running Neo4j instance, NEO4J_URI / NEO4J_USER / NEO4J_PASSWORD and OPENAI_API_KEY configured. This example writes synthetic data and calls the configured model/embedding services. It does not deploy an MCP server; authorize namespaces in your own application.",
        "zh": "保存为 Python 文件，在已激活环境中运行；需先启动 Neo4j，并配置 NEO4J_URI、NEO4J_USER、NEO4J_PASSWORD 与 OPENAI_API_KEY。示例会写入虚构数据并调用已配置的模型／嵌入服务，不会部署 MCP 服务；实际应用需对命名空间执行授权。"
      },
      "code": "import asyncio\nimport os\nfrom datetime import datetime, timezone\nfrom graphiti_core import Graphiti\nfrom graphiti_core.nodes import EpisodeType\n\nasync def main():\n    graph = Graphiti(\n        os.environ[\"NEO4J_URI\"],\n        os.environ[\"NEO4J_USER\"],\n        os.environ[\"NEO4J_PASSWORD\"],\n    )\n    try:\n        await graph.build_indices_and_constraints()\n        await graph.add_episode(\n            name=\"Synthetic reporting preference\",\n            episode_body=\"The orders analyst prefers weekly reports in the Europe/Berlin time zone.\",\n            source=EpisodeType.text,\n            source_description=\"Fictional local example\",\n            reference_time=datetime.now(timezone.utc),\n            group_id=\"orders-demo\",\n        )\n        facts = await graph.search(\n            \"Which time zone does the orders analyst prefer?\",\n            group_ids=[\"orders-demo\"],\n        )\n        for fact in facts:\n            print(fact.fact)\n    finally:\n        await graph.close()\n\nasyncio.run(main())",
      "sourceUrl": "https://github.com/getzep/graphiti/blob/v0.32.1/graphiti_core/graphiti.py"
    }
  ],
  "mainFeatures": [
    "Build an evolving context graph from text or JSON episodes, retaining links from extracted facts back to their source episodes.",
    "Track fact validity and recorded time, and invalidate superseded relationships while retaining historical context.",
    "Combine semantic, keyword and graph-based retrieval; choose search recipes and reranking for the task.",
    "Define entity and edge types with Pydantic models and map relationship types to entity pairs; an unmapped pair can retain an extracted predicate without a custom edge schema.",
    "Use graph namespaces to scope data. The surrounding application must authorize the group identifiers supplied to reads and writes.",
    "Integrate the Python framework with a supported graph backend and configured inference/embedding providers; those dependencies are operated separately.",
    "Use MCP or REST reference servers for local integration experiments. They do not supply production authentication, authorization or prompt-injection protection.",
    "Keep the released 0.32.1 SDK separate from 1.0.0rc1: the release candidate changes APIs and requires a migration review."
  ],
  "externalLinks": [
    {
      "title": "Official framework and Zep boundaries",
      "url": "https://github.com/getzep/graphiti",
      "description": "Project scope, graph backends and responsibilities of the framework versus the managed Zep platform."
    },
    {
      "title": "Stable 0.32.1 release",
      "url": "https://github.com/getzep/graphiti/releases/tag/v0.32.1",
      "description": "Release-specific behavior and compatibility for the pinned installation example."
    },
    {
      "title": "Quickstart and Python example",
      "url": "https://github.com/getzep/graphiti/blob/v0.32.1/examples/quickstart/quickstart_neo4j.py",
      "description": "A version-matched example for episodes, database connection and retrieval."
    },
    {
      "title": "Custom entity and edge types",
      "url": "https://help.getzep.com/graphiti/core-concepts/custom-entity-and-edge-types",
      "description": "Pydantic ontology types and entity-pair mappings; unmatched pairs retain extracted predicates without a custom edge schema."
    },
    {
      "title": "Search and reranking",
      "url": "https://help.getzep.com/graphiti/working-with-data/searching",
      "description": "Hybrid retrieval and configurable search strategies; check API differences when moving to 1.0."
    },
    {
      "title": "Graph namespaces and authorization",
      "url": "https://help.getzep.com/graphiti/core-concepts/graph-namespacing",
      "description": "The application must authorize namespaces; a group filter does not authenticate callers."
    },
    {
      "title": "MCP reference implementation",
      "url": "https://github.com/getzep/graphiti/blob/main/mcp_server/README.md",
      "description": "Experimental MCP setup and explicit limitations of the reference server."
    },
    {
      "title": "Reference server deployment boundary",
      "url": "https://github.com/getzep/graphiti#reference-mcp-and-rest-servers",
      "description": "Authentication, authorization and input controls remain application responsibilities."
    },
    {
      "title": "1.0 release candidate and migration",
      "url": "https://github.com/getzep/graphiti/releases/tag/v1.0.0rc1",
      "description": "A prerelease with breaking API changes; it is not the stable version used by the examples."
    }
  ],
  "relatedResources": [
    {
      "title": {
        "en": "Design and validate Agent memory",
        "zh": "设计并验证 Agent 记忆"
      },
      "description": {
        "en": "Compare recall, provenance, freshness and user isolation in a data workflow.",
        "zh": "在数据工作流中核对召回、来源、时效与用户隔离。"
      },
      "href": "/resources/agent-memory#memory-guide-title"
    },
    {
      "title": {
        "en": "Understand the separate Zep platform",
        "zh": "了解独立的 Zep 平台"
      },
      "description": {
        "en": "Review the managed context layer rather than assuming its operations and governance are supplied by the framework.",
        "zh": "核对托管上下文层的能力与边界，避免将其运维和治理能力默认归于框架。"
      },
      "href": "/resources/agent-memory/zep"
    },
    {
      "title": {
        "en": "Choose an ontology layer",
        "zh": "选择本体层"
      },
      "description": {
        "en": "Compare business concepts, mappings and relationship validation.",
        "zh": "对照业务概念、映射与关系验证能力。"
      },
      "href": "/resources/ontology#ontology-guide-title"
    }
  ]
};
