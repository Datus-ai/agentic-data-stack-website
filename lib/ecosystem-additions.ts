import {weeklyToolAdditions, weeklyComponentZh} from './weekly-tool-additions';
import {querio} from './querio';
// Curated from the supplied market map and candidate list; verified against official sources.
import {streamkap} from './streamkap';
import type {Category, ComponentInfo} from './categories';
import {temporal} from './temporal';
import {catalogAdditions} from './catalog-additions';
import {rill} from './rill';
import {nvidiaAutoOntology} from './nvidia-auto-ontology';
import {graphiti} from './graphiti';

export const additionalProjects: Record<string, ComponentInfo[]> = {
  "data-agents": [
    querio,
    {
      "name": "Basedash",
      "slug": "basedash",
      "description": "AI analytics platform combining conversational analysis, dashboards and a shared semantic context.",
      "website": "https://www.basedash.com/",
      "stackBlocks": [
        "data-analytic-agents",
        "bi",
        "semantic-layer"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.basedash.com/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    },
    {
      "name": "Julius AI",
      "slug": "julius-ai",
      "description": "AI assistant for exploring datasets, analyzing spreadsheets and producing visual reports.",
      "website": "https://julius.ai/",
      "stackBlocks": [
        "data-analytic-agents"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://julius.ai/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    },
    {
      "name": "TextQL",
      "slug": "textql",
      "description": "Enterprise data analysis agents grounded in business definitions and connected data sources.",
      "website": "https://www.textql.com/",
      "stackBlocks": [
        "data-analytic-agents",
        "semantic-layer"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.textql.com/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    }
  ],
  "bi-tools": [
    rill,
    {
      "name": "Hex",
      "slug": "hex",
      "description": "Collaborative analytics platform with notebooks, conversational analysis and context management.",
      "website": "https://hex.tech/",
      "stackBlocks": [
        "bi",
        "data-analytic-agents",
        "context-building-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://hex.tech/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    },
    {
      "name": "Deepnote",
      "slug": "deepnote",
      "description": "Collaborative SQL and Python notebooks with AI-assisted analysis, data apps and dashboards.",
      "website": "https://deepnote.com/",
      "stackBlocks": [
        "bi",
        "data-science-ml-platform"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://deepnote.com/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    }
  ],
  "catalog-service": [
    ...catalogAdditions,
    {
      "name": "Atlan",
      "slug": "atlan",
      "description": "Metadata and context platform connecting data assets, lineage and business knowledge for people and agents.",
      "website": "https://atlan.com/",
      "stackBlocks": [
        "metadata",
        "data-context-store",
        "context-building-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://atlan.com/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    },
    {
      "name": "Alation",
      "slug": "alation",
      "description": "Data catalog and governance platform for discovering, documenting and understanding enterprise data.",
      "website": "https://www.alation.com/",
      "stackBlocks": [
        "metadata"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.alation.com/",
          "description": "Official source for the project overview."
        }
      ]
    }
  ],
  "semantic-layer": [
    {
      "name": "Honeydew",
      "slug": "honeydew",
      "description": "Shared semantic layer that centralizes business logic and context for AI and BI consumers.",
      "website": "https://honeydew.ai/",
      "stackBlocks": [
        "semantic-layer",
        "data-context-store"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://honeydew.ai/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    },
    {
      "name": "RelationalAI",
      "slug": "relationalai",
      "description": "Decision intelligence platform that grounds reasoning in business models and relationships.",
      "website": "https://www.relational.ai/",
      "stackBlocks": [
        "semantic-layer",
        "data-context-store"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.relational.ai/",
          "description": "Official source for the project overview."
        },
        {
          "title": "a16z: Your Data Agents Need Context",
          "url": "https://a16z.com/your-data-agents-need-context/",
          "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
        }
      ]
    }
  ],
  "etl-elt-tools": [
    streamkap,
    {
      "name": "Unstructured",
      "slug": "unstructured",
      "description": "Document processing tools and pipelines that turn unstructured content into data for AI applications.",
      "website": "https://unstructured.io/",
      "stackBlocks": [
        "etl-tools",
        "context-building-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://unstructured.io/",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "Fivetran",
      "slug": "fivetran",
      "description": "Fivetran explained: managed ELT, pipeline MCP, business context and analytical Skills for data agents, with preview limits and pricing considerations.",
      "website": "https://www.fivetran.com/",
      "stackBlocks": [
        "etl-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.fivetran.com/",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "Apache Kafka",
      "slug": "apache-kafka",
      "description": "Distributed event streaming platform for publishing, storing and processing streams of records.",
      "website": "https://kafka.apache.org/",
      "stackBlocks": [
        "streaming-engine"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://kafka.apache.org/",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "LlamaParse",
      "slug": "llamaparse",
      "description": "Document parsing and extraction platform for preparing files for AI workflows.",
      "website": "https://www.llamaindex.ai/llamaparse",
      "stackBlocks": [
        "etl-tools",
        "context-building-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.llamaindex.ai/llamaparse",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "SQLMesh",
      "slug": "sqlmesh",
      "description": "Data transformation framework for developing, testing and deploying SQL and Python models.",
      "website": "https://sqlmesh.readthedocs.io/en/stable/",
      "stackBlocks": [
        "etl-tools"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://sqlmesh.readthedocs.io/en/stable/",
          "description": "Official source for the project overview."
        }
      ]
    }
  ],
  "agent-memory": [
    graphiti,
    {
      "name": "Zep",
      "slug": "zep",
      "description": "Context and memory platform giving agents governed access to business knowledge and user history.",
      "website": "https://www.getzep.com/",
      "stackBlocks": [
        "agent-memory",
        "data-context-store"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.getzep.com/",
          "description": "Official source for the project overview."
        }
      ]
    }
  ],
  "scheduler": [
    temporal,
    {
      "name": "Prefect",
      "slug": "prefect",
      "description": "Workflow orchestration platform for scheduling pipelines and coordinating tasks and agent workflows.",
      "website": "https://www.prefect.io/",
      "stackBlocks": [],
      "stackLayers": [
        "modern-data-stack"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.prefect.io/",
          "description": "Official source for the project overview."
        }
      ]
    }
  ],
  "agent-observability": [
    {
      "name": "Braintrust",
      "slug": "braintrust",
      "description": "Tracing and evaluation platform for understanding agent behavior and testing AI application changes.",
      "website": "https://www.braintrust.dev/",
      "stackBlocks": [
        "agent-observability"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.braintrust.dev/",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "Ragas",
      "slug": "ragas",
      "description": "Evaluation framework for measuring retrieval, generation and agent workflow quality.",
      "website": "https://www.ragas.io/",
      "stackBlocks": [
        "agent-observability"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.ragas.io/",
          "description": "Official source for the project overview."
        }
      ]
    },
    {
      "name": "LangSmith",
      "slug": "langsmith",
      "description": "Observability platform for tracing and debugging LLM applications and agent runs.",
      "website": "https://www.langchain.com/langsmith/observability",
      "stackBlocks": [
        "agent-observability"
      ],
      "externalLinks": [
        {
          "title": "Official product or project reference",
          "url": "https://www.langchain.com/langsmith/observability",
          "description": "Official source for the project overview."
        }
      ]
    }
  ]
};

// Approved weekly projects retain the existing canonical category layout.
for (const [category, projects] of Object.entries(weeklyToolAdditions)) {
  additionalProjects[category] = [...(additionalProjects[category] || []), ...projects];
}

export const additionalCategories: Category[] = [
  {
    "title": "Data Platforms",
    "slug": "data-platforms",
    "description": "Managed warehouses and lakehouse platforms for data, analytics and AI.",
    "icon": "database",
    "components": [
      {
        "name": "Snowflake",
        "slug": "snowflake",
        "description": "Managed data platform combining governed storage, SQL analytics and AI services.",
        "website": "https://www.snowflake.com/en/",
        "stackBlocks": [
          "data-warehouse"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://www.snowflake.com/en/",
            "description": "Official source for the project overview."
          },
          {
            "title": "a16z: Your Data Agents Need Context",
            "url": "https://a16z.com/your-data-agents-need-context/",
            "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
          }
        ]
      },
      {
        "name": "Databricks",
        "slug": "databricks",
        "description": "Lakehouse platform bringing data engineering, analytics, governance and AI workloads together.",
        "website": "https://www.databricks.com/",
        "stackBlocks": [
          "data-lake",
          "data-warehouse"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://www.databricks.com/",
            "description": "Official source for the project overview."
          },
          {
            "title": "a16z: Your Data Agents Need Context",
            "url": "https://a16z.com/your-data-agents-need-context/",
            "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
          }
        ]
      },
      {
        "name": "MotherDuck",
        "slug": "motherduck",
        "description": "Managed analytics platform built on DuckDB, connecting local exploration with cloud SQL workloads.",
        "website": "https://motherduck.com/",
        "stackBlocks": [
          "data-warehouse",
          "query-engine"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://motherduck.com/",
            "description": "Official source for the project overview."
          },
          {
            "title": "a16z: Your Data Agents Need Context",
            "url": "https://a16z.com/your-data-agents-need-context/",
            "description": "Included in the article and supplied market map. Category and Stack tags follow this directory’s taxonomy."
          }
        ]
      }
    ]
  },
  {
    "title": "Ontology",
    "slug": "ontology",
    "description": "Business concepts, entities and relationships that connect data to shared meaning for people and agents.",
    "icon": "ontology",
    "components": [nvidiaAutoOntology]
  },
  {
    "title": "Vector Databases",
    "slug": "vector-databases",
    "description": "Vector storage and similarity retrieval for AI applications.",
    "icon": "database",
    "components": [
      {
        "name": "Qdrant",
        "slug": "qdrant",
        "description": "Vector search engine for similarity retrieval, filtering and AI application workloads.",
        "website": "https://qdrant.tech/",
        "stackBlocks": [],
        "stackLayers": [
          "modern-data-stack"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://qdrant.tech/",
            "description": "Official source for the project overview."
          }
        ]
      },
      {
        "name": "pgvector",
        "slug": "pgvector",
        "description": "PostgreSQL extension that adds vector storage and similarity search to existing relational data.",
        "website": "https://github.com/pgvector/pgvector",
        "stackBlocks": [],
        "stackLayers": [
          "modern-data-stack"
        ],
        "github": "https://github.com/pgvector/pgvector",
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://github.com/pgvector/pgvector",
            "description": "Official source for the project overview."
          }
        ]
      },
      {
        "name": "Pinecone",
        "slug": "pinecone",
        "description": "Managed vector retrieval platform for semantic search, RAG and agent knowledge access.",
        "website": "https://www.pinecone.io/",
        "stackBlocks": [],
        "stackLayers": [
          "modern-data-stack"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://www.pinecone.io/",
            "description": "Official source for the project overview."
          }
        ]
      },
      {
        "name": "Weaviate",
        "slug": "weaviate",
        "description": "Vector database combining data storage and vector retrieval for search, RAG and agents.",
        "website": "https://weaviate.io/",
        "stackBlocks": [],
        "stackLayers": [
          "modern-data-stack"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://weaviate.io/",
            "description": "Official source for the project overview."
          }
        ]
      }
    ]
  },
  {
    "title": "Agent Frameworks",
    "slug": "agent-frameworks",
    "description": "Frameworks for building and coordinating agent applications.",
    "icon": "agent",
    "components": [
      {
        "name": "LangGraph",
        "slug": "langgraph",
        "description": "Framework for stateful agent workflows with persistence, streaming and human intervention.",
        "website": "https://docs.langchain.com/oss/python/langgraph/overview",
        "stackBlocks": [],
        "stackLayers": [
          "agent-infra"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://docs.langchain.com/oss/python/langgraph/overview",
            "description": "Official source for the project overview."
          }
        ]
      },
      {
        "name": "PydanticAI",
        "slug": "pydanticai",
        "description": "Python framework for building typed agent applications with structured outputs and tool integrations.",
        "website": "https://ai.pydantic.dev/",
        "stackBlocks": [],
        "stackLayers": [
          "agent-infra"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://ai.pydantic.dev/",
            "description": "Official source for the project overview."
          }
        ]
      }
    ]
  },
  {
    "title": "Tool Integrations",
    "slug": "tool-integrations",
    "description": "Authenticated tool access and integrations for agent applications.",
    "icon": "brackets",
    "components": [
      {
        "name": "Composio",
        "slug": "composio",
        "description": "Tool integration and authentication platform connecting agents to external applications and MCP endpoints.",
        "website": "https://composio.dev/",
        "stackBlocks": [],
        "stackLayers": [
          "agent-infra"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://composio.dev/",
            "description": "Official source for the project overview."
          }
        ]
      },
      {
        "name": "Arcade",
        "slug": "arcade",
        "description": "Tool execution and MCP gateway platform for authorized agent access to business systems.",
        "website": "https://www.arcade.dev/",
        "stackBlocks": [],
        "stackLayers": [
          "agent-infra"
        ],
        "externalLinks": [
          {
            "title": "Official product or project reference",
            "url": "https://www.arcade.dev/",
            "description": "Official source for the project overview."
          }
        ]
      }
    ]
  }
];

