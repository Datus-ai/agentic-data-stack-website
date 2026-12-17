const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const cache={};
function load(file){file=path.resolve(file);if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>name.endsWith('.json')?require(path.resolve(path.dirname(file),name)):name.startsWith('.')?load(path.resolve(path.dirname(file),name+'.ts')):require(name),m.exports,m);return m.exports;}
const {categories}=load('lib/categories.ts');
const {getToolLearningLinks,toolLearningPaths}=load('lib/tool-learning-paths.ts');
const destination=href=>href.split('#')[0].replace(/\/$/,'');

test('all current categories have a curated reading path with bilingual value',()=>{
 assert.deepEqual(Object.keys(toolLearningPaths).sort(),categories.map(category=>category.slug).sort());
 for(const [category,links] of Object.entries(toolLearningPaths)){
  assert(links.length,category);
  for(const link of links){
   assert(link.href.startsWith('/')&&!link.href.startsWith('//'),category+' local destination');
   for(const locale of ['en','zh'])assert(link.title[locale]&&link.description[locale],category+' '+locale);
  }
 }
});

test('custom related resources are retained without repeating their destinations in the sidebar',()=>{
 const dagster=categories.find(category=>category.slug==='scheduler').components.find(project=>project.slug==='dagster');
 const metabase=categories.find(category=>category.slug==='bi-tools').components.find(project=>project.slug==='metabase');
 const dagsterLinks=getToolLearningLinks('scheduler',dagster.relatedResources);
 assert.deepEqual(dagsterLinks.map(link=>link.href),['/blog/data-agent-ontology-memory-digest-november-2026-part-1']);
 assert.equal(getToolLearningLinks('bi-tools',metabase.relatedResources)[0].href,'/resources/bi-tools#bi-guide-title');
 for(const category of categories)for(const project of category.components){
  const related=new Set((project.relatedResources||[]).map(link=>destination(link.href)));
  const links=getToolLearningLinks(category.slug,project.relatedResources);
  // A guide already present in the main related-resources section need not
  // be repeated in the sidebar (for example DataHub's catalog guide).
  assert([...links,...(project.relatedResources||[])].some(link=>link.href!=='/newsletter'),project.slug+' reading destination');
  assert.equal(new Set(links.map(link=>destination(link.href))).size,links.length,project.slug+' unique links');
  for(const link of links)assert(!related.has(destination(link.href)),project.slug+' no duplicate '+link.href);
 }
});

test('every final tool export replaces the unavailable playground with working localized learning links',()=>{
 let count=0;
 for(const category of categories)for(const project of category.components)for(const locale of ['en','zh']){
  const prefix=locale==='zh'?'/zh':'';
  const label=locale+' '+category.slug+'/'+project.slug;
  const html=fs.readFileSync(`out${prefix}/resources/${category.slug}/${project.slug}.html`,'utf8');
  const panel=html.match(/<section class="aside-card tool-learning">[\s\S]*?<\/section>/)?.[0];
  assert(panel,label+' learning panel');
  assert(!html.includes('<h3>Playground</h3>'),label+' no unavailable playground');
  assert(!panel.includes('<form')&&!panel.includes('disabled'),label+' usable reading links');
  for(const link of getToolLearningLinks(category.slug,project.relatedResources)){
   const href=prefix+link.href;
   assert(panel.includes(`href="${href}"`),label+' '+href);
   const [route,fragment]=href.split('#');
   const target=`out${route}.html`;
   assert(fs.existsSync(target),label+' existing target '+href);
   if(fragment)assert(fs.readFileSync(target,'utf8').includes(`id="${fragment}"`),label+' existing anchor '+href);
  }
  for(const custom of project.relatedResources||[])assert(html.includes(`href="${prefix+custom.href}"`),label+' retained custom resource');
  assert(html.includes('name="metadata__lang" value="'+(locale==='zh'?'chinese':'english')+'"'),label+' language metadata');
  assert(html.includes('name="metadata__newsletter_consent" value="agreed"'),label+' explicit newsletter form consent');
  count++;
 }
 assert.equal(count,categories.reduce((sum,category)=>sum+category.components.length*2,0));
});

test('semantic learning uses a teaching example without claiming product integration or a benchmark',()=>{
 const category=categories.find(category=>category.slug==='semantic-layer');
 for(const project of category.components)for(const prefix of ['','/zh']){
  const html=fs.readFileSync(`out${prefix}/resources/${category.slug}/${project.slug}.html`,'utf8');
  const panel=html.match(/<section class="aside-card tool-learning">[\s\S]*?<\/section>/)[0];
  assert(panel.includes(`href="${prefix}/semantic-layer-example"`));
  assert(panel.includes(prefix?'虚构数据':'fictional data'));
  assert(panel.includes(prefix?'不代表本工具的集成或性能评测':'not a product integration or benchmark'));
 }
});
