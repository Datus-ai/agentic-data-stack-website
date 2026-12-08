import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolveState,getSelection,formatRequest,PAGE_SIZE} from '../../public/ontology-example.mjs';
const data=JSON.parse(readFileSync('public/ontology-example-data.json','utf8'));
const copy=JSON.parse(readFileSync('content/ontology-example-views.json','utf8'));
const canonical=rows=>rows.map(row=>JSON.stringify(row)).sort();

test('all 60 selectable states use complete, matching DOSI-filtered snapshots',()=>{
  let count=0;
  for(const [key,view] of Object.entries(data.views)) {
    for(const [field,value] of Object.entries(copy[key])) assert.deepEqual(view[field],value);
    const all=view.snapshots.all;
    assert(all.rows.length<10000);
    assert.equal(all.columns.length,view.fields.length);
    for(const [location,snapshot] of Object.entries(view.snapshots)) {
      const expected=location==='all'?all.rows:all.rows.filter(row=>row[all.columns[key.startsWith('stock')?0:1]]===location);
      assert.deepEqual(canonical(snapshot.rows),canonical(expected),`${key}/${location}`);
      assert(snapshot.sql.startsWith('SELECT '));
      assert(!snapshot.request.includes('--db'));
      const state=resolveState(data,`?view=${key}&location=${location}`);
      assert.deepEqual(state,{view:key,location});
      const selection=getSelection(data,state,9999);
      assert(selection.rows.length<=PAGE_SIZE);
      assert.equal(selection.snapshot,snapshot);
      assert.equal(selection.page,selection.pages-1);
      assert.equal(selection.columns.length,view.headers.en.length);
      assert.equal(view.headers.en.length,view.headers.zh.length);
      count++;
    }
  }
  assert.equal(count,60);
});

test('subtype, role and multi-hop examples retain their actual semantics and sample boundaries',()=>{
  const stock=data.views['stock-low'].snapshots.all.rows;
  assert.equal(stock.length,3);
  assert(stock.every(row=>row.on_hand_quantity<row.safety_stock_quantity));
  assert.equal(stock.reduce((sum,row)=>sum+row.safety_stock_quantity-row.on_hand_quantity,0),35);
  assert.equal(data.reconciliation.rows[0].below_safety_stock_positions,stock.length);
  assert.equal(data.reconciliation.rows[0].inventory_shortfall_units,35);
  const origin=data.views['shipment-origin'],destination=data.views['shipment-destination'];
  assert(origin.snapshots.all.sql.includes('shipments.from_location_id ='));
  assert(destination.snapshots.all.sql.includes('shipments.to_store_id ='));
  assert.equal(origin.snapshots['S-SEA-01'].rows.length,0);
  assert(destination.snapshots['S-SEA-01'].rows.length>0);
  assert.deepEqual(origin.snapshots.all.rows.map(row=>row.shipment_id),destination.snapshots.all.rows.map(row=>row.shipment_id));
  const readings=data.views['reading-all'].snapshots.all.rows;
  assert(readings.length>PAGE_SIZE);
  assert(readings.every(row=>row.timestamp>='2026-08-28 18:00:00'&&row.timestamp<'2026-08-28 20:00:00'));
  assert(data.views['reading-above'].snapshots.all.rows.every(row=>row.temperature_c>row.telemetry_to_units__maximum_safe_temp_c));
  assert(data.views['reading-all'].snapshots.all.sql.includes('refrigeration_units.store_id ='));
});

test('unknown URL input falls back to fixed states without accepting SQL, HTML or property names',()=>{
  for(const search of ['?view=__proto__&location=constructor','?view=<script>&location=DROP+TABLE','?view=shipment-origin&location=unknown']) {
    const state=resolveState(data,search);
    assert(Object.hasOwn(data.views,state.view));
    assert(Object.hasOwn(data.views[state.view].snapshots,state.location));
  }
  assert.deepEqual(resolveState(data,''),{view:'stock-low',location:'all'});
  const command=formatRequest(data.views['shipment-origin'].snapshots['S-SEA-01'].request);
  assert(command.includes('--where '));
  assert(command.includes('--model dosi --db warehouse/lakeshore_retail.duckdb --execute --format json'));
  assert(command.includes("'\"'\"'"));
});

test('both final pages retain default evidence without JavaScript, localized metadata, links and safe signup',()=>{
  const sitemap=readFileSync('out/sitemap.xml','utf8');
  for(const prefix of ['', 'zh/']) {
    const html=readFileSync(`out/${prefix}ontology-example.html`,'utf8');
    assert.equal((html.match(/<h1\b/g)||[]).length,1);
    assert(html.includes('BelowSafetyStockPosition'));
    assert(html.includes('Seattle Market'));
    assert(html.includes('Vanilla Bean Ice Cream'));
    assert(html.includes('class="ontology-current-sql"'));
    assert.equal((html.match(/class="ontology-phase"/g)||[]).length,4);
    assert(html.includes('ontology-example.mjs?v='));
    assert.equal((html.match(/<script[^>]+src="\/ontology-example\.mjs/g)||[]).length,1);
    const controls=html.match(/<form[^>]+class="ontology-example-controls"[\s\S]*?<\/form>/)[0];
    assert(!controls.includes('buttondown')&&!controls.includes('data-subscribe')&&!controls.includes('newsletter_consent'));
    assert(html.includes(prefix?'源时间值未标注时区':'Source timestamps have no timezone annotation'));
    assert(html.includes(prefix?'不能据此断言某件产品损失':'cannot establish product loss'));
    assert(html.includes(`rel="canonical" href="https://agenticdatastack.org/${prefix}ontology-example"`));
    assert(html.includes(`name="metadata__lang" value="${prefix?'chinese':'english'}"`));
    assert(html.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(sitemap.includes(`<loc>https://agenticdatastack.org/${prefix}ontology-example</loc>`));
    const category=readFileSync(`out/${prefix}resources/ontology.html`,'utf8');
    assert(category.includes(`href="/${prefix}ontology-example"`));
    const hub=readFileSync(`out/${prefix}resources.html`,'utf8');
    assert(hub.includes(`href="/${prefix}ontology-example"`));
  }
  assert(readFileSync('out/ontology-example-attribution/SOURCE_LICENSE.txt','utf8').includes('Microsoft Corporation'));
  assert(readFileSync('out/ontology-example-attribution/LICENSE','utf8').includes('Apache License'));
  const browser=readFileSync('public/ontology-example.mjs','utf8');
  assert(!browser.includes('eval(')&&!browser.includes('innerHTML'));
  assert(!JSON.stringify(data).includes('/Users/'));
});
