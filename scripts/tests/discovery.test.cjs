const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const vm=require('node:vm');
const taxonomy=JSON.parse(fs.readFileSync('content/stack-taxonomy.json'));
const modules={};
function load(file){file=path.resolve(file);if(modules[file])return modules[file].exports;const module={exports:{}};modules[file]=module;new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>{const target=name.startsWith('@/')?path.resolve(name.slice(2)):name.startsWith('.')?path.resolve(path.dirname(file),name):null;return !target?require(name):target.endsWith('.json')?require(target):load(target+'.ts');},module.exports,module);return module.exports;}
const {categories,getCategoryProjects,projectCategorySlugs}=load('lib/categories.ts');
const maturityStatuses=['ga','released','public-preview','private-preview','early-access','experimental','development','unconfirmed','archived'];
test('taxonomy has stable unique homepage layers and blocks',()=>{
 assert.equal(taxonomy.layers.length,3);assert(taxonomy.blocks.length>=27);
 assert.equal(new Set(taxonomy.blocks.map(b=>b.id)).size,taxonomy.blocks.length);
 for(const b of taxonomy.blocks){assert(taxonomy.layers.some(l=>l.id===b.layer));assert(b.label.en&&b.label.zh);}
 const ontology=taxonomy.blocks.find(block=>block.id==='ontology');
 assert(ontology,'Ontology is an explicit capability, distinct from semantic-layer');
 assert.equal(ontology.layer,'modern-data-stack');assert(ontology.label.en&&ontology.label.zh);
});
test('exported hubs preserve filters and navigation in both languages',()=>{
 for(const prefix of ['','zh/'])for(const kind of ['agentic-data-tools','insights','resources']){
  const html=fs.readFileSync(`out/${prefix}${kind}.html`,'utf8');assert(html.includes('discovery-grid'));
  const form=html.match(/<form[^>]*class="discovery-filters"[\s\S]*?<\/form>/)?.[0];assert(form);
  assert(!form.includes('embed-subscribe'));for(const field of ['category','layer','block','type','tag','q'])assert(form.includes(`name="${field}"`));
 }
});
function filtered(search='',specifications){
 const fields=Object.fromEntries(['category','layer','block','type','tag','q'].map(n=>[n,{value:''}]));fields.namedItem=n=>fields[n];
 const events={};const form={elements:fields,addEventListener:(n,f)=>events[n]=f};
 const defaults=[{classes:['category-semantic-layer','layer-modern-data-stack','block-semantic-layer','tag-semantic-layer','tag-architecture','kind-practice'],textContent:'Semantic practice'},{classes:['category-agent-memory','layer-agent-infra','block-agent-memory','tag-agent-memory','kind-industry'],textContent:'Memory update'}];
 const cards=(specifications||defaults).map(specification=>({...specification,classList:{contains:value=>specification.classes.includes(value)},hidden:false}));
 const count={},empty={};let changed;
 const hub={querySelector:s=>s==='.discovery-filters'?form:s==='.discovery-count'?count:s==='.discovery-empty'?empty:null,querySelectorAll:()=>cards};
 const script=fs.readFileSync('scripts/designer-theme/assets/site.js','utf8').split('// Shared Stack filters:')[1];
 vm.runInNewContext('// Shared Stack filters:'+script,{document:{querySelectorAll:()=>[hub],documentElement:{lang:'en'}},location:{search,href:'https://example.org/insights'+search},URLSearchParams,URL,history:{replaceState:(_,__,v)=>changed=v},setTimeout:f=>f()});
 return {cards,fields,events,count,empty,url:()=>changed};
}
test('shared URLs and combined filtering work without cross-layer matches',()=>{
 const a=filtered('?block=agent-memory');assert(a.cards[0].hidden);assert(!a.cards[1].hidden);
 a.fields.layer.value='modern-data-stack';a.events.change();assert(a.empty.hidden===false);assert.equal(a.count.textContent,'0 entries');
 assert(a.url().includes('layer=modern-data-stack'));
});
test('keyword search and reset restore entries',()=>{
 const a=filtered();a.fields.q.value='semantic';a.events.input();assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.q.value='';a.events.reset();assert(a.cards.every(c=>!c.hidden));assert.equal(a.count.textContent,'2 entries');
});

