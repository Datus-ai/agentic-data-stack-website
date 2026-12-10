import type {ReactNode} from 'react';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, type Locale} from '@/lib/community';

export const catalogGuideMeta = {
  en: {
    title: 'Data Catalog Services for AI Agents: Metadata & Access',
    description: 'Choose data catalog services for AI agents. Compare metadata discovery, table access, credentials and change tracking, with official DataHub, OpenMetadata and Gravitino sources.',
    heading: 'Data Catalog Services for AI Agents',
    lead: 'A data catalog service inventories data assets and their metadata so people and agents can find datasets, understand their context and identify owners. Some catalogs also participate in table access and credential delivery; check where each responsibility is enforced.',
  },
  zh: {
    title: '面向 AI Agent 的数据目录服务：元数据、权限与选型',
    description: '如何为 AI Agent 选择数据目录服务：区分元数据发现、表访问、凭据与变更追踪，并参考 DataHub、OpenMetadata 和 Gravitino 官方资料验证集成路径。',
    heading: '面向 AI Agent 的数据目录服务',
    lead: '数据目录服务汇集数据资产及其元数据，帮助人和 Agent 查找数据集、理解上下文并确认负责人。有些目录还参与表访问和凭据交付；需要逐项核对其执行范围。',
  },
};

const sources = {
  datahub: 'https://docs.datahub.com/docs/features/feature-guides/mcp',
  openmetadata: 'https://docs.open-metadata.org/v2.1.x/how-to-guides/mcp',
  versions: 'https://docs.open-metadata.org/v2.1.x/how-to-guides/guide-for-data-users/versions',
  credentials: 'https://gravitino.apache.org/docs/1.3.1/security/credential-vending/',
  access: 'https://gravitino.apache.org/docs/1.3.1/security/access-control/',
};

