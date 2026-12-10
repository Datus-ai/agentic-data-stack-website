import type {ReactNode} from 'react';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, type Locale} from '@/lib/community';

export const semanticGuideMeta = {
  en: {
    title: 'Semantic Layer for AI Agents: Concepts, Tools & Evaluation',
    description: 'Understand semantic layers for AI agents. Compare metric models, retrieval and catalogs, explore five tools, and test definitions, access and query results.',
    heading: 'Semantic Layer for AI Agents',
    lead: 'A semantic layer makes shared business definitions available to data consumers. For an analytical agent, that can include metrics, dimensions, time rules and valid joins, so it can request a defined calculation and return evidence for the answer.',
  },
  zh: {
    title: '面向 AI Agent 的语义层：定义、工具与选型验证',
    description: '了解 AI Agent 如何使用语义层，区分指标模型、检索与数据目录，对比五个工具的官方接入路径，并验证业务定义、权限和查询结果。',
    heading: '面向 AI Agent 的语义层',
    lead: '语义层把共享的业务定义提供给数据使用者。对于分析型 Agent，这些定义可以包括指标、维度、时间口径与有效关联，让 Agent 请求一项明确的计算，并为答案提供可复核的依据。',
  },
};

const sources = {
  dosi: 'https://dosi.datus.ai/mcp/',
  cube: 'https://docs.cube.dev/docs/integrations/mcp-server',
  metricflow: 'https://docs.getdbt.com/docs/build/about-metricflow',
  dbtApi: 'https://docs.getdbt.com/docs/dbt-apis/sl-api-overview',
  dbtMcp: 'https://docs.getdbt.com/docs/dbt-ai/about-mcp',
  honeydew: 'https://honeydew.ai/apis-and-mcp/',
  rai: 'https://docs.relational.ai/build/agents/start-with-a-coding-agent',
  rag: 'https://arxiv.org/abs/2005.11401',
  ontology: 'https://www.w3.org/TR/owl2-primer/',
};
function Source({href, children}:{href:string; children:ReactNode}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

export function SemanticGuideJump({locale}:{locale:Locale}) {
  const zh = locale === 'zh';
  return <nav className="bi-guide-jump semantic-guide-jump" aria-label={zh?'语义层指南导航':'Semantic layer guide navigation'}>
    <a className="text-link" href="#semantic-guide-title">{zh?'阅读语义层选型指南':'Read the semantic layer guide'} ↓</a>
    <a className="text-link" href="#semantic-tool-paths">{zh?'对比五个工具的接入路径':'Compare five documented tool paths'} ↓</a>
    <a className="text-link" href="#semantic-acceptance">{zh?'查看验收检查表':'Use the acceptance checklist'} ↓</a>
  </nav>;
}

export default function SemanticLayerGuide({locale}:{locale:Locale}) {
  const zh = locale === 'zh';
  const local = (path:string) => localPath(path, locale);
  const roles = zh ? [
    ['数据目录', '发现资产、schema、负责人和血缘，帮助选择数据来源；指标计算规则还需要明确的模型或执行路径。'],
    ['指标语义模型', '定义指标、维度、粒度、时间与关联规则，并通过受支持的接口生成或执行查询。具体覆盖范围取决于实现。'],
    ['检索与 RAG', '为生成过程找到相关文档与上下文，也可以检索指标说明。检索到说明后，仍需把计算规则落实到执行中。'],
    ['图与本体', '用概念与关系组织业务知识；形式化本体还可表达逻辑。需要分别确认推理、指标计算和访问控制如何实现。'],
  ] : [
    ['Data catalog', 'Find assets, schemas, owners and lineage to choose a data source. Calculation rules still need an explicit model or execution path.'],
    ['Metric semantic model', 'Define metrics, dimensions, grain, time and join rules, then generate or execute queries through supported interfaces. Coverage varies by implementation.'],
    ['Retrieval and RAG', 'Find relevant documents and context for generation, including metric documentation. Retrieved rules still need to be applied during calculation.'],
    ['Graphs and ontologies', 'Organize business concepts and relationships; formal ontologies can also express logic. Verify how reasoning, metric calculations and access controls are implemented.'],
  ];
  const checks = zh ? [
    ['确认定义与负责人', '让 Agent 返回指标标识、定义、负责人及可用的模型版本。含义不清时先澄清；不要把自行推断的口径当成已维护的定义。'],
    ['检查计算规则', '核对粒度、时间字段与时区、单位与币种、缺失值、过滤和关联规则。用一对多关联测试重复计数，再检查总计与分组结果。'],
    ['用已知结果验算', '准备人工核对过的小数据集与预期结果。检查生成的查询、实际输出和错误处理；编译成功只证明查询生成过程完成。'],
    ['分别验证访问与修改权限', '用权限不同的身份检查可见定义、可查询的数据及可修改的模型。工具可见范围、产品身份和数据库权限需要分别测试。'],
    ['保存可复核的执行记录', '记录模型版本、查询或请求、过滤条件、数据时效、执行身份、结果及失败状态。元数据版本不能代替底层数据快照。'],
    ['审阅模型变更', '调整指标或关联后重跑验算与权限测试，记录差异并由相应负责人审阅，再推广给其他 Agent 与分析应用。'],
  ] : [
    ['Identify the definition and owner', 'Ask for the metric ID, definition, owner and available model revision. Clarify ambiguous meaning before using a calculation; distinguish maintained definitions from inferred ones.'],
    ['Inspect the calculation rules', 'Check grain, time field and timezone, units and currency, missing values, filters and joins. Test fan-out from a one-to-many join, then check totals and grouped results.'],
    ['Validate against known results', 'Prepare a small, independently checked dataset and expected outputs. Inspect the generated query, actual result and errors. Successful compilation establishes that query generation completed.'],
    ['Test access and model changes separately', 'Use differently authorized identities to inspect visible definitions, queryable data and editable models. Test tool exposure, product identity and database permissions separately.'],
    ['Keep a reviewable execution record', 'Retain model revision, query or request, filters, data freshness, caller identity, results and failures. Metadata history does not replace a snapshot of the underlying data.'],
    ['Review changes before promotion', 'After changing a metric or join, rerun result and permission tests. Record differences and obtain the relevant owner’s review before sharing the model with other agents and analytics applications.'],
  ];

  return <section className="semantic-agent-guide site-section" aria-labelledby="semantic-guide-title"><div className="site-width">
    <div className="section-heading"><p className="eyebrow">SEMANTICS &amp; BUSINESS CONTEXT</p><h2 id="semantic-guide-title">{zh?'从共享定义到可复核的分析结果':'From shared definitions to reviewable answers'}</h2><p>{zh?'语义层能减少重复编写业务口径，但结果仍依赖正确的模型、源数据和调用方式。选型时同时检查业务覆盖、部署边界与验证流程。':'Shared definitions reduce repeated business logic. Results still depend on correct models, source data and calls. Evaluate business coverage, deployment boundaries and validation together.'}</p></div>

    <h3>{zh?'在数据栈中区分需要承担的职责':'Separate the responsibilities in the stack'}</h3>
    <dl className="bi-patterns">{roles.map(([title, description])=><div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
    <p>{zh?'这些能力可以在同一系统中组合。可进一步阅读':'These capabilities can work together. Explore the'} <a href={local('/resources/catalog-service')}>{zh?'数据目录指南':'data catalog guide'}</a>{zh?'、':' and '}<a href={local('/blog/datus-business-context-hangzhou')}>{zh?'业务上下文实践':'business-context practice'}</a>{zh?'。概念参考：':' for examples. Concept references: '}<Source href={sources.rag}>{zh?'RAG 原始论文':'original RAG paper'}</Source>{' · '}<Source href={sources.ontology}>W3C OWL 2 Primer</Source>{zh?'。':'.'}</p>

    <p><a href={local('/resources/ontology#ontology-guide-title')}>{zh?'本体与语义层：比较关系建模、指标计算与约束校验':'Ontology vs semantic layer: compare relationship modeling, metric calculations and validation'}</a> →</p>
    <h3>{zh?'让一次分析请求留下完整依据':'Make an analytical request traceable'}</h3>
    <ol className="semantic-request-flow" aria-label={zh?'分析请求示意流程':'Illustrative analytical request flow'}>{(zh?[
      ['明确问题','确认需要的指标、时间与业务范围。'],['请求共享定义','选择受支持的指标、维度与过滤条件。'],['受控查询','通过已授权的接口与身份编译或执行。'],['返回证据','保留定义、查询、结果与数据时效。'],
    ]:[['Clarify the question','Agree on the metric, period and business scope.'],['Request a definition','Select supported metrics, dimensions and filters.'],['Query with controls','Compile or execute through an authorized interface and identity.'],['Return evidence','Retain the definition, query, result and freshness.']]).map(([title, description])=><li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ol>
    <p>{zh?'这是建议的工作流。可用本站的虚构订单数据，观察时间口径、过滤与一对多关联如何影响结果。':'This is a recommended workflow. Use the site’s fictional order data to inspect how time rules, filters and one-to-many joins affect a result.'} <a className="text-link" href={local('/semantic-layer-example')}>{zh?'打开教学示例':'Open the teaching example'} →</a></p>

    <h3 id="semantic-tool-paths">{zh?'比较官方文档中的接入路径':'Compare documented implementation paths'}</h3>
    <p>{zh?'下面六个工具覆盖的职责有所不同。用这些已公开的路径设计试用，结合实际部署、版本与权限验证；表格不表示本站执行过产品基准测试。':'The six tools below cover different responsibilities. Use these public integration paths to plan a trial, then verify your deployment, release and permissions. This table reports documentation, not a product benchmark.'}</p>
    <p className="bi-scroll-hint">{zh?'在表格内左右滑动，查看全部对比列。':'Swipe within the table to see all comparison columns.'}</p>
    <div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh?'语义层工具接入对照表，可横向滚动':'Semantic tool integration comparison; scroll horizontally'}><table className="bi-comparison"><caption>{zh?'其他条目核对于 2026 年 12 月 5 日；Rill 核对于 12 月 10 日。':'Other entries reviewed December 5, 2026; Rill reviewed December 10.'}</caption><thead><tr>{(zh?['工具与适用路径','文档中的能力','试用时确认的边界']:['Tool and starting point','Documented capabilities','Boundary to verify']).map(title=><th key={title} scope="col">{title}</th>)}</tr></thead><tbody>
      <tr><th scope="row"><a href={local('/resources/semantic-layer/dosi')}>DOSI</a><small>{zh?'Apache Ossie 模型':'Apache Ossie models'}</small></th><td>{zh?'安装的 dosi-server 读取模型文件，经 MCP 发现定义、编译 SQL 与执行查询；支持 HTTP 和本地 stdio。':'An installed dosi-server reads model files. MCP discovers definitions, compiles SQL and executes queries over HTTP or local stdio.'}<ul className="bi-source-links"><li><Source href={sources.dosi}>DOSI MCP</Source></li></ul></td><td>{zh?'可先使用 compile_sql，并单独禁用执行。MCP 工具限制不覆盖 REST；只读提示也不能代替只读数据库身份。':'Start with compile_sql and disable execution separately when appropriate. MCP tool restrictions do not cover REST; read-only hints do not replace a read-only database identity.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/semantic-layer/cube')}>Cube</a><small>{zh?'托管 MCP 接入':'Managed MCP connection'}</small></th><td>{zh?'当前 MCP 文档描述 HTTPS、OAuth、租户与部署选择，并包含模型发现、查询和模型编辑工具。':'The current MCP documentation covers HTTPS, OAuth, tenant and deployment selection, with tools for model discovery, queries and editing.'}<ul className="bi-source-links"><li><Source href={sources.cube}>Cube MCP</Source></li></ul></td><td>{zh?'核对租户配置、部署范围与用户权限；该托管路径不代表 Cube Core 自托管具备相同接入。chat 工具内部还可能调用可写工具。':'Check tenant setup, deployment scope and user permissions. This managed path does not establish equivalent setup for self-hosted Cube Core. The chat tool can invoke write-capable tools internally.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/semantic-layer/dbt-semantic-layer')}>dbt Semantic Layer</a><small>{zh?'指标编译与平台服务':'Metric compilation and platform service'}</small></th><td>{zh?'MetricFlow 根据 YAML 中的模型与指标生成 SQL。dbt 平台语义层另外提供 GraphQL、JDBC 与 Python SDK。':'MetricFlow generates SQL from models and metrics in YAML. The dbt platform Semantic Layer separately provides GraphQL, JDBC and a Python SDK.'}<ul className="bi-source-links"><li><Source href={sources.metricflow}>MetricFlow</Source></li><li><Source href={sources.dbtApi}>{zh?'语义层 API':'Semantic Layer APIs'}</Source></li><li><Source href={sources.dbtMcp}>{zh?'MCP 部署方式':'MCP deployment choices'}</Source></li></ul></td><td>{zh?'开源 MetricFlow 与托管 API 服务分开评估。安装本地 MCP 不等于获得平台 API 权限；托管 MCP 也不运行本地 CLI。':'Evaluate open-source MetricFlow separately from the managed API service. Installing local MCP does not grant platform API access; hosted MCP does not run local CLI commands.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/semantic-layer/honeydew')}>Honeydew</a><small>{zh?'共享计算定义与上下文':'Shared calculations and context'}</small></th><td>{zh?'官方文档描述 MCP、SQL 和 GraphQL 接口，使用共享定义解析指标、关联和过滤。':'The official page describes MCP, SQL and GraphQL interfaces that resolve metrics, joins and filters from shared definitions.'}<ul className="bi-source-links"><li><Source href={sources.honeydew}>{zh?'API 与 MCP':'APIs and MCP'}</Source></li></ul></td><td>{zh?'用实际 Agent 的 scoped key 与 domain 过滤条件验证访问范围。此资料没有确认开源、自托管或独立 CLI 的交付方式。':'Test actual agent access using the documented scoped keys and domain filters. This source does not establish an open-source or self-hosted distribution, or a standalone CLI.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/semantic-layer/relationalai')}>RelationalAI</a><small>{zh?'业务关系建模与推理':'Business modeling and reasoning'}</small></th><td>{zh?'编码 Agent 教程使用 PyRel 建立概念、关系与规则，部署后查询并扩展推理结果。':'The coding-agent tutorial builds concepts, relationships and rules with PyRel, then queries deployed outputs and extends them with reasoning.'}<ul className="bi-source-links"><li><Source href={sources.rai}>{zh?'编码 Agent 教程':'Coding-agent tutorial'}</Source></li></ul></td><td>{zh?'该路径依赖 Snowflake、RAI Native App、角色及部署权限。先完成部署与刷新；它与指标 API 的职责不同，Skills 也不提供身份认证。':'This path requires Snowflake, the RAI Native App, roles and deployment permissions. Complete deployment and refresh first. Its role differs from a metric API, and Skills do not supply authentication.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/bi-tools/rill')}>Rill</a><small>{zh?'指标视图与 Agent 分析':'Metrics views and Agent analytics'}</small></th><td>{zh?'在单个模型或表上定义度量、维度与时间序列，由仪表盘、MCP 与 Metrics SQL API 复用。CLI 还可生成真实的开发与指标视图 Skills。':'Defines measures, dimensions and time series over one model/table for dashboards, MCP and Metrics SQL APIs. The CLI also generates genuine development and metrics-view Skills.'}<ul className="bi-source-links"><li><Source href="https://docs.rilldata.com/developers/build/metrics-view/what-are-metrics-views">{zh?'指标视图':'Metrics views'}</Source></li><li><Source href="https://docs.rilldata.com/developers/build/metrics-view/security">{zh?'访问策略':'Access policies'}</Source></li></ul></td><td>{zh?'将本地 Rill Developer 与商业 Cloud 的部署、身份和配额分开核对。先验证底层模型粒度，再用两个身份测试 MCP 与 API 的实际权限。':'Check local Rill Developer separately from commercial Cloud deployment, identity and quotas. Verify model grain, then test MCP/API permissions with two identities.'}</td></tr>
    </tbody></table></div>

    <h3 id="semantic-acceptance">{zh?'用同一组验收任务比较候选方案':'Compare candidates with the same acceptance tasks'}</h3>
    <p>{zh?'下面是本站的评估建议。选择一项真实业务指标，先建立已知正确结果，再依次验证每个候选方案。':'The checklist below is our evaluation guidance. Choose a real business metric, establish independently checked results, then run the same tasks against each candidate.'}</p>
    <ol className="bi-checks">{checks.map(([title, description])=><li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>

    <h3>{zh?'常见问题':'Common questions'}</h3><div className="faq">
      <details className="faq-item"><summary>{zh?'有语义层就能保证 Agent 回答正确吗？':'Does a semantic layer guarantee correct agent answers?'}</summary><p>{zh?'共享定义让计算规则更容易复用和检查。仍需验证源数据、模型规则、调用条件和实际结果，并在业务口径变化后重新验算。':'Shared definitions make calculation rules easier to reuse and inspect. Validate source data, model rules, request conditions and actual results, and repeat checks when business definitions change.'}</p></details>
      <details className="faq-item"><summary>{zh?'RAG 和语义层能一起使用吗？':'Can RAG and a semantic layer work together?'}</summary><p>{zh?'可以。检索可帮助找到业务说明、已维护的定义或使用示例；语义查询接口再按受支持的模型执行计算。答案应区分检索到的解释与实际计算的结果，并保留各自依据。':'Yes. Retrieval can find business documentation, maintained definitions and examples; a semantic query interface can then calculate through a supported model. Distinguish retrieved explanations from computed results and retain evidence for each.'}</p></details>
      <details className="faq-item"><summary>{zh?'连接 MCP 后还要检查什么？':'What should be checked after connecting MCP?'}</summary><p>{zh?'分别检查调用身份、可见工具、数据权限和模型修改权限。先测试预期允许与预期拒绝的请求，再检查查询结果；连接成功并不证明这些边界都已配置正确。':'Check caller identity, visible tools, data access and model-edit permissions separately. Test requests that should be allowed and denied, then inspect query results. A successful connection does not establish that every boundary is configured correctly.'}</p></details>
    </div>
    <div className="bi-next"><h3>{zh?'继续学习与验证':'Continue learning and testing'}</h3><ul>
      <li><a href={local('/semantic-layer-example')}>{zh?'教学示例：检查定义、SQL 与虚构订单结果':'Teaching example: inspect definitions, SQL and fictional order results'}</a></li>
      <li><a href={local('/resources/catalog-service')}>{zh?'数据目录：发现上下文与确认访问路径':'Data catalogs: discover context and verify access paths'}</a></li>
      <li><a href={local('/blog/agentic-data-stack-evaluation-framework')}>{zh?'评估框架：验证完整 Agentic Data Stack':'Evaluation framework: test the wider Agentic Data Stack'}</a></li>
    </ul></div>
    <SubscribeForm locale={locale}/>
  </div></section>;
}