test('asset versions change with the stylesheet and script contents',()=>{
 const html=fs.readFileSync('out/zh/agentic-data-tools.html','utf8');
 assert.match(html,/site\.css\?v=[a-f0-9]{12}/);
 assert.match(html,/site\.js\?v=[a-f0-9]{12}/);
});

test('project categories filter independently and combine with Stack tags',()=>{
 const a=filtered('?category=semantic-layer');assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.layer.value='agent-infra';a.events.change();assert(a.cards.every(c=>c.hidden));
 assert(a.url().includes('category=semantic-layer'));
});
test('all project cards have local logos, category links and working detail pages',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  const cards=html.match(/<article class="discovery-card[\s\S]*?<\/article>/g)||[];
  assert(cards.length>32);
  for(const card of cards){
   const logo=card.match(/src="(\/images\/projects\/[^"?]+)"/);assert(logo,card.slice(0,100));assert(fs.existsSync('public'+logo[1]));
   const href=card.match(/<h[23]><a href="([^"]+)"/)[1];assert(fs.existsSync('out'+href+'.html'),href);
  }
  for(const category of ['agent-memory','agent-sandbox','agent-observability','semantic-layer'])assert(html.includes('?category='+category));
  assert(html.includes('>DOSI</a>'));
 }
});

