import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, type Locale} from '@/lib/community';

export const biGuideMeta = {
  en: {title:'Agentic BI Tools: MCP, APIs & Governed Analytics',description:'Compare BI tools for AI agents: native MCP, Agent APIs, analytics as code and saved-query APIs. Evaluate metrics, permissions and reproducible results.'},
  zh: {title:'Agentic BI 工具：MCP、API 与受治理的分析',description:'了解 AI Agent 如何使用 BI 工具，对比原生 MCP、Agent API、分析即代码与已保存查询接口，并检查指标口径、权限和结果可复现性。'},
};

const sources = {
  metabase:'https://www.metabase.com/docs/latest/ai/mcp',
  agentApi:'https://www.metabase.com/docs/latest/ai/agent-api',
  lightdash:'https://www.lightdash.com/analytics-as-code',
  lightdashPlans:'https://www.lightdash.com/pricing',
  superset:'https://superset.apache.org/docs/api/',
  supersetMcp:'https://superset.apache.org/admin-docs/configuration/mcp-server/',
  redash:'https://redash.io/help/user-guide/integrations-and-api/api/',
};

export function BiGuideJump({locale}:{locale:Locale}) {
  return <nav className="bi-guide-jump" aria-label={locale==='zh'?'BI 指南导航':'BI guide navigation'}><a className="text-link" href="#bi-guide-title">{locale==='zh'?'阅读选型指南':'Read the selection guide'} ↓</a><a className="text-link" href="#bi-integration-paths">{locale==='zh'?'对比集成路径':'Compare integration paths'} ↓</a></nav>;
}

