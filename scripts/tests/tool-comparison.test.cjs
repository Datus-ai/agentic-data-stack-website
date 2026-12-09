const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {categories}=require('../lib/load-typescript.cjs')(process.cwd())(require('node:path').resolve('lib/categories.ts'));
const projectCount=categories.reduce((sum,category)=>sum+category.components.length,0);
const {normalizeSelection,comparisonUrl}=require('../../public/tool-comparison.js');

test('shared shortlists accept only existing tools, remove duplicates and stop at three',()=>{
 const known=new Set(['cube','dosi','mem0','letta']);
 assert.deepEqual(normalizeSelection('cube,unknown,dosi,cube,mem0,letta',known),['cube','dosi','mem0']);
 assert.deepEqual(normalizeSelection('<script>,../cube,https://example.com,cube',known),['cube']);
 assert.deepEqual(normalizeSelection(null,known),[]);
 assert.deepEqual(normalizeSelection('',known),[]);
});
test('only researched pairs get permalinks; arbitrary and three-tool comparisons retain parameter URLs',()=>{
 const pairs=new Set(['cube-vs-dbt-semantic-layer','airbyte-vs-fivetran']);
 for(const path of ['/compare-tools','/zh/compare-tools']){
  const canonical=comparisonUrl('https://agenticdatastack.org',path,['cube','dbt-semantic-layer'],pairs);
  assert.equal(new URL(canonical).pathname,path+'/cube-vs-dbt-semantic-layer');
  assert.equal(comparisonUrl('https://agenticdatastack.org',path,['dbt-semantic-layer','cube'],pairs),canonical);
  for(const ids of [['basedash','gravitino'],['cube','mem0','letta']]){
   const url=new URL(comparisonUrl('https://agenticdatastack.org',path,ids,pairs));assert.equal(url.pathname,path);assert.equal(url.searchParams.get('tools'),ids.join(','));
  }
  assert.equal(comparisonUrl('https://agenticdatastack.org',path,[] ,pairs),'https://agenticdatastack.org'+path);
  assert.equal(new URL(comparisonUrl('https://agenticdatastack.org',path,['cube','dbt-semantic-layer'])).searchParams.get('tools'),'cube,dbt-semantic-layer');
 }
});
test('both designer exports retain all canonical profiles, localized evidence and working sources',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}compare-tools.html`,'utf8');
  const payload=html.match(/<script id="comparison-catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1];
  const catalog=JSON.parse(payload);
  const sourceIds=Object.keys(catalog);
  assert(!html.includes('<article class="comparison-source"'),'catalog is data, not duplicated profile markup');
  assert(!payload.includes('<'),'safe script data');
  assert.equal(sourceIds.length,projectCount);assert.equal(new Set(sourceIds).size,projectCount);
  const profiles=[...fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8').matchAll(/<h[23]><a href="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(profiles.length,projectCount);
  for(const profile of profiles){
   const source=catalog[profile.split('/').at(-1)];
   assert(source.includes(`href="${profile}"`));
   for(let index=0;index<8;index++)assert(source.includes('comparison-field-'+index),profile+' field '+index);
   assert(source.includes(prefix?'资料核对日期':'Sources reviewed:')||source.includes(prefix?'资料核对日期未记录':'Review date not recorded'));
   assert(source.includes(`href="${profile}#tool-references"`));
   const detail=fs.readFileSync('out'+profile+'.html','utf8');
   assert(detail.includes('id="tool-references"'));
   const maturity=detail.match(/class="ontology-status status-([^"]+)"/);
   if(maturity)assert(source.includes(`ontology-status status-${maturity[1]}`));
  }
  const evidence=Object.values(catalog).join('');
  assert(evidence.includes(prefix?'目录尚无已核实的 MCP 接入说明。':'No verified MCP integration notes in the directory.'));
  assert(evidence.includes(prefix?'目录尚无已核实的 Agent Skills 资料。':'No verified Agent Skills resources in the directory.'));
  assert(html.includes('comparison-copy-fallback')&&html.includes('aria-live="polite"'));
  assert(html.includes('scope="col"')&&html.includes('scope="row"'));
  assert(html.includes('id="comparison-catalog-data"')); 
  assert(html.includes('class="comparison-controls" hidden'));
  const controls=html.match(/<form class="comparison-controls"[\s\S]*?<\/form>/)[0];
  assert(!controls.includes('embed-subscribe')&&!controls.includes('newsletter_consent'));
  assert(controls.includes('comparison-show'));
  assert.match(html,/src="\/tool-comparison\.js\?v=[a-f0-9]{12}" defer/);
  assert.equal((html.match(/src="\/tool-comparison.js/g)||[]).length,1);
 }
});
test('metadata, directory entry links, sitemap and newsletter remain localized',()=>{
 const descriptions=[];
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}compare-tools.html`,'utf8');
  const route='/'+prefix+'compare-tools';
  assert(html.includes(`rel="canonical" href="https://agenticdatastack.org${route}"`));
  for(const alternate of ['','zh/'])assert(html.includes(`href="https://agenticdatastack.org/${alternate}compare-tools"`));
  const description=html.match(/<meta name="description" content="([^"]+)"/)[1];descriptions.push(description);
  assert(html.includes(`<meta name="twitter:description" content="${description}"`));
  assert(html.includes(`name="metadata__lang" value="${prefix?'chinese':'english'}"`));
  assert(html.includes('name="metadata__newsletter_consent" value="agreed"'));
  assert(fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8').includes(`href="${route}"`));
  assert(fs.readFileSync('out/sitemap.xml','utf8').includes('https://agenticdatastack.org'+route));
  assert(!html.includes('noindex'));
 }
 assert.notEqual(descriptions[0],descriptions[1]);
 assert(!fs.readFileSync('out/resources.html','utf8').includes('/tool-comparison.js'));
});
