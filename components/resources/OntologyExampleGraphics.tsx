import type {Locale} from '@/lib/community';

export function OntologyRelationships({locale}: {locale: Locale}) {
  const zh = locale === 'zh';
  const arrow = `ontology-role-arrow-${locale}`;
  return <figure className="ontology-relationship-figure">
    <p className="bi-scroll-hint">{zh ? '左右滑动查看完整关系图。' : 'Swipe horizontally to inspect the full relationship graph.'}</p>
    <div className="ontology-diagram-scroll" tabIndex={0} role="region" aria-label={zh ? '订单本体关系图，可横向滚动' : 'Order ontology relationships; scroll horizontally'}>
      <svg className="ontology-relationship-svg" viewBox="0 0 1000 425" role="img" aria-labelledby={`ontology-graph-title-${locale} ontology-graph-desc-${locale}`}>
        <title id={`ontology-graph-title-${locale}`}>{zh ? '订单、客户、订单行与产品的业务关系' : 'Business relationships between order, customer, order line and product'}</title>
        <desc id={`ontology-graph-desc-${locale}`}>{zh ? '订单 O-1001 通过 paid_by 关联付款客户 C-101，通过 received_by 关联收货客户 C-202，通过 contains 关联两条订单行；每条订单行通过 for_product 关联一个产品。两个客户都是 Customer 类型，区别在于关系角色。' : 'Order O-1001 is paid_by customer C-101, received_by customer C-202 and contains two order lines. Each line is for_product a product. Both customers are instances of Customer; their relationship roles differ.'}</desc>
        <defs><marker id={arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor"/></marker></defs>
        <g className="ontology-edges" fill="none" stroke="currentColor" strokeWidth="2" markerEnd={`url(#${arrow})`}>
          <path className="ontology-edge-primary" d="M 222 169 H 282 V 66 H 365"/>
          <path className="ontology-edge-secondary" d="M 222 211 H 365"/>
          <path d="M 222 253 H 282 V 359 H 365"/>
          <path d="M 628 359 H 785"/>
        </g>
        <g className="ontology-edge-labels">
          <text x="285" y="42">paid_by</text><text x="249" y="194">received_by</text>
          <text x="286" y="295">contains · 1:N</text><text x="651" y="340">for_product</text>
        </g>
        <g className="ontology-entity ontology-order"><rect x="22" y="137" width="200" height="144" rx="5"/><text x="42" y="171" className="ontology-entity-type">Order</text><text x="42" y="203">{zh ? '订单 O-1001' : 'Order O-1001'}</text><text x="42" y="253" className="ontology-entity-note">{zh ? '分析起点' : 'Start here'}</text></g>
        <g className="ontology-entity ontology-payer"><rect x="365" y="18" width="263" height="98" rx="5"/><text x="385" y="50" className="ontology-entity-type">Customer</text><text x="385" y="82">C-101 · {zh ? '付款方' : 'Payer'}</text></g>
        <g className="ontology-entity ontology-receiver"><rect x="365" y="161" width="263" height="98" rx="5"/><text x="385" y="193" className="ontology-entity-type">Customer</text><text x="385" y="225">C-202 · {zh ? '收货方' : 'Receiver'}</text></g>
        <g className="ontology-entity"><rect x="365" y="310" width="263" height="98" rx="5"/><text x="385" y="342" className="ontology-entity-type">OrderLine</text><text x="385" y="374">L-01 / L-02 · {zh ? '两条明细' : 'Two lines'}</text></g>
        <g className="ontology-entity"><rect x="785" y="310" width="193" height="98" rx="5"/><text x="805" y="342" className="ontology-entity-type">Product</text><text x="805" y="374">P-01 / P-02</text></g>
        <text x="666" y="65" className="ontology-graph-callout">{zh ? '相同概念类型' : 'Same concept type'}</text>
        <text x="666" y="93" className="ontology-entity-note">{zh ? '不同实体与关系角色' : 'Different entities and roles'}</text>
      </svg>
    </div>
    <figcaption>{zh ? '虚构示例：沿 paid_by 找到付款方，沿 received_by 找到收货方。Customer 类型相同，所指实体不同；contains 会展开订单行，计算时仍需维护订单粒度。' : 'Fictional example: paid_by selects the payer; received_by selects the receiver. The Customer type is shared, but the entities differ. The contains relationship expands order lines, so calculations still need the intended order grain.'}</figcaption>
  </figure>;
}

export function OntologyStepGraphic({step, locale}: {step: number; locale: Locale}) {
  const zh = locale === 'zh';
  return <svg className="ontology-step-graphic" viewBox="0 0 240 100" aria-hidden="true" focusable="false">
    {step === 0 && <>
      <path d="M64 49H102V24H143M102 49V77H143" className="ontology-mini-link"/>
      <rect x="8" y="31" width="58" height="37"/><rect x="143" y="6" width="87" height="36" className="ontology-mini-active"/><rect x="143" y="59" width="87" height="36"/>
      <text x="37" y="54">Order</text><text x="186" y="29">{zh ? '付款方' : 'Payer'}</text><text x="186" y="82">{zh ? '收货方' : 'Receiver'}</text>
    </>}
    {step === 1 && <>
      <path d="M100 28H133M100 76H133" className="ontology-mini-link"/>
      <rect x="6" y="10" width="94" height="36" className="ontology-mini-active"/><rect x="133" y="10" width="103" height="36"/>
      <rect x="6" y="58" width="94" height="36" className="ontology-mini-active"/><rect x="133" y="58" width="103" height="36"/>
      <text x="53" y="33">paid_by</text><text x="184" y="33">payer_id</text><text x="53" y="81">Customer.id</text><text x="184" y="81">customer_id</text>
    </>}
    {step === 2 && <>
      <rect x="9" y="9" width="78" height="34"/><rect x="9" y="57" width="78" height="34"/>
      <path d="M87 26H112V50H143M87 74H112V50" className="ontology-mini-link"/>
      <rect x="143" y="31" width="87" height="38" className="ontology-mini-active"/>
      <text x="48" y="31">L-01</text><text x="48" y="79">L-02</text><text x="186" y="54">{zh ? '订单粒度' : 'Order grain'}</text>
    </>}
    {step === 3 && <>
      <rect x="19" y="8" width="201" height="84" className="ontology-mini-active"/>
      <path d="M33 30L38 35L47 24M33 53L38 58L47 47M33 76L38 81L47 70" className="ontology-mini-link"/>
      <text x="128" y="35">{zh ? '获准身份 · 查询' : 'Identity · Query'}</text><text x="128" y="58">{zh ? '定义 · 映射' : 'Definition · Mapping'}</text><text x="128" y="81">{zh ? '结果 · 执行证据' : 'Result · Evidence'}</text>
    </>}
  </svg>;
}