test('curated market additions are unique, bilingual and present in category detail routes',()=>{
 const sources=JSON.parse(fs.readFileSync('content/ecosystem-sources.json','utf8'));
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  const links=[...html.matchAll(/<h[23]><a href="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(links).size,links.length,'one project entry per directory');
  for(const slug of Object.keys(sources.projects)){
   const path=links.find(h=>h.endsWith('/'+slug));assert(path,slug);assert(fs.existsSync('out'+path+'.html'),path);
   const detail=fs.readFileSync('out'+path+'.html','utf8');assert(!detail.includes('"price":"0"'),'no invented price claim');
  }
 }
});

test('tools directory uses descriptive bilingual SEO URLs and keeps legacy bookmarks working',()=>{
 const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
 for(const prefix of ['','zh/']){
  const route='/'+prefix+'agentic-data-tools';
  const html=fs.readFileSync('out'+route+'.html','utf8');
  assert(html.includes(prefix?'Agentic Data Stack 工具目录':'Agentic Data Stack Tools'));
  assert(html.includes(`rel="canonical" href="https://agenticdatastack.org${route}"`));
  assert(html.includes('href="https://agenticdatastack.org/agentic-data-tools"'));
  assert(html.includes('href="https://agenticdatastack.org/zh/agentic-data-tools"'));
  assert(sitemap.includes('https://agenticdatastack.org'+route));
  assert(!sitemap.includes('https://agenticdatastack.org/'+prefix+'ecosystem'));
  assert(!html.includes('href="/'+prefix+'ecosystem'));
  const old=fs.readFileSync(`out/${prefix}ecosystem.html`,'utf8');
  assert(old.includes('noindex'));
  assert(old.includes(`location.replace("${route}"+location.search+location.hash)`));
 }
});

test('homepage component CTA opens the tools directory in its own language',()=>{
 for(const [file,prefix,label] of [['index.html','','Explore the components'],['zh.html','zh/','探索架构中的组件']]){
  const html=fs.readFileSync('out/'+file,'utf8');
  assert(new RegExp('<a[^>]+href="/'+prefix+'agentic-data-tools"[^>]*>\\s*'+label).test(html),label);
 }
});

test('content topics filter independently of broad Stack layers and combine with content type',()=>{
 const a=filtered('?tag=architecture');assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.type.value='industry';a.events.change();assert(a.cards.every(c=>c.hidden));
 assert(a.url().includes('tag=architecture'));assert(a.url().includes('type=industry'));
 a.fields.tag.value='';a.fields.type.value='';a.events.reset();assert(a.cards.every(c=>!c.hidden));
 for(const prefix of ['','zh/'])for(const kind of ['insights','resources']){
  const html=fs.readFileSync(`out/${prefix}${kind}.html`,'utf8');
  assert.equal(html.includes('discovery-topic-nav'),kind==='insights','Resources uses its Topic select without a duplicate topic navigation');
  if(kind==='insights')assert(html.includes('?tag=evaluation'));
  else assert(html.includes('value="evaluation"'));
  assert(html.includes('tag-evaluation'));
  assert(html.includes('name="tag"'));
  assert(html.includes('Data Agent'));
 }
});

test('capability membership lists a platform in multiple categories without creating another project identity',()=>{
 const canonical=categories.flatMap(category=>category.components.map(component=>({category,component})));
 const ids=canonical.map(({category,component})=>category.slug+'/'+component.slug);
 assert.equal(new Set(ids).size,ids.length,'canonical project IDs remain unique');
 const platforms=categories.find(category=>category.slug==='data-platforms');
 const ontology=categories.find(category=>category.slug==='ontology');assert(ontology);
 for(const slug of ['snowflake','databricks']){
  const component=platforms.components.find(project=>project.slug===slug);assert(component,slug+' canonical platform');
  assert.equal(canonical.filter(entry=>entry.component.slug===slug).length,1,slug+' has only one profile record');
  const memberships=projectCategorySlugs(platforms,component);
  for(const category of ['data-platforms','ontology'])assert(memberships.includes(category),slug+' '+category);
  for(const category of memberships){
   const found=getCategoryProjects(category).filter(entry=>entry.component.slug===slug);
   assert.equal(found.length,1,slug+' once in '+category);
   assert.equal(found[0].category.slug,'data-platforms',slug+' keeps its canonical route from '+category);
  }
 }
 for(const category of categories){
  const members=getCategoryProjects(category).map(({category,component})=>category.slug+'/'+component.slug);
  assert.equal(new Set(members).size,members.length,category.slug+' no duplicated membership');
  assert.deepEqual(getCategoryProjects(category.slug).map(({category,component})=>category.slug+'/'+component.slug),members);
 }
 const snowflake=platforms.components.find(project=>project.slug==='snowflake');
 assert.deepEqual(projectCategorySlugs(platforms,{...snowflake,categorySlugs:['ontology','ontology','data-platforms']}),['data-platforms','ontology']);
 assert.throws(()=>projectCategorySlugs(platforms,{...snowflake,categorySlugs:['unknown-capability']}),/Unknown capability category/);
 assert.deepEqual(getCategoryProjects('unknown-capability'),[]);
});

test('Ontology membership allows evidenced GA and non-GA capabilities with an explicit known maturity status',()=>{
 const {ontologyStatusLabel}=load('lib/ontology-status.ts');
 const category=categories.find(category=>category.slug==='data-platforms');
 const base={name:'Example',slug:'maturity-example',description:'Example capability',categorySlugs:['ontology']};
 const sources=[{url:'https://example.org/ontology',title:{en:'Ontology documentation',zh:'本体文档'},description:{en:'Documented ontology capability and maturity.',zh:'已说明本体能力及其成熟度。'}}];
 // A public-release assertion is intentionally absent: private previews and
 // development capabilities are discoverable when their maturity is explicit.
 for(const status of maturityStatuses){
  const component={...base,ontologyEvidence:{status,mode:'native',reviewedAt:'2026-12-07',sources}};
  assert.deepEqual(projectCategorySlugs(category,component),['data-platforms','ontology'],status+' remains discoverable');
  for(const locale of ['en','zh']){
   const label=ontologyStatusLabel(status,locale);assert.equal(typeof label,'string');assert(label.trim(),status+' localized maturity');
   if(status!=='ga')assert.notEqual(label,ontologyStatusLabel('ga',locale),status+' is not presented as GA');
   if(['public-preview','private-preview','early-access','experimental','development'].includes(status))
    assert(label.includes(locale==='en'?'not GA':'非 GA'),status+' explicitly states it is not GA');
   if(status==='unconfirmed')assert(/unconfirmed|待核实/.test(label),'unconfirmed maturity never becomes a GA assertion');
   if(status==='released')assert(!label.includes('GA'),'a public release alone does not assert GA');
   if(status==='archived')assert(/archived|归档/.test(label),'archived integration status remains visible');
  }
 }
 for(const status of [undefined,'','beta','not-a-status']){
  const component={...base,ontologyEvidence:{status,mode:'native',reviewedAt:'2026-12-07',sources}};
  assert.throws(()=>projectCategorySlugs(category,component),/status|maturity/i,'missing or unknown maturity must not silently become GA');
 }
 assert.throws(()=>projectCategorySlugs(category,base),/status|maturity/i,'membership requires maturity metadata');
 for(const invalidSources of [[],[{...sources[0],url:'http://example.org/ontology'}],[{...sources[0],url:'https://user:secret@example.org/ontology'}]])
  assert.throws(()=>projectCategorySlugs(category,{...base,ontologyEvidence:{status:'development',mode:'native',reviewedAt:'2026-12-07',sources:invalidSources}}),/source|evidence/i,
   'including unreleased work still requires explicit public documentary evidence');
});

const plainMarkup=value=>value.replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&#x27;|&#39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
function renderedToolCards(prefix){
 const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
 return {html,cards:(html.match(/<article class="discovery-card[\s\S]*?<\/article>/g)||[]).map(html=>({
  html,classes:html.match(/^<article class="([^"]+)"/)[1].split(/\s+/),
  href:html.match(/<h[23]><a href="([^"]+)"/)[1],textContent:plainMarkup(html),
 }))};
}
test('rendered capability filters reuse single tool cards and combine ontology with Stack filters in both languages',()=>{
 for(const prefix of ['','zh/']){
  const {html,cards}=renderedToolCards(prefix);
  const expected=categories.flatMap(category=>category.components.map(component=>'/'+prefix+'resources/'+category.slug+'/'+component.slug)).sort();
  assert.deepEqual(cards.map(card=>card.href).sort(),expected,'one directory card per canonical project');
  for(const slug of ['snowflake','databricks']){
   const card=cards.find(card=>card.href==='/'+prefix+'resources/data-platforms/'+slug);assert(card);
   for(const category of ['data-platforms','ontology']){
    assert(card.classes.includes('category-'+category),slug+' selectable as '+category);
    assert(card.html.includes('href="/'+prefix+'agentic-data-tools?category='+category+'"'),slug+' clickable '+category+' membership');
   }
   assert(card.classes.includes('block-ontology'),slug+' belongs to ontology capability');
   assert(card.html.includes('?block=ontology'),slug+' ontology tag is navigable');
  }
  const ontologyProjects=getCategoryProjects('ontology');
  const ontologyRoutes=ontologyProjects.map(({category,component})=>'/'+prefix+'resources/'+category.slug+'/'+component.slug).sort();
  const ontologyFiltered=filtered('?category=ontology',cards);
  assert.deepEqual(ontologyFiltered.cards.filter(card=>!card.hidden).map(card=>card.href).sort(),ontologyRoutes,
   'all reviewed ontology capabilities, including DOSI, appear in the actual directory filter');
  for(const route of ontologyRoutes){
   const card=cards.find(card=>card.href===route);assert(card,route+' canonical directory card');
   assert(card.classes.includes('block-ontology'),route+' ontology block remains independently filterable');
   assert(card.html.includes('href="/'+prefix+'agentic-data-tools?category=ontology"'),route+' capability label opens its category filter');
  }
  for(const query of ['?category=ontology','?category=ontology&block=ontology&layer=modern-data-stack','?category=data-platforms&block=ontology']){
   const result=filtered(query,cards);
   const visible=result.cards.filter(card=>!card.hidden).map(card=>card.href);
   for(const slug of ['snowflake','databricks'])assert(visible.includes('/'+prefix+'resources/data-platforms/'+slug),query+' includes '+slug);
   assert(!visible.some(href=>href.endsWith('/cube')),query+' does not infer ontology from semantic-layer');
  }
  const infra=filtered('?category=ontology&layer=agent-infra',cards);
  assert(infra.cards.some(card=>!card.hidden&&card.href==='/'+prefix+'resources/agent-memory/zep'),
   'Zep retains its Agent Infra placement while exposing its ontology capability');
  for(const slug of ['snowflake','databricks'])assert(!infra.cards.some(card=>!card.hidden&&card.href.endsWith('/'+slug)),'platform ontology does not inherit Agent Infra by ownership');
  const expectedInfra=cards.filter(card=>card.classes.includes('category-ontology')&&card.classes.includes('layer-agent-infra')).map(card=>card.href).sort();
  assert.deepEqual(infra.cards.filter(card=>!card.hidden).map(card=>card.href).sort(),expectedInfra,'explicit cross-layer ontology integrations retain their own layer');
  assert(html.includes('value="ontology"'),'Ontology available in actual filter fields');
 }
});

