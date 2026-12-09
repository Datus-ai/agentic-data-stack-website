import projectEnrichment from '../content/project-enrichment.json';
import {isOntologyMaturity,type OntologyMaturity} from './ontology-status';
import {additionalCategories, additionalProjects} from './ecosystem-additions';

export interface ExternalLink {
  title: string;
  url: string;
  description: string;
}

export interface AgentSkill {
  name: string;
  url: string;
}

export interface ComponentInfo {
  // Secondary capability categories; the owning category keeps the canonical URL.
  categorySlugs?: string[];
  categoryDescriptions?: Record<string, {en: string; zh: string}>;
  ontologyEvidence?: {
    reviewedAt: string;
    mode: 'native' | 'extension' | 'integration';
    status: OntologyMaturity;
    availability?: 'preview' | 'experimental' | 'development';
    release?: {
      status: 'released' | 'public-preview' | 'experimental';
      sourceUrl: string;
      note: string;
    };
    sources: {url: string; title: {en: string; zh: string}; description: {en: string; zh: string}}[];
  };
  logo?: string;
  seoTitle?: {en:string;zh:string};
  relatedResources?: {title:{en:string;zh:string};description:{en:string;zh:string};href:string}[];
  overview?: {en:string;zh:string};
  reviewedAt?: string;
  mcpRole?: 'server'|'client'|'gateway'|'unverified';
  integrationNotes?: {mcp:{en:string;zh:string};cli:{en:string;zh:string};skills:{en:string;zh:string}};
  commandExamples?: {title:{en:string;zh:string};description:{en:string;zh:string};code:string;sourceUrl:string}[];
  stackBlocks?: string[];
  stackLayers?: string[];
  name: string;
  slug: string;
  description: string;
  website?: string;
  github?: string;
  license?: string;
  docsUrl?: string;
  apiDocsUrl?: string;
  mcpSupport?: boolean;
  mcpServerUrl?: string;
  cliSupport?: boolean;
  cliName?: string;
  cliDocsUrl?: string;
  cliInstall?: string;
  agentSkills?: AgentSkill[];
  mainFeatures?: string[];
  externalLinks?: ExternalLink[];
}

export interface Category {
  title: string;
  slug: string;
  description: string;
  icon: string;
  components: ComponentInfo[];
}

