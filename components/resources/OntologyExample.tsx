import {Shell} from '@/components/community/Pages';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath, pageMetadata, type Locale} from '@/lib/community';
import data from '@/public/ontology-example-data.json';
import {formatRequest} from '@/public/ontology-example.mjs';

export function ontologyExampleMetadata(locale: Locale) {
  return pageMetadata(
    {en:'Interactive Ontology Example: Lakeshore Retail Business Relationships', zh:'本体交互示例：用 Lakeshore 理解业务关系、映射与查询'},
    {en:'Explore ontology subtypes, shipment roles and multi-hop relationships with Lakeshore Retail sample data. Inspect mappings, DOSI-generated SQL and reproducible results.', zh:'用 Lakeshore Retail 虚构零售样例交互理解本体：切换低库存子类型、货运起终点与温度追踪，查看关系图、字段映射、DOSI 生成的 SQL 和实际查询结果。'},
    '/ontology-example', locale,
  );
}

export default function OntologyExample({locale}: {locale: Locale}) {
  const zh = locale === 'zh';
  const view = data.views['stock-low'];
  const snapshot = view.snapshots.all;
  const rows: Record<string, string|number|boolean|null>[] = snapshot.rows;
  return <Shell locale={locale}>
    <section className="page-hero site-width ontology-example-hero"><a className="text-link" href={localPath('/resources/ontology#ontology-example',locale)}>{zh?'本体选型指南':'Ontology selection guide'} ←</a><h1>{zh?'沿着业务关系，找到具体证据。':'Follow business relationships to the evidence.'}</h1><p className="hero-copy">{zh?'用 Lakeshore Retail 的库存、货运与温度数据，观察概念、关系角色和数据映射如何改变一次查询。':'Explore how concepts, relationship roles and data mappings shape a query using Lakeshore Retail inventory, shipments and temperature readings.'}</p><p className="fine-print">{zh?'虚构零售样例 · 无需注册。浏览器切换已由 DOSI 在本地 DuckDB 上执行并保存的结果，不连接你的数据库，也不调用大模型。':'Fictional retail sample · No signup required. The browser switches between saved results executed by DOSI on local DuckDB; it does not connect to your database or call a language model.'}</p></section>
    <section className="site-section"><div className="site-width ontology-explorer" id="ontology-explorer" data-locale={locale}>
      <form className="ontology-example-controls" aria-label={zh?'选择本体示例':'Choose an ontology example'}>
        <label>{zh?'探索的问题':'Explore a question'}<select name="view" defaultValue="stock-low" disabled>{['stock','shipment','reading'].map(group=><optgroup key={group} label={data.views[group==='stock'?'stock-low':group==='shipment'?'shipment-destination':'reading-above'].group[locale]}>{Object.entries(data.views).filter(([key])=>key.startsWith(group)).map(([key,item])=><option key={key} value={key}>{item.title[locale]}</option>)}</optgroup>)}</select></label>
        <label>{zh?'门店或配送中心':'Store or distribution center'}<select name="location" defaultValue="all" disabled><option value="all">{zh?'全部地点':'All locations'}</option>{data.locations.map(place=><option key={place.location_id} value={place.location_id}>{place.name}</option>)}</select></label>
        <button className="button button-outline ontology-reset" type="reset" disabled>{zh?'重置':'Reset'}</button>
      </form>
      <div className="section-heading"><p className="ontology-phase">01 / {zh?'业务关系':'BUSINESS RELATIONSHIPS'}</p><h2 className="ontology-current-title">{view.title[locale]}</h2><p className="ontology-current-description">{view.description[locale]}</p></div>
      <figure className="ontology-live-figure"><div className="ontology-diagram-scroll" role="region" tabIndex={0} aria-label={zh?'当前本体关系图，可横向滚动':'Current ontology relationships; scroll horizontally'}>
        <svg className="ontology-live-graph" viewBox="0 0 1000 300" role="img" aria-labelledby="ontology-live-title ontology-live-desc">
          <title id="ontology-live-title">{view.path}</title><desc id="ontology-live-desc">{view.description[locale]}</desc>
          <defs><marker id="ontology-live-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="currentColor"/></marker></defs>
          <g className="ontology-live-edge edge-1 is-active"><path d="M320 150H470V65H680"/><text x="490" y="46" className="ontology-graph-role1">stocked_at</text></g>
          <g className="ontology-live-edge edge-2 is-active"><path d="M320 150H470V235H680"/><text x="490" y="216" className="ontology-graph-role2">for_product</text></g>
          <g className="ontology-live-root"><rect x="20" y="100" width="300" height="100"/><text x="40" y="140" className="ontology-graph-root">{view.graph.root}</text><text x="40" y="172" className="ontology-graph-note">{view.graph.note}</text></g>
          <g className="ontology-live-target1"><rect x="680" y="25" width="290" height="80"/><text x="700" y="74" className="ontology-graph-first">Store</text></g>
          <g className="ontology-live-target2"><rect x="680" y="195" width="290" height="80"/><text x="700" y="244" className="ontology-graph-second">Product</text></g>
        </svg>
      </div><figcaption><code className="ontology-current-path">{view.path}</code></figcaption></figure>
      <div className="ontology-evidence-columns"><section><p className="ontology-phase">02 / {zh?'概念到数据':'CONCEPTS TO DATA'}</p><h3>{zh?'检查字段映射':'Inspect the mappings'}</h3><dl className="ontology-current-mappings">{view.mappings.map(([concept,field])=><div key={concept}><dt><code>{concept}</code></dt><dd><code>{field}</code></dd></div>)}</dl></section><section><p className="ontology-phase">03 / {zh?'规则与粒度':'RULES & GRAIN'}</p><h3>{zh?'明确选择了什么':'Know what is selected'}</h3><pre className="code-block ontology-current-rule">{view.rule}</pre><p className="ontology-current-grain">{view.grain[locale]}</p></section></div>
      <section className="ontology-results"><p className="ontology-phase">04 / {zh?'结果与证据':'RESULTS & EVIDENCE'}</p><h3>{zh?'核对实际记录':'Inspect the actual records'}</h3><p className="ontology-result-status" role="status" aria-live="polite">{zh?`共 ${rows.length} 条记录`:`${rows.length} records`}</p><div className="demo-table-wrap"><table className="demo-table ontology-result-table"><caption className="ontology-table-caption">{view.title[locale]}</caption><thead><tr>{view.headers[locale].map(header=><th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row,index)=><tr key={index}>{snapshot.columns.map(column=><td key={column}>{String(row[column]??'—')}</td>)}</tr>)}</tbody></table></div><p className="ontology-empty" hidden>{zh?'当前概念和地点没有匹配记录。试试切换地点，或比较同一货运的起点与目的地。':'No records match this concept and location. Try another location or compare the origin and destination roles for the same shipment.'}</p><div className="button-row ontology-pagination"><button type="button" className="button button-outline ontology-prev" disabled>{zh?'上一页':'Previous'}</button><span className="ontology-page-label">1 / 1</span><button type="button" className="button button-outline ontology-next" disabled>{zh?'下一页':'Next'}</button></div>
      <details className="resource-help ontology-query-details"><summary>{zh?'查看对应的查询与 SQL':'Inspect the matching request and SQL'}</summary><p>{zh?'下面的查询由 DOSI 根据此概念、角色和地点生成并执行，结果来自保存的样例快照。浏览器没有重新执行 SQL。命令可在源 demo 目录运行。':'DOSI generated and executed the query for this concept, role and location. The saved snapshot supplies the results; SQL is not re-executed in the browser. Run the command from the source demo directory.'}</p><pre className="code-block"><code className="ontology-current-request">{formatRequest(snapshot.request)}</code></pre><pre className="code-block"><code className="ontology-current-sql">{snapshot.sql}</code></pre></details>
      <div className="button-row"><button type="button" className="button button-outline ontology-copy" disabled>{zh?'复制当前示例链接':'Copy this example link'}</button></div><p className="ontology-copy-status fine-print" role="status"></p><input className="ontology-copy-fallback" type="url" readOnly aria-label={zh?'可复制的示例链接':'Example link to copy'} hidden/>
      <p className="ontology-js-note fine-print">{zh?'当前显示默认的低库存示例。启用 JavaScript 后可切换概念、关系与地点。':'The default low-stock example is shown. Enable JavaScript to change concepts, roles and locations.'}</p></section>
    </div></section>
    <section className="site-section"><div className="site-width"><h2>{zh?'这些证据能说明什么？':'What can this evidence establish?'}</h2><ul className="ontology-evidence-notes"><li>{zh?'低库存子类型与库存指标是不同的查询入口。样例的 3 条低库存记录与 DOSI 的计数指标核对一致，总缺口为 35 件。':'The inventory subtype and inventory metrics are separate query entry points. The sample’s three low-stock records reconcile with DOSI’s count metric and a 35-unit total shortfall.'}</li><li>{zh?'起点和目的地都是地点，但角色不同。这里分别查询，保留每个角色使用的外键与实际 SQL。':'Origin and destination are both locations with different roles. Separate queries retain each role’s foreign key and actual SQL.'}</li><li>{zh?'温度读数可追踪到冷柜和门店；这个模型没有产品到冷柜的分配关系，不能据此断言某件产品损失，也不能把同一门店出现的信号当成因果关系。':'A temperature reading can be traced to its unit and store. This model has no product-to-unit assignment, so these records cannot establish product loss or a causal connection between signals at the same store.'}</li></ul>
      <p className="fine-print">{zh?'温度示例的固定观察窗口为 2026-08-28 18:00–20:00，不含结束时刻；源时间值未标注时区。':'The temperature examples use the fixed window 2026-08-28 18:00–20:00, end exclusive. Source timestamps have no timezone annotation.'}</p>
      <details className="resource-help"><summary>{zh?'样例来源与复现说明':'Sample source and reproducibility'}</summary><p>{zh?'本页基于本地 Lakeshore Retail demo 的本体、映射、语义模型和虚构 DuckDB 样例生成，由 ':'This page uses the local Lakeshore Retail demo’s ontology, mappings, semantic model and fictional DuckDB sample, executed with '}{data.engine}{zh?' 执行。每个可选状态都有独立的生成查询与结果。':'. Each selectable state has its own generated request and results.'}</p><p><a href="https://github.com/Datus-ai/lakeshore-retail-dosi-demo/tree/1a14a5c853220892a137f89c444bed7005c2a639">Lakeshore Retail demo</a>{' · '}<a href={localPath('/resources/semantic-layer/dosi',locale)}>{zh?'DOSI 工具介绍':'DOSI tool profile'}</a>{' · '}<a href="/ontology-example-attribution/SOURCE_LICENSE.txt">Microsoft sample license</a>{' · '}<a href="/ontology-example-attribution/LICENSE">Demo code license</a></p></details>
      <div className="button-row"><a className="text-link" href={localPath('/resources/ontology',locale)}>{zh?'回到本体工具与选型指南':'Back to ontology tools and selection guide'} →</a><a className="text-link" href={localPath('/semantic-layer-example',locale)}>{zh?'对照语义层交互示例':'Compare the semantic layer example'} →</a></div><SubscribeForm locale={locale}/>
    </div></section>
    <script type="module" src="/ontology-example.mjs" defer/>
  </Shell>;
}