test('Ontology category pages and hero capability links keep existing canonical tool URLs',()=>{
 for(const prefix of ['','zh/']){
  const ontology=fs.readFileSync(`out/${prefix}resources/ontology.html`,'utf8');
  assert(ontology.includes(`rel="canonical" href="https://agenticdatastack.org/${prefix}resources/ontology"`));
  const stack=fs.readFileSync(`out/${prefix}stack.html`,'utf8');
  const card=stack.match(new RegExp('<a class="topic-card" href="/'+prefix+'resources/ontology"[\\s\\S]*?</a>'))?.[0];
  assert(card,'Ontology appears in By category');
  const source=fs.readFileSync(`.designer-source/${prefix}stack.html`,'utf8');
  const sourceCard=source.match(new RegExp('<a class="topic-card" href="/'+prefix+'resources/ontology"[\\s\\S]*?</a>'))?.[0];
  assert(plainMarkup(sourceCard).includes(getCategoryProjects('ontology').length+(prefix?' 个项目':' projects')),
   'category count includes secondary memberships before the designer omits all count labels');
  for(const {component,category} of getCategoryProjects('ontology')){
   const href='/'+prefix+'resources/'+category.slug+'/'+component.slug;
   assert(ontology.includes('href="'+href+'"'),component.slug+' category card opens existing canonical profile');
   const contextual=component.categoryDescriptions?.ontology?.[prefix?'zh':'en'];
   if(contextual)assert(plainMarkup(ontology).includes(contextual),component.slug+' description explains ontology-specific capability');
  }
  for(const slug of ['snowflake','databricks']){
   const path='/'+prefix+'resources/data-platforms/'+slug;
   const detail=fs.readFileSync('out'+path+'.html','utf8');
   assert(detail.includes(`rel="canonical" href="https://agenticdatastack.org${path}"`));
   const capabilities=detail.match(/<nav class="project-capabilities"[\s\S]*?<\/nav>/)?.[0];assert(capabilities);
   for(const category of ['data-platforms','ontology'])assert(capabilities.includes('href="/'+prefix+'resources/'+category+'"'));
   assert(!ontology.includes('href="/'+prefix+'resources/ontology/'+slug+'"'),'category does not create duplicate profile URL');
   assert(!fs.existsSync(`out/${prefix}resources/ontology/${slug}.html`),'no duplicate Ontology profile export');
  }
 }
});

