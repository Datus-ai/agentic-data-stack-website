import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, type Locale} from '@/lib/community';
import {OntologyRelationships, OntologyStepGraphic} from './OntologyExampleGraphics';

export const ontologyGuideMeta = {
  en: {
    title: 'Ontology vs Semantic Layer for Data Agents: A Selection Guide',
    description: 'Compare business ontologies, analytical semantic layers and knowledge graphs for data agents. Test entity identity, relationship roles, mappings, validation and access.',
    heading: 'Ontology for Data Agents',
    lead: 'A business ontology makes concepts such as Customer, Order and Product, and the relationships between them, explicit. For a data agent, the practical question is how those definitions connect to identifiable data and controlled execution.',
  },
  zh: {
    title: 'Data Agent 本体选型指南：与语义层、知识图谱的区别',
    description: '区分 Data Agent 的业务本体、指标语义层与知识图谱，用统一任务验证实体标识、关系角色、数据映射、约束校验和访问权限，并了解工具的功能成熟度。',
    heading: '面向 Data Agent 的本体 Ontology',
    lead: '业务本体明确客户、订单、产品等概念，以及概念之间的关系。对于 Data Agent，关键是这些定义如何连接到身份明确的数据，并通过受控路径执行。',
  },
};

export function OntologyGuideJump({locale}: {locale: Locale}) {
  const zh = locale === 'zh';
  return <nav className="bi-guide-jump" aria-label={zh ? '本体指南导航' : 'Ontology guide navigation'}>
    <a className="text-link" href="#ontology-guide-title">{zh ? '本体与语义层有什么区别' : 'Ontology vs semantic layer'} ↓</a>
    <a className="text-link" href="#ontology-example">{zh ? '查看业务关系示例' : 'Follow a business example'} ↓</a>
    <a className="text-link" href="#ontology-acceptance">{zh ? '查看选型检查表' : 'Use the selection checklist'} ↓</a>
  </nav>;
}