export default function AgenticBiGuide({locale}:{locale:Locale}) {
  const zh=locale==='zh';
  const patterns=zh?[
    ['交互式 BI','由人选择维度、运行查询并解释图表。它仍适合探索和复核。'],
    ['BI 内的 AI 助手','在产品界面内用自然语言提问。需要确认它复用了哪些指标和权限。'],
    ['外部 Agent 调用 BI','Agent 通过 MCP 或 API 发现指标、执行查询并读取结果。团队仍需定义任务流程。'],
    ['Agent 维护分析内容','Agent 编辑指标、图表或仪表盘的代码，经过预览、验证与人工审阅再发布。'],
  ]:[
    ['Interactive BI','A person chooses dimensions, runs queries and interprets charts. This remains useful for exploration and review.'],
    ['AI inside a BI product','An assistant answers natural-language questions in the product. Check which metric definitions and permissions it reuses.'],
    ['An external agent using BI','An agent discovers metrics, executes queries and reads results through MCP or an API. Your team still defines the workflow.'],
    ['An agent maintaining analytics','An agent edits metric, chart or dashboard code. Preview, validation and human review precede publication.'],
  ];
  const checks=zh?[
    ['指标口径','同一问题能否复用已维护的指标，而不是重新猜测 SQL？检查时间范围、时区、状态、粒度与关联。'],
    ['调用身份','请求代表某个用户，还是共享服务账号？用两个权限不同的身份验证行级与字段访问。'],
    ['接口契约','确认部署版本、返回结构、分页、错误与限流。能调用 API 不等于已有稳定的 Agent 工具。'],
    ['结果证据','保留指标或查询标识、筛选、查询时间、数据新鲜度与执行状态，让另一位同事复现结果。'],
    ['执行边界','分别测试只读分析与创建、修改内容的操作。为写入定义审批与恢复办法。'],
    ['部署与费用','逐项核对开源版、托管版和付费功能。开源核心不代表 AI、MCP 或治理功能全部免费。'],
  ]:[
    ['Metric definitions','Reuse a maintained metric instead of guessing SQL again. Check dates, time zones, status, grain and joins.'],
    ['Caller identity','Does a request represent one user or a shared service account? Test row and field access with two differently authorized identities.'],
    ['Interface contract','Check deployed versions, response shapes, pagination, errors and limits. An API alone is not a stable agent tool.'],
    ['Result evidence','Retain metric or query IDs, filters, query time, freshness and execution status so a colleague can reproduce the answer.'],
    ['Execution boundaries','Test read-only analysis separately from content creation or modification. Define approval and recovery for writes.'],
    ['Deployment and cost','Verify open-source, hosted and paid-feature boundaries. An open-source core does not make every AI, MCP or governance feature free.'],
  ];
  const tools=zh?[
    {slug:'rill',name:'Rill',path:'语义指标、原生 MCP 与生成的 Skills',fit:'让 Agent 和仪表盘复用同一套 metrics view；用代码审阅维护指标、维度和分析内容。',check:'先确认本地、单项目 Cloud 或统一 MCP 的工具范围与身份；Rill Cloud 的 AI/API 配额按方案核对。Skills 重新生成会替换对应的指令文件。',refs:[['原生 MCP','https://docs.rilldata.com/guide/ai/mcp'],['Agent Skills','https://docs.rilldata.com/developers/agent-skills/install']]},
    {slug:'metabase',name:'Metabase',path:'原生 MCP 与 Agent API',fit:'让外部客户端发现、查询已有分析对象；Agent API 提供版本化接口。',check:'确认版本和已启用的工具。部分 MCP 管理能力需要 Pro 或 Enterprise；API key 使用所属组权限，不等同于每个终端用户的身份。',refs:[['MCP 文档',sources.metabase],['Agent API',sources.agentApi]]},
    {slug:'lightdash',name:'Lightdash',path:'分析即代码、CLI 与 MCP',fit:'将指标与分析内容作为代码维护，让 Agent 使用已有定义，并通过代码审阅管理修改。',check:'分别核对 MCP、AI 功能、部署方案和计费边界；不要从开源 BI 核心推断完整功能可用。',refs:[['分析即代码',sources.lightdash],['功能与方案',sources.lightdashPlans]]},
    {slug:'apache-superset',name:'Apache Superset',path:'内置 MCP 与 REST API',fit:'通过 MCP 或 API 使用图表、仪表盘、数据集与查询能力。',check:'官方 MCP 部署文档标记为 Next，需对照已安装版本验证。MCP 服务单独运行，生产认证与工具权限需要明确配置；不要直接沿用开发身份。',refs:[['MCP 部署文档（Next）',sources.supersetMcp],['官方 API 参考',sources.superset]]},
    {slug:'redash',name:'Redash',path:'已保存查询与结果 API',fit:'以已维护的查询作为受控分析入口，读取结果或请求执行。',check:'区分缓存结果与新执行，并处理任务状态和参数。Query API key 的范围比用户 key 更窄。',refs:[['官方 API 文档',sources.redash]]},
  ]:[
    {slug:'rill',name:'Rill',path:'Semantic metrics, native MCP and generated Skills',fit:'Let agents and dashboards share metrics views; maintain definitions and analytics through reviewed code.',check:'Check identity and tools for local, project-scoped Cloud or unified MCP. Verify Cloud AI/API quotas; regenerating Skills replaces the generated instruction files.',refs:[['Native MCP','https://docs.rilldata.com/guide/ai/mcp'],['Agent Skills','https://docs.rilldata.com/developers/agent-skills/install']]},
    {slug:'metabase',name:'Metabase',path:'Native MCP and Agent API',fit:'Let external clients discover and query existing analytics; the Agent API provides a versioned interface.',check:'Verify the release and enabled tools. Some MCP controls require Pro or Enterprise; API keys use group permissions rather than each end user’s identity.',refs:[['MCP docs',sources.metabase],['Agent API',sources.agentApi]]},
    {slug:'lightdash',name:'Lightdash',path:'Analytics as code, CLI and MCP',fit:'Maintain metrics and analytics in code, give agents existing definitions and review changes in a code workflow.',check:'Check MCP, AI, deployment and billing boundaries separately. Do not infer full feature availability from the open-source BI core.',refs:[['Analytics as code',sources.lightdash],['Features and plans',sources.lightdashPlans]]},
    {slug:'apache-superset',name:'Apache Superset',path:'Built-in MCP and REST API',fit:'Access charts, dashboards, datasets and queries through MCP or API interfaces.',check:'The official MCP deployment guide is labeled Next; verify your installed release. MCP runs separately; explicitly configure production authentication and tool permissions rather than reusing a development identity.',refs:[['MCP deployment docs (Next)',sources.supersetMcp],['Official API reference',sources.superset]]},
    {slug:'redash',name:'Redash',path:'Saved-query and result APIs',fit:'Use maintained queries as controlled analysis entry points; retrieve results or request execution.',check:'Distinguish cached results from fresh execution; handle jobs and parameters. Query API keys have a narrower scope than user keys.',refs:[['Official API docs',sources.redash]]},
  ];
  return <section className="agentic-bi-guide site-section" aria-labelledby="bi-guide-title"><div className="site-width">
    <div className="section-heading"><p className="eyebrow">AGENTIC ANALYTICS</p><h2 id="bi-guide-title">{zh?'如何为 AI Agent 选择 BI 工具':'How to choose BI tools for AI agents'}</h2><p>{zh?'这里用 Agentic BI 指 Agent 能参与发现数据、执行分析、验证与交付结果的工作流。自然语言聊天只是入口之一；接口、业务定义和复核机制决定它能做什么。':'Here, agentic BI means a workflow in which an agent participates in discovery, analysis, verification and delivery. Chat is one entry point; interfaces, business definitions and review determine what the workflow can do.'}</p></div>
    <h3>{zh?'传统 BI、AI 助手与 Agent 工作流有什么不同？':'Traditional BI, AI assistants and agent workflows'}</h3>
    <dl className="bi-patterns">{patterns.map(([title,description])=><div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
    <p>{zh?'这些方式可以共存。一个产品可以提供多种入口；不要把 API 或 MCP 的存在当作任务能够自动、正确完成的证明。':'These approaches can coexist in one product. Having an API or MCP server does not prove that a task will complete autonomously or correctly.'}</p>
    <h3 id="bi-integration-paths">{zh?'四种工具集成路径':'Four tool integration paths'}</h3><p>{zh?'以下是官方资料描述的接口与工作方式，供缩小选型范围；不是排名或完整清单。最终以部署版本和实测为准。':'These examples summarize documented interfaces and workflows to help narrow a shortlist. They are not rankings or an exhaustive list; verify your deployed version and test it.'}</p>
    <p className="bi-scroll-hint">{zh?'在表格内左右滑动，查看全部对比列。':'Swipe within the table to see all comparison columns.'}</p><div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh?'工具集成对照表，可横向滚动':'Tool integration comparison; scroll horizontally'}><table className="bi-comparison"><caption>{zh?'其他条目核对于 2026 年 12 月 4 日；Rill 核对于 12 月 10 日。':'Other entries reviewed December 4, 2026; Rill reviewed December 10.'}</caption><thead><tr>{(zh?['工具与路径','适合验证的工作流','部署前要检查']:['Tool and path','Workflow to evaluate','Check before deploying']).map(t=><th key={t} scope="col">{t}</th>)}</tr></thead><tbody>{tools.map(t=><tr key={t.slug}><th scope="row"><a href={localPath('/resources/bi-tools/'+t.slug,locale)}>{t.name}</a><small>{t.path}</small></th><td>{t.fit}</td><td>{t.check}<ul className="bi-source-links">{t.refs.map(([label,url])=><li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}</ul></td></tr>)}</tbody></table></div>
    <h3>{zh?'用同一套任务检验每个候选工具':'Evaluate every candidate with the same task'}</h3><p>{zh?'例如：解释上个月已完成订单为何下降，并给出可复核的图表。准备一个已确认的答案、一个时间边界案例、一个无权访问的数据集和一次失败执行；比较结果与失败处理，而不只看演示能否生成图表。':'For example: explain why completed orders declined last month and provide a reviewable chart. Prepare an agreed answer, a date-boundary case, a forbidden dataset and a failed execution. Compare results and failure handling, not just whether a demo produces a chart.'}</p>
    <ol className="bi-checks">{checks.map(([title,description])=><li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>
    <div className="bi-next"><h3>{zh?'放回 Agentic Data Stack 中验证':'Evaluate it within the Agentic Data Stack'}</h3><p>{zh?'BI 负责分析交互和结果呈现，还需要连接语义层、执行引擎与数据流水线。治理、验证和人的协作贯穿整个流程。':'BI supplies analytical interaction and presentation, connected to semantic definitions, query execution and pipelines. Governance, verification and human collaboration span the workflow.'}</p><ul><li><a href={localPath('/resources/semantic-layer',locale)}>{zh?'语义层：检查指标与业务定义':'Semantic layers: inspect metrics and business definitions'}</a></li><li><a href={localPath('/resources/data-agents',locale)}>{zh?'Data Agents：理解规划与执行':'Data agents: explore planning and execution'}</a></li><li><a href={localPath('/blog/agentic-data-stack-evaluation-framework',locale)}>{zh?'评估框架：验证接口、执行和治理':'Evaluation framework: test interfaces, execution and governance'}</a></li></ul></div>
    <SubscribeForm locale={locale}/>
  </div></section>;
}
