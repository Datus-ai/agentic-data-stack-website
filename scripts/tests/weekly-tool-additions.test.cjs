const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const load=require('../lib/load-typescript.cjs')(process.cwd());
const {categories,projectCategorySlugs}=load(path.resolve('lib/categories.ts'));
const {projectDetails}=load(path.resolve('lib/project-details.ts'));
const {offeringKinds,toolOffering}=load(path.resolve('lib/tool-offerings.ts'));
const taxonomy=require('../../content/stack-taxonomy.json');
const sources=require('../../content/project-research-sources.json');
const expected={'aiven-context':'catalog-service','mcp-console':'agent-sandbox','grafana-agent-observability':'agent-observability','gedo-memory':'agent-memory'};

test('approved additions have unique canonical identities, valid taxonomy and complete bilingual evidence',()=>{
 const all=categories.flatMap(c=>c.components);assert.equal(new Set(all.map(p=>p.slug)).size,all.length);
 for(const [slug,category] of Object.entries(expected)){
  const matches=all.filter(p=>p.slug===slug);assert.equal(matches.length,1);const p=matches[0];
  assert(categories.find(c=>c.slug===category).components.includes(p));
  assert.deepEqual(projectCategorySlugs(categories.find(c=>c.slug===category),p),[category]);
  for(const block of p.stackBlocks)assert(taxonomy.blocks.some(b=>b.id===block));
  for(const lang of ['en','zh']){const d=projectDetails(p,lang);assert.equal(d.features.length,8);assert(d.links.length>=4);assert(p.overview[lang].length>60);for(const kind of ['mcp','cli','skills'])assert(p.integrationNotes[kind][lang]);}
  assert(sources[slug].sourceUrls.includes(p.docsUrl));assert.equal(sources[slug].runtimeTested,false);
  assert(!p.ontologyEvidence);assert(!projectCategorySlugs(categories.find(c=>c.slug===category),p).includes('ontology'));
 }
});

test('licensing and integration badges preserve product-specific boundaries',()=>{
 const all=categories.flatMap(c=>c.components),get=slug=>all.find(p=>p.slug===slug);
 assert.equal(toolOffering(get('mcp-console')).kind,'open-source');assert.equal(toolOffering(get('mcp-console')).license,'MIT');
 assert.deepEqual(offeringKinds(toolOffering(get('gedo-memory'))),['open-source','commercial']);
 for(const slug of ['aiven-context','grafana-agent-observability'])assert.deepEqual(offeringKinds(toolOffering(get(slug))),['commercial']);
 assert.equal(get('aiven-context').mcpSupport,true);assert.equal(get('mcp-console').mcpSupport,true);
 assert.equal(get('gedo-memory').mcpSupport,false);assert.equal(get('grafana-agent-observability').mcpSupport,false);
 assert(get('grafana-agent-observability').description.includes('public-preview human review'));
 assert(get('mcp-console').description.includes('Development preview'));
 assert(get('aiven-context').description.includes('Early availability'));
 assert(get('gedo-memory').description.includes('v0.1.0'));
});

test('exported entries retain localized sections, canonical links, sharing and native newsletter forms',()=>{
 for(const [slug,category] of Object.entries(expected))for(const prefix of ['', '/zh']){
  const url=prefix+'/resources/'+category+'/'+slug,html=fs.readFileSync('out'+url+'.html','utf8');
  assert(html.includes('href="https://agenticdatastack.org'+url+'"'));
  for(const id of ['tool-features','tool-references','tool-share','tool-integrations'])assert(html.includes('id="'+id+'"'));
  assert(html.includes('tool-subscribe-box'));assert(html.includes('name="metadata__lang" value="'+(prefix?'chinese':'english')+'"'));
  assert(html.includes('name="metadata__newsletter_consent" value="agreed"'));
  for(const listing of ['/agentic-data-tools','/resources/'+category])assert(fs.readFileSync('out'+prefix+listing+'.html','utf8').includes('href="'+url+'"'));
 }
});
