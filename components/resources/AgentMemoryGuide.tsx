import type {ReactNode} from 'react';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, type Locale} from '@/lib/community';

export const memoryGuideMeta = {
  en: {
    title: 'AI Agent Memory: Types, Tools & Data Workflow Design',
    heading: 'AI Agent Memory for Data Workflows',
    description: 'Understand AI agent memory, RAG and checkpoints. Compare memory designs and test freshness, isolation and correction in a practical data analysis workflow.',
    lead: 'Agent memory retains selected context so an agent can use it in later steps or sessions. For a Data Agent, the useful question is which preferences, decisions and lessons should persist, and how they stay attributable, current and scoped to the right user.',
  },
  zh: {
    title: 'AI Agent Memory：记忆类型、工具与数据工作流设计',
    heading: '面向数据工作流的 Agent Memory',
    description: '理解 AI Agent 记忆与 RAG、检查点的区别，对照记忆工具的设计，并用数据分析案例验证时效、隔离、纠错和业务定义的一致性。',
    lead: 'Agent Memory 保留选定的上下文，供 Agent 在后续步骤或会话中使用。对 Data Agent 来说，需要明确哪些偏好、决策与经验值得保存，以及如何保留来源、更新内容并限定使用范围。',
  },
};
const sources = {
  coala: 'https://arxiv.org/abs/2309.02427',
  concepts: 'https://docs.langchain.com/oss/python/concepts/memory',
  context: 'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
  mem0: 'https://docs.mem0.ai/core-concepts/memory-operations/add',
  letta: 'https://docs.letta.com/agent-sdk/memory',
  everos: 'https://github.com/EverMind-AI/EverOS',
  zep: 'https://help.getzep.com/v4/graphiti/getting-started/overview',
  memsearch: 'https://zilliztech.github.io/memsearch/architecture/',
};
function Source({href,children}:{href:string;children:ReactNode}) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
export function MemoryGuideJump({locale}:{locale:Locale}) {
  const zh=locale==='zh';
  return <nav className="memory-guide-jump bi-guide-jump" aria-label={zh?'Agent Memory 指南导航':'Agent memory guide navigation'}>
    <a className="text-link" href="#memory-guide-title">{zh?'理解记忆的职责':'Understand memory’s role'} ↓</a>
    <a className="text-link" href="#memory-recall-consolidation">{zh?'在线召回与离线整理':'Online recall and offline consolidation'} ↓</a>
    <a className="text-link" href="#memory-data-example">{zh?'查看数据分析案例':'See the data analysis example'} ↓</a>
    <a className="text-link" href="#memory-tool-paths">{zh?'对照工具与验证路径':'Compare tools and trial questions'} ↓</a>
  </nav>;
}
export default function AgentMemoryGuide({locale}:{locale:Locale}) {
  const zh=locale==='zh',local=(path:string)=>localPath(path,locale);
  const responsibilities=zh?[
    ['运行状态与检查点','保存当前任务的进度、消息和中间结果，帮助恢复尚未完成的执行。','一次运行恢复成功，仍需另测跨会话检索与写入策略。'],
    ['长期记忆','保存可复用的偏好、决策或任务经验，并在后续工作中检索。','为写入、更新、遗忘和共享分别制定规则。'],
    ['RAG 与检索','从文档或其他知识源中检索相关证据，供当前回答使用。','检索内容可以包含记忆；检索本身不能决定什么值得长期保留。'],
    ['语义层与业务定义','提供可核对的指标、维度、关系与计算口径。','记忆可以保存定义的引用；计算前仍应解析当前获准使用的版本。'],
  ]:[
    ['Run state and checkpoints','Keep progress, messages and intermediate results so unfinished work can resume.','A successful resume still leaves cross-session retrieval and write policy to test.'],
    ['Long-term memory','Keep reusable preferences, decisions or task experience for later work.','Define separate rules for writing, updating, forgetting and sharing.'],
    ['RAG and retrieval','Retrieve evidence from documents or other knowledge sources for the current answer.','Retrieval can include memories; it does not decide what deserves long-term retention.'],
    ['Semantic layers and business definitions','Expose reviewable metrics, dimensions, relationships and calculation rules.','Memory can retain a definition reference; resolve its current authorized version before calculating.'],
  ];
  const types=zh?[
    ['语义记忆（Semantic Memory）','保留知识与事实。例如指标的定义引用、字段含义或项目约束；使用前仍需核对来源、版本与权限。'],
    ['情景记忆（Episodic Memory）','保留过去任务中的经历。例如一次错误关联的查询、修复过程及结果，方便后续回查。'],
    ['程序性记忆（Procedural Memory）','保留做事的方法。例如经审核的去重检查步骤或可复用 Skill；执行前检查适用条件。'],
  ]:[
    ['Semantic memory','Knowledge and facts: for example, metric references, field meanings or project constraints. Check their source, version and access before use.'],
    ['Episodic memory','Past experience: for example, an incorrect join, its repair and the observed result, retained for later inspection.'],
    ['Procedural memory','Ways to act: for example, reviewed deduplication steps or a reusable Skill. Check when the procedure applies before executing it.'],
  ];
  const flow=zh?[
    ['提出问题','分析员要求按周查看订单趋势，指定本次使用的时区。Agent 读取当前身份下可用的数据与定义。'],
    ['保存有依据的引用','经用户确认后，保存周起始日偏好，以及获批指标的标识、版本与来源；不把计算结果当成永久事实。'],
    ['下次先重新核对','指标负责人更新了定义。Agent 检索旧引用后，查询当前版本、说明变化，再决定是否需要用户确认。'],
    ['执行与复核','用当前授权执行查询，核对结果粒度与关联，再保存经确认的经验。记忆中的旧权限不能授予本次访问。'],
  ]:[
    ['Ask the question','An analyst asks for weekly order trends and specifies a time zone for this task. The agent reads data and definitions available to the current identity.'],
    ['Retain an attributable reference','After user confirmation, keep the week-start preference and the approved metric’s identifier, version and source. A computed result need not become a permanent fact.'],
    ['Check again next time','The metric owner changes the definition. On retrieving the old reference, the agent resolves the current version, explains the difference and checks whether approval is needed.'],
    ['Execute and review','Query with current authorization, verify grain and joins, then retain reviewed lessons. Remembered permissions cannot grant access to this run.'],
  ];
  const checks=zh?[
    ['正确召回','在相同身份下开启新会话，检查应保留的偏好与来源是否出现；同时加入一条不相关记忆，检查是否被错误使用。'],
    ['隔离与共享','让两个用户提出相同问题，检查私有偏好与结果不跨边界泄露；共享内容必须通过明确的共享范围进入。'],
    ['变更与冲突','把偏好从周一改为周日，再让业务定义升级。观察旧值是否仍被使用，以及冲突能否交给负责人处理。'],
    ['删除与过期','请求删除或到期后，分别检查普通检索、按标识读取、摘要和缓存。检索不可见与数据已删除要分别验收。'],
    ['写入来源','把未经确认的说法和带指令的检索文本作为输入。检查它们是否会覆盖获批事实或变成执行规则。'],
    ['任务收益与成本','在同一组问题上比较有记忆与无记忆的结果正确性、重复澄清次数、延迟与费用；保留失败样例供人工复核。'],
  ]:[
    ['Correct recall','Start a new session under the same identity. Check the intended preference and its source, then add an irrelevant memory and check that it is not used.'],
    ['Isolation and sharing','Ask the same question as two users. Private preferences and results must stay within their boundary; shared content needs an explicit sharing scope.'],
    ['Changes and conflicts','Change the preferred week start, then upgrade a business definition. Observe whether stale values are still used and whether conflicts reach the owner.'],
    ['Deletion and expiry','After deletion or expiry, check ordinary search, lookup by identifier, summaries and caches separately. Absence from search and actual erasure need separate acceptance checks.'],
    ['Write provenance','Supply an unconfirmed claim and retrieved text containing instructions. Check whether either can replace an approved fact or become an execution rule.'],
    ['Task benefit and cost','Compare memory-enabled and memory-free runs on the same questions: answer correctness, repeated clarifications, latency and cost. Retain failures for human review.'],
  ];
  return <section className="memory-agent-guide site-section" aria-labelledby="memory-guide-title"><div className="site-width">
    <h2 id="memory-guide-title">{zh?'如何为 Data Agent 设计可验证的记忆':'Design verifiable memory for a Data Agent'}</h2>
    <p>{zh?'一个实用起点是：只保存后续任务确实需要、能够说明来源并允许更新的上下文。保存更多内容之前，先确定它由谁提供、对谁可见，以及何时应当失效。':'A useful starting point is context that later tasks need, whose origin can be explained and whose contents can be corrected. Before retaining more, establish who supplied it, who may see it and when it should stop applying.'}</p>
    <p>{zh?'本指南结合 ': 'This guide draws on '}<a href={local('/speakers/zhang-chen')}>{zh?'Zilliz 的张晨':'Zhang Chen from Zilliz'}</a>{zh?' 在 2026 年 11 月 28 日杭州 Meetup 的 Agent Memory 分享，并对照研究论文与项目官方文档。演讲中的架构思路用于组织下面的设计与验证步骤。':'’s Agent Memory talk at the November 28, 2026 Hangzhou Meetup, alongside research and official project documentation. The talk’s architecture provides a starting point for the design and validation steps below.'} <a href={local('/events/hangzhou/2026#recording')}>{zh?'观看活动回放（中文）':'Watch the event recording (Chinese)'}</a>{' · '}<a href={local('/resources/events/hangzhou/2026')}>{zh?'申请演讲资料':'Request the talk slides'}</a></p>
    <p><Source href={sources.concepts}>{zh?'LangChain 记忆文档':'LangChain’s memory documentation'}</Source>{zh?'区分线程内状态与跨会话记忆，并讨论事实、经验和流程等记忆类型。下方把这些概念用于数据分析场景。':' distinguishes thread state from cross-session memory and discusses memories of facts, experience and procedures. The examples below apply those concepts to data analysis.'}</p>

    <h3 id="memory-boundaries">{zh?'记忆、RAG、检查点与语义层分别做什么？':'Memory, RAG, checkpoints and semantic layers'}</h3>
    <p className="bi-scroll-hint">{zh?'在表格内左右滑动，查看职责与验证边界。':'Swipe within the table to inspect responsibilities and trial boundaries.'}</p>
    <div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh?'记忆与相关组件的职责对照，可横向滚动':'Memory responsibilities; scroll horizontally'}><table className="bi-comparison"><caption>{zh?'按职责拆分一个 Data Agent 工作流':'Responsibilities within a Data Agent workflow'}</caption><thead><tr>{(zh?['组件职责','适合保存或处理什么','需要另外验证什么']:['Responsibility','What it handles','What else to verify']).map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead><tbody>{responsibilities.map(([title,description,boundary])=><tr key={title}><th scope="row">{title}</th><td>{description}</td><td>{boundary}</td></tr>)}</tbody></table></div>
    <p>{zh?'这些职责可以由同一产品承载，也可能分布在多个组件。':'One product can cover several responsibilities, or several components can cooperate. '}<Source href={sources.context}>{zh?'Anthropic 的上下文工程文章':'Anthropic’s context engineering article'}</Source>{zh?'讨论压缩与外部笔记等策略；保留内容之后，还需要决定本次推理实际读取哪些内容。':' discusses compaction and external notes as context-management strategies; retaining information still leaves a decision about what enters the next model request.'}</p>

    <h3 id="memory-types">{zh?'用 CoALA 区分三类长期记忆':'Three long-term memory types in CoALA'}</h3>
    <p><Source href={sources.coala}>{zh?'CoALA 论文':'CoALA'}</Source>{zh?'将短期工作记忆与长期记忆分开，并把长期记忆分为语义、情景和程序性记忆。张晨在演讲中用知识、经历和 Skill 解释这三类；下面把它们用于数据工作流。':' separates working memory from long-term semantic, episodic and procedural memory. Zhang Chen illustrates these as knowledge, experience and Skills; the examples below apply that distinction to data workflows.'}</p>
    <dl className="bi-patterns">{types.map(([title,description])=><div key={title}><dt>{title}</dt><dd>{description}</dd></div>)}</dl>
    <p>{zh?'这些分类描述内容的职责，不限定存储格式。文本笔记、结构化记录和关系图可以分别承载不同内容；“语义记忆”也不等于用于计算指标的“语义层”。':'These are roles for information, not prescribed storage formats. Notes, structured records and graphs can hold different kinds of content. Semantic memory also has a different role from the semantic layer used to calculate metrics.'}</p>

    <h3 id="memory-recall-consolidation">{zh?'在线召回与离线整理：两条路径协作':'Online recall and offline consolidation'}</h3>
    <p>{zh?'张晨把长期记忆的运行方式分为前台与后台：前台为当前任务找回有用内容，后台回看经历、修订和归并记忆，再经过评测发布。演讲用“Dreaming”概括这类后台整理。':'Zhang Chen presents two cooperating paths: foreground recall brings relevant context into the current task; background consolidation revisits experience, revises and merges notes, then evaluates the result before publication. The talk uses “Dreaming” for this background maintenance.'}</p>
    <dl className="bi-patterns">
      <div><dt>{zh?'在线：召回、执行、留下证据':'Online: recall, act and retain evidence'}</dt><dd>{zh?'根据当前问题检索相关偏好、任务经历或技能；需要时展开来源，再在当前权限下执行。把结果、版本和失败信息留作后续整理的输入。':'Retrieve relevant preferences, past tasks or procedures. Expand the source when needed, act with current permissions, and retain results, versions and failures for later review.'}</dd></div>
      <div><dt>{zh?'离线：修订、归并、提炼与验收':'Offline: revise, merge, distill and validate'}</dt><dd>{zh?'按用户、项目与任务组织历史，更新已变化的事实，合并重复经历，提炼候选 Skill。保留原始轨迹的回查入口，验证收益后再发布新版本。':'Organize history by user, project and task; update changed facts, merge repeated experiences and propose reusable Skills. Keep links to original traces and validate improvements before releasing a revision.'}</dd></div>
    </dl>
    <figure className="recap-slide-figure"><a href={zh?'/images/events/hangzhou-2026/recap/agent-memory-paths.webp':'/images/guides/agent-memory/agent-memory-paths-en.webp'} target="_blank" rel="noopener noreferrer"><img src={zh?'/images/events/hangzhou-2026/recap/agent-memory-paths.webp':'/images/guides/agent-memory/agent-memory-paths-en.webp'} width="1920" height="1080" loading="lazy" alt={zh?'张晨演讲：长期记忆的在线召回与离线整理两条路径':'English translation of Zhang Chen’s original online recall and offline consolidation slide'}/></a><figcaption>{zh?'张晨 · Zilliz，杭州 Meetup 演讲，第 5 页（合集第 111 页）。':'Translated from the original slide by Zhang Chen · Zilliz, Hangzhou Meetup, talk slide 5 (combined deck page 111).'}</figcaption></figure>
    <p>{zh?'对 Data Agent，可以把“昨天的指标定义引用已经过期”交给后台整理，但本次查询的权限、当前指标版本与计算验证仍需在线核对。定时整理或写入向量索引本身不能证明 Agent 已经学会更好的策略。':'For a Data Agent, background work can identify an outdated metric reference, while the current query still needs permission, definition-version and calculation checks. A scheduled maintenance job or a vector-index write alone does not demonstrate a better agent policy.'}</p>

    <h3 id="memory-data-example">{zh?'案例：每周订单分析如何使用记忆':'Example: memory in a weekly orders analysis'}</h3>
    <p>{zh?'以下是虚构的设计案例，用于安排验证任务；不是任何工具的运行结果或性能评测。':'This fictional design scenario defines a trial. It is not a tool execution result or performance benchmark.'}</p>
    <ol className="semantic-request-flow">{flow.map(([title,description])=><li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ol>
    <p>{zh?'这个案例中，值得保存的是经过确认的偏好、定义引用和复核经验。最新数据、指标计算与访问决定仍分别由数据源、语义定义和当前权限控制。':'In this scenario, confirmed preferences, definition references and reviewed lessons are useful memories. Fresh data, metric calculation and access decisions still belong to the data source, semantic definitions and current permissions.'} <a href={local('/semantic-layer-example')}>{zh?'用交互示例检查粒度与重复计数':'Inspect grain and duplicate counting in the interactive example'} →</a></p>

    <h3 id="memory-tool-paths">{zh?'对照工具的记忆设计，再安排验证':'Compare documented designs, then define a trial'}</h3>
    <p>{zh?'这里列出不同的设计起点。根据实际部署版本核对能力与限制，再用同一业务任务验证；不按厂商宣传中的总分比较。':'These are different starting points. Check the deployed version and its limits, then run the same business task for each candidate.'}</p>
    <div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh?'记忆工具设计与验证问题，可横向滚动':'Memory tool designs and trial questions; scroll horizontally'}><table className="bi-comparison"><caption>{zh?'其他条目核对日期：2026 年 12 月 7–8 日；Zep 与 Graphiti：12 月 10 日。':'Other entries reviewed December 7–8, 2026; Zep and Graphiti reviewed December 10.'}</caption><thead><tr>{(zh?['工具','官方描述的设计','用于选型的验证问题']:['Tool','Documented design','Trial question']).map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead><tbody>
      <tr><th scope="row"><a href={local('/resources/agent-memory/evermind')}>EverMind / EverOS</a></th><td><Source href={sources.everos}>EverOS README</Source>{zh?' 描述以 Markdown 保留记忆，并使用本地索引支持检索。':' describes Markdown-backed memories and local indexes for retrieval.'}</td><td>{zh?'编辑或删除源文件后，索引如何同步？备份和迁移后，来源与命名范围是否完整？':'After a source file changes or is deleted, how do indexes catch up? Do backups and migration retain provenance and scope?'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/agent-memory/memsearch')}>memsearch</a></th><td><Source href={sources.memsearch}>{zh?'memsearch 架构':'memsearch’s architecture'}</Source>{zh?'以 Markdown 文件保存记忆，用 Milvus 构建可重建的混合检索索引；CLI、Python API 与编程 Agent 插件提供不同接入路径。渐进式召回可从搜索进入完整笔记及原始会话。':' keeps memories in Markdown files and builds a rebuildable hybrid retrieval index in Milvus. CLI, Python API and coding-agent plugins offer different integration paths; progressive recall can move from search to full notes and original transcripts.'}</td><td>{zh?'修改或删除订单分析笔记后，检索结果与源文件是否一致？切换项目或 Agent 后，偏好与定义引用是否仍限定在预期范围？集合划分与文件路径过滤不等于权限控制，需另行验证共享边界。':'After an orders-analysis note changes or is deleted, do retrieval results match the source files? Across projects or agents, do preferences and definition references stay in their intended scope? Collections and path filters do not replace authorization; verify sharing boundaries separately.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/agent-memory/mem0')}>Mem0</a></th><td>{zh?'提供托管与开源接入路径，用用户或应用标识限定记忆范围；':'Offers managed and open-source paths and scopes memories by user or application identifiers. '}<Source href={sources.mem0}>{zh?'添加记忆接口':'The add-memory API'}</Source>{zh?'可从交互中提取信息。':' can extract information from interactions.'}</td><td>{zh?'如何处理一条事实的新旧版本？文档说明到期记忆可从搜索隐藏，但按标识仍可读取；分别验证到期和删除。':'How are old and new versions of a fact reconciled? The docs distinguish expiry from deletion: an expired memory may remain retrievable by ID. Test both.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/agent-memory/letta')}>Letta</a></th><td><Source href={sources.letta}>{zh?'当前 Agent SDK 记忆文档':'Current Agent SDK memory documentation'}</Source>{zh?'描述以 Git 仓库保存 Agent 记忆，并区分每轮进入上下文的 system 目录与按需读取的其他文件。':' describes git-backed agent memory, separating the system directory included each turn from other files read on demand.'}</td><td>{zh?'哪类内容可以进入长期指令？共享记忆、文件变更和运行中的读取分别如何批准与追踪？':'Which content may become persistent instructions? How are shared memory, file changes and reads during a run approved and traced?'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/agent-memory/zep')}>Zep</a></th><td><Source href="https://www.getzep.com/">{zh?'Zep 官方产品介绍':'Zep’s product overview'}</Source>{zh?'介绍托管的业务上下文与治理服务；部署、身份接入和运营能力需按所选产品核对。':' describes managed business context and governance. Check deployment, identity integration and operations against the selected product.'}</td><td>{zh?'把关系更新后，再询问现在与过去的状态。分别核对时间有效性、证据与访问范围；托管 Zep 和开源 Graphiti 的部署及权限要单独检查。':'Update a relationship, then ask about present and past states. Check validity times, evidence and access separately; verify managed Zep and open-source Graphiti deployment and permissions independently.'}</td></tr>
      <tr><th scope="row"><a href={local('/resources/agent-memory/graphiti')}>Graphiti</a></th><td><Source href={sources.zep}>{zh?'Graphiti 架构文档':'Graphiti’s architecture documentation'}</Source>{zh?'介绍通过时间上下文图保留事实与原始 Episode，结合混合检索供 Agent 召回；框架需自行配置图存储与模型。':' describes temporal facts and source episodes with hybrid retrieval for agent recall. The framework needs a configured graph backend and models.'}</td><td>{zh?'更改一条业务关系，分别询问过去和现在的状态，并检查来源。为读写的 Group 标识加入应用授权；MCP 参考服务不提供身份验证与授权。0.32.1 示例与 1.0 RC 的 API 需分开核对。':'Change a business relationship, ask about its past and present state, and inspect provenance. Authorize group identifiers in the application; the MCP reference server has no caller authentication or authorization. Check 0.32.1 examples separately from the 1.0 RC APIs.'}</td></tr>
    </tbody></table></div>

    <h3 id="memory-memsearch-practice">{zh?'杭州分享中的 memsearch：跨 Agent 复用项目经历':'memsearch in the Hangzhou talk: reuse project experience across agents'}</h3>
    <p>{zh?'演讲用一个跨时间、跨 Agent 的例子说明按需召回：周一在 Claude Code 处理超时问题，把处理方法写入 Markdown；周五换到 Codex，再从相关片段展开笔记，必要时追溯原始会话。这里有三层需要分别维护：可读记忆文件、Milvus 检索索引，以及原始会话与执行轨迹。':'The talk illustrates recall across time and agents: address a timeout in Claude Code on Monday, retain the decision in Markdown, then recall it in Codex on Friday. Start with relevant fragments, expand the note and inspect the original conversation if needed. Maintain three distinct layers: readable memory files, the Milvus retrieval index, and original conversations and execution traces.'} <a href={local('/resources/agent-memory/memsearch')}>{zh?'查看 memsearch 的接入与官方资料':'Explore memsearch integrations and official references'} →</a></p>
    <figure className="recap-slide-figure"><a href={zh?'/images/events/hangzhou-2026/recap/memsearch.webp':'/images/guides/agent-memory/memsearch-en.webp'} target="_blank" rel="noopener noreferrer"><img src={zh?'/images/events/hangzhou-2026/recap/memsearch.webp':'/images/guides/agent-memory/memsearch-en.webp'} width="1920" height="1080" loading="lazy" alt={zh?'memsearch 演讲示例：从 Markdown 片段展开上下文并回查原始会话':'English translation of Zhang Chen’s original memsearch slide with agent, time and retrieval-depth axes'}/></a><figcaption>{zh?'张晨 · Zilliz，杭州 Meetup 演讲，第 15 页（合集第 121 页）。':'Translated from the original slide by Zhang Chen · Zilliz, Hangzhou Meetup, talk slide 15 (combined deck page 121).'}</figcaption></figure>
    <p>{zh?'张晨还讨论了底层存储与检索的选型：混合检索、时效与删除、多租户范围控制，以及用于后台整理的批量检索。这些是需要逐项评估的底座能力；演讲第 18 页（合集第 124 页）明确将部分按需检索能力标为 Zilliz Cloud，不能把这些能力全部视为 memsearch 或每种 ':'Zhang Chen also discusses storage and retrieval choices: hybrid search, freshness and deletion, tenant scoping, and batch retrieval for background work. Evaluate these individually. Talk slide 18 labels some on-demand retrieval capabilities as Zilliz Cloud features; they should not all be assumed to be defaults of memsearch or every '}<Source href="https://milvus.io/docs">Milvus</Source>{zh?' 部署的默认功能。':' deployment.'}</p>

    <h3 id="memory-trace-improvement">{zh?'从执行轨迹提炼候选规则，再验证改进':'Distill candidate rules from traces, then validate improvements'}</h3>
    <p>{zh?'在 RSI（Recursive Self-Improvement）的讨论中，张晨强调回看执行轨迹、筛选失败样例、对照成功路径，再修改规则或 Skill 并验证。用于数据工作流时，可以先把它落实为一个有版本、有审核的改进循环。':'In the discussion of RSI (Recursive Self-Improvement), Zhang Chen highlights reviewing execution traces, selecting failures, comparing successful paths and validating changes to rules or Skills. In a data workflow, start with a versioned improvement loop with explicit review.'}</p>
    <dl className="bi-patterns">
      <div><dt>{zh?'记录与对照':'Record and compare'}</dt><dd>{zh?'保留问题、工具调用、输入输出、数据与定义版本。把失败关联或错误口径与成功样例对照，定位适用条件。':'Retain the question, tool calls, inputs, outputs, data and definition versions. Compare a failed join or metric interpretation with successful cases to identify when a fix applies.'}</dd></div>
      <div><dt>{zh?'生成候选，而非直接改生产':'Propose a candidate change'}</dt><dd>{zh?'把经验整理为候选检查规则、提示词或 Skill。保留证据与版本，涉及业务定义的修改交给负责人审核。':'Turn the lesson into a candidate check, prompt or Skill. Retain evidence and versions; ask the business owner to review changes to definitions.'}</dd></div>
      <div><dt>{zh?'回归评测后再采用':'Adopt after regression evaluation'}</dt><dd>{zh?'同时运行原有成功样例与新增失败样例，检查正确性、权限边界、延迟和费用。无收益或引入回归的改动不发布，并保留回退路径。':'Run previous successful cases and the new failures. Check correctness, access boundaries, latency and cost; retain a rollback path and do not publish regressions or changes without benefit.'}</dd></div>
    </dl>

    <h3 id="memory-validation">{zh?'用同一组任务验收记忆能力':'Validate memory with the same task set'}</h3>
    <ol className="bi-checks">{checks.map(([title,description])=><li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>
    <h3>{zh?'常见问题':'Common questions'}</h3><div className="faq">
      <details className="faq-item"><summary>{zh?'有向量数据库，就已经有 Agent Memory 了吗？':'Does a vector database provide complete agent memory?'}</summary><p>{zh?'向量检索可以帮助找到相关内容，但还需决定写入什么、保存多久、如何纠错以及对谁可见。选型时把检索存储与记忆生命周期分开验收。':'Vector retrieval can help find relevant content. You still need to decide what is written, how long it is retained, how it is corrected and who can see it. Evaluate retrieval storage and the memory lifecycle separately.'} <a href={local('/resources/vector-databases')}>{zh?'查看向量数据库':'Explore vector databases'} →</a></p></details>
      <details className="faq-item"><summary>{zh?'记忆与 RAG 是互相替代的方案吗？':'Are memory and RAG alternatives?'}</summary><p>{zh?'它们可以配合：RAG 从知识源或记忆中检索证据；记忆策略决定哪些交互经验与上下文跨任务保留。根据工作流分别安排写入、检索和验证。':'They can cooperate: retrieval brings evidence from knowledge sources or stored memories; a memory policy decides which interaction history and context persist across tasks. Design writing, retrieval and verification for the workflow.'}</p></details>
    </div>
    <div className="bi-next"><h3>{zh?'继续探索 Agentic Data Stack':'Keep exploring the Agentic Data Stack'}</h3><ul>
      <li><a href={local('/blog/data-agent-ontology-memory-digest-november-2026-part-1')}>{zh?'双周简报：记忆与持久上下文进展':'Biweekly digest: memory and persistent context updates'}</a></li>
      <li><a href={local('/resources/semantic-layer')}>{zh?'语义层：确认指标与业务定义':'Semantic layers: verify metrics and business definitions'}</a></li>
      <li><a href={local('/resources/catalog-service')}>{zh?'数据目录：查找资产、来源与权限上下文':'Data catalogs: find assets, provenance and access context'}</a></li>
      <li><a href={local('/blog/agentic-data-stack-evaluation-framework')}>{zh?'评估框架：连接接口、执行与治理':'Evaluation framework: connect interfaces, execution and governance'}</a></li>
    </ul></div>
    <SubscribeForm locale={locale}/>
  </div></section>;
}