function Source({href, children}: {href:string; children:ReactNode}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

export function CatalogGuideJump({locale}: {locale:Locale}) {
  const zh = locale === 'zh';
  return <nav className="catalog-guide-jump bi-guide-jump" aria-label={zh ? '数据目录指南导航' : 'Data catalog guide navigation'}>
    <a className="text-link" href="#catalog-guide-title">{zh ? '阅读目录选型指南' : 'Read the catalog selection guide'} ↓</a>
    <a className="text-link" href="#catalog-selection-paths">{zh ? '对比目录能力与边界' : 'Compare catalog capabilities and boundaries'} ↓</a>
  </nav>;
}

export default function CatalogGuide({locale}: {locale:Locale}) {
  const zh = locale === 'zh';
  const roles = zh ? [
    ['发现与上下文目录', '回答有哪些资产、如何理解它们、谁负责，以及上下游关系是什么。Agent 可以据此缩小候选数据范围；这些元数据仍需要可靠的采集与维护。'],
    ['表目录与运行时访问', '帮助查询引擎定位和操作表。有些实现还负责授权或交付存储凭据。具体支持的表格式、引擎、权限和凭据范围需要分别核对。'],
  ] : [
    ['Discovery and context catalogs', 'Describe which assets exist, what they mean, who owns them and how they relate. Agents can narrow a dataset shortlist using this context; reliable ingestion and curation still matter.'],
    ['Table catalogs and runtime access', 'Help query engines locate and work with tables. Some implementations also authorize operations or deliver storage credentials. Verify supported formats, engines, permissions and credential scope separately.'],
  ];
  const flow = zh ? [
    ['找到明确的资产', '按环境、数据域和资产标识查找候选项，保留源系统与完整名称，避免把测试表与生产表混用。'],
    ['检查上下文与时效', '核对 schema、负责人、业务说明、血缘和质量结果。区分元数据最近一次成功采集与数据本身的更新时间。'],
    ['确认调用身份和操作权限', '明确请求代表个人还是服务身份；分别核对读取元数据、修改目录和访问底层数据的权限。不要从搜索结果推断执行权限。'],
    ['在受控执行路径中查询', '通过已配置的查询引擎或工具使用获准的凭据。遇到拒绝访问、schema 不一致或上下文过期时，应报告问题并复核。'],
    ['让答案带上证据', '记录资产标识、元数据版本或采集时间、使用的业务定义、查询条件和执行状态，让另一位同事能够复核。'],
  ] : [
    ['Find an identifiable asset', 'Filter candidates by environment, domain and asset ID. Retain the source system and fully qualified name to avoid confusing test and production tables.'],
    ['Inspect context and freshness', 'Check schemas, owners, business documentation, lineage and quality results. Distinguish the last successful metadata ingestion from the time the underlying data was updated.'],
    ['Resolve identity and permissions', 'Establish whether the caller is a person or a service identity. Check metadata reads, catalog changes and underlying data access separately; search results alone do not establish execution privileges.'],
    ['Query through a controlled execution path', 'Use approved credentials through the configured engine or tool. Report and review denied access, schema mismatches or stale context before continuing.'],
    ['Return evidence with the answer', 'Retain asset IDs, metadata versions or ingestion times, business definitions, query conditions and execution status so a colleague can review the result.'],
  ];
  const checks = zh ? [
    ['资产标识与来源', '两个环境中存在同名表时，能否返回正确资产及其源系统？保留稳定标识，而不只保留搜索摘要。'],
    ['业务含义与负责人', '关键字段、指标定义和负责人是否可查？把人工确认的说明与推断内容区分开；缺少含义时转到维护者或语义层。'],
    ['采集状态与变更', '模拟一次采集失败或字段删除。Agent 能否识别过期元数据并重新检查，而不是继续使用缓存中的 schema？'],
    ['身份与最小权限', '用两个权限不同的身份检查可见资产和实际读取范围。定时 Agent 使用独立、可追踪的服务身份。'],
    ['目录写入边界', '单独列出修改标签、描述或术语的工具。先验证只读路径，再为写入配置权限、审阅与恢复办法。'],
    ['可复核的结果', '保存相关资产、元数据时间或版本以及执行证据；元数据版本历史不能代替底层数据快照。'],
  ] : [
    ['Asset identity and provenance', 'Can the agent select the correct asset when two environments contain the same table name? Retain stable IDs and source systems, not only search snippets.'],
    ['Meaning and ownership', 'Are critical fields, metric definitions and owners available? Separate reviewed descriptions from inferred text; ask a steward or consult the semantic layer when meaning is missing.'],
    ['Ingestion and change', 'Simulate a failed ingestion or a removed column. Can the agent detect stale metadata and recheck instead of using a cached schema?'],
    ['Identity and least privilege', 'Use two differently authorized identities to check visible assets and actual data access. Give recurring agents a dedicated, attributable service identity.'],
    ['Catalog write boundaries', 'List tools that modify tags, descriptions or terms separately. Validate the read path first, then configure permissions, review and recovery for writes.'],
    ['Reviewable results', 'Retain the relevant assets, metadata times or versions and execution evidence. Metadata version history is not a snapshot of the underlying data.'],
  ];

  return <section className="catalog-agent-guide site-section" aria-labelledby="catalog-guide-title"><div className="site-width">
    <div className="section-heading"><p className="eyebrow">METADATA &amp; CONTEXT</p><h2 id="catalog-guide-title">{zh ? '如何选择 Agent 能使用的数据目录' : 'Choose a data catalog your agents can use'}</h2><p>{zh ? '目录提供发现和理解数据的入口。选型时需要同时确认元数据从哪里来、Agent 以谁的身份调用，以及哪些组件最终执行访问控制。以下流程与检查表是本站的评估建议。' : 'Catalogs help agents find and understand data. Evaluate where metadata comes from, whose identity the agent uses and which components enforce access. The workflow and checklist below are our evaluation recommendations.'}</p></div>

    <h3>{zh ? '先区分目录承担的工作' : 'Separate the jobs a catalog performs'}</h3>
    <dl className="bi-patterns">{roles.map(([title, description]) => <div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
    <p>{zh ? '这些职责可能在一个产品中重叠。语义层还承担指标、粒度与业务计算的定义；有目录中的字段说明，并不表示已有可复用的指标模型。' : 'These responsibilities can overlap in one product. A semantic layer also defines metrics, grain and business calculations; field descriptions in a catalog do not by themselves supply a reusable metric model.'} <a className="text-link" href={localPath('/resources/semantic-layer', locale)}>{zh ? '了解语义层' : 'Explore semantic layers'} →</a></p>

    <h3>{zh ? '把目录放入一次完整的 Agent 请求中' : 'Put the catalog in an end-to-end agent request'}</h3>
    <ol className="bi-checks">{flow.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>

    <h3 id="catalog-selection-paths">{zh ? '按需要验证的能力缩小范围' : 'Shortlist by the capabilities you need to verify'}</h3>
    <p>{zh ? '下面列出官方文档中的具体能力与限制，用于设计验证任务。它不是排名；产品之间也不必互相替代。以实际部署的版本、连接器和权限配置为准。' : 'These documented capabilities and limitations help define a trial. This is not a ranking, and the products need not replace one another. Check your deployed release, connectors and permission configuration.'}</p>
    <p className="bi-scroll-hint">{zh ? '在表格内左右滑动，查看全部对比列。' : 'Swipe within the table to see all comparison columns.'}</p>
    <div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh ? '目录能力对照表，可横向滚动' : 'Catalog capability comparison; scroll horizontally'}><table className="bi-comparison"><caption>{zh ? '官方资料核对日期：2026 年 12 月 4 日。' : 'Official documentation reviewed December 4, 2026.'}</caption><thead><tr>{(zh ? ['需要解决的工作', '官方资料中的路径', '验证边界'] : ['Job to evaluate', 'Documented path', 'Boundary to verify']).map(title => <th key={title} scope="col">{title}</th>)}</tr></thead><tbody>
      <tr><th scope="row">{zh ? '检索资产与上下文' : 'Find assets and context'}<small><a href={localPath('/resources/catalog-service/datahub',locale)}>DataHub</a></small></th><td>{zh ? 'MCP 工具可检索资产、检查 schema、负责人、质量信号与血缘，也可利用已有查询辅助起草 SQL。' : 'MCP tools search assets and inspect schemas, owners, quality signals and lineage. Existing queries can inform SQL drafting.'}<ul className="bi-source-links"><li><Source href={sources.datahub}>{zh ? 'DataHub MCP 文档' : 'DataHub MCP documentation'}</Source></li></ul></td><td>{zh ? 'Core 可自行部署 MCP；托管服务属于 Cloud。文档将读工具与修改目录的工具分组，修改工具需要显式开启。确认提供给 Agent 的身份和工具范围。' : 'Core supports self-hosted MCP; managed service belongs to Cloud. The docs distinguish read tools from catalog mutations, which must be explicitly enabled. Verify the identity and tools exposed to the agent.'}</td></tr>
      <tr><th scope="row">{zh ? '提供有身份与版本的元数据' : 'Expose attributable, versioned metadata'}<small><a href={localPath('/resources/catalog-service/openmetadata',locale)}>OpenMetadata</a></small></th><td>{zh ? 'MCP 提供元数据上下文；资产版本历史记录 schema、描述、标签和负责人的变化。' : 'MCP exposes metadata context; asset history records changes to schemas, descriptions, tags and owners.'}<ul className="bi-source-links"><li><Source href={sources.openmetadata}>{zh ? 'MCP 与身份认证' : 'MCP and authentication'}</Source></li><li><Source href={sources.versions}>{zh ? '资产版本历史' : 'Asset version history'}</Source></li></ul></td><td>{zh ? '此处参考 2.1.x 文档：个人 PAT 继承个人角色与访问策略；无人值守的 Agent 使用分配了所需策略的 Bot JWT。元数据版本不能还原历史数据内容。' : 'The referenced 2.1.x docs tie a personal PAT to that user’s roles and policies; unattended agents use a Bot JWT with the required policies. Metadata versions do not restore historical data contents.'}</td></tr>
      <tr><th scope="row">{zh ? '连接目录与数据访问' : 'Connect catalogs and data access'}<small><a href={localPath('/resources/catalog-service/gravitino', locale)}>Apache Gravitino</a></small></th><td>{zh ? '1.3.1 文档描述按元数据对象进行授权，以及向受支持的 catalog 和客户端交付数据访问凭据。' : 'The 1.3.1 docs describe authorization on metadata objects and delivery of data-access credentials for supported catalogs and clients.'}<ul className="bi-source-links"><li><Source href={sources.access}>{zh ? '访问控制' : 'Access control'}</Source></li><li><Source href={sources.credentials}>{zh ? '凭据交付' : 'Credential vending'}</Source></li></ul></td><td>{zh ? '授权默认关闭，需启用并配置角色。凭据可能是临时或静态的，支持范围随 catalog 和存储类型而不同；验证实际引擎、身份、读取与写入路径。' : 'Authorization is off by default and requires role configuration. Credentials may be temporary or static; support differs by catalog and storage type. Verify actual engines, identities and read/write paths.'}</td></tr>
    </tbody></table></div>

    <h3>{zh ? '用同一套检查表验收候选目录' : 'Test every candidate with the same checklist'}</h3>
    <p>{zh ? '例如：让 Agent 为一项订单分析找到获准使用的生产数据集，并说明选择依据。再测试同名资产、过期采集、权限不足和字段删除的情况，比较它是否能准确说明结果与失败原因。' : 'For example, ask an agent to find an approved production dataset for an orders analysis and explain its choice. Then test duplicate names, stale ingestion, denied access and a removed column. Compare how clearly it explains both results and failures.'}</p>
    <ol className="bi-checks">{checks.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>

    <h3>{zh ? '常见问题' : 'Common questions'}</h3><div className="faq">
      <details className="faq-item"><summary>{zh ? '连接目录的 MCP，就能读取底层数据吗？' : 'Does connecting to a catalog through MCP grant access to the underlying data?'}</summary><p>{zh ? '不能据此判断。MCP 是工具调用接口；元数据可见性、目录修改和数据查询可能由不同组件控制。核对调用身份、启用的工具、引擎权限和凭据范围，再用一个应当被拒绝的数据集实际验证。' : 'The connection alone does not establish that. MCP is a tool interface; metadata visibility, catalog changes and data queries can be controlled by different components. Check caller identity, enabled tools, engine permissions and credential scope, then test a dataset that should be denied.'}</p></details>
      <details className="faq-item"><summary>{zh ? 'Agent 如何发现元数据已过期或发生变化？' : 'How should an agent detect stale or changed metadata?'}</summary><p>{zh ? '让工具返回源资产标识、最近一次成功采集时间以及可用的版本或变更信息。执行前核对关键字段与业务定义；采集失败、schema 不匹配或定义不明时重新检查并请求复核。这是建议的工作流，并非所有目录默认具备的保证。' : 'Have tools return source asset IDs, the last successful ingestion time and available version or change information. Recheck critical fields and business definitions before execution. Reinspect and request review after ingestion failures, schema mismatches or unclear definitions. This is a recommended workflow, not a default guarantee of every catalog.'}</p></details>
    </div>
    <div className="bi-next"><h3>{zh ? '继续验证完整的数据栈' : 'Evaluate the rest of the data stack'}</h3><ul>
      <li><a href={localPath('/resources/catalog-service/apache-polaris', locale)}>Apache Polaris</a>{' · '}<a href={localPath('/resources/catalog-service/unity-catalog', locale)}>Unity Catalog</a>{' · '}<a href={localPath('/resources/catalog-service/hive-metastore', locale)}>Hive Metastore</a></li>
      <li><a href={localPath('/resources/semantic-layer', locale)}>{zh ? '语义层：检查指标与业务定义' : 'Semantic layers: inspect metrics and business definitions'}</a></li>
      <li><a href={localPath('/blog/agentic-data-stack-evaluation-framework', locale)}>{zh ? '评估框架：验证接口、执行与治理' : 'Evaluation framework: test interfaces, execution and governance'}</a></li>
    </ul></div>
    <SubscribeForm locale={locale}/>
  </div></section>;
}
