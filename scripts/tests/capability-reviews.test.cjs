const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const cache={};
function load(file){
 file=path.resolve(file);if(cache[file])return cache[file].exports;
 const m={exports:{}};cache[file]=m;
 new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>{
  const target=name.startsWith('@/')?path.resolve(name.slice(2)):name.startsWith('.')?path.resolve(path.dirname(file),name):null;
  return !target?require(name):target.endsWith('.json')?require(target):load(target+'.ts');
 },m.exports,m);return m.exports;
}
const {categories,getCategoryProjects,projectCategorySlugs}=load('lib/categories.ts');
const review=require('../../content/capability-reviews/data-agents-2026-12-07.json');
const {stackBlocks,layersForBlocks}=load('lib/stack-taxonomy.ts');
const agents=categories.find(c=>c.slug==='data-agents');
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&#x27;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();

test('Data Agents capability review covers every canonical agent without duplicating tool identities',()=>{
 const all=categories.flatMap(c=>c.components);
 assert.equal(new Set(all.map(p=>p.slug)).size,all.length);
 assert.deepEqual(review.projects.map(p=>p.slug).sort(),agents.components.map(p=>p.slug).sort());
 assert.equal(review.newMemberships,16);
 assert.equal(review.projects.reduce((sum,p)=>sum+p.addedCategories.length,0),review.newMemberships);
 for(const item of review.projects){
  const p=agents.components.find(p=>p.slug===item.slug);
  assert.equal(item.canonicalPath,`/resources/data-agents/${p.slug}`);
  assert.deepEqual(item.evidence.map(e=>e.category),item.addedCategories);
  for(const e of item.evidence){
   assert(projectCategorySlugs(agents,p).includes(e.category));
   assert.deepEqual(p.categoryDescriptions[e.category],e.scope);
   assert(e.sourceUrls.length);
   for(const url of e.sourceUrls){assert.equal(new URL(url).protocol,'https:');assert(p.externalLinks.some(link=>link.url===url));}
  }
  for(const {category} of item.excludedCategories)assert(!projectCategorySlugs(agents,p).includes(category));
 }
});

test('new capabilities render localized summaries and retain canonical profile links on every category page',()=>{
 for(const locale of ['en','zh'])for(const item of review.projects){
  const prefix=locale==='zh'?'/zh':'';
  const p=agents.components.find(p=>p.slug===item.slug);
  const profile=fs.readFileSync('out'+prefix+item.canonicalPath+'.html','utf8');
  const hero=profile.match(/<nav class="project-capabilities"[\s\S]*?<\/nav>/)?.[0];assert(hero,p.slug);
  for(const evidence of item.evidence){
   const entries=getCategoryProjects(evidence.category).filter(e=>e.component.slug===p.slug);
   assert.equal(entries.length,1);assert.equal(entries[0].category.slug,'data-agents');
   const html=fs.readFileSync(`out${prefix}/resources/${evidence.category}.html`,'utf8');
   assert(html.includes(`href="${prefix}${item.canonicalPath}"`));
   assert(plain(html).includes(evidence.scope[locale]),p.slug+' '+evidence.category+' '+locale);
   assert(hero.includes(`href="${prefix}/resources/${evidence.category}"`));
   for(const url of evidence.sourceUrls)assert(profile.includes(`href="${url}"`),p.slug+' official reference');
  }
 }
});

test('multi-capability directory cards expose valid category, block and layer filters in both languages',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  const cards=html.match(/<article class="discovery-card[\s\S]*?<\/article>/g)||[];
  assert.equal(cards.length,categories.reduce((sum,c)=>sum+c.components.length,0));
  for(const item of review.projects){
   const matching=cards.filter(card=>card.includes(`href="/${prefix}resources/data-agents/${item.slug}"`));
   assert.equal(matching.length,1,item.slug);
   const card=matching[0],p=agents.components.find(p=>p.slug===item.slug);
   const classes=card.match(/class="([^"]+)"/)[1].split(' ');
   for(const category of projectCategorySlugs(agents,p))assert(classes.includes('category-'+category));
   for(const block of p.stackBlocks){assert(stackBlocks.some(b=>b.id===block));assert(classes.includes('block-'+block));}
   for(const layer of p.stackLayers||layersForBlocks(p.stackBlocks))assert(classes.includes('layer-'+layer));
  }
 }
});

test('TextQL has exactly the four approved capabilities with no sandbox or memory tags',()=>{
 const p=agents.components.find(p=>p.slug==='textql');
 assert.deepEqual(projectCategorySlugs(agents,p).sort(),['bi-tools','data-agents','ontology','semantic-layer']);
 for(const excluded of ['agent-memory','agent-sandbox']){
  assert(!p.stackBlocks.includes(excluded));
  assert(!p.categoryDescriptions[excluded]);
  assert(!getCategoryProjects(excluded).some(x=>x.component.slug==='textql'));
 }
});
