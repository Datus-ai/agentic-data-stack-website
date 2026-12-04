import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {orders,orderItems,defaults,evaluate,normalize,shareUrl} from '../../public/semantic-layer-example-model.mjs';

test('known examples expose time-window differences and join fanout',()=>{
  const result=evaluate();
  assert.deepEqual([result.valueAtOrderGrain,result.joinedValue,result.overcount],[400,920,520]);
  assert.deepEqual(result.matched.map(row=>row.order_id),['O-101','O-102','O-104']);
  const completed=evaluate({date:'completed_at'});
  assert.deepEqual([completed.valueAtOrderGrain,completed.joinedValue],[320,840]);
  const all=evaluate({status:'all'});
  assert.deepEqual([all.valueAtOrderGrain,all.joinedValue],[610,1280]);
  assert.equal(evaluate({date:'completed_at',region:'EMEA'}).valueAtOrderGrain,0);
});

test('every filter combination agrees with executing the displayed SQL in SQLite',()=>{
  const cases=[];
  for(const date of ['created_at','completed_at']) for(const status of ['completed','all']) for(const region of ['all','APAC','EMEA','AMER']) cases.push(evaluate({date,status,region}));
  const python=spawnSync('python3',['-c',`
import json, sqlite3, sys
data=json.load(sys.stdin)
db=sqlite3.connect(':memory:')
db.execute('CREATE TABLE orders(order_id TEXT PRIMARY KEY, created_at TEXT, completed_at TEXT, status TEXT, region TEXT, order_value INTEGER)')
db.execute('CREATE TABLE order_items(item_id TEXT PRIMARY KEY, order_id TEXT)')
db.executemany('INSERT INTO orders VALUES(:order_id,:created_at,:completed_at,:status,:region,:order_value)',data['orders'])
db.executemany('INSERT INTO order_items VALUES(:item_id,:order_id)',data['items'])
print(json.dumps([[db.execute(c['sql']).fetchone()[0],db.execute(c['naiveSql']).fetchone()[0]] for c in data['cases']]))
`],{input:JSON.stringify({orders,items:orderItems,cases}),encoding:'utf8'});
  assert.equal(python.status,0,python.stderr);
  assert.deepEqual(JSON.parse(python.stdout),cases.map(c=>[c.valueAtOrderGrain,c.joinedValue]));
});

test('share links retain only allowlisted public state, never arbitrary queries or fragments',()=>{
  assert.deepEqual(normalize({date:'private',status:'invalid',region:"x' OR 1=1"}),defaults);
  const url=new URL(shareUrl('https://agenticdatastack.org/zh/semantic-layer-example?email=private@example.com&token=secret#private',{date:'completed_at',status:'all',region:'APAC',email:'secret'}));
  assert.equal(url.hash,'');
  assert.deepEqual([...url.searchParams],[['date','completed_at'],['status','all'],['region','APAC']]);
});

test('downloadable data and default definition match the inspectable example',()=>{
  const csv=(name)=>readFileSync('public/downloads/semantic-layer-example/'+name,'utf8').trim().split(/\r?\n/).map(line=>line.split(','));
  for(const [file,rows] of [['orders.csv',orders],['order-items.csv',orderItems]]) {
    const [header,...values]=csv(file);
    assert.deepEqual(values,rows.map(row=>header.map(key=>String(row[key]??''))));
  }
  assert.deepEqual(JSON.parse(readFileSync('public/downloads/semantic-layer-example/default-definition.json','utf8')),evaluate().definition);
});

test('bilingual exported examples preserve static content, localization, entry links and module assets',()=>{
  for(const prefix of ['', 'zh/']) {
    const html=readFileSync('out/'+prefix+'semantic-layer-example.html','utf8');
    assert(html.includes('https://agenticdatastack.org/'+prefix+'semantic-layer-example'));
    assert(/hreflang="en"/i.test(html)&&/hreflang="zh-CN"/i.test(html));
    for(const value of ['400','920','520','O-101','O-106','LEFT JOIN order_items','metadata__lang','metadata__newsletter_consent','demo-js-note']) assert(html.includes(value),prefix+value);
    assert.match(html,/src="\/semantic-layer-example.mjs\?v=[a-f0-9]{12}"/);
    assert(html.includes('disabled'));
    for(const page of ['resources.html','resources/semantic-layer.html']) assert(readFileSync('out/'+prefix+page,'utf8').includes('/'+prefix+'semantic-layer-example'),prefix+page);
    assert(readFileSync('out/sitemap.xml','utf8').includes('/'+prefix+'semantic-layer-example'));
  }
  assert(!readFileSync('out/index.html','utf8').includes('src="/semantic-layer-example.mjs'));
  for(const file of ['semantic-layer-example.mjs','semantic-layer-example-model.mjs']) assert.equal(readFileSync('out/'+file,'utf8'),readFileSync('public/'+file,'utf8'));
});
