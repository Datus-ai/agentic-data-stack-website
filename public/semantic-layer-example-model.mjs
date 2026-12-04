// Original, fictional teaching data. Values are integer sample units, not money.
export const orders = [
  {order_id:'O-101',created_at:'2026-11-02',completed_at:'2026-11-03',status:'completed',region:'APAC',order_value:120},
  {order_id:'O-102',created_at:'2026-11-05',completed_at:'2026-12-01',status:'completed',region:'EMEA',order_value:80},
  {order_id:'O-103',created_at:'2026-11-08',completed_at:null,status:'cancelled',region:'APAC',order_value:60},
  {order_id:'O-104',created_at:'2026-11-20',completed_at:'2026-11-22',status:'completed',region:'AMER',order_value:200},
  {order_id:'O-105',created_at:'2026-11-24',completed_at:null,status:'pending',region:'EMEA',order_value:150},
  {order_id:'O-106',created_at:'2026-12-02',completed_at:'2026-12-03',status:'completed',region:'APAC',order_value:90},
];
export const orderItems = [
  ['I-1','O-101'],['I-2','O-101'],['I-3','O-102'],['I-4','O-103'],
  ['I-5','O-104'],['I-6','O-104'],['I-7','O-104'],['I-8','O-105'],['I-9','O-105'],['I-10','O-106'],
].map(([item_id,order_id])=>({item_id,order_id}));
export const defaults = {date:'created_at',status:'completed',region:'all'};
export function normalize(value={}) {
  return {
    date:['created_at','completed_at'].includes(value.date)?value.date:defaults.date,
    status:['completed','all'].includes(value.status)?value.status:defaults.status,
    region:['all','APAC','EMEA','AMER'].includes(value.region)?value.region:defaults.region,
  };
}
export function evaluate(value={}) {
  const filters=normalize(value);
  const matched=orders.filter(order=>{
    const date=order[filters.date];
    return date && date>='2026-11-01' && date<'2026-12-01' &&
      (filters.status==='all'||order.status===filters.status) &&
      (filters.region==='all'||order.region===filters.region);
  });
  const valueAtOrderGrain=matched.reduce((sum,order)=>sum+order.order_value,0);
  const joinedValue=matched.reduce((sum,order)=>sum+order.order_value*Math.max(1,orderItems.filter(item=>item.order_id===order.order_id).length),0);
  const where=[`o.${filters.date} >= '2026-11-01'`,`o.${filters.date} < '2026-12-01'`,
    ...(filters.status==='all'?[]:["o.status = 'completed'"]),
    ...(filters.region==='all'?[]:[`o.region = '${filters.region}'`])].join('\n  AND ');
  const select='SELECT COALESCE(SUM(o.order_value), 0) AS order_value\nFROM orders AS o';
  return {filters,matched,valueAtOrderGrain,joinedValue,overcount:joinedValue-valueAtOrderGrain,
    sql:select+'\nWHERE '+where+';',
    naiveSql:select+'\nLEFT JOIN order_items AS i ON i.order_id = o.order_id\nWHERE '+where+';',
    definition:{example_version:1,metric:'order_value',description:'Illustrative order-value sum in sample units; not a financial reporting definition.',aggregation:'sum',measure:'orders.order_value',entity_grain:'orders.order_id',time_dimension:filters.date,window:{start_inclusive:'2026-11-01',end_exclusive:'2026-12-01'},filters:{status:filters.status==='all'?null:'completed',region:filters.region==='all'?null:filters.region},relationship:{from:'orders',to:'order_items',cardinality:'one_to_many'},validation:'Aggregate the order-level measure at order grain; do not sum it after expanding item rows.'},
  };
}
export function shareUrl(base,value={}) {
  const url=new URL(base);url.search='';url.hash='';
  for(const [name,selection] of Object.entries(normalize(value)))url.searchParams.set(name,selection);
  return url.href;
}