test('Ontology membership has current primary evidence and preserves the review boundary for every catalog tool',()=>{
 const review=require('../../content/ontology-capability-review.json');
 const canonical=categories.flatMap(category=>category.components.map(component=>({id:category.slug+'/'+component.slug,category,component})));
 const reviewed=new Map(review.projects.map(project=>[project.id,project]));
 assert.equal(reviewed.size,review.projects.length,'one review decision per canonical project');
 assert.deepEqual([...reviewed.keys()].sort(),canonical.map(project=>project.id).sort(),'every existing tool was screened');
 const members=getCategoryProjects('ontology');
 const included=review.projects.filter(project=>project.decision==='include').map(project=>project.id).sort();
 assert.deepEqual(members.map(({category,component})=>category.slug+'/'+component.slug).sort(),included,'only evidenced tools are listed');
 assert(included.includes('semantic-layer/dosi'),'DOSI is explicitly included');
 for(const {id,category,component} of canonical){
  const audit=reviewed.get(id);assert(audit.reason&&audit.sources.length,id+' documented scope and sources');
  assert(['include','not_verified'].includes(audit.decision),id+' explicit research decision');
  for(const source of audit.sources)assert(new URL(source.url).protocol==='https:',id+' public primary evidence');
  if(audit.decision!=='include'){
   assert(!projectCategorySlugs(category,component).includes('ontology'),id+' no inferred capability');
   continue;
  }
  const evidence=component.ontologyEvidence;assert(evidence,id+' evidence accompanies its membership');
  assert.equal(evidence.reviewedAt,review.reviewedAt);assert(['native','extension','integration'].includes(evidence.mode));
  assert(maturityStatuses.includes(evidence.status),id+' explicit maturity distinguishes GA from non-GA capabilities');
  if(evidence.availability)assert(['experimental','preview','development'].includes(evidence.availability));
  assert(evidence.sources.length,id+' at least one capability-specific official reference');
  assert(component.stackBlocks.includes('ontology'),id+' ontology filter matches category membership');
  for(const locale of ['en','zh']){
   assert(component.categoryDescriptions.ontology[locale].length>25,id+' clear localized capability scope');
   for(const source of evidence.sources)assert(source.title[locale]&&source.description[locale],id+' localized evidence');
  }
 }
});