export default function OntologyGuide({locale}: {locale: Locale}) {
  const zh = locale === 'zh';
  const local = (path: string) => localPath(path, locale);
  const rows = zh ? [
    ['术语与分类体系', '维护概念名称、同义词和上下位关系，帮助对齐业务语言。', '术语说明如何关联到实体、字段与查询？不要仅凭名称相似就认定是同一个客户。'],
    ['业务本体', '明确概念、关系角色和适用的逻辑；不同实现支持的规则与推理范围不同。', '能否区分付款客户和收货客户，并把所选关系映射到具体数据？'],
    ['指标语义层', '维护指标、维度、粒度、时间与关联规则，供分析请求复用。', '能否按照确认的订单粒度、时间口径和过滤条件计算，而不重复计数？'],
    ['知识图谱', '用实体与关系组织具体事实，可结合本体约束其含义。', '事实来自哪个系统、何时有效、是否与当前定义一致？图存储本身不证明支持逻辑推理。'],
  ] : [
    ['Vocabulary and taxonomy', 'Maintain names, synonyms and broader/narrower concepts to align business language.', 'How do terms connect to entities, fields and queries? Similar names alone do not establish customer identity.'],
    ['Business ontology', 'Specify concepts, relationship roles and applicable logic. Implementations differ in their rules and reasoning support.', 'Can it distinguish the paying customer from the receiving customer and map the selected relationship to actual data?'],
    ['Analytical semantic layer', 'Maintain metrics, dimensions, grain, time and join rules for reusable analytical requests.', 'Can it apply the agreed order grain, time rule and filters without double counting?'],
    ['Knowledge graph', 'Organize particular facts as entities and relationships, potentially using an ontology to define their meaning.', 'Where did each fact come from, when is it valid and does it fit the current definitions? Graph storage alone does not establish logical reasoning.'],
  ];
  const checks = zh ? [
    ['实体标识与关系角色', '准备同名但标识不同的客户，以及付款方与收货方不同的订单。要求返回所选实体标识、关系角色和选择理由；歧义未解决时先澄清。'],
    ['定义到数据的映射', '检查概念、关系与源字段之间的映射，保留模型或映射版本。删除一个关键字段，确认系统报告映射失效，而不是悄悄改走另一张表。'],
    ['规则、推理与数据校验', '分别提供应当成立的关系、违反约束的记录和未知信息。确认规则由谁执行、支持什么语义，以及返回的是推导结果、校验失败还是信息不足。'],
    ['计算口径与结果', '用人工核对过的小数据集验证总计和分组结果，覆盖多币种、退款、时间边界与一对多关联。业务关系正确仍不等于指标计算正确。'],
    ['读取与操作权限', '用两个权限不同的身份测试定义可见性、底层读取与写入操作。明确哪个组件拒绝请求；本体中的关系不会自动授予数据或业务操作权限。'],
    ['变更、成熟度与证据', '变更一个业务定义后重跑相同测试。保存定义版本、源数据时间、调用身份和执行结果；分别确认目标功能的 GA、预览或开发状态，以及实际可用的部署范围。'],
  ] : [
    ['Entity identity and relationship roles', 'Include customers with identical names but different IDs, and orders with different paying and receiving customers. Require selected IDs, relationship roles and a reason; clarify unresolved ambiguity.'],
    ['Mappings to source data', 'Inspect mappings from concepts and relationships to source fields, retaining model or mapping revisions. Remove a required field and check that the system reports an invalid mapping rather than silently choosing another table.'],
    ['Rules, reasoning and validation', 'Provide a relationship that should hold, a record that violates a constraint and missing information. Check which component executes each rule, its semantics, and whether the output is an inference, a validation failure or an unknown.'],
    ['Calculation rules and results', 'Check totals and groups against a small, independently verified dataset. Include currencies, refunds, time boundaries and one-to-many joins. Correct business relationships do not establish correct metric calculations.'],
    ['Read and action permissions', 'Use two differently authorized identities to test definition visibility, data reads and writes. Identify the enforcing component; a relationship in the ontology does not grant data access or permission to perform an action.'],
    ['Changes, maturity and evidence', 'Change a business definition and rerun the same tests. Retain definition revisions, source-data times, caller identity and execution results. Verify the specific feature’s GA, preview or development status and the deployment where it is actually accessible.'],
  ];

  return <section className="ontology-agent-guide site-section" aria-labelledby="ontology-guide-title"><div className="site-width">
    <div className="section-heading"><p className="eyebrow">BUSINESS CONCEPTS &amp; RELATIONSHIPS</p><h2 id="ontology-guide-title">{zh ? '本体、语义层与知识图谱：分别解决什么问题？' : 'Ontology, semantic layer and knowledge graph: which job do you need?'}</h2><p>{zh ? '这些能力可以组合，也可能在一个产品中重叠。先定义 Agent 需要完成的业务任务，再验证概念、数据与执行之间的连接。下面的示例和检查表是本站的选型建议。' : 'These capabilities can work together and may overlap in one product. Start with the agent’s business task, then verify the connection between concepts, data and execution. The example and checklist below are our evaluation guidance.'}</p></div>
    <p className="bi-scroll-hint">{zh ? '在表格内左右滑动，查看全部对比列。' : 'Swipe within the table to see all comparison columns.'}</p>
    <div className="bi-table-wrap" tabIndex={0} role="region" aria-label={zh ? '本体与语义层职责对照，可横向滚动' : 'Ontology and semantic layer responsibilities; scroll horizontally'}><table className="bi-comparison"><caption>{zh ? '按需要交付的结果区分职责，而非按产品名称划分。' : 'Compare the required outputs, rather than product names.'}</caption><thead><tr>{(zh ? ['能力', '承担的工作', '用一个请求验证'] : ['Capability', 'Job to perform', 'Question to test']).map(title => <th key={title} scope="col">{title}</th>)}</tr></thead><tbody>{rows.map(([title, role, test]) => <tr key={title}><th scope="row">{title}</th><td>{role}</td><td>{test}</td></tr>)}</tbody></table></div>

    <p>{zh ? '标准体系提供了更具体的含义：' : 'Standards give these terms more specific meanings: '}<a href="https://www.w3.org/TR/skos-primer/">SKOS</a>{zh ? '描述受控词表和概念体系；' : 'models controlled vocabularies and concept schemes; '}<a href="https://www.w3.org/TR/owl2-overview/">OWL 2</a>{zh ? '为类、属性、个体与逻辑提供形式化语义。商业产品使用“本体”一词，并不自动意味着支持 RDF、OWL 或相同的推理规则，需要核对其模型与接口。' : 'provides formal semantics for classes, properties, individuals and logic. A commercial product’s use of “ontology” does not establish RDF, OWL or equivalent reasoning support; inspect its model and interfaces.'}</p>
    <p>{zh ? '指标计算则可以由专门的语义服务承担，例如 ' : 'Metric calculations can be handled by a dedicated semantic service. For example, the '}<a href="https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl">dbt Semantic Layer</a>{zh ? '集中维护指标定义并处理数据关联。业务概念模型与指标模型可以通过明确映射配合使用。' : 'centralizes metric definitions and handles data joins. A business-concept model and a metric model can work together through explicit mappings.'} <a href={local('/resources/semantic-layer')}>{zh ? '阅读语义层指南' : 'Read the semantic layer guide'} →</a></p>

    <h3 id="ontology-example">{zh ? '示例：按付款客户查看已完成订单的净收入' : 'Example: net revenue from completed orders, by paying customer'}</h3>
    <p>{zh ? '这是虚构的建模任务。假设一笔订单由一个客户付款、另一个客户收货，而且包含多条订单行。一次分析需要同时回答下面四个问题。' : 'This is a fictional modeling task. An order is paid by one customer, received by another and contains several order lines. The analysis needs four connected decisions.'}</p>
    <OntologyRelationships locale={locale}/>
    <ol className="semantic-request-flow ontology-illustrated-flow" aria-label={zh ? '业务概念到分析执行的示例流程' : 'Illustrative flow from business concepts to analytical execution'}>{(zh ? [
      ['选择业务关系', '明确使用 Order → paid_by → Customer，避免把收货方当成付款方。'],
      ['映射实际数据', '确认客户标识和付款关系对应的源字段，以及订单与订单行的关联。'],
      ['应用计算定义', '明确净收入、完成状态、退款、币种、时间与汇总粒度，避免订单行重复放大金额。'],
      ['执行并保留证据', '通过获准身份查询，返回采用的定义、映射、过滤条件与实际结果。'],
    ] : [
      ['Select the relationship', 'Use Order → paid_by → Customer, keeping the receiver distinct from the payer.'],
      ['Map to actual data', 'Resolve customer IDs and the payer relationship to source fields, including order-to-line joins.'],
      ['Apply calculation rules', 'Define net revenue, completion, refunds, currency, time and aggregation grain; avoid line-item fan-out.'],
      ['Execute with evidence', 'Query with an authorized identity and return definitions, mappings, filters and actual results.'],
    ]).map(([title, description], index) => <li key={title}><OntologyStepGraphic step={index} locale={locale}/><strong>{title}</strong><span>{description}</span></li>)}</ol>
    <p><a className="text-link" href={local('/ontology-example')}>{zh ? '打开 Lakeshore 本体交互示例：切换概念与关系，检查映射和结果' : 'Open the Lakeshore ontology example: switch concepts and roles, then inspect mappings and results'} →</a></p>
    <p>{zh ? '将这些步骤落实到一个或多个组件。选型时要求候选方案展示实际采用的关系与计算规则，而不是只展示一张概念图。' : 'Implement these steps in one or several components. Ask each candidate to expose the relationships and calculation rules actually used, alongside its concept diagram.'} <a href={local('/semantic-layer-example')}>{zh ? '用交互示例检查关联与重复计数' : 'Inspect joins and double counting in the interactive example'} →</a></p>

    <h3>{zh ? '推理与约束校验需要分别验证' : 'Test reasoning and constraint validation separately'}</h3>
    <p>{zh ? '推理依据选定的逻辑推出结论；数据校验检查具体数据是否满足约定条件。例如 ' : 'Reasoning derives conclusions under a chosen logic; validation checks whether particular data meets specified conditions. For example, '}<a href="https://www.w3.org/TR/shacl/">SHACL</a>{zh ? '用 shapes 校验 RDF 图。不要把“推理没有报告矛盾”当成“必填字段齐全且数据正确”；也不要把声明了一项规则当成执行引擎已经强制实施。' : 'uses shapes to validate RDF graphs. An absence of reported logical inconsistency does not establish that required fields are present or data is correct. Declaring a rule also does not establish that an execution engine enforces it.'}</p>

    <h3 id="ontology-acceptance">{zh ? '用同一组任务验收候选工具' : 'Evaluate candidates with the same tasks'}</h3>
    <ol className="bi-checks">{checks.map(([title, description]) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}</ol>
    <p>{zh ? '上方目录保留各工具的功能成熟度标注。这里的 Released 或 Experimental 不等于 GA；整体产品已发布，也不表示它的本体功能已普遍可用。进入工具页查看对应证据，再确认你能使用的版本与权限。' : 'The directory above retains each tool’s feature-specific maturity label. Released or Experimental does not mean GA, and a released product does not establish general availability of its ontology feature. Follow the profile’s sources and verify your accessible release and permissions.'}</p>

    <h3>{zh ? '常见问题' : 'Common questions'}</h3><div className="faq">
      <details className="faq-item"><summary>{zh ? '有本体就不需要指标语义层了吗？' : 'Does an ontology replace an analytical semantic layer?'}</summary><p>{zh ? '取决于实现。明确客户与订单的关系，并未完整定义净收入的计算、时间口径与汇总粒度。检查这些职责由本体产品、独立语义层还是其他代码承担，并用已知结果验证。' : 'That depends on the implementation. Defining customer–order relationships does not fully specify net revenue, time rules or aggregation grain. Identify whether those jobs belong to the ontology product, a separate semantic layer or other code, then test known results.'}</p></details>
      <details className="faq-item"><summary>{zh ? '所有图数据库都属于本体工具吗？' : 'Is every graph database an ontology tool?'}</summary><p>{zh ? '需要检查具体能力。节点与边可以存储业务事实，但不能单凭图存储推断其支持领域模型、语义映射、OWL 推理或约束校验。核对专用功能、扩展或集成及其实际状态。' : 'Inspect the specific capability. Nodes and edges can store business facts; storage alone does not establish domain modeling, semantic mappings, OWL reasoning or constraint validation. Check the dedicated feature, extension or integration and its actual status.'}</p></details>
    </div>
    <div className="bi-next"><h3>{zh ? '把业务定义连接到完整的数据栈' : 'Connect business definitions to the wider stack'}</h3><ul>
      <li><a href={local('/resources/catalog-service')}>{zh ? '数据目录：找到资产、来源与负责人' : 'Data catalogs: find assets, sources and owners'}</a></li>
      <li><a href={local('/resources/semantic-layer')}>{zh ? '语义层：核对指标、时间与粒度' : 'Semantic layers: check metrics, time and grain'}</a></li>
      <li><a href={local('/resources/graph-database')}>{zh ? '图数据库：检查事实存储与查询能力' : 'Graph databases: inspect fact storage and query capabilities'}</a></li>
      <li><a href={local('/newsletter')}>{zh ? '预览双周简报中的本体与业务上下文进展' : 'Preview ontology and business-context developments in the biweekly digest'}</a></li>
    </ul></div>
    <SubscribeForm locale={locale}/>
  </div></section>;
}