export const additionalCategoryZh = {
  "ontology": {
    "title": "本体 Ontology",
    "description": "通过业务概念、实体与关系连接数据与业务含义，为人和 Agent 提供共享上下文。"
  },
  "data-platforms": {
    "title": "数据平台",
    "description": "面向数据、分析与 AI 工作负载的托管数仓和湖仓平台。"
  },
  "vector-databases": {
    "title": "向量数据库",
    "description": "面向 AI 应用的向量存储与相似性检索工具。"
  },
  "agent-frameworks": {
    "title": "Agent 框架",
    "description": "构建和协调 Agent 应用的开发框架。"
  },
  "tool-integrations": {
    "title": "工具集成",
    "description": "为 Agent 应用提供经过授权的工具访问与集成能力。"
  }
};

export const additionalComponentZh: Record<string,string> = {
  ...weeklyComponentZh,
  "basedash": "融合对话分析、仪表盘与共享语义上下文的 AI 分析平台。",
  "hex": "提供协作式 Notebook、对话分析与上下文管理的分析平台。",
  "julius-ai": "用于探索数据集、分析电子表格和生成可视化报告的 AI 助手。",
  "textql": "结合业务定义与数据源，为企业提供数据分析 Agent。",
  "deepnote": "提供 AI 辅助分析、数据应用和仪表盘的协作式 SQL 与 Python Notebook。",
  "atlan": "连接数据资产、血缘与业务知识，为团队和 Agent 提供元数据及上下文。",
  "honeydew": "集中管理业务逻辑与上下文，为 AI 和 BI 提供共享语义层。",
  "relationalai": "将业务模型与关系用于推理的决策智能平台。",
  "snowflake": "结合受治理的数据存储、SQL 分析与 AI 服务的托管数据平台。",
  "databricks": "整合数据工程、分析、治理与 AI 工作负载的湖仓平台。",
  "motherduck": "基于 DuckDB 的托管分析平台，连接本地探索与云端 SQL 工作负载。",
  "alation": "帮助发现、记录和理解企业数据的数据目录与治理平台。",
  "unstructured": "将非结构化内容转换为 AI 应用可用数据的文档处理工具与流水线。",
  "fivetran": "了解 Fivetran 的托管 ELT、管线 MCP、业务上下文与分析 Skills，以及公开预览限制和费用评估。",
  "apache-kafka": "用于发布、存储和处理事件流的分布式流平台。",
  "llamaparse": "面向 AI 工作流的文档解析与信息抽取平台。",
  "qdrant": "支持相似性检索、过滤与 AI 应用的向量搜索引擎。",
  "pgvector": "为 PostgreSQL 添加向量存储与相似性搜索能力的扩展。",
  "pinecone": "面向语义搜索、RAG 与 Agent 知识访问的托管向量检索平台。",
  "weaviate": "结合数据存储与向量检索，服务搜索、RAG 和 Agent 的向量数据库。",
  "zep": "为 Agent 提供受治理的业务知识与用户历史的上下文和记忆平台。",
  "sqlmesh": "用于开发、测试和部署 SQL 与 Python 模型的数据转换框架。",
  "prefect": "调度数据流水线、协调任务与 Agent 工作流的编排平台。",
  "langgraph": "支持持久状态、流式处理与人工介入的 Agent 工作流框架。",
  "pydanticai": "用于构建具备类型约束、结构化输出和工具集成的 Python Agent 应用框架。",
  "braintrust": "追踪 Agent 行为并评估 AI 应用改动的可观测性与测试平台。",
  "ragas": "用于衡量检索、生成与 Agent 工作流质量的评估框架。",
  "langsmith": "用于追踪与调试大模型应用和 Agent 运行过程的可观测性平台。",
  "composio": "将 Agent 连接到外部应用与 MCP 端点的工具集成和身份认证平台。",
  "arcade": "为 Agent 授权访问业务系统提供工具执行与 MCP 网关的平台。"
};