test('Ontology maturity stays explicit on category cards, directory cards and canonical profile heroes in both languages',()=>{
 const {ontologyStatusLabel}=load('lib/ontology-status.ts');
 const members=getCategoryProjects('ontology');
 const expected={
  'catalog-service/gravitino':'development','data-platforms/snowflake':'private-preview',
  'catalog-service/alation':'early-access','catalog-service/atlan':'unconfirmed',
  'semantic-layer/dosi':'experimental','data-agents/datusai':'experimental',
  'tool-integrations/composio':'public-preview','data-agents/langchain':'archived',
  'semantic-layer/dbt-semantic-layer':'ga','data-platforms/databricks':'ga',
  'agent-memory/zep':'ga','data-agents/textql':'ga',
 };
 for(const [id,status] of Object.entries(expected)){
  const member=members.find(({category,component})=>category.slug+'/'+component.slug===id);assert(member,id+' remains included');
  assert.equal(member.component.ontologyEvidence.status,status,id+' evidence-specific maturity, not parent-product GA');
 }
 for(const prefix of ['','zh/']){
  const locale=prefix?'zh':'en';
  const ontology=fs.readFileSync(`out/${prefix}resources/ontology.html`,'utf8');
  const categoryCards=prefix?(ontology.match(/<a class="topic-card"[\s\S]*?<\/a>/g)||[]):
   (ontology.match(/<article class="tool-card"[\s\S]*?<\/article>/g)||[]);
  const {cards:directoryCards}=renderedToolCards(prefix);
  for(const {category,component} of members){
   const route='/'+prefix+'resources/'+category.slug+'/'+component.slug,status=component.ontologyEvidence.status;
   const card=categoryCards.find(card=>card.includes('href="'+route+'"'));assert(card,route+' category card');
   const directory=directoryCards.find(card=>card.href===route);assert(directory,route+' directory card');
   const detail=fs.readFileSync('out'+route+'.html','utf8');
   const hero=detail.match(/<section class="[^"]*\bproject-detail-hero\b[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0];assert(hero,route+' profile hero');
   for(const [surface,html] of [['category',card],['directory',directory.html],['profile',hero]]){
    const badges=html.match(/<span class="ontology-status[^\"]*"[^>]*>[\s\S]*?<\/span>/g)||[];
    assert.equal(badges.length,1,route+' '+surface+' one scoped ontology maturity badge');
    assert(badges[0].includes('status-'+status),route+' '+surface+' correct maturity state');
    assert(plainMarkup(badges[0]).includes(ontologyStatusLabel(status,locale)),route+' '+surface+' localized status label');
    assert(plainMarkup(badges[0]).includes(locale==='zh'?'本体能力':'Ontology'),route+' '+surface+' maturity scoped to this capability');
   }
  }
 }
});
