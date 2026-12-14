import type {ComponentInfo} from './categories';

// First-party review: December 10, 2026. Public CLI distribution is not a platform license.
export const querio: ComponentInfo = {
  name: 'Querio',
  slug: 'querio',
  description: 'Commercial Data Agent workspace with inspectable SQL/Python notebooks, shared business context, boards, MCP, CLI and Git review workflows.',
  overview: {
    en: 'Querio develops data analysis in notebooks whose SQL, Python, inputs and outputs can be inspected and edited. Teams add datasource catalogs, joins and business definitions as shared context, then present selected results as boards. The app, CLI and authenticated MCP provide different ways into the same workspace. Querio is a commercial platform; its public CLI distribution and workspace template do not establish an open-source license for the complete service.',
    zh: 'Querio 在 Notebook 中开展数据分析，可查看和编辑 SQL、Python、输入与输出。团队通过数据源目录、连接关系和业务定义提供共享上下文，再将选定结果呈现为看板。网页、CLI 与经过身份验证的 MCP 是同一工作区的不同入口。Querio 为商业平台；公开的 CLI 分发仓库和工作区模板并不代表完整服务采用开源许可。',
  },
  seoTitle: {
    en: 'Querio AI Data Agent: SQL, Python, MCP & Business Context',
    zh: 'Querio AI 数据分析 Agent：SQL、Python、MCP 与业务上下文',
  },
  website: 'https://querio.ai/',
  license: 'Commercial',
  logo: '/images/projects/querio.svg',
  docsUrl: 'https://docs.querio.ai/',
  apiDocsUrl: 'https://docs.querio.ai/reference/api',
  reviewedAt: '2026-12-10',
  mcpSupport: true,
  mcpRole: 'server',
  mcpServerUrl: 'https://docs.querio.ai/reference/mcp',
  cliSupport: true,
  cliName: 'querio',
  cliDocsUrl: 'https://docs.querio.ai/reference/cli',
  cliInstall: 'curl -fsSL https://raw.githubusercontent.com/Querio-App/cli/main/install.sh -o querio-install.sh\nbash querio-install.sh v0.0.4',
  agentSkills: [
    {name: 'apply-data-rules', url: 'https://github.com/Querio-App/workspace-template/blob/main/skills/apply-data-rules/SKILL.md'},
    {name: 'compare-periods', url: 'https://github.com/Querio-App/workspace-template/blob/main/skills/compare-periods/SKILL.md'},
    {name: 'validate-answer', url: 'https://github.com/Querio-App/workspace-template/blob/main/skills/validate-answer/SKILL.md'},
  ],
  categorySlugs: ['bi-tools'],
  categoryDescriptions: {
    'bi-tools': {
      en: 'Present selected notebook outputs as boards with connected filters and controls. Live interaction needs a running session and the reader’s datasource access; public links show saved results.',
      zh: '将选定 Notebook 输出呈现为带关联筛选器和控件的看板；实时交互需要运行中的会话及读者的数据源访问权限，公开链接展示已保存结果。',
    },
  },
  stackBlocks: ['data-analytic-agents', 'bi', 'context-building-tools'],
  stackLayers: ['data-agents', 'modern-data-stack'],
  integrationNotes: {
    mcp: {
      en: 'The authenticated app.querio.ai/mcp endpoint exposes workspace, datasource and notebook tools using the connected account’s access. Discover tools and schemas rather than assuming every CLI/API operation exists in MCP. Its bundled guides are authoring resources, not documentation search.',
      zh: 'app.querio.ai/mcp 经过身份验证，按所连接账户的权限提供工作区、数据源和 Notebook 工具。应发现实际工具及参数，不能假定全部 CLI／API 操作都可通过 MCP 使用。内置指南为创作资源，不是文档搜索。',
    },
    cli: {
      en: 'The reviewed public release is v0.0.4 for macOS/Linux on AMD64/ARM64. Install the client, sign in and inspect accessible workspaces; this does not launch Querio’s hosted services. Current reference commands distinguish workspace creation, template initialization and workspace linking. Check installed help as documentation evolves.',
      zh: '本次核对的公开版本为 v0.0.4，支持 macOS／Linux 的 AMD64／ARM64。安装客户端、登录并查看可访问工作区，不会启动 Querio 托管服务。当前参考文档区分创建工作区、初始化模板与绑定工作区；文档持续更新，需核对已安装版本的帮助。',
    },
    skills: {
      en: 'These three linked SKILL.md files are real procedures in the official workspace template. They guide rules checks, period comparisons and answer validation. The CLI’s bundled code skill guide and MCP authoring resources are separate; loading instructions does not execute or validate an analysis.',
      zh: '所列三份 SKILL.md 来自官方工作区模板，分别指导规则检查、周期比较和答案校验。CLI 内置的 code skill 指南与 MCP 创作资源单独提供；加载指导并不等于已经执行或验证分析。',
    },
  },
  mainFeatures: [
    'Develop an analysis through an agent conversation while inspecting and editing the SQL, Python, queries and calculations in a notebook.',
    'Use dependency-aware notebook cells for tables, charts and controls; changing source or displaying stored output does not prove the current analysis has run.',
    'Ground analysis in datasource catalogs and joins, reviewed definitions and query examples, workspace rules and reusable Skills. Context guides reasoning rather than granting data access.',
    'Build boards from selected notebook outputs with linked filters; live interaction needs a session and authorized data access, while public links and iframes show saved results.',
    'Connect external assistants through authenticated MCP or use the CLI and resource API; each surface has its own operations and parameter contracts.',
    'Review context changes through GitHub or Bitbucket and CI sync. Importing a source snapshot, opening a pull request and publishing shared context are separate operations.',
    'Apply workspace roles and datasource credential permissions. A visible catalog entry, shared Explore or connected MCP client does not independently grant query access.',
    'Keep saved notebook work separate from live compute, sessions and execution records. A ready environment or accepted request is not proof of a completed, saved or correct result.',
  ],
  externalLinks: [
    {title: 'How Querio analysis works', url: 'https://docs.querio.ai/understand/analysis', description: 'Agent-assisted SQL/Python, notebooks, Explores, boards and saved work.'},
    {title: 'Notebook execution and controls', url: 'https://docs.querio.ai/reference/notebooks', description: 'Cells, dependencies, output state and interactive notebook helpers.'},
    {title: 'Shared business context', url: 'https://docs.querio.ai/understand/context', description: 'Catalogs, joins, knowledge, workspace memory and reusable procedures.'},
    {title: 'Context files and Skills', url: 'https://docs.querio.ai/reference/context', description: 'Recognized paths, file loading, guidance visibility and permission boundaries.'},
    {title: 'Build a board', url: 'https://docs.querio.ai/guides/build-dashboards', description: 'Connect filters to notebook outputs and distinguish live interaction from public saved views.'},
    {title: 'MCP reference', url: 'https://docs.querio.ai/reference/mcp', description: 'Endpoint authentication, tool discovery, workspace arguments and bundled resources.'},
    {title: 'CLI reference', url: 'https://docs.querio.ai/reference/cli', description: 'Current command syntax, authentication, output and workspace setup.'},
    {title: 'CLI distribution and installation', url: 'https://github.com/Querio-App/cli', description: 'Public installer and release binaries; this repository is not the complete platform source.'},
    {title: 'Sync context with Git', url: 'https://docs.querio.ai/guides/git-sync', description: 'Repository connection, initial context import, review and CI sync.'},
    {title: 'Files, working copies and publication', url: 'https://docs.querio.ai/reference/files-versions', description: 'Canonical files, source versions, working copies and separate publication steps.'},
    {title: 'Team and datasource access', url: 'https://docs.querio.ai/guides/team-setup', description: 'Workspace roles, database permissions and the credential assigned to a reader.'},
    {title: 'Execution environments, sessions and runs', url: 'https://docs.querio.ai/reference/execution', description: 'Readiness, accepted runs, saving, stored outputs and resource cleanup.'},
    {title: 'Commercial plans', url: 'https://querio.ai/pricing', description: 'Free and paid service tiers; deployment and governance capabilities vary by plan.'},
  ],
  commandExamples: [
    {
      title: {en: 'Install the reviewed CLI release', zh: '安装已核对的 CLI 版本'},
      description: {
        en: 'For macOS/Linux AMD64 or ARM64, with curl and sha256sum or shasum. Download into a new evaluation directory and review the installer before running it. The official script verifies the release checksum and installs to ~/.local/bin by default, replacing an existing regular-file installation. Add that directory to PATH if required. This installs a client, not hosted services.',
        zh: '适用于 macOS／Linux 的 AMD64 或 ARM64，需要 curl 和 sha256sum 或 shasum。在新的评估目录下载，运行前检查安装脚本。官方脚本校验发行文件并默认安装到 ~/.local/bin，会替换已有的普通文件安装；必要时将该目录加入 PATH。此步骤安装客户端，不启动托管服务。',
      },
      code: 'curl -fsSL https://raw.githubusercontent.com/Querio-App/cli/main/install.sh -o querio-install.sh\nbash querio-install.sh v0.0.4\nquerio --version',
      sourceUrl: 'https://github.com/Querio-App/cli',
    },
    {
      title: {en: 'Inspect help and bundled authoring instructions', zh: '查看帮助与内置创作指导'},
      description: {
        en: 'These commands inspect the installed client and its bundled guidance. They do not create a notebook, start compute or run an analysis.',
        zh: '这些命令查看已安装客户端及其内置指导，不创建 Notebook、启动计算或执行分析。',
      },
      code: 'querio --help\nquerio code skill\nquerio code skill --reference notebook-authoring',
      sourceUrl: 'https://docs.querio.ai/reference/cli',
    },
    {
      title: {en: 'Sign in and list accessible workspaces', zh: '登录并列出可访问的工作区'},
      description: {
        en: 'Complete the browser login on a machine that can reach the CLI’s local callback. Listing workspaces reads account access; it does not create or link one. Database access still needs the intended datasource permissions and credential.',
        zh: '在能够访问 CLI 本地回调的机器上完成浏览器登录。列出工作区仅查看账户访问范围，不创建或绑定工作区；查询数据库仍需相应数据源权限和凭据。',
      },
      code: 'querio login\nquerio workspace list --json',
      sourceUrl: 'https://docs.querio.ai/reference/cli',
    },
  ],
  relatedResources: [
    {
      href: '/resources/data-agents',
      title: {en: 'Explore Data Agents', zh: '查看 Data Agents'},
      description: {en: 'Compare analytical agents and their data-access and business-context boundaries.', zh: '查看分析 Agent 的数据访问方式和业务上下文边界。'},
    },
    {
      href: '/resources/bi-tools',
      title: {en: 'Explore BI and analytics tools', zh: '查看 BI 与分析工具'},
      description: {en: 'Compare notebook and board workflows with other ways to present and explore results.', zh: '将 Notebook 和看板工作流与其他结果呈现及探索方式进行比较。'},
    },
    {
      href: '/blog/agentic-data-stack-evaluation-framework',
      title: {en: 'Evaluate an analytical task', zh: '评估具体分析任务'},
      description: {en: 'Check query logic, context, saved evidence and permission boundaries against a trusted answer.', zh: '结合可信答案检查查询逻辑、上下文、保存的证据和权限边界。'},
    },
  ],
};