const originalCategories: Category[] = [
  {
    title: "Catalog Service",
    slug: "catalog-service",
    description:
      "Metadata catalogs that provide unified governance, discovery, and interoperability across data lakehouse engines and formats.",
    icon: "catalog",
    components: [
      {
        name: "Apache Polaris",
        slug: "apache-polaris",
        description:
          "Open-source catalog for Apache Iceberg, providing RESTful interoperability across engines.",
        website: "https://polaris.apache.org",
        github: "https://github.com/apache/polaris",
        license: "Apache-2.0",
        docsUrl: "https://polaris.apache.org/",
        apiDocsUrl: "https://polaris.apache.org/in-dev/unreleased/polaris-api-specs/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/apache/polaris-tools",
        cliSupport: true,
        cliName: "polaris",
        cliDocsUrl:
          "https://polaris.apache.org/releases/1.1.0/command-line-interface/",
        cliInstall: "brew install apache-polaris",
        agentSkills: [
          { name: "polaris-catalog", url: "https://skills.rest/skill/polaris-catalog" },
        ],
        mainFeatures: [
          "Iceberg REST catalog implementing the Iceberg REST API for multi-engine interoperability",
          "Multi-cloud storage support: AWS S3, Azure Storage, Google Cloud Storage, MinIO",
          "Role-based access control (RBAC) with hierarchical privilege management",
          "Catalog federation with external Iceberg REST catalogs and Hive Metastore",
          "Open Policy Agent (OPA) integration for external authorization",
          "Credential vending and automated credential rotation",
          "Generic Tables support for cataloging non-Iceberg table formats",
          "Production deployment via Kubernetes Helm charts with Prometheus and Jaeger telemetry",
        ],
        externalLinks: [
          {
            title: "Polaris MCP Server Documentation",
            url: "https://polaris.apache.org/tools/polaris-mcp-server/",
            description:
              "Official docs for the Python MCP server that wraps Polaris REST APIs for agent/IDE integration",
          },
          {
            title: "REST API Specs",
            url: "https://polaris.apache.org/in-dev/unreleased/polaris-api-specs/",
            description:
              "OpenAPI specs for catalog, namespace, table, principal, and policy management",
          },
          {
            title: "CLI Reference",
            url: "https://polaris.apache.org/releases/1.1.0/command-line-interface/",
            description:
              "CLI docs for managing catalogs, principals, roles, and privileges",
          },
          {
            title: "Apache Polaris GitHub",
            url: "https://github.com/apache/polaris",
            description:
              "Main source repo for the Iceberg REST catalog implementation",
          },
          {
            title: "Polaris Tools Repository",
            url: "https://github.com/apache/polaris-tools",
            description:
              "Tooling repo containing the MCP server, benchmarks, and Iceberg catalog migrator",
          },
        ],
      },
      {
        name: "Unity Catalog",
        slug: "unity-catalog",
        description:
          "Open-source universal catalog for data and AI, supporting multi-format and multi-engine governance.",
        website: "https://www.unitycatalog.io",
        github: "https://github.com/unitycatalog/unitycatalog",
        license: "Apache-2.0",
        docsUrl: "https://docs.unitycatalog.io/",
        apiDocsUrl: "https://docs.unitycatalog.io/api/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/databrickslabs/mcp",
        cliSupport: true,
        cliName: "bin/uc",
        cliDocsUrl: "https://docs.unitycatalog.io/usage/cli/",
        cliInstall: "Build from source with sbt (JDK 17): sbt createTarball",
        agentSkills: [],
        mainFeatures: [
          "Universal open-source catalog for data and AI governance (LF AI & Data)",
          "Multimodal asset management: tables, volumes, functions, and ML/AI models",
          "Multi-format support: Delta Lake, Apache Iceberg (UniForm), Parquet, CSV, JSON",
          "Interoperability with Iceberg REST Catalog and Hive Metastore interface",
          "Broad engine support: Spark, Trino, DuckDB, Daft, PuppyGraph, StarRocks",
          "Built-in user management with access control and token-based authentication",
          "Unified three-level namespace (catalog.schema.object) for all asset types",
          "Open API spec with Apache 2.0 license for vendor-neutral extensibility",
        ],
        externalLinks: [
          {
            title: "Unity Catalog AI Integrations",
            url: "https://docs.unitycatalog.io/ai/integrations/",
            description:
              "Official docs for LangChain, Anthropic, OpenAI, LlamaIndex, CrewAI agent integrations",
          },
          {
            title: "Databricks Labs MCP Server",
            url: "https://github.com/databrickslabs/mcp",
            description:
              "Official Databricks MCP server exposing UC Functions, Vector Search, and Genie spaces",
          },
          {
            title: "CLI Documentation",
            url: "https://docs.unitycatalog.io/usage/cli/",
            description:
              "CLI reference for managing catalogs, schemas, tables, volumes, and functions",
          },
          {
            title: "Databricks REST API - Catalogs",
            url: "https://docs.databricks.com/api/workspace/catalogs",
            description:
              "REST API reference for Unity Catalog workspace operations",
          },
          {
            title: "Unity Catalog GitHub",
            url: "https://github.com/unitycatalog/unitycatalog",
            description:
              "Main OSS repo — open multi-modal catalog for Data and AI",
          },
        ],
      },
      {
        name: "Apache Gravitino",
        slug: "gravitino",
        description:
          "High-performance metadata lake that unifies metadata from diverse sources for data and AI.",
        website: "https://gravitino.apache.org",
        github: "https://github.com/apache/gravitino",
        license: "Apache-2.0",
        docsUrl: "https://gravitino.apache.org/",
        apiDocsUrl: "https://gravitino.apache.org/docs/0.6.1-incubating/api/rest/gravitino-rest-api/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/datastrato/mcp-server-gravitino",
        cliSupport: true,
        cliName: "gcli.sh",
        cliDocsUrl: "https://gravitino.apache.org/docs/1.1.0/cli/",
        commandExamples: [
          {title:{en:"Start the Gravitino server",zh:"启动 Gravitino 服务"},description:{en:"Based on the 1.1.0 installation guide. Download and extract the matching binary release, configure Java 17 and JAVA_HOME, review conf/gravitino.conf, and run this from the extracted distribution root.",zh:"示例依据 1.1.0 安装文档。先下载并解压对应版本的二进制包，配置 Java 17 与 JAVA_HOME，检查 conf/gravitino.conf；在解压后的发行包根目录执行。"},code:"./bin/gravitino.sh start",sourceUrl:"https://gravitino.apache.org/docs/1.1.0/how-to-install/"},
          {title:{en:"Inspect CLI help",zh:"查看 CLI 帮助"},description:{en:"gcli.sh is a metadata management client. It does not start the server. Run it from the extracted distribution root.",zh:"gcli.sh 是元数据管理客户端，不负责启动服务。在解压后的发行包根目录运行。"},code:"./bin/gcli.sh --help",sourceUrl:"https://gravitino.apache.org/docs/1.1.0/cli/"},
          {title:{en:"List metalakes on a running server",zh:"连接已运行的服务并列出 Metalake"},description:{en:"This read-only example assumes a server is already running locally on port 8090. Configure authentication as required by your deployment.",zh:"这个只读示例要求本地 8090 端口已有运行中的服务；认证方式需按实际部署配置。"},code:"./bin/gcli.sh metalake list --url http://localhost:8090",sourceUrl:"https://gravitino.apache.org/docs/1.1.0/cli/"},
        ],
        agentSkills: [],
        mainFeatures: [
          "Federated metadata lake acting as a 'Catalog of Catalogs' for unified metadata",
          "Multi-catalog support: Hive, Iceberg, MySQL, PostgreSQL, Kafka, Doris, Paimon, Hudi",
          "Unified Role-Based Access Control (RBAC) with granular privileges",
          "Tag-based data governance for metadata classification and discovery",
          "Model Catalog for managing ML models with version tracking and aliases",
          "MCP Server integration for connecting AI agents with data context",
          "Metadata-driven actions framework for policies and automated job execution",
          "Geo-distributed architecture for managing metadata across multiple cloud providers",
        ],
        externalLinks: [
          {
            title: "Gravitino MCP Server",
            url: "https://github.com/datastrato/mcp-server-gravitino",
            description:
              "Official MCP server with tools for catalogs, schemas, tables, tags, roles, and models",
          },
          {
            title: "CLI Documentation",
            url: "https://gravitino.apache.org/docs/1.1.0/cli/",
            description:
              "CLI reference (gcli.sh) for managing metalakes, catalogs, schemas, tables, tags, and roles",
          },
          {
            title: "Apache Gravitino GitHub",
            url: "https://github.com/apache/gravitino",
            description: "Main source repo for the federated metadata lake",
          },
          {
            title: "Building a Universal Data Agent with LlamaIndex + Gravitino",
            url: "https://medium.com/datastrato/building-a-universal-data-agent-in-15-minutes-with-llamaindex-and-apache-gravitino-incubating-401ea24a3b39",
            description:
              "Guide for building AI data agents using Gravitino as the metadata layer",
          },
          {
            title: "MCP Server Announcement",
            url: "https://datastrato.medium.com/announcing-the-apache-gravitino-mcp-server-secure-context-aware-metadata-management-for-ai-agents-a73f6a608ab0",
            description:
              "Blog post explaining MCP server architecture, capabilities, and AI agent use cases",
          },
        ],
      },
      {
        name: "Hive Metastore",
        slug: "hive-metastore",
        description:
          "The foundational metadata service for Hadoop ecosystem, still widely used for table and schema management.",
        website: "https://hive.apache.org",
        github: "https://github.com/apache/hive",
        license: "Apache-2.0",
        docsUrl: "https://hive.apache.org/",
        apiDocsUrl: "https://github.com/apache/hive/blob/master/standalone-metastore/metastore-common/src/main/thrift/hive_metastore.thrift",
        mcpSupport: false,
        cliSupport: true,
        cliName: "schematool / beeline",
        cliDocsUrl:
          "https://cwiki.apache.org/confluence/display/Hive/Hive+Schema+Tool",
        cliInstall:
          "Download Apache Hive binary tarball, set HIVE_HOME, run schematool -initSchema",
        agentSkills: [],
        mainFeatures: [
          "Central metadata repository via Thrift interface for tables, partitions, databases, and functions",
          "Industry-standard metastore protocol supported by Spark, Trino, Presto, Impala",
          "Standalone metastore mode for running independently of the full Hive execution engine",
          "RDBMS-backed persistence via DataNucleus ORM (Derby, MySQL, PostgreSQL, Oracle)",
          "High availability through stateless architecture with multiple metastore instances",
          "Schema management tooling (schematool) for initialization and upgrades",
          "Bulk metadata operations (metatool) for NameNode migration and JDOQL queries",
          "Multi-catalog support (Hive 3.0+) for logical metadata separation",
        ],
        externalLinks: [
          {
            title: "Metastore Administration Guide",
            url: "https://hive.apache.org/docs/latest/admin/adminmanual-metastore-administration/",
            description:
              "Official admin docs for deploying, configuring, and managing the Hive Metastore service",
          },
          {
            title: "Apache Hive GitHub",
            url: "https://github.com/apache/hive",
            description:
              "Main source repo including standalone metastore server and Thrift API definitions",
          },
          {
            title: "Thrift API Definition",
            url: "https://github.com/apache/hive/blob/master/standalone-metastore/metastore-common/src/main/thrift/hive_metastore.thrift",
            description:
              "The Thrift IDL file defining all metastore API operations",
          },
          {
            title: "PyHive — Python Interface",
            url: "https://github.com/dropbox/PyHive",
            description:
              "Python DB-API and SQLAlchemy interface for Hive by Dropbox",
          },
          {
            title: "AWS Glue Data Catalog Client for HMS",
            url: "https://github.com/awslabs/aws-glue-data-catalog-client-for-apache-hive-metastore",
            description:
              "AWS open-source client enabling Glue Data Catalog as a drop-in HMS replacement",
          },
        ],
      },
    ],
  },
  {
    title: "Lake Format",
    slug: "lake-format",
    description:
      "Open table formats that bring ACID transactions, schema evolution, and time travel to data lakes.",
    icon: "lake",
    components: [
      {
        name: "Apache Iceberg",
        slug: "apache-iceberg",
        description:
          "Open table format for huge analytic datasets with agent-friendly branching and time travel.",
        website: "https://iceberg.apache.org",
        github: "https://github.com/apache/iceberg",
        license: "Apache-2.0",
        docsUrl: "https://iceberg.apache.org/docs/latest/",
        apiDocsUrl: "https://iceberg.apache.org/rest-catalog-spec/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/cloudera/iceberg-mcp-server",
        cliSupport: true,
        cliName: "pyiceberg",
        cliDocsUrl: "https://py.iceberg.apache.org/cli/",
        cliInstall: 'pip install "pyiceberg[cli]"',
        agentSkills: [],
        mainFeatures: [
          "ACID transactions on cloud object storage ensuring data integrity",
          "Schema evolution without table rewrites (add, rename, reorder columns)",
          "Hidden partitioning that decouples physical layout from query filters",
          "Time travel and version rollback for reproducible queries and recovery",
          "Multi-engine compatibility (Spark, Trino, Flink, Presto, Hive, Impala)",
          "Partition evolution allowing partition schemes to change without rewriting data",
          "Scalable metadata handling for tables with tens of petabytes of data",
          "File-level statistics enabling query engines to skip irrelevant data files",
        ],
        externalLinks: [
          {
            title: "Cloudera Iceberg MCP Server",
            url: "https://github.com/cloudera/iceberg-mcp-server",
            description:
              "MCP server providing read-only access to Iceberg tables via Impala with LangChain/OpenAI SDK integration",
          },
          {
            title: "REST Catalog Spec",
            url: "https://iceberg.apache.org/rest-catalog-spec/",
            description:
              "Official REST API specification for Iceberg catalogs — the standardized API agents use",
          },
          {
            title: "PyIceberg (Python SDK)",
            url: "https://github.com/apache/iceberg-python",
            description:
              "Native Python library for programmatic access to Iceberg table metadata and data, no Spark/JVM required",
          },
          {
            title: "Awesome Apache Iceberg",
            url: "https://github.com/zriyansh/awesome-apache-iceberg",
            description:
              "Curated list of Apache Iceberg resources, tools, and ecosystem projects",
          },
          {
            title: "Branching and Tagging Docs",
            url: "https://iceberg.apache.org/docs/latest/branching/",
            description:
              "Documentation for git-like branching, tagging, and fast-forward merge on Iceberg tables",
          },
        ],
      },
      {
        name: "Delta Lake",
        slug: "delta-lake",
        description:
          "Open storage framework that brings reliability and performance to data lakes.",
        website: "https://delta.io",
        github: "https://github.com/delta-io/delta",
        license: "Apache-2.0",
        docsUrl: "https://docs.delta.io/latest/",
        apiDocsUrl: "https://docs.delta.io/delta-apidoc/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/databrickslabs/mcp",
        cliSupport: true,
        cliName: "spark-sql / deltalake (Python)",
        cliDocsUrl: "https://delta-io.github.io/delta-rs/",
        cliInstall: "pip install deltalake",
        agentSkills: [],
        mainFeatures: [
          "ACID transactions with optimistic concurrency control on object storage",
          "Schema enforcement on write and schema evolution support",
          "Time travel and data versioning for auditing, rollbacks, and reproducibility",
          "Unified batch and streaming processing on the same tables",
          "MERGE/UPDATE/DELETE operations (upserts) for incremental data management",
          "Broad engine support (Spark, Flink, Trino, Presto, Hive, Athena, Snowflake, BigQuery)",
          "Small file compaction and Z-Order indexing for query performance",
          "Change Data Feed for capturing row-level changes between table versions",
        ],
        externalLinks: [
          {
            title: "Databricks Labs MCP Server",
            url: "https://github.com/databrickslabs/mcp",
            description:
              "Official Databricks MCP server exposing Unity Catalog including Delta tables, vector search, and Genie",
          },
          {
            title: "delta-rs (Rust/Python SDK)",
            url: "https://github.com/delta-io/delta-rs",
            description:
              "Native Rust library with Python bindings for Delta Lake — no Spark required, ideal for lightweight agent access",
          },
          {
            title: "Python API Reference",
            url: "https://delta-io.github.io/delta-rs/python/api_reference.html",
            description:
              "Complete Python API docs for the deltalake package (read, write, optimize, vacuum, time-travel)",
          },
          {
            title: "Databricks MCP Documentation",
            url: "https://docs.databricks.com/aws/en/generative-ai/mcp/",
            description:
              "Official Databricks docs on hosting and using MCP servers with Unity Catalog permissions",
          },
          {
            title: "Awesome Lakehouse Guide",
            url: "https://github.com/dipankarmazumdar/awesome-lakehouse-guide",
            description:
              "Curated repo covering open table formats and lakehouse architecture",
          },
        ],
      },
      {
        name: "Apache Hudi",
        slug: "apache-hudi",
        description:
          "Streaming data lakehouse platform with incremental processing and record-level updates.",
        website: "https://hudi.apache.org",
        github: "https://github.com/apache/hudi",
        license: "Apache-2.0",
        docsUrl: "https://hudi.apache.org/docs/overview/",
        apiDocsUrl: "https://javadoc.io/doc/org.apache.hudi/hudi-client/latest/index.html",
        mcpSupport: false,
        cliSupport: true,
        cliName: "hudi-cli",
        cliDocsUrl: "https://hudi.apache.org/docs/cli/",
        cliInstall:
          "Download hudi-cli-bundle JAR and hudi-cli-with-bundle.sh from Maven/GitHub",
        agentSkills: [],
        mainFeatures: [
          "ACID transactions with record-level upserts and deletes on data lakes",
          "Two table types: Copy-on-Write (read-optimized) and Merge-on-Read (write-optimized)",
          "Incremental and snapshot queries plus Change Data Capture query support",
          "Built-in DeltaStreamer ingestion tool for Kafka, DFS, and database CDC sources",
          "Advanced indexing (bloom filters, HFile, bucket index) for fast record lookups",
          "Automatic file sizing, clustering, and compaction for performance optimization",
          "Multi-engine compatibility (Spark, Flink, Presto, Trino, Hive)",
          "Comprehensive admin CLI with 40+ commands for table management and diagnostics",
        ],
        externalLinks: [
          {
            title: "Apache Hudi GitHub",
            url: "https://github.com/apache/hudi",
            description:
              "Main repository — upserts, deletes, and incremental processing on big data",
          },
          {
            title: "hudi-rs (Rust/Python SDK)",
            url: "https://github.com/apache/hudi-rs",
            description:
              "Native Rust implementation with Python bindings for reading Hudi tables without Spark/JVM",
          },
          {
            title: "CLI Documentation",
            url: "https://hudi.apache.org/docs/cli/",
            description:
              "Official docs for the Hudi CLI tool for table management, inspection, and maintenance",
          },
          {
            title: "Python/Rust Quick Start",
            url: "https://hudi.apache.org/docs/python-rust-quick-start-guide/",
            description:
              "Getting started guide for the native Python binding based on hudi-rs",
          },
          {
            title: "Awesome Lakehouse Guide",
            url: "https://github.com/dipankarmazumdar/awesome-lakehouse-guide",
            description:
              "Curated repo covering open table formats including Hudi architecture",
          },
        ],
      },
      {
        name: "Apache Paimon",
        slug: "apache-paimon",
        description:
          "Streaming data lake platform supporting high-speed ingestion and changelog tracking.",
        website: "https://paimon.apache.org",
        github: "https://github.com/apache/paimon",
        license: "Apache-2.0",
        docsUrl: "https://paimon.apache.org/docs/master/",
        apiDocsUrl: "https://paimon.apache.org/docs/master/program-api/java-api/",
        mcpSupport: false,
        cliSupport: true,
        cliName: "Flink Action JARs / Spark CALL",
        cliDocsUrl:
          "https://paimon.apache.org/docs/master/flink/action-jars/",
        cliInstall:
          "Download paimon-flink-action JAR from Maven Central",
        agentSkills: [],
        mainFeatures: [
          "Real-time streaming updates via LSM-tree structure with sub-minute query latency",
          "Flexible merge engines (deduplicate, partial-update, aggregate, first-row)",
          "Unified batch and streaming read/write with automatic changelog generation",
          "Primary key tables for upserts and append-only tables for ordered stream reads",
          "Full schema evolution support (add, rename, reorder columns)",
          "Native Flink CDC integration for MySQL, PostgreSQL, MongoDB change capture",
          "Multi-engine read support (Spark, Flink, StarRocks, Doris, Hive, Trino)",
          "Branch and tag management for table versioning and data experimentation",
        ],
        externalLinks: [
          {
            title: "Apache Paimon GitHub",
            url: "https://github.com/apache/paimon",
            description:
              "Main repository — lake format for Realtime Lakehouse Architecture with Flink and Spark",
          },
          {
            title: "REST Catalog Overview",
            url: "https://paimon.apache.org/docs/master/concepts/rest/overview/",
            description:
              "REST API documentation for Paimon's catalog service — the primary programmatic access point",
          },
          {
            title: "PyPaimon (Python SDK)",
            url: "https://github.com/apache/paimon-python",
            description:
              "Pure Python implementation for Paimon catalog access, reading and writing tables without JDK",
          },
          {
            title: "Changelog Producer Docs",
            url: "https://paimon.apache.org/docs/master/primary-key-table/changelog-producer/",
            description:
              "Documentation for changelog streaming modes (input, lookup, full-compaction)",
          },
          {
            title: "Python API Docs",
            url: "https://paimon.apache.org/docs/master/program-api/python-api/",
            description:
              "Official Python API documentation with catalog, read, and write interfaces",
          },
        ],
      },
    ],
  },
  {
    title: "SQL Engine",
    slug: "sql-engine",
    description:
      "Distributed and embedded SQL engines that power analytics queries across lakehouse storage.",
    icon: "engine",
    components: [
      {
        name: "Trino",
        slug: "trino",
        description:
          "Fast distributed SQL query engine for big data analytics across federated data sources.",
        website: "https://trino.io",
        github: "https://github.com/trinodb/trino",
        license: "Apache-2.0",
        docsUrl: "https://trino.io/docs/current/index.html",
        apiDocsUrl: "https://trino.io/docs/current/develop/client-protocol.html",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/tuannvm/mcp-trino",
        cliSupport: true,
        cliName: "trino",
        cliDocsUrl: "https://trino.io/docs/current/client/cli.html",
        cliInstall: "brew install trino",
        agentSkills: [],
        mainFeatures: [
          "Distributed massively parallel processing (MPP) SQL query engine for interactive analytics",
          "Federated querying across heterogeneous data sources in a single query",
          "ANSI SQL compliant with complex queries, joins, window functions, and subqueries",
          "Connector architecture with 30+ connectors (Hive, Iceberg, Delta, PostgreSQL, MongoDB, Kafka)",
          "Separation of compute and storage — queries data in place without ETL",
          "Cost-based query optimizer with predicate pushdown and join reordering",
          "Dynamic scaling with coordinator/worker architecture",
          "Built-in AI functions (ai_gen, ai_classify, ai_analyze_sentiment) for LLM invocation from SQL",
        ],
        externalLinks: [
          {
            title: "Trino MCP Server (Go)",
            url: "https://github.com/tuannvm/mcp-trino",
            description:
              "Community MCP server supporting execute_query, list_catalogs, list_schemas, list_tables, get_table_schema",
          },
          {
            title: "AI Functions Documentation",
            url: "https://trino.io/docs/current/functions/ai.html",
            description:
              "Built-in AI functions that invoke external LLMs directly from SQL queries",
          },
          {
            title: "CLI Documentation",
            url: "https://trino.io/docs/current/client/cli.html",
            description:
              "Official command line interface reference for interactive SQL queries",
          },
          {
            title: "Client REST API",
            url: "https://trino.io/docs/current/develop/client-protocol.html",
            description:
              "REST API documentation for submitting SQL queries and receiving results programmatically",
          },
          {
            title: "Trino Python Client",
            url: "https://github.com/trinodb/trino-python-client",
            description:
              "Official Python client with DBAPI 2.0 and SQLAlchemy adapter",
          },
        ],
      },
      {
        name: "DuckDB",
        slug: "duckdb",
        description:
          "In-process SQL OLAP database with excellent agent integration for local analytics.",
        website: "https://duckdb.org",
        github: "https://github.com/duckdb/duckdb",
        license: "MIT",
        docsUrl: "https://duckdb.org/docs/stable/",
        apiDocsUrl: "https://duckdb.org/docs/stable/clients/overview",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/motherduckdb/mcp-server-motherduck",
        cliSupport: true,
        cliName: "duckdb",
        cliDocsUrl:
          "https://duckdb.org/docs/stable/clients/cli/overview",
        cliInstall: "brew install duckdb",
        agentSkills: [],
        mainFeatures: [
          "In-process embedded analytical (OLAP) database with zero external dependencies",
          "Columnar-vectorized execution engine optimized for analytical queries on modern CPUs",
          "Native support for reading/writing Parquet, CSV, JSON, Excel, and Apache Arrow formats",
          "Rich SQL dialect with window functions, CTEs, nested types (arrays, structs, maps)",
          "Extension system for S3/HTTP(S) remote file access, spatial data, full-text search",
          "Direct querying of pandas/Polars DataFrames in Python without data copying",
          "Single-file portable binary on Linux, macOS, Windows (x86 and ARM)",
          "Handles terabyte-scale data on a single machine with streaming and multi-core parallelism",
        ],
        externalLinks: [
          {
            title: "MotherDuck MCP Server",
            url: "https://github.com/motherduckdb/mcp-server-motherduck",
            description:
              "Official MCP server for DuckDB and MotherDuck — supports local files, S3, and cloud connections",
          },
          {
            title: "DuckDB MCP Community Extension",
            url: "https://duckdb.org/community_extensions/extensions/duckdb_mcp",
            description:
              "Native DuckDB extension adding MCP client/server capabilities directly inside the database engine",
          },
          {
            title: "CLI Documentation",
            url: "https://duckdb.org/docs/stable/clients/cli/overview",
            description:
              "Official command line client reference with dot commands, autocompletion, and output modes",
          },
          {
            title: "Python API Reference",
            url: "https://duckdb.org/docs/stable/clients/python/reference/",
            description:
              "Official Python client API reference for programmatic DuckDB access",
          },
          {
            title: "Awesome DuckDB",
            url: "https://github.com/davidgasquez/awesome-duckdb",
            description:
              "Curated list of DuckDB resources including AI integrations",
          },
        ],
      },
      {
        name: "Apache Spark",
        slug: "apache-spark",
        description:
          "Unified analytics engine for large-scale data processing with SQL, streaming, and ML.",
        website: "https://spark.apache.org",
        github: "https://github.com/apache/spark",
        license: "Apache-2.0",
        docsUrl: "https://spark.apache.org/docs/latest/",
        apiDocsUrl: "https://spark.apache.org/docs/latest/api/python/reference/index.html",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/kubeflow/mcp-apache-spark-history-server",
        cliSupport: true,
        cliName: "spark-sql / spark-submit / pyspark",
        cliDocsUrl:
          "https://spark.apache.org/docs/latest/sql-distributed-sql-engine-spark-sql-cli.html",
        cliInstall: "brew install apache-spark  OR  pip install pyspark",
        agentSkills: [
          { name: "spark-optimization", url: "https://github.com/wshobson/agents/tree/main/plugins/data-engineering/skills/spark-optimization" },
        ],
        mainFeatures: [
          "Unified analytics engine for batch processing, streaming, machine learning, and graph processing",
          "In-memory computation delivering up to 100x faster processing vs disk-based MapReduce",
          "Multi-language APIs in Python, Scala, Java, and R with a pandas-compatible API",
          "Spark SQL engine for structured data processing with full SQL support and DataFrame APIs",
          "Structured Streaming for incremental, fault-tolerant stream processing",
          "MLlib built-in machine learning library with classification, regression, clustering",
          "Deploys on standalone clusters, Hadoop YARN, Kubernetes, or locally",
          "Spark Connect client-server architecture for remote connectivity",
        ],
        externalLinks: [
          {
            title: "Spark History Server MCP (Kubeflow)",
            url: "https://github.com/kubeflow/mcp-apache-spark-history-server",
            description:
              "Official Kubeflow MCP server enabling AI agents to analyze Spark job performance and identify bottlenecks",
          },
          {
            title: "PySpark AI (English SDK for Spark)",
            url: "https://github.com/pyspark-ai/pyspark-ai",
            description:
              "English SDK that compiles natural language instructions into PySpark DataFrames",
          },
          {
            title: "PySpark MCP Server",
            url: "https://github.com/SemyonSinchenko/pyspark-mcp-server",
            description:
              "MCP server for PySpark focused on query optimization using AI systems",
          },
          {
            title: "MLlib Guide",
            url: "https://spark.apache.org/docs/latest/ml-guide.html",
            description:
              "Official ML Pipelines documentation for classification, regression, clustering, and feature engineering",
          },
          {
            title: "Spark Submit Documentation",
            url: "https://spark.apache.org/docs/latest/submitting-applications.html",
            description:
              "CLI reference for spark-submit, the primary interface for launching Spark applications",
          },
        ],
      },
      {
        name: "StarRocks",
        slug: "starrocks",
        description:
          "High-performance analytical database for real-time and batch analytics at scale.",
        website: "https://www.starrocks.io",
        github: "https://github.com/StarRocks/starrocks",
        license: "Apache-2.0",
        docsUrl:
          "https://docs.starrocks.io/docs/introduction/StarRocks_intro/",
        apiDocsUrl: "https://docs.starrocks.io/docs/sql-reference/http_sql_api/",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/StarRocks/mcp-server-starrocks",
        cliSupport: true,
        cliName: "mysql (MySQL-protocol compatible)",
        cliDocsUrl:
          "https://docs.starrocks.io/docs/quick_start/shared-nothing/",
        cliInstall: "brew install mysql-client",
        agentSkills: [],
        mainFeatures: [
          "Sub-second OLAP query engine optimized for real-time, multi-dimensional analytics",
          "Vectorized execution engine with SIMD optimization delivering 3-10x performance gains",
          "Cost-based optimizer (CBO) with cascades framework supporting all 99 TPC-DS queries",
          "Real-time data ingestion with ACID transactions, primary key upserts, and partial updates",
          "Intelligent materialized views that auto-refresh and transparently rewrite queries",
          "Data lake analytics with native connectors for Hive, Iceberg, Delta Lake, and Hudi",
          "Flexible architecture supporting both shared-nothing and storage-compute separation",
          "MySQL protocol compatibility allowing connection from any MySQL client or BI tool",
        ],
        externalLinks: [
          {
            title: "StarRocks MCP Server (Official)",
            url: "https://github.com/StarRocks/mcp-server-starrocks",
            description:
              "Official MCP server with SQL execution, database exploration, Plotly visualization, and caching",
          },
          {
            title: "LangChain Vector Store Integration",
            url: "https://python.langchain.com/docs/integrations/vectorstores/starrocks/",
            description:
              "LangChain integration for using StarRocks as a vector store for semantic search and RAG",
          },
          {
            title: "API Reference",
            url: "https://docs.starrocks.io/docs/category/reference/",
            description:
              "Official SQL reference, function reference, and system configuration documentation",
          },
          {
            title: "StarRocks Python Client",
            url: "https://pypi.org/project/starrocks/",
            description:
              "Python client with SQLAlchemy dialect and Alembic support",
          },
          {
            title: "Integrations",
            url: "https://docs.starrocks.io/docs/integrations/",
            description:
              "Official integrations page covering BI tools, data loading, and orchestration connectors",
          },
        ],
      },
      {
        name: "ClickHouse",
        slug: "clickhouse",
        description:
          "High-performance columnar OLAP database for real-time analytics at petabyte scale.",
        website: "https://clickhouse.com",
        github: "https://github.com/ClickHouse/ClickHouse",
        license: "Apache-2.0",
        docsUrl: "https://clickhouse.com/docs",
        apiDocsUrl: "https://clickhouse.com/docs/interfaces/http",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/ClickHouse/mcp-clickhouse",
        cliSupport: true,
        cliName: "clickhouse-client",
        cliDocsUrl:
          "https://clickhouse.com/docs/interfaces/cli",
        cliInstall: "curl https://clickhouse.com/ | sh",
        agentSkills: [
          { name: "clickhouse-best-practices", url: "https://github.com/ClickHouse/agent-skills/tree/main/skills/clickhouse-best-practices" },
        ],
        mainFeatures: [
          "Columnar storage with vectorized query execution for sub-second analytical queries",
          "Real-time data ingestion handling millions of rows per second with low latency",
          "Approximate query processing with HyperLogLog, quantiles, and sampling for fast estimates",
          "SQL-compatible interface with extensions for arrays, maps, tuples, and nested data",
          "Materialized views for incremental pre-aggregation and real-time data transformation",
          "Tiered storage with hot/warm/cold data across local SSD, S3, and object storage",
          "Linear horizontal scalability with distributed query execution across shards and replicas",
          "Native integrations with Kafka, S3, PostgreSQL, MySQL, and 50+ data sources",
        ],
        externalLinks: [
          {
            title: "ClickHouse MCP Server (Official)",
            url: "https://github.com/ClickHouse/mcp-clickhouse",
            description:
              "Official MCP server for connecting ClickHouse to AI assistants — SQL execution, schema exploration, chDB support",
          },
          {
            title: "ClickHouse Agent Skills (Official)",
            url: "https://github.com/ClickHouse/agent-skills",
            description:
              "Official agentskills.io skills with 28 best-practice rules for schema design, query optimization, and ingestion",
          },
          {
            title: "MCP Integration Guide",
            url: "https://clickhouse.com/docs/use-cases/AI/MCP",
            description:
              "Official docs for configuring ClickHouse MCP with Claude Desktop, Cursor, and other AI tools",
          },
          {
            title: "ClickHouse Python Client",
            url: "https://github.com/ClickHouse/clickhouse-connect",
            description:
              "Official Python driver for ClickHouse with SQLAlchemy, Apache Superset, and Pandas integration",
          },
          {
            title: "chDB — Embedded ClickHouse",
            url: "https://github.com/chdb-io/chdb",
            description:
              "In-process ClickHouse engine (like DuckDB for ClickHouse) for serverless local analytics",
          },
        ],
      },
    ],
  },
  {
    title: "Semantic Layer",
    slug: "semantic-layer",
    description:
      "Metric and semantic layers that provide consistent business definitions for agents and humans alike.",
    icon: "semantic",
    components: [
      {
        name: "DOSI", slug: "dosi",
        description: "Apache Ossie-native semantic layer that compiles governed metrics into SQL and serves agents through CLI, MCP, REST and Python.",
        website: "https://dosi.datus.ai/", docsUrl: "https://dosi.datus.ai/", license: "Elastic-2.0",
        mcpSupport: true, cliSupport: true, cliName: "dosi",
        stackBlocks: ["semantic-layer"],
        mainFeatures: ["Reusable metric definitions in Apache Ossie models", "SQL compilation across warehouse dialects", "Shared semantic interfaces for agents and applications"],
      },
      {
        name: "Cube",
        slug: "cube",
        description:
          "Universal semantic layer for building data applications with consistent metrics.",
        website: "https://cube.dev",
        github: "https://github.com/cube-js/cube",
        license: "Apache-2.0",
        docsUrl: "https://cube.dev/docs/product/introduction",
        apiDocsUrl: "https://cube.dev/docs/product/apis-integrations/rest-api/reference",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/cubedevinc/cube-mcp-server",
        cliSupport: true,
        cliName: "cubejs-cli",
        cliDocsUrl:
          "https://cube.dev/docs/product/administration/workspace/cli/reference",
        cliInstall: "npx cubejs-cli <command>  OR  npm install -g cubejs-cli",
        agentSkills: [],
        mainFeatures: [
          "Code-first data modeling using YAML or JavaScript with version control integration",
          "Intelligent caching via pre-aggregations in Cube Store for aggregate-aware query acceleration",
          "Multiple API standards: REST, GraphQL, SQL, MDX, and DAX for universal tool interoperability",
          "AI API providing a standard interface for LLM-powered text-to-semantic-layer queries",
          "Comprehensive access control with Python/JavaScript-defined security policies",
          "Semantic SQL architecture (Postgres-compatible with MEASURE function) for AI agents",
          "Dataset-centric design using Cubes and Views as a queryable knowledge graph",
        ],
        externalLinks: [
          {
            title: "Cube MCP Server Documentation",
            url: "https://cube.dev/docs/product/apis-integrations/mcp-server",
            description:
              "Official docs for Cube's MCP server integration covering OAuth, Chat API, and setup",
          },
          {
            title: "REST API Reference",
            url: "https://cube.dev/docs/product/apis-integrations/core-data-apis/rest-api",
            description:
              "REST API docs for programmatic querying of the semantic layer with OpenAPI spec",
          },
          {
            title: "AI API Practical Guide",
            url: "https://cube.dev/blog/a-practical-guide-to-getting-started-with-cubes-ai-api",
            description:
              "Guide to the native AI API for building agents, chatbots, and copilots on top of Cube",
          },
          {
            title: "JavaScript SDK",
            url: "https://cube.dev/docs/product/apis-integrations/javascript-sdk",
            description:
              "Client SDK for building applications that query the Cube semantic layer",
          },
          {
            title: "Community Cube MCP Server",
            url: "https://github.com/isaacwasserman/mcp_cube_server",
            description:
              "Community-built MCP server for interacting with Cube semantic layers",
          },
        ],
      },
      {
        name: "dbt Semantic Layer",
        slug: "dbt-semantic-layer",
        description:
          "MetricFlow-powered semantic layer integrated into the dbt ecosystem for governed metrics.",
        website: "https://www.getdbt.com/product/semantic-layer",
        github: "https://github.com/dbt-labs/dbt-mcp",
        license: "Apache-2.0",
        docsUrl: "https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl",
        apiDocsUrl: "https://docs.getdbt.com/docs/dbt-cloud-apis/sl-api-overview",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/dbt-labs/dbt-mcp",
        cliSupport: true,
        cliName: "dbt sl / mf (MetricFlow)",
        cliDocsUrl:
          "https://docs.getdbt.com/docs/build/metricflow-commands",
        cliInstall: "pip install dbt-metricflow",
        agentSkills: [
          { name: "building-dbt-semantic-layer", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/building-dbt-semantic-layer" },
          { name: "answering-natural-language-questions-with-dbt", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/answering-natural-language-questions-with-dbt" },
        ],
        mainFeatures: [
          "Centralized metric definitions in YAML on top of existing dbt models",
          "MetricFlow-powered SQL generation optimized per data platform",
          "Complex metric types: ratio, expression, cumulative, and derived metrics",
          "Dynamic multi-hop join resolution based on entity keys and semantic model relationships",
          "Result caching and declarative caching for performance optimization",
          "Consistent metric access across all downstream tools organization-wide",
          "Export capabilities to write queries directly to the data platform on a schedule",
          "Robust access control and permissions for secure metric distribution",
        ],
        externalLinks: [
          {
            title: "dbt MCP Server Documentation",
            url: "https://docs.getdbt.com/docs/dbt-ai/about-mcp",
            description:
              "Official docs on the dbt MCP server with 60+ tools across 8 toolset categories",
          },
          {
            title: "Semantic Layer GraphQL API",
            url: "https://docs.getdbt.com/docs/dbt-cloud-apis/sl-graphql",
            description:
              "GraphQL API for querying metrics and dimensions from the dbt Semantic Layer",
          },
          {
            title: "Semantic Layer JDBC API",
            url: "https://docs.getdbt.com/docs/dbt-cloud-apis/sl-jdbc",
            description:
              "JDBC driver (ArrowFlight SQL) for querying Semantic Layer metrics programmatically",
          },
          {
            title: "Introducing the dbt MCP Server",
            url: "https://docs.getdbt.com/blog/introducing-dbt-mcp-server",
            description:
              "Announcement post explaining how the MCP server brings structured data to AI workflows",
          },
          {
            title: "Partner Integration Guide",
            url: "https://docs.getdbt.com/guides/sl-partner-integration-guide",
            description:
              "Best practices for integrating with the dbt Semantic Layer",
          },
        ],
      },
    ],
  },
  {
    title: "ETL & ELT Tools",
    slug: "etl-elt-tools",
    description:
      "Data integration and transformation tools that move and shape data across the modern stack.",
    icon: "etl",
    components: [
      {
        name: "Airbyte",
        slug: "airbyte",
        description:
          "Source-available data integration platform with 600+ connectors for ELT pipelines.",
        website: "https://airbyte.com",
        github: "https://github.com/airbytehq/airbyte",
        license: "MIT",
        docsUrl: "https://docs.airbyte.com",
        apiDocsUrl: "https://reference.airbyte.com/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/airbytehq/PyAirbyte",
        cliSupport: true,
        cliName: "abctl",
        cliDocsUrl:
          "https://docs.airbyte.com/platform/deploying-airbyte/abctl",
        cliInstall:
          "curl -LsfS https://get.airbyte.com | bash -",
        agentSkills: [],
        mainFeatures: [
          "600+ pre-built connectors for APIs, databases, data warehouses, and data lakes",
          "Open-source ELT platform with both self-hosted and cloud-hosted deployment options",
          "AI-powered Connector Builder for creating custom connectors via natural language",
          "Python-based CDK (Connector Development Kit) for building custom connectors",
          "Change Data Capture (CDC) support for real-time database replication",
          "OpenTelemetry (OTEL) metrics for deep observability into sync health",
          "Connection tags and resource management for organizing and prioritizing syncs",
          "OAuth 2.0 and GraphQL support for secure API-based data movement",
        ],
        externalLinks: [
          {
            title: "PyAirbyte MCP Server Docs",
            url: "https://docs.airbyte.com/developers/mcp-servers/pyairbyte-mcp",
            description:
              "Official documentation for the PyAirbyte MCP server with setup instructions and tool reference",
          },
          {
            title: "REST API Reference",
            url: "https://reference.airbyte.com/reference/getting-started",
            description:
              "Complete REST API reference for programmatic control of connections, syncs, and sources",
          },
          {
            title: "Airbyte Agent Engine",
            url: "https://docs.airbyte.com/ai-agents",
            description:
              "Dedicated AI agent integration platform with agent-native connectors and MCP interface",
          },
          {
            title: "Connector Builder MCP Server",
            url: "https://github.com/airbytehq/connector-builder-mcp",
            description:
              "Official MCP server enabling AI agents to build and manage Airbyte connectors autonomously",
          },
          {
            title: "abctl CLI Reference",
            url: "https://docs.airbyte.com/platform/deploying-airbyte/abctl",
            description:
              "CLI tool for managing local Airbyte installations via Docker",
          },
        ],
      },
      {
        name: "dbt",
        slug: "dbt",
        description:
          "SQL-first transformation workflow that enables analytics engineers to transform data in the warehouse.",
        website: "https://www.getdbt.com",
        github: "https://github.com/dbt-labs/dbt-core",
        license: "Apache-2.0",
        docsUrl: "https://docs.getdbt.com",
        apiDocsUrl: "https://docs.getdbt.com/docs/dbt-cloud-apis/overview",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/dbt-labs/dbt-mcp",
        cliSupport: true,
        cliName: "dbt",
        cliDocsUrl: "https://docs.getdbt.com/reference/dbt-commands",
        cliInstall: "pip install dbt-core",
        agentSkills: [
          { name: "using-dbt-for-analytics-engineering", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/using-dbt-for-analytics-engineering" },
          { name: "adding-dbt-unit-test", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/adding-dbt-unit-test" },
          { name: "building-dbt-semantic-layer", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/building-dbt-semantic-layer" },
          { name: "troubleshooting-dbt-job-errors", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/troubleshooting-dbt-job-errors" },
          { name: "running-dbt-commands", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/running-dbt-commands" },
          { name: "configuring-dbt-mcp-server", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/configuring-dbt-mcp-server" },
          { name: "fetching-dbt-docs", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/fetching-dbt-docs" },
          { name: "answering-natural-language-questions-with-dbt", url: "https://github.com/dbt-labs/dbt-agent-skills/tree/main/skills/dbt/skills/answering-natural-language-questions-with-dbt" },
        ],
        mainFeatures: [
          "SQL-first transformation framework — write SELECT statements, dbt handles DDL/DML",
          "Version-controlled, testable data transformations with Git-based workflows",
          "Built-in data testing framework (schema tests, custom tests, freshness checks)",
          "DAG-based dependency management for model execution ordering",
          "Jinja templating for dynamic SQL and reusable macros",
          "Auto-generated documentation with data lineage visualization",
          "Incremental model support for efficient large-dataset processing",
          "Package ecosystem (dbt Hub) for reusable transformation libraries",
        ],
        externalLinks: [
          {
            title: "dbt MCP Server (Official)",
            url: "https://github.com/dbt-labs/dbt-mcp",
            description:
              "Official MCP server with 60+ tools across 8 toolset categories for AI agent integration",
          },
          {
            title: "dbt MCP Documentation",
            url: "https://docs.getdbt.com/docs/dbt-ai/about-mcp",
            description:
              "Official docs on setting up and using the dbt MCP server with AI agents",
          },
          {
            title: "CLI Command Reference",
            url: "https://docs.getdbt.com/reference/dbt-commands",
            description:
              "Complete CLI reference for all dbt commands (build, run, test, compile, docs)",
          },
          {
            title: "Semantic Layer API Overview",
            url: "https://docs.getdbt.com/docs/dbt-cloud-apis/sl-api-overview",
            description:
              "JDBC, GraphQL, and Python SDK APIs for querying dbt Semantic Layer metrics",
          },
          {
            title: "dbt Cloud APIs",
            url: "https://docs.getdbt.com/docs/dbt-cloud-apis/overview",
            description:
              "REST and GraphQL APIs for dbt Cloud including admin, discovery, and semantic layer",
          },
        ],
      },
      {
        name: "Apache Flink",
        slug: "apache-flink",
        description:
          "Stream processing framework for real-time data pipelines and event-driven applications.",
        website: "https://flink.apache.org",
        github: "https://github.com/apache/flink",
        license: "Apache-2.0",
        docsUrl: "https://nightlies.apache.org/flink/flink-docs-lts/",
        apiDocsUrl: "https://nightlies.apache.org/flink/flink-docs-master/docs/ops/rest_api/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/Cledar/flink-mcp",
        cliSupport: true,
        cliName: "bin/flink",
        cliDocsUrl:
          "https://nightlies.apache.org/flink/flink-docs-master/docs/deployment/cli/",
        cliInstall:
          "Download from https://flink.apache.org/downloads/ and extract",
        agentSkills: [],
        mainFeatures: [
          "Unified stream and batch processing engine with a single runtime",
          "Exactly-once processing semantics with distributed checkpoint-based fault tolerance",
          "Stateful stream processing with queryable, in-memory state management",
          "Event-time processing with watermarks for handling out-of-order data",
          "High throughput, low latency processing scalable to thousands of parallel tasks",
          "Rich APIs: DataStream API, Table API, and Flink SQL for diverse use cases",
          "Savepoint support for application versioning, migration, and A/B testing",
          "Native Kubernetes and YARN deployment support with PyFlink for Python users",
        ],
        externalLinks: [
          {
            title: "Flink SQL Gateway MCP Server",
            url: "https://github.com/Cledar/flink-mcp",
            description:
              "Community MCP server connecting AI agents to Flink SQL Gateway for conversational query management",
          },
          {
            title: "REST API",
            url: "https://nightlies.apache.org/flink/flink-docs-master/docs/ops/rest_api/",
            description:
              "Official REST API for monitoring and managing Flink jobs, clusters, and TaskManagers",
          },
          {
            title: "CLI Reference",
            url: "https://nightlies.apache.org/flink/flink-docs-master/docs/deployment/cli/",
            description:
              "Official CLI documentation for submitting jobs, managing savepoints, and cluster operations",
          },
          {
            title: "Apache Flink Agents",
            url: "https://nightlies.apache.org/flink/flink-agents-docs-latest/docs/get-started/overview/",
            description:
              "Official Flink sub-project for building event-driven AI agents on Flink's streaming runtime with MCP",
          },
          {
            title: "Confluent MCP Server (Kafka + Flink)",
            url: "https://github.com/confluentinc/mcp-confluent",
            description:
              "Official Confluent Cloud MCP server for managing Kafka topics, connectors, and Flink SQL",
          },
        ],
      },
    ],
  },
  {
    title: "BI Tools",
    slug: "bi-tools",
    description:
      "Compare BI and analytics tools for AI agents, from dashboards and saved queries to MCP, APIs and governed metrics.",
    icon: "bi",
    components: [
      {
        name: "Apache Superset",
        slug: "apache-superset",
        description:
          "Modern data exploration and visualization platform with rich charting capabilities.",
        website: "https://superset.apache.org",
        github: "https://github.com/apache/superset",
        license: "Apache-2.0",
        docsUrl: "https://superset.apache.org/docs/",
        apiDocsUrl: "https://superset.apache.org/docs/api/",
        mcpSupport: true,
        mcpServerUrl: "https://superset.apache.org/admin-docs/configuration/mcp-server/",
        cliSupport: true,
        cliName: "superset",
        cliDocsUrl: "https://superset.apache.org/docs/api/",
        cliInstall: "pip install apache-superset",
        agentSkills: [],
        mainFeatures: [
          "40+ built-in visualization types (bar charts, geospatial maps, pivot tables)",
          "No-code drag-and-drop chart builder for business users",
          "Powerful web-based SQL Editor (SQL Lab) for advanced querying",
          "Lightweight semantic layer for defining custom dimensions and metrics",
          "Role-based access control with row-level security",
          "Configurable caching layer to reduce database load",
          "REST API (OpenAPI spec) for programmatic automation",
          "Connects to 60+ SQL databases including Snowflake, BigQuery, Redshift, Databricks",
        ],
        externalLinks: [
          {
            title: "Official Superset MCP deployment guide (Next)",
            url: "https://superset.apache.org/admin-docs/configuration/mcp-server/",
            description:
              "Built-in MCP deployment and authentication. The documentation is labeled Next; check it against your installed release.",
          },
          {
            title: "REST API Reference",
            url: "https://superset.apache.org/docs/api/",
            description:
              "Official OpenAPI/Swagger docs for all REST endpoints (dashboards, charts, SQL Lab)",
          },
          {
            title: "sup CLI for Superset & Agents",
            url: "https://github.com/preset-io/superset-sup",
            description:
              "Modern CLI by Preset with --porcelain output, SQL execution, chart/dashboard management",
          },
          {
            title: "SIP-187: MCP Service Proposal",
            url: "https://github.com/apache/superset/issues/35498",
            description:
              "Official Apache Superset proposal for native MCP service integration",
          },
          {
            title: "Superset MCP Server (Winding2020)",
            url: "https://github.com/Winding2020/superset-mcp",
            description:
              "Alternative MCP server focused on dataset management, metrics, and SQL query execution",
          },
        ],
      },
      {
        name: "Metabase",
        slug: "metabase",
        description:
          "Open-source business intelligence with dashboards, Metabot AI, native MCP and an Agent API for data agent workflows.",
        seoTitle: {
          en: "What Is Metabase? BI, Metabot & MCP",
          zh: "Metabase 是什么？BI、Metabot 与 MCP",
        },
        relatedResources: [
          {
            title: {en: "Semantic layers for data agents", zh: "面向 Data Agent 的语义层"},
            description: {en: "Explore tools that give agents consistent metric definitions and business meaning.", zh: "了解为 Agent 提供一致指标定义与业务含义的工具。"},
            href: "/resources/semantic-layer",
          },
          {
            title: {en: "Evaluate agent-ready data tools", zh: "评估 Agent-ready 数据工具"},
            description: {en: "Use the community framework to assess interfaces, versioning and reliable execution.", zh: "使用社区框架，检查工具接口、版本管理与执行可靠性。"},
            href: "/blog/agentic-data-stack-evaluation-framework",
          },
          {
            title: {en: "Follow the biweekly digest", zh: "订阅 Agentic Data Stack 双周简报"},
            description: {en: "Get selected data agent releases, open-source updates and practical insights by email.", zh: "通过邮件接收精选 Data Agent 产品发布、开源进展与实践洞察。"},
            href: "/newsletter",
          },
        ],
        overview: {
          en: "Metabase is an open-source business intelligence platform for exploring connected databases and sharing charts and dashboards. People can use its visual query builder or SQL editor, while Metabot adds an AI assistant. In an Agentic Data Stack, we place Metabase at the analytics and interaction layer: agents can access its business context and query capabilities through native MCP or the Agent API, or use the CLI to work with saved content. The underlying databases still provide storage and query execution.",
          zh: "Metabase 是一个开源商业智能（BI）平台，用于探索已连接的数据库，并创建和分享图表与仪表盘。用户可以使用可视化查询构建器或 SQL 编辑器，也可以使用 Metabot AI 助手。在 Agentic Data Stack 中，本站将它归入分析与交互层：Agent 可通过原生 MCP 或 Agent API 使用业务上下文和查询能力，也可通过 CLI 管理已保存的内容；底层数据库继续承担数据存储与查询执行。",
        },
        reviewedAt: "2026-12-03",
        website: "https://www.metabase.com",
        github: "https://github.com/metabase/metabase",
        license: "AGPL-3.0",
        docsUrl: "https://www.metabase.com/docs/latest/",
        apiDocsUrl: "https://www.metabase.com/docs/latest/api",
        mcpSupport: true,
        mcpRole: "server",
        mcpServerUrl:
          "https://www.metabase.com/docs/latest/ai/mcp",
        cliSupport: true,
        cliName: "mb",
        cliDocsUrl:
          "https://www.metabase.com/docs/latest/installation-and-operation/metabase-cli",
        cliInstall:
          "npm install -g @metabase/cli",
        agentSkills: [{name: "metabase-cli", url: "https://www.metabase.com/docs/latest/installation-and-operation/metabase-cli#the-metabase-cli-skill"}],
        integrationNotes: {
          mcp: {
            en: "Metabase has a built-in MCP endpoint at /api/metabase-mcp. Connect an MCP client and authenticate with Metabase; requests follow the connecting user's permissions. Group-level MCP tool controls require Pro or Enterprise. Check your instance version and admin settings before connecting.",
            zh: "Metabase 内置 MCP 端点 /api/metabase-mcp。连接 MCP 客户端并通过 Metabase 认证后，请求受当前用户权限约束。按用户组控制 MCP 工具需要 Pro 或 Enterprise。接入前请核对实例版本与管理员设置。",
          },
          cli: {
            en: "The mb client reads and writes Metabase content over its API; it does not start the server. It requires Node.js 20.6+ and Metabase 58+. Browser login requires Metabase 63+; older versions use an API key. API keys inherit their assigned group's permissions, not each application's end-user identity.",
            zh: "mb 客户端通过 API 读写 Metabase 内容，不会启动服务。需要 Node.js 20.6+ 与 Metabase 58+。浏览器登录需要 Metabase 63+，较早版本使用 API Key。API Key 继承所分配用户组的权限，并不代表应用中每位终端用户的身份。",
          },
          skills: {
            en: "The official metabase-cli skill tells a coding agent how to load instructions bundled with the installed CLI. Review the agent's content changes in a development instance; the documented Remote Sync deployment workflow requires Pro or Enterprise.",
            zh: "官方 metabase-cli Skill 指导编程 Agent 加载已安装 CLI 自带的操作说明。先在开发实例中检查 Agent 对内容的修改；官方 Remote Sync 部署工作流需要 Pro 或 Enterprise。",
          },
        },
        commandExamples: [
          {
            title: {en: "Install and inspect the client", zh: "安装并查看客户端帮助"},
            description: {en: "Requires Node.js 20.6+. These commands install the mb client and show its help; they do not install or start a Metabase server.", zh: "需要 Node.js 20.6+。这些命令安装 mb 客户端并查看帮助，不会安装或启动 Metabase 服务。"},
            code: "npm install -g @metabase/cli\nmb --help",
            sourceUrl: "https://www.metabase.com/docs/latest/installation-and-operation/metabase-cli",
          },
          {
            title: {en: "Connect to an existing Metabase", zh: "连接已有 Metabase 实例"},
            description: {en: "Replace the example address with your instance. Metabase 63+ supports browser login; otherwise choose API-key authentication when prompted. Review permissions before asking an agent to create or edit content.", zh: "将示例地址替换为你的实例。Metabase 63+ 支持浏览器登录，否则按提示选择 API Key 认证。让 Agent 创建或修改内容前，请核对权限。"},
            code: "mb auth login --url https://metabase.example.com\nmb auth status",
            sourceUrl: "https://www.metabase.com/docs/latest/installation-and-operation/metabase-cli",
          },
        ],
        mainFeatures: [
          "A visual query builder supports joins, filters and aggregation; the SQL editor supports more advanced queries and human review.",
          "Interactive dashboards, filters, alerts and scheduled subscriptions help teams share and revisit analysis.",
          "Models provide reusable datasets and column metadata. Current documentation recommends transforms as their successor and describes converting existing models.",
          "Modular embedding supports charts, dashboards, the query builder and AI chat. Full-app embedding uses an iframe and requires Pro or Enterprise.",
          "Metabot assists with natural-language questions, SQL and charts. Review generated results; the documentation recommends English prompts for the most reliable behavior.",
          "The native MCP server connects external AI clients to Metabase's semantic layer under the connecting user's permissions.",
          "The versioned Agent API supports table and metric discovery, field inspection and query construction; query results can be paginated with continuation tokens.",
          "The general Metabase REST API is unversioned. It is distinct from the versioned /api/agent/v1 endpoints; API-key authentication uses X-API-Key.",
          "The mb CLI lets a person or coding agent manage questions, dashboards, collections and other content in an existing Metabase instance.",
          "The official metabase-cli skill loads instructions from the installed CLI so the agent can use the matching commands.",
          "The documented agent-driven development workflow uses a development instance and versioned YAML content; Remote Sync requires Pro or Enterprise.",
        ],
        externalLinks: [
          {
            title: "AI interfaces: Metabot, MCP and CLI",
            url: "https://www.metabase.com/docs/latest/ai/overview",
            description: "Official guidance on choosing an interface, model provider and permission boundary.",
          },
          {
            title: "Native MCP server",
            url: "https://www.metabase.com/docs/latest/ai/mcp",
            description: "Built-in endpoint, client authentication and plan-dependent tool controls.",
          },
          {
            title: "Metabot AI (Native AI Assistant)",
            url: "https://www.metabase.com/docs/latest/ai/metabot",
            description:
              "Built-in AI assistant for natural language querying, SQL generation, and result summarization",
          },
          {
            title: "Versioned Agent API",
            url: "https://www.metabase.com/docs/latest/ai/agent-api",
            description: "Agent-oriented query endpoints, pagination and authentication options.",
          },
          {
            title: "Metabase CLI and agent skill",
            url: "https://www.metabase.com/docs/latest/installation-and-operation/metabase-cli",
            description: "Client requirements, installation, authentication and bundled agent instructions.",
          },
          {
            title: "API keys and REST API compatibility",
            url: "https://www.metabase.com/docs/latest/people-and-groups/api-keys",
            description: "Group-scoped credentials and the compatibility limits of the unversioned general API.",
          },
          {
            title: "Agent-driven development",
            url: "https://www.metabase.com/docs/latest/ai/agent-driven-development",
            description: "Development instances, human review and the paid Remote Sync workflow.",
          },
          {
            title: "Metabase JAR commands",
            url: "https://www.metabase.com/docs/latest/installation-and-operation/commands",
            description: "Server maintenance commands, separate from the mb client.",
          },
          {
            title: "Models and the transition to transforms",
            url: "https://www.metabase.com/docs/latest/data-modeling/models/models",
            description: "Reusable datasets, metadata and the documented path from models to transforms.",
          },
          {
            title: "Embedding interfaces",
            url: "https://www.metabase.com/docs/latest/embedding/introduction",
            description: "Modular components, React SDK, full-app embedding and authentication choices.",
          },
          {
            title: "Dashboard subscriptions",
            url: "https://www.metabase.com/docs/latest/dashboards/subscriptions",
            description: "Scheduled delivery of dashboard results and plan-dependent customization.",
          },
        ],
      },
      {
        name: "Redash",
        slug: "redash",
        description:
          "Query and visualize data with shareable dashboards and collaborative data exploration.",
        website: "https://redash.io",
        github: "https://github.com/getredash/redash",
        license: "BSD-2-Clause",
        docsUrl: "https://redash.io/help/",
        apiDocsUrl: "https://redash.io/help/user-guide/integrations-and-api/api/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/suthio/redash-mcp",
        cliSupport: true,
        cliName: "manage.py (Docker)",
        cliDocsUrl:
          "https://redash.io/help/user-guide/integrations-and-api/api/",
        cliInstall:
          "docker compose run --rm server manage ...",
        agentSkills: [],
        mainFeatures: [
          "SQL and NoSQL query editor with schema browser and autocomplete",
          "Connects to 35+ data sources (SQL databases, cloud warehouses, APIs, CSV/Excel)",
          "Drag-and-drop visualization builder (charts, pivot tables, maps, cohort tables)",
          "Interactive dashboards combining multiple visualizations",
          "Scheduled query execution and automatic dashboard refresh",
          "Alerts triggered by query result thresholds (email, Slack, webhooks)",
          "REST API for programmatic access to queries, results, dashboards, and metadata",
          "Sharing via public links, embedded widgets, or organizational permissions",
        ],
        externalLinks: [
          {
            title: "Redash MCP Server",
            url: "https://github.com/suthio/redash-mcp",
            description:
              "Node.js MCP server: list/execute queries, manage dashboards, create/update/archive queries",
          },
          {
            title: "REST API Documentation",
            url: "https://redash.io/help/user-guide/integrations-and-api/api/",
            description:
              "Official API docs covering query execution, dashboard management, alerts, and API key auth",
          },
          {
            title: "Redash Python API Client",
            url: "https://pypi.org/project/redash-api-client/",
            description:
              "Python SDK for programmatic access: create data sources, queries, visualizations, dashboards",
          },
          {
            title: "Redash CLI (koooge)",
            url: "https://github.com/koooge/redash-cli",
            description:
              "Unofficial CLI tool for Redash API operations from the command line",
          },
          {
            title: "Redash GitHub",
            url: "https://github.com/getredash/redash",
            description:
              "Official source code with API handler definitions for all REST endpoints",
          },
        ],
      },
      {
        name: "Lightdash",
        slug: "lightdash",
        description:
          "Open-source BI tool built for dbt users, enabling self-serve analytics from dbt models.",
        website: "https://www.lightdash.com",
        github: "https://github.com/lightdash/lightdash",
        license: "MIT",
        docsUrl: "https://docs.lightdash.com/",
        apiDocsUrl: "https://docs.lightdash.com/api-reference/v1/introduction",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/syucream/lightdash-mcp-server",
        cliSupport: true,
        cliName: "lightdash",
        cliDocsUrl:
          "https://docs.lightdash.com/references/lightdash-cli",
        cliInstall: "npm install -g @lightdash/cli",
        agentSkills: [],
        mainFeatures: [
          "Native dbt integration (reads dbt YAML definitions and compiled manifests as Explores)",
          "Semantic layer built on dbt metrics — define metrics once, use everywhere",
          "Self-serve data exploration with drill-down for non-technical users",
          "AI-powered natural language queries with automatic visualizations",
          "Developer-first CLI workflow for compile, validate, preview, and deploy",
          "Dashboard and chart embedding with expirable URLs and tokens",
          "Role-based access control with user groups and personal tokens",
          "SQL runner for ad-hoc data cleansing and preparation",
        ],
        externalLinks: [
          {
            title: "Lightdash MCP Server",
            url: "https://github.com/syucream/lightdash-mcp-server",
            description:
              "MCP server with tools for projects, spaces, charts, dashboards, metrics catalog",
          },
          {
            title: "REST API Reference",
            url: "https://docs.lightdash.com/api-reference/v1/introduction",
            description:
              "Official OpenAPI docs for all Lightdash API endpoints with Personal Access Token auth",
          },
          {
            title: "Lightdash AI Agents",
            url: "https://www.lightdash.com/ai-agents",
            description:
              "Official page on Lightdash's AI agent capabilities built on the dbt semantic layer",
          },
          {
            title: "CLI Reference",
            url: "https://docs.lightdash.com/references/lightdash-cli",
            description:
              "Official CLI docs for compile, generate, deploy, preview, validate commands",
          },
          {
            title: "API Examples",
            url: "https://github.com/lightdash/lightdash-api-examples",
            description:
              "Official repository with Python and JavaScript examples for using the Lightdash API",
          },
        ],
      },
    ],
  },
  {
    title: "Data Agents",
    slug: "data-agents",
    description:
      "Agent frameworks and implementations that bring autonomous capabilities to data engineering and analytics workflows.",
    icon: "agent",
    components: [
      {
        name: "DatusAI",
        slug: "datusai",
        description:
          "AI-native data agent platform that automates data engineering tasks with intelligent planning and execution.",
        website: "https://datus.ai",
        github: "https://github.com/Datus-ai/Datus-agent",
        license: "Open Source",
        docsUrl: "https://docs.datus.ai/",
        apiDocsUrl: "https://docs.datus.ai/",
        mcpSupport: true,
        cliSupport: true,
        cliName: "datus-agent",
        cliDocsUrl: "https://docs.datus.ai/cli/introduction/",
        cliInstall: "pip install datus-agent && datus-agent init",
        agentSkills: [],
        mainFeatures: [
          "AI-native SQL client ('Claude Code for data engineers') with natural language to SQL generation",
          "Evolvable context engine capturing metadata, semantic models, metrics, and reference SQL",
          "Two execution modes: Agentic Mode for exploratory workflows, Workflow Mode for production stability",
          "Subagent system to convert data domains into domain-aware chatbots with scoped context",
          "Continuous learning from user feedback and success stories to improve accuracy",
          "MCP extensions for integrating external tools and servers",
          "Database adapter support for PostgreSQL, MySQL, Snowflake, DuckDB, StarRocks, ClickZetta",
          "Three entry points: Datus-CLI (engineers), Datus-Chat (web UI), Datus-API (programmatic access)",
        ],
        externalLinks: [
          {
            title: "Datus-agent GitHub Repository",
            url: "https://github.com/Datus-ai/Datus-agent",
            description:
              "Main open-source repo: CLI SQL client with AI-native context engineering for data",
          },
          {
            title: "Datus Official Documentation",
            url: "https://docs.datus.ai/",
            description:
              "Full docs covering CLI, Chat, API components and agent workflow configuration",
          },
          {
            title: "Datus-ai GitHub Organization",
            url: "https://github.com/Datus-ai",
            description:
              "Organization page listing all DatusAI repositories and releases",
          },
          {
            title: "Datus Blog",
            url: "https://datus.ai/blog/",
            description:
              "Technical blog with posts on AI-native data engineering patterns and case studies",
          },
          {
            title: "Datus-agent Releases",
            url: "https://github.com/Datus-ai/Datus-agent/releases",
            description:
              "Release notes showing MCP integration and feature history",
          },
        ],
      },
      {
        name: "WrenAI",
        slug: "wrenai",
        description:
          "Open-source text-to-SQL AI agent that understands your data semantics and generates accurate queries.",
        website: "https://www.getwren.ai",
        github: "https://github.com/Canner/WrenAI",
        license: "AGPL-3.0",
        docsUrl:
          "https://docs.getwren.ai/oss/engine/get_started/quickstart",
        apiDocsUrl: "https://wrenai.readme.io/reference/welcome",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/Canner/wren-engine",
        cliSupport: true,
        cliName: "wren-launcher",
        cliDocsUrl: "https://docs.getwren.ai/oss/installation",
        cliInstall:
          "Download platform binary from GitHub releases, run ./wren-launcher",
        agentSkills: [],
        mainFeatures: [
          "GenBI platform: natural language queries producing accurate SQL (Text-to-SQL) and charts (Text-to-Chart)",
          "Semantic modeling layer using MDL to encode schema, metrics, joins, and business logic",
          "Support for 12+ databases: BigQuery, DuckDB, PostgreSQL, MySQL, Snowflake, Databricks, Trino",
          "AI-generated summaries, charts, and reports for decision-ready business intelligence",
          "Embeddable API for generating queries and charts inside your own applications",
          "Multiple LLM provider support: OpenAI, Anthropic, Google Vertex AI, and local LLMs via Ollama",
          "MCP integration for connecting to external tools",
          "Docker-based deployment with a user-friendly launcher for easy local installation",
        ],
        externalLinks: [
          {
            title: "WrenAI GitHub",
            url: "https://github.com/Canner/WrenAI",
            description:
              "Core GenBI platform: text-to-SQL, text-to-chart, semantic modeling (6k+ stars)",
          },
          {
            title: "Wren Engine MCP Server",
            url: "https://github.com/Canner/wren-engine",
            description:
              "Dedicated MCP server providing semantic layer for AI agents and MCP clients",
          },
          {
            title: "API Reference",
            url: "https://wrenai.readme.io/reference/welcome",
            description:
              "Official REST API docs for text-to-SQL and chart generation endpoints",
          },
          {
            title: "OSS Documentation",
            url: "https://docs.getwren.ai/oss/engine/get_started/quickstart",
            description:
              "Quickstart guide for self-hosted WrenAI including MCP integration",
          },
          {
            title: "Wren Engine API Documentation",
            url: "https://docs.getwren.ai/oss/wren_engine_api",
            description:
              "Semantic engine API reference for direct engine integration",
          },
        ],
      },
      {
        name: "LangChain",
        slug: "langchain",
        description:
          "Framework for building applications with LLMs through composable tools and chains.",
        website: "https://www.langchain.com",
        github: "https://github.com/langchain-ai/langchain",
        license: "MIT",
        docsUrl: "https://docs.langchain.com/",
        apiDocsUrl: "https://python.langchain.com/api_reference",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/langchain-ai/langchain-mcp-adapters",
        cliSupport: true,
        cliName: "langchain",
        cliDocsUrl:
          "https://github.com/langchain-ai/langchain/blob/master/libs/cli/DOCS.md",
        cliInstall: "pip install langchain-cli",
        agentSkills: [],
        mainFeatures: [
          "Open-source agent engineering platform with pre-built agent architecture and 1000+ integrations",
          "Modular building blocks: chains, agents, memory, tools, and indexes for complex AI workflows",
          "Retrieval-Augmented Generation (RAG) with vector database integrations for grounding LLM responses",
          "Dynamic agent reasoning: analyze context, decide actions, invoke tools, and iterate",
          "LangServe for exposing chains and agents as REST APIs with a single command",
          "LangSmith integration for observability, evaluation, tracing, and deployment",
          "LangGraph for building stateful, multi-actor applications with cycles and branching",
          "Vendor-agnostic: swap models, tools, and databases without rewriting application code",
        ],
        externalLinks: [
          {
            title: "LangChain MCP Adapters",
            url: "https://github.com/langchain-ai/langchain-mcp-adapters",
            description:
              "Official library converting MCP tools into LangChain/LangGraph-compatible tools, supports stdio and HTTP",
          },
          {
            title: "MCP Documentation",
            url: "https://docs.langchain.com/oss/python/langchain/mcp",
            description:
              "Official MCP integration guide in LangChain docs",
          },
          {
            title: "LangGraph Agent Framework",
            url: "https://github.com/langchain-ai/langgraph",
            description:
              "Graph-based agent orchestration framework recommended for production agents with MCP",
          },
          {
            title: "Python API Reference",
            url: "https://reference.langchain.com/python",
            description:
              "Comprehensive API reference for all langchain-* packages",
          },
          {
            title: "LangChain Deep Agents",
            url: "https://github.com/langchain-ai/deepagents",
            description:
              "Agent harness with planning, filesystem backend, and subagent spawning for complex tasks",
          },
        ],
      },
      {
        name: "CrewAI",
        slug: "crewai",
        description:
          "Framework for orchestrating autonomous AI agents that work together on complex tasks.",
        website: "https://www.crewai.com",
        github: "https://github.com/crewAIInc/crewAI",
        license: "MIT",
        docsUrl: "https://docs.crewai.com/",
        apiDocsUrl: "https://docs.crewai.com/api-reference/",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/crewAIInc/enterprise-mcp-server",
        cliSupport: true,
        cliName: "crewai",
        cliDocsUrl: "https://docs.crewai.com/en/concepts/cli",
        cliInstall: "pip install crewai",
        agentSkills: [],
        mainFeatures: [
          "Multi-agent orchestration framework: role-based agent design with roles, goals, and backstories",
          "Autonomous task delegation and inter-agent collaboration without human mediation",
          "Flexible execution models: sequential, parallel, and conditional task processing",
          "Sophisticated memory management: shared short-term, long-term, entity, and contextual memory",
          "100+ built-in tools for web search, website interaction, vector database queries",
          "Flows for precise workflow control alongside autonomous Crews for collaborative intelligence",
          "Enterprise features: tracing, observability, real-time monitoring, and unified control plane",
          "Fully independent framework (no LangChain dependency) with faster execution",
        ],
        externalLinks: [
          {
            title: "CrewAI Enterprise MCP Server",
            url: "https://github.com/crewAIInc/enterprise-mcp-server",
            description:
              "Official MCP server for kicking off and monitoring deployed crew workflows",
          },
          {
            title: "MCP Integration Docs",
            url: "https://docs.crewai.com/en/mcp/overview",
            description:
              "Official guide for using MCP servers as tools within CrewAI agents",
          },
          {
            title: "CrewAI Tools Repository",
            url: "https://github.com/crewAIInc/crewAI-tools",
            description:
              "Pre-built tool collection for CrewAI agents, supports MCP tool loading via ToolCollection",
          },
          {
            title: "CrewAI PyPI Package",
            url: "https://pypi.org/project/crewai/",
            description:
              "Python package with installation instructions and version history",
          },
          {
            title: "Community MCP-CrewAI Server",
            url: "https://github.com/adam-paterson/mcp-crew-ai",
            description:
              "Community MCP server for running and managing CrewAI workflows from Claude Desktop or Cursor",
          },
        ],
      },
    ],
  },
  {
    title: "Scheduler",
    slug: "scheduler",
    description:
      "Workflow orchestration and scheduling platforms that coordinate data pipelines and task execution at scale.",
    icon: "scheduler",
    components: [
      {
        name: "Apache Airflow",
        slug: "apache-airflow",
        description:
          "The industry-standard platform for programmatically authoring, scheduling, and monitoring workflows.",
        website: "https://airflow.apache.org",
        github: "https://github.com/apache/airflow",
        license: "Apache-2.0",
        docsUrl: "https://airflow.apache.org/docs/",
        apiDocsUrl: "https://airflow.apache.org/docs/apache-airflow/stable/stable-rest-api-ref.html",
        mcpSupport: true,
        mcpServerUrl:
          "https://github.com/astronomer/astro-airflow-mcp",
        cliSupport: true,
        cliName: "airflow",
        cliDocsUrl:
          "https://airflow.apache.org/docs/apache-airflow/stable/cli-and-env-variables-ref.html",
        cliInstall: "pip install apache-airflow",
        agentSkills: [
          { name: "airflow", url: "https://github.com/astronomer/agents/tree/main/skills/airflow" },
          { name: "authoring-dags", url: "https://github.com/astronomer/agents/tree/main/skills/authoring-dags" },
          { name: "debugging-dags", url: "https://github.com/astronomer/agents/tree/main/skills/debugging-dags" },
          { name: "testing-dags", url: "https://github.com/astronomer/agents/tree/main/skills/testing-dags" },
          { name: "deploying-airflow", url: "https://github.com/astronomer/agents/tree/main/skills/deploying-airflow" },
          { name: "migrating-airflow-2-to-3", url: "https://github.com/astronomer/agents/tree/main/skills/migrating-airflow-2-to-3" },
          { name: "analyzing-data", url: "https://github.com/astronomer/agents/tree/main/skills/analyzing-data" },
          { name: "checking-freshness", url: "https://github.com/astronomer/agents/tree/main/skills/checking-freshness" },
          { name: "annotating-task-lineage", url: "https://github.com/astronomer/agents/tree/main/skills/annotating-task-lineage" },
          { name: "airflow-plugins", url: "https://github.com/astronomer/agents/tree/main/skills/airflow-plugins" },
        ],
        mainFeatures: [
          "Python-native DAG authoring with dynamic pipeline generation and Jinja templating",
          "Extensive operator library: BashOperator, PythonOperator, KubernetesPodOperator, and 1000+ providers",
          "Rich web UI for monitoring DAG runs, task logs, Gantt charts, and dependency graphs",
          "Flexible scheduling with cron expressions, timetables, data-aware scheduling, and event triggers",
          "Built-in retry logic, SLA monitoring, alerting, and failure callbacks",
          "Provider ecosystem with 80+ packages for AWS, GCP, Azure, Databricks, Snowflake, dbt, and more",
          "TaskFlow API for writing DAGs as decorated Python functions with automatic XCom passing",
          "Horizontal scalability with Celery, Kubernetes, or local executors",
        ],
        externalLinks: [
          {
            title: "Astronomer Airflow MCP Server",
            url: "https://github.com/astronomer/astro-airflow-mcp",
            description:
              "Official MCP server for Airflow — DAG management, task monitoring, log access via AI assistants",
          },
          {
            title: "Astronomer Agent Skills",
            url: "https://github.com/astronomer/agents/tree/main/skills",
            description:
              "22 agentskills.io-spec skills for Airflow workflows: DAG authoring, debugging, testing, deployment, and more",
          },
          {
            title: "Airflow Provider Packages",
            url: "https://airflow.apache.org/docs/apache-airflow-providers/",
            description:
              "80+ official provider packages for cloud services, databases, and data tools",
          },
          {
            title: "Astro CLI",
            url: "https://www.astronomer.io/docs/astro/cli/overview",
            description:
              "Astronomer CLI for local Airflow development, testing, and deployment to Astro Cloud",
          },
          {
            title: "Airflow REST API",
            url: "https://airflow.apache.org/docs/apache-airflow/stable/stable-rest-api-ref.html",
            description:
              "Stable REST API for programmatic DAG triggering, monitoring, and management",
          },
        ],
      },
      {
        name: "Dagster",
        slug: "dagster",
        description:
          "Asset-based data orchestration with scheduling, the dg CLI and a hosted Dagster+ MCP server for agents.",
        seoTitle: {
          en: "Dagster Scheduler, dg CLI & Dagster+ MCP",
          zh: "Dagster 调度、dg CLI 与 Dagster+ MCP",
        },
        overview: {
          en: "Dagster orchestrates data assets such as tables, datasets and machine learning models, with dependencies that describe their lineage. A job executes a selection of assets or a graph of operations; schedules and sensors determine when that work runs. In an Agentic Data Stack, a coding agent can inspect and validate a local project with dg, while an operations agent can use a running deployment's GraphQL API or the hosted Dagster+ MCP server. Local development, OSS deployment and Dagster+ access have different setup requirements. The examples below help you choose an entry point and check its prerequisites.",
          zh: "Dagster 围绕表、数据集和机器学习模型等数据资产组织编排，并用依赖关系描述血缘。Job 执行选定的资产或操作图，调度与传感器决定何时运行。在 Agentic Data Stack 中，编程 Agent 可以通过 dg 发现并校验本地项目定义，运维 Agent 可以通过已运行部署的 GraphQL API，或官方托管的 Dagster+ MCP 服务获取状态与执行操作。本地开发、OSS 部署和 Dagster+ 接入各有前提；下方示例帮助你选择入口并核对环境。",
        },
        reviewedAt: "2026-12-04",
        relatedResources: [
          {
            title: {en: "Explore orchestration tools", zh: "查看数据编排工具"},
            description: {en: "Review the Scheduler category and its workflow orchestration projects.", zh: "查看 Scheduler 分类及其中的工作流编排项目。"},
            href: "/resources/scheduler",
          },
          {
            title: {en: "Evaluate agent-ready data tools", zh: "评估 Agent-ready 数据工具"},
            description: {en: "Check interfaces, permissions and execution reliability with the community framework.", zh: "使用社区框架检查接口、权限与执行可靠性。"},
            href: "/blog/agentic-data-stack-evaluation-framework",
          },
          {
            title: {en: "Follow the biweekly digest", zh: "订阅 Agentic Data Stack 双周简报"},
            description: {en: "Get selected data agent releases, open-source updates and practical insights by email.", zh: "通过邮件接收精选 Data Agent 产品发布、开源进展与实践洞察。"},
            href: "/newsletter",
          },
        ],
        website: "https://dagster.io",
        github: "https://github.com/dagster-io/dagster",
        license: "Apache-2.0",
        docsUrl: "https://docs.dagster.io",
        apiDocsUrl: "https://dagster.io/docs/api/graphql",
        mcpSupport: true,
        mcpRole: "server",
        mcpServerUrl: "https://dagster.io/docs/getting-started/ai-tools/dagster-mcp",
        cliSupport: true,
        cliName: "dg / dagster",
        cliDocsUrl: "https://dagster.io/docs/api/clis/dg-cli/dg-cli-reference",
        cliInstall: "pip install dagster dagster-webserver dagster-dg-cli",
        agentSkills: [{name: "dagster-expert", url: "https://dagster.io/docs/getting-started/ai-tools/skills"}],
        integrationNotes: {
          mcp: {
            en: "Official hosted MCP is a Dagster+ Beta feature for an existing Dagster+ deployment. US: https://mcp.agent.dagster.cloud/mcp; EU: https://mcp.agent.eu.dagster.cloud/mcp. OAuth follows your user permissions. Header authentication requires a user token and organization; a service user can have separate permissions. The official setup does not provide a self-hosted OSS MCP server.",
            zh: "官方托管 MCP 是面向已有 Dagster+ 部署的 Beta 功能。US：https://mcp.agent.dagster.cloud/mcp；EU：https://mcp.agent.eu.dagster.cloud/mcp。OAuth 继承用户权限；Header 认证需要用户 Token 与组织信息，也可为服务用户设置独立权限。官方这套接入方式未提供自托管 OSS MCP 服务。",
          },
          cli: {
            en: "Requires Python 3.11+. Use dg for new projects and workflows; the dagster CLI is superseded but remains available. The installation below adds libraries and development tools. Project commands need a configured project and its dependencies. Dagster+ dg api commands additionally require deployment access and authentication.",
            zh: "需要 Python 3.11+。新项目与工作流建议使用 dg；dagster CLI 已被取代（superseded），但仍可使用。下方命令安装库和开发工具；项目命令还需要已配置的项目及其依赖。面向 Dagster+ 的 dg api 命令另外需要部署访问权限与认证。",
          },
          skills: {
            en: "The official dagster-expert skill covers dg usage, assets, automation and project implementation patterns. It is distributed through the dagster plugin or as a standalone skill. Installing a skill supplies agent instructions; MCP access still needs its own connection and authentication.",
            zh: "官方 dagster-expert Skill 涵盖 dg、资产、自动化和项目实现模式，可通过 dagster 插件或独立 Skill 安装。安装 Skill 为 Agent 提供操作说明；MCP 仍需单独连接并完成认证。",
          },
        },
        commandExamples: [
          {
            title: {en: "Install the development tools", zh: "安装开发工具"},
            description: {en: "Requires Python 3.11+. Run in your chosen Python environment. These commands install the libraries and dg CLI, then print its version; they do not create a project or start a server.", zh: "需要 Python 3.11+，在选定的 Python 环境中执行。这些命令安装相关库和 dg CLI，并显示版本；不会创建项目或启动服务。"},
            code: "pip install dagster dagster-webserver dagster-dg-cli\ndg --version",
            sourceUrl: "https://dagster.io/docs/getting-started/installation",
          },
          {
            title: {en: "Inspect and validate an existing project", zh: "发现并校验已有项目定义"},
            description: {en: "Run from a configured Dagster project with its dependencies installed. Listing and loading definitions helps an agent check its changes; passing validation does not prove an asset has executed successfully or its data is correct.", zh: "在已配置且已安装依赖的 Dagster 项目中执行。列出并加载定义可以帮助 Agent 检查修改；校验通过不代表资产已执行成功，也不代表数据正确。"},
            code: "dg list defs\ndg check defs",
            sourceUrl: "https://dagster.io/docs/getting-started/quickstart",
          },
          {
            title: {en: "Start the local development instance", zh: "启动本地开发实例"},
            description: {en: "Run from your configured project. The local webserver provides the UI and /graphql endpoint, normally at http://localhost:3000. This starts a development instance; production OSS deployment needs its own service configuration.", zh: "在已配置的项目中执行。本地 Webserver 提供 UI 与 /graphql 端点，默认地址通常为 http://localhost:3000。这会启动开发实例；生产 OSS 部署还需单独配置服务。"},
            code: "dg dev",
            sourceUrl: "https://dagster.io/docs/api/graphql",
          },
        ],
        mainFeatures: [
          "Assets describe data products and their dependencies; jobs execute selected assets or a DAG of operations.",
          "Schedules run jobs or assets on a cron cadence. UTC is the default; set execution_timezone for another timezone. Enable the schedule and keep dagster-daemon running in OSS deployments.",
          "Sensors trigger work from events. Declarative Automation uses AutomationCondition and an enabled automation condition sensor to evaluate asset and dependency state.",
          "Partitioned assets and backfills support incremental processing and historical data refreshes.",
          "The dg CLI supports local scaffolding, definition discovery, validation and execution. Definition validation is separate from testing execution and data quality.",
          "A running webserver exposes /graphql for inspecting runs and definitions, launching executions and terminating runs. The API is evolving and may introduce breaking changes.",
          "The official Dagster+ MCP server is a hosted Beta integration for reading deployment context and taking supported actions, including launching runs; requests require Dagster+ access and authentication.",
          "The official dagster-expert skill gives coding agents maintained guidance on assets, dg commands, automation and implementation workflows.",
          "Dagster+ provides managed alert policies. Dagster+ AI adds failure investigation and code-fix workflows in limited early access preview; availability and behavior can change.",
        ],
        externalLinks: [
          {
            title: "Dagster+ MCP server",
            url: "https://dagster.io/docs/getting-started/ai-tools/dagster-mcp",
            description: "Hosted Beta service, US/EU endpoints, OAuth, user-token headers and supported deployment operations.",
          },
          {
            title: "Dagster installation",
            url: "https://dagster.io/docs/getting-started/installation",
            description: "Python requirements, project setup and the packages needed for the dg CLI.",
          },
          {
            title: "dg CLI reference",
            url: "https://dagster.io/docs/api/clis/dg-cli/dg-cli-reference",
            description: "Local project commands for scaffolding, discovery, definition checks and development.",
          },
          {
            title: "GraphQL API and compatibility",
            url: "https://dagster.io/docs/api/graphql",
            description: "Webserver endpoint, execution queries and mutations, and API evolution limits.",
          },
          {
            title: "Schedules and OSS troubleshooting",
            url: "https://dagster.io/docs/guides/automate/schedules/troubleshooting-schedules",
            description: "Check enabled schedules, ticks, timezones, loaded code and the OSS daemon.",
          },
          {
            title: "Declarative Automation",
            url: "https://dagster.io/docs/guides/automate/declarative-automation",
            description: "Asset automation conditions, dependency behavior and the required condition sensor.",
          },
          {
            title: "Official Dagster agent skill",
            url: "https://dagster.io/docs/getting-started/ai-tools/skills",
            description: "dagster-expert guidance, current installation options and the skill/plugin distinction.",
          },
          {
            title: "Configure dg for Dagster+",
            url: "https://dagster.io/docs/api/clis/dg-cli/configuring-dagster-plus",
            description: "Authenticate and choose an organization and deployment before using Dagster+ CLI operations.",
          },
          {
            title: "Dagster+ alerts",
            url: "https://dagster.io/docs/guides/observe/alerts",
            description: "Managed notification services and alert policies available in Dagster+.",
          },
          {
            title: "Dagster+ AI preview",
            url: "https://dagster.io/docs/guides/labs/dagster-ai",
            description: "Limited early access to conversational debugging, proactive monitoring and AI-assisted fixes.",
          },
        ],
      },
    ],
  },
  {
    title: "Graph Database",
    slug: "graph-database",
    description:
      "Graph databases and graph query engines that model relationships natively, powering GraphRAG, knowledge graphs, and multi-hop reasoning for AI agents.",
    icon: "graph",
    components: [
      {
        name: "Neo4j",
        slug: "neo4j",
        description:
          "Leading native graph database with the Cypher query language, vector search, and a mature GraphRAG ecosystem.",
        website: "https://neo4j.com",
        github: "https://github.com/neo4j/neo4j",
        license: "GPL-3.0 (Community) / Commercial (Enterprise)",
        docsUrl: "https://neo4j.com/docs/",
        apiDocsUrl: "https://neo4j.com/docs/query-api/current/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/neo4j/mcp",
        cliSupport: true,
        cliName: "cypher-shell",
        cliDocsUrl: "https://neo4j.com/docs/operations-manual/current/cypher-shell/",
        cliInstall: "brew install cypher-shell (also bundled with Neo4j)",
        agentSkills: [
          { name: "neo4j-cypher-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-cypher-skill" },
          { name: "neo4j-mcp-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-mcp-skill" },
          { name: "neo4j-modeling-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-modeling-skill" },
          { name: "neo4j-graphrag-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-graphrag-skill" },
          { name: "neo4j-agent-memory-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-agent-memory-skill" },
          { name: "neo4j-gds-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-gds-skill" },
          { name: "neo4j-vector-index-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-vector-index-skill" },
          { name: "neo4j-query-tuning-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-query-tuning-skill" },
          { name: "neo4j-import-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-import-skill" },
          { name: "neo4j-cli-tools-skill", url: "https://github.com/neo4j-contrib/neo4j-skills/tree/main/neo4j-cli-tools-skill" },
        ],
        mainFeatures: [
          "Native graph storage with index-free adjacency for fast multi-hop traversals",
          "Cypher declarative graph query language, with GQL (ISO/IEC 39075) alignment",
          "Native vector indexes for combining semantic similarity search with graph traversal",
          "Graph Data Science library with 65+ algorithms: centrality, community detection, path finding, embeddings",
          "GraphRAG tooling (neo4j-graphrag Python package) for knowledge-graph-backed retrieval",
          "Official MCP server exposing schema inspection and read/write Cypher tools to agents",
          "Official drivers for Python, Java, JavaScript, Go, and .NET over the Bolt protocol",
          "Neo4j AuraDB fully managed cloud service with Aura CLI for provisioning",
        ],
        externalLinks: [
          {
            title: "Neo4j MCP Server Documentation",
            url: "https://neo4j.com/docs/mcp/current/",
            description:
              "Official docs for installing and configuring the Neo4j MCP server with AI agents and IDEs",
          },
          {
            title: "Neo4j Labs MCP Servers",
            url: "https://github.com/neo4j-contrib/mcp-neo4j",
            description:
              "Labs MCP servers for Cypher, data modeling, Aura management, and agent memory",
          },
          {
            title: "Neo4j Agent Skills",
            url: "https://github.com/neo4j-contrib/neo4j-skills",
            description:
              "Agent skills for Cypher, modeling, GraphRAG, GDS, import, drivers, and more",
          },
          {
            title: "GraphRAG for Python",
            url: "https://neo4j.com/docs/neo4j-graphrag-python/current/",
            description:
              "Official package for building knowledge-graph retrieval pipelines on Neo4j",
          },
          {
            title: "Aura CLI",
            url: "https://neo4j.com/docs/aura/aura-cli/",
            description:
              "Command-line tool for managing Neo4j AuraDB instances and tenants",
          },
        ],
      },
      {
        name: "TigerGraph",
        slug: "tigergraph",
        description:
          "Distributed native parallel graph database built for real-time deep-link analytics at scale, with GSQL and integrated vector search.",
        website: "https://www.tigergraph.com",
        github: "https://github.com/tigergraph",
        license: "Commercial (free Community Edition)",
        docsUrl: "https://docs.tigergraph.com",
        apiDocsUrl: "https://docs.tigergraph.com/tigergraph-server/current/api/",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/tigergraph/tigergraph-mcp",
        cliSupport: true,
        cliName: "gsql",
        cliDocsUrl: "https://docs.tigergraph.com/tigergraph-server/current/gsql-shell/",
        cliInstall: "Bundled with TigerGraph Server (GSQL shell)",
        agentSkills: [],
        mainFeatures: [
          "Native Parallel Graph (MPP) architecture for distributed storage and computation",
          "Real-time deep-link analytics across 10+ hops on billions of vertices and edges",
          "GSQL: Turing-complete graph query language with accumulators for in-query analytics",
          "TigerVector: integrated vector search for hybrid graph + vector retrieval (4.2+)",
          "Graph Data Science library with algorithms for centrality, community, similarity, and paths",
          "REST++ endpoints that expose installed queries as APIs",
          "pyTigerGraph Python SDK for schema, data loading, queries, and ML workflows",
          "TigerGraph Savanna managed cloud with built-in MCP connectivity for agents",
        ],
        externalLinks: [
          {
            title: "TigerGraph MCP Server",
            url: "https://github.com/tigergraph/tigergraph-mcp",
            description:
              "Official MCP server (pip install tigergraph-mcp) exposing schema, data, GSQL, loading, and vector search tools",
          },
          {
            title: "Connect an Agent via MCP (Savanna)",
            url: "https://www.tigergraph.com/docs/savanna/main/get-started/connect-agent-mcp",
            description:
              "Guide to connecting AI agents to TigerGraph Savanna through MCP",
          },
          {
            title: "pyTigerGraph",
            url: "https://docs.tigergraph.com/pytigergraph/current/intro/",
            description:
              "Python SDK used by the MCP server and for programmatic graph access",
          },
          {
            title: "GSQL Language Reference",
            url: "https://docs.tigergraph.com/gsql-ref/current/intro/",
            description:
              "Reference for GSQL DDL, loading jobs, and graph queries",
          },
        ],
      },
      {
        name: "PuppyGraph",
        slug: "puppygraph",
        description:
          "Zero-ETL graph query engine that queries existing lakehouses, warehouses, and relational databases as a graph with openCypher and Gremlin.",
        website: "https://www.puppygraph.com",
        github: "https://github.com/puppygraph",
        license: "Commercial (free Developer Edition)",
        docsUrl: "https://docs.puppygraph.com",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/puppygraph/puppygraph-mcp-server",
        cliSupport: false,
        agentSkills: [],
        mainFeatures: [
          "Zero-ETL: query relational and lakehouse tables as a graph without copying data into a graph store",
          "Supports openCypher (Bolt protocol) and Gremlin query languages",
          "Connects to Apache Iceberg (including REST catalogs), Delta Lake, Hudi, Hive, and Unity Catalog",
          "Connects to warehouses and databases such as Snowflake, Databricks, BigQuery, ClickHouse, PostgreSQL, and MySQL",
          "Graph schema defined as a mapping over existing tables, so one dataset can serve SQL and graph workloads",
          "Distributed, vectorized execution with separated compute and storage for multi-hop queries",
          "Web UI for schema building, query console, and graph visualization",
          "Deploys in minutes via Docker, with Developer and Enterprise editions",
        ],
        externalLinks: [
          {
            title: "PuppyGraph MCP Server",
            url: "https://github.com/puppygraph/puppygraph-mcp-server",
            description:
              "Official MCP server for running Cypher and Gremlin queries and inspecting graph schema from agents",
          },
          {
            title: "AI Integrations",
            url: "https://docs.puppygraph.com/ai/ai-integrations/",
            description:
              "Docs covering the MCP server, a text-to-Cypher chatbot demo, and custom agent query tools",
          },
        ],
      },
      {
        name: "NebulaGraph",
        slug: "nebulagraph",
        description:
          "Open-source distributed graph database with a shared-nothing architecture, built for massive-scale graphs with millisecond latency.",
        website: "https://www.nebula-graph.io",
        github: "https://github.com/vesoft-inc/nebula",
        license: "Apache-2.0",
        docsUrl: "https://docs.nebula-graph.io",
        apiDocsUrl: "https://github.com/vesoft-inc/nebula-http-gateway",
        mcpSupport: true,
        mcpServerUrl: "https://github.com/nebula-contrib/nebulagraph-mcp-server",
        cliSupport: true,
        cliName: "nebula-console",
        cliDocsUrl: "https://docs.nebula-graph.io/3.8.0/nebula-console/",
        cliInstall: "docker run --rm -ti vesoft/nebula-console (or download from GitHub releases)",
        agentSkills: [
          { name: "nebulagraph", url: "https://github.com/knqiufan/NebulaGraph-Skill" },
        ],
        mainFeatures: [
          "Shared-nothing distributed architecture with separate graphd, metad, and storaged services",
          "Horizontal scalability to hundreds of billions of vertices and trillions of edges",
          "nGQL query language with openCypher compatibility",
          "Raft-based replication for strong consistency and high availability",
          "Millisecond-latency multi-hop traversals for real-time workloads",
          "Ecosystem tools: NebulaGraph Studio, Explorer, Exchange (Spark-based import), and Algorithm",
          "Clients for Python, Java, Go, and C++",
          "Community MCP server exposing schema, query, and shortcut graph algorithms to agents",
        ],
        externalLinks: [
          {
            title: "NebulaGraph MCP Server",
            url: "https://github.com/nebula-contrib/nebulagraph-mcp-server",
            description:
              "MCP server (pip install nebulagraph-mcp-server) for NebulaGraph 3.x schema discovery and queries",
          },
          {
            title: "NebulaGraph Console",
            url: "https://github.com/vesoft-inc/nebula-console",
            description:
              "Native command-line client for running nGQL against NebulaGraph",
          },
          {
            title: "NebulaGraph Agent Skill",
            url: "https://github.com/knqiufan/NebulaGraph-Skill",
            description:
              "Community skill for nGQL generation and schema design guidance via the MCP server",
          },
          {
            title: "NebulaGraph GitHub",
            url: "https://github.com/vesoft-inc/nebula",
            description:
              "Main source repo for the distributed graph database",
          },
        ],
      },
    ],
  },
{
  "title": "Agent Memory",
  "slug": "agent-memory",
  "description": "Persistent memory and context management for agents.",
  "icon": "memory",
  "components": [
    {
      name: "EverMind", slug: "evermind",
      description: "Memory infrastructure for AI agents, with EverOS providing persistent memory across sessions, models and platforms.",
      website: "https://evermind.ai/", github: "https://github.com/EverMind-AI/EverOS",
      stackBlocks: ["agent-memory"],
    },
    {
      name: "memsearch", slug: "memsearch",
      description: "Markdown-first semantic memory with Milvus-backed hybrid retrieval and plugins for coding agents.",
      website: "https://zilliztech.github.io/memsearch/", github: "https://github.com/zilliztech/memsearch",
      license: "MIT", stackBlocks: ["agent-memory"],
    },
    {
      "name": "Mem0",
      "slug": "mem0",
      "description": "Memory layer that retains user context across agent sessions.",
      "website": "https://mem0.ai/",
      "github": "https://github.com/mem0ai/mem0",
      "stackBlocks": [
        "agent-memory"
      ]
    },
    {
      "name": "Letta",
      "slug": "letta",
      "description": "Stateful agents with persistent memory and programmable context management.",
      "website": "https://www.letta.com/",
      "github": "https://github.com/letta-ai/letta",
      "stackBlocks": [
        "agent-memory"
      ]
    }
  ]
},
{
  "title": "Agent Sandbox",
  "slug": "agent-sandbox",
  "description": "Isolated environments for agent code execution and tools.",
  "icon": "sandbox",
  "components": [
    {
      "name": "E2B",
      "slug": "e2b",
      "description": "Isolated cloud environments where agents can execute code and use tools.",
      "website": "https://e2b.dev/",
      "github": "https://github.com/e2b-dev/E2B",
      "stackBlocks": [
        "agent-sandbox"
      ]
    },
    {
      "name": "Modal",
      "slug": "modal",
      "description": "Cloud compute with sandboxes for running agent-generated and untrusted code.",
      "website": "https://modal.com/",
      "stackBlocks": [
        "agent-sandbox"
      ]
    }
  ]
},
{
  "title": "Agent Observability",
  "slug": "agent-observability",
  "description": "Tracing, evaluation and debugging for agent applications.",
  "icon": "observability",
  "components": [
    {
      "name": "Langfuse",
      "slug": "langfuse",
      "description": "Open-source tracing, evaluation and prompt management for LLM and agent applications.",
      "website": "https://langfuse.com/",
      "github": "https://github.com/langfuse/langfuse",
      "stackBlocks": [
        "agent-observability"
      ]
    },
    {
      "name": "Arize Phoenix",
      "slug": "arize-phoenix",
      "description": "Source-available observability and evaluation for LLM applications and agent workflows.",
      "website": "https://arize.com/phoenix/",
      "github": "https://github.com/Arize-ai/phoenix",
      "stackBlocks": [
        "agent-observability"
      ]
    }
  ]
}
];

const combinedCategories: Category[] = [
  ...originalCategories.map(category => ({...category, components: [...category.components, ...(additionalProjects[category.slug] || [])]})),
  ...additionalCategories,
];
export const categories: Category[] = combinedCategories.map(category => ({...category,components:category.components.map(component => ({...component,...(projectEnrichment as Record<string,Partial<ComponentInfo>>)[component.slug]}))}));

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllCategorySlugs(): string[] {
  return categories.map((c) => c.slug);
}

export interface ProjectEntry {
  component: ComponentInfo;
  category: Category;
}

// Memberships change where a project is discovered, never its canonical identity.
export function projectCategorySlugs(category: Category, component: ComponentInfo): string[] {
  const slugs = Array.from(new Set([category.slug, ...(component.categorySlugs || [])]));
  for (const slug of slugs) {
    if (!getCategoryBySlug(slug)) throw new Error(`Unknown capability category ${slug} on ${category.slug}/${component.slug}`);
    if (slug === 'ontology') {
      const evidence = component.ontologyEvidence;
      if (!evidence || !isOntologyMaturity(evidence.status) || !evidence.sources.length) {
        throw new Error(`Ontology membership requires an explicit maturity status and evidence: ${category.slug}/${component.slug}`);
      }
      for (const reference of evidence.sources) {
        const source = new URL(reference.url);
        if (source.protocol !== 'https:' || source.username || source.password) {
          throw new Error(`Ontology evidence requires a public HTTPS source: ${category.slug}/${component.slug}`);
        }
      }
    }
  }
  return slugs;
}

export function getCategoryProjects(category: Category | string): ProjectEntry[] {
  const selected = typeof category === 'string' ? getCategoryBySlug(category) : category;
  if (!selected) return [];
  const primary = selected.components.map(component => ({component, category: selected}));
  const secondary = categories.filter(candidate => candidate.slug !== selected.slug).flatMap(candidate =>
    candidate.components.filter(component => projectCategorySlugs(candidate, component).includes(selected.slug))
      .map(component => ({component, category: candidate})));
  return [...primary, ...secondary];
}
