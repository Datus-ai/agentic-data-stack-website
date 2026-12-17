const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const cache={};
function load(file){file=path.resolve(file);if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>{const target=name.startsWith('@/')?path.resolve(name.slice(2)):name.startsWith('.')?path.resolve(path.dirname(file),name):null;return !target?require(name):target.endsWith('.json')?require(target):load(target+'.ts');},m.exports,m);return m.exports;}
const {categories}=load('lib/categories.ts');
const {componentZh}=load('lib/zh-resources.ts');
const {projectDetails}=load('lib/project-details.ts');
const comparisonTools=new Set(require('../../content/comparison-pages.json').pairs.flatMap(pair=>pair.tools));
const translated=JSON.parse(fs.readFileSync('content/zh/project-details.json','utf8'));
// Marketing references retain their destination after the reviewed export-only UTM labels.
function hasReference(html, expected){
 if(!/^https:\/\/(www\.)?datus\.ai(?:\/|$)/.test(expected))return html.includes('href="'+esc(expected)+'"');
 return [...html.matchAll(/href="([^"]+)"/g)].some(([,href])=>{try{const u=new URL(href.replaceAll('&amp;','&'));if(u.searchParams.get('utm_source')==='agentic_data_stack')for(const key of ['utm_source','utm_medium','utm_campaign','utm_content'])u.searchParams.delete(key);return u.href===new URL(expected).href;}catch{return false;}});
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&#x27;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/&#x([\da-f]+);/gi,(_,hex)=>String.fromCodePoint(parseInt(hex,16))).replace(/&#(\d+);/g,(_,number)=>String.fromCodePoint(Number(number))).replace(/&(amp|quot|apos|lt|gt|nbsp);/g,(_,name)=>({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '})[name]).replace(/\s+/g,' ').trim();
test('every project exposes the same features and reference destinations in both languages',()=>{
 for(const category of categories)for(const project of category.components){
  const en=fs.readFileSync(`out/resources/${category.slug}/${project.slug}.html`,'utf8');
  const zh=fs.readFileSync(`out/zh/resources/${category.slug}/${project.slug}.html`,'utf8');
  assert(!zh.includes('完整技术特性和第三方资料保留在英文资源页'));
  const counts=html=>(html.match(/<section class="project-features"[^>]*>[\s\S]*?<\/section>/)?.[0].match(/<li>/g)||[]).length;
  assert.equal(counts(en),project.mainFeatures?.length||0,project.slug+' English features');
  assert.equal(counts(zh),counts(en),project.slug+' Chinese features');
  for(const feature of translated[project.slug]?.mainFeatures||[])assert(zh.includes(esc(feature)),project.slug+' translated feature');
  for(const reference of project.externalLinks||[])for(const html of [en,zh])assert(hasReference(html,reference.url),project.slug+' '+reference.url);
 }
});
test('Gravitino separates server startup from read-only CLI examples and setup prose',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/catalog-service/gravitino.html`,'utf8');
  assert(html.includes('./bin/gravitino.sh start'));
  assert(html.includes('./bin/gcli.sh --help'));
  assert(html.includes('./bin/gcli.sh metalake list --url http://localhost:8090'));
  assert(!html.includes('Download binary tarball from GitHub releases and extract'));
  assert(html.includes('Java 17'));
  assert(html.includes('https://gravitino.apache.org/docs/1.1.0/how-to-install/'));
 }
});
test('category and tool views coexist, use shared designer cards and remove the event-resource navigation entry',()=>{
 for(const prefix of ['','zh/']){
  const stack=fs.readFileSync(`out/${prefix}stack.html`,'utf8');
  const tools=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  assert(stack.includes('topic-grid'));
  assert.equal((stack.match(/class="topic-card"/g)||[]).length,categories.length);
  assert(tools.includes('discovery-grid topic-grid ecosystem-tool-grid'));
  for(const html of [stack,tools]){
   const header=html.match(/<header class="site-header">[\s\S]*?<\/header>/)[0];
   assert(header.includes('id="stack-menu"'));assert(header.includes('id="learn-menu"'));
   assert(header.includes(`href="/${prefix}stack"`));assert(header.includes(`href="/${prefix}agentic-data-tools"`));
   assert(!header.includes(`href="/${prefix}resources/events"`));
  }
 }
});

test('all project pages merge the overview into a compact hero while retaining the designer main column and information sidebar',()=>{
 for(const category of categories)for(const project of category.components)for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/${category.slug}/${project.slug}.html`,'utf8');
  assert(html.includes('site-width tool-layout project-detail-body'),project.slug+' layout');
  assert(html.includes('class="tool-main"'),project.slug+' main content');
  assert(html.includes('class="tool-aside"'),project.slug+' sidebar');
  const hero=html.match(/<section class="[^"]*\bproject-detail-hero\b[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert(hero,project.slug+' compact hero');
  const overview=project.overview?.[prefix?'zh':'en']||(prefix?componentZh[project.slug]:project.description);
  const lead=hero.match(/<p class="hero-copy">([\s\S]*?)<\/p>/)?.[1];
  assert(lead,project.slug+' localized hero description');
  assert.equal(plain(lead),overview.replace(/\s+/g,' ').trim(),project.slug+' complete localized overview in hero');
  assert(!html.includes('class="project-about"'),project.slug+' no duplicate overview section');
  assert.equal((hero.match(/class="hero-copy"/g)||[]).length,1,project.slug+' one description in hero');
  const aside=html.slice(html.indexOf('<aside class="tool-aside"'));
  assert(aside.includes('class="aside-card"'),project.slug+' sidebar cards');
  if(project.cliSupport)assert(aside.includes('<h3>CLI</h3>'),project.slug+' CLI card');
  if(project.mcpSupport)assert(aside.includes(project.mcpRole==='client'||project.mcpRole==='gateway'?(prefix?'MCP 接入':'MCP Integration'):(prefix?'MCP 服务':'MCP Server')),project.slug+' MCP card');
  if(project.agentSkills?.length)assert(aside.includes('Agent Skills'),project.slug+' skills');
 }
 const cube=fs.readFileSync('out/resources/semantic-layer/cube.html','utf8');
 for(const title of ['Key Features','External Links','Links','MCP Server','CLI','Continue learning'])assert(cube.includes('>'+title+'</h'),title);
});

test('every bilingual tool page offers only working page anchors for its actual content sections',()=>{
 for(const category of categories)for(const project of category.components)for(const prefix of ['','zh/']){
  const label=prefix+category.slug+'/'+project.slug;
  const html=fs.readFileSync(`out/${prefix}resources/${category.slug}/${project.slug}.html`,'utf8');
  const hero=html.match(/<section class="[^"]*\bproject-detail-hero\b[^"]*"[^>]*>[\s\S]*?<\/section>/)?.[0];
  const nav=html.match(/<nav class="[^"]*\bproject-page-nav\b[^"]*"[^>]*>[\s\S]*?<\/nav>/)?.[0];
  assert(hero&&nav,label+' hero and page navigation');
  assert(nav.includes('aria-label='),label+' labeled page navigation');
  assert(html.indexOf(nav)>=html.indexOf(hero)+hero.length,label+' navigation follows the hero');
  assert(html.indexOf(nav)<html.indexOf('class="tool-main"'),label+' navigation precedes detailed content');
  const expected=[
   project.mainFeatures?.length?'tool-features':null,
   ...(project.slug==='fivetran'?['fivetran-workflow','fivetran-agent-interfaces','fivetran-faq']:[]),
   project.commandExamples?.length?'tool-commands':null,
   project.externalLinks?.length?'tool-references':null,
   html.includes('class="project-updates"')?'tool-updates':null,
   project.relatedResources?.length?'tool-related':null,
   comparisonTools.has(project.slug)?'tool-comparisons':null,
   'tool-share',
   'tool-integrations',
  ].filter(Boolean);
  const targets=[...nav.matchAll(/href="#([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(targets,expected,label+' navigation matches existing sections in reading order');
  assert.equal((nav.match(/<a\b/g)||[]).length,targets.length,label+' all navigation links stay on this page');
  for(const id of targets){
   assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,label+' one target for '+id);
  }
 }
});

test('all 38 additions contain researched bilingual content and explicit integration evidence',()=>{
 const enrichment=require('../../content/project-enrichment.json');
 const sources=require('../../content/project-research-sources.json');
 // The original full-content research set remains required; capability-only updates
 // to older tools do not need to duplicate their existing canonical content.
 const additions=('atlan alation dosi honeydew relationalai unstructured fivetran apache-kafka llamaparse sqlmesh '+
  'hex deepnote basedash julius-ai textql prefect evermind mem0 letta zep e2b modal langfuse arize-phoenix '+
  'braintrust ragas langsmith snowflake databricks motherduck qdrant pgvector pinecone weaviate langgraph '+
  'pydanticai composio arcade').split(' ');
 assert.equal(additions.length,38);
 for(const slug of additions){
  const project=enrichment[slug];assert(project&&sources[slug],slug+' original researched content retained');
  assert(project.mainFeatures.length>=4,slug+' technical features');
  assert(project.externalLinks.length>=3,slug+' references');
  assert.equal(translated[slug].externalLinks.length,project.externalLinks.length,slug+' translated references');
  for(const lang of ['en','zh']){
   assert(project.overview[lang].length>30,slug+' overview '+lang);
   for(const section of ['mcp','cli','skills'])assert(project.integrationNotes[section][lang],slug+' '+section+' '+lang);
  }
  assert(sources[slug].sourceUrls.includes(project.docsUrl),slug+' official documentation evidence');
  assert.equal(sources[slug].runtimeTested,false);
  if(project.mcpSupport)assert(project.mcpServerUrl,slug+' documented MCP integration');
  if(project.cliSupport)assert(project.cliDocsUrl&&project.cliName,slug+' documented CLI');
  const category=categories.find(c=>c.components.some(p=>p.slug===slug));
  for(const prefix of ['','zh/']){
   const html=fs.readFileSync(`out/${prefix}resources/${category.slug}/${slug}.html`,'utf8');
   if(!project.mcpSupport)assert(!html.includes('Supported. See official documentation for setup.')&&!html.includes('支持；具体接入方式请查阅官方文档。'),slug+' no unverified support claim');
   assert(html.includes('Agent Skills'),slug+' skills status present');
  }
 }
});

test('Metabase separates its native MCP, versioned Agent API and client CLI in both languages',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/bi-tools/metabase.html`,'utf8');
  const title=html.match(/<title>([\s\S]*?)<\/title>/)[1];
  assert(title.includes(prefix?'Metabase 是什么？':'What Is Metabase?'));
  assert(html.includes('rel="canonical" href="https://agenticdatastack.org/'+prefix+'resources/bi-tools/metabase"'));
  for(const text of ['/api/metabase-mcp','/api/agent/v1','X-API-Key','Node.js 20.6+','Metabase 58+','Metabase 63+','npm install -g @metabase/cli','mb auth status'])assert(html.includes(text),text);
  assert(!html.includes('REST API at /api/v1')&&!html.includes('/api/v1 REST API'));
  const aside=html.slice(html.indexOf('<aside class="tool-aside"'));
  assert(aside.includes('>mb</p>'));
  assert(!aside.includes('java -jar metabase.jar'));
  assert(html.includes('https://www.metabase.com/docs/latest/ai/mcp'));
  assert(!html.includes('CognitionAI/metabase-mcp-server'));
 }
});

test('Metabase provides localized follow-up guides and email signup while retaining the designer layout',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/bi-tools/metabase.html`,'utf8');
  const related=html.match(/<section class="project-related"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert(related);
  for(const route of ['resources/semantic-layer','blog/agentic-data-stack-evaluation-framework','newsletter']){
   assert(related.includes('href="/'+prefix+route+'"'));
   assert(fs.existsSync('out/'+prefix+route+'.html'));
  }
  assert(html.includes('class="tool-main"')&&html.includes('class="tool-aside"'));
 }
});

test('Dagster exports its existing bilingual URLs with scoped MCP access and current CLI setup',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/scheduler/dagster.html`,'utf8');
  const title=html.match(/<title>([\s\S]*?)<\/title>/)[1];
  assert(title.includes(prefix?'Dagster 调度、dg CLI 与 Dagster+ MCP':'Dagster Scheduler, dg CLI &amp; Dagster+ MCP'));
  assert(html.includes('rel="canonical" href="https://agenticdatastack.org/'+prefix+'resources/scheduler/dagster"'));
  const aside=html.match(/<aside class="tool-aside"[\s\S]*?<\/aside>/)[0];
  for(const text of ['Python 3.11+','pip install dagster dagster-webserver dagster-dg-cli','superseded','dagster-expert','https://mcp.agent.dagster.cloud/mcp','https://mcp.agent.eu.dagster.cloud/mcp'])assert(aside.includes(text),prefix+text);
  assert(aside.includes(prefix?'已有 Dagster+ 部署的 Beta 功能':'Dagster+ Beta feature for an existing Dagster+ deployment'));
  assert(aside.includes(prefix?'OAuth 继承用户权限':'OAuth follows your user permissions'));
  assert(aside.includes('https://dagster.io/docs/getting-started/ai-tools/dagster-mcp'));
  assert(!html.includes('https://dagster.io/blog/dagsters-mcp-server'));
  assert(html.includes('project-review-date')&&html.includes('2026-12-04'));
 }
});

test('Dagster keeps validation, scheduling and deployment prerequisites visible in both languages',()=>{
 const checks={
  '':['passing validation does not prove an asset has executed successfully','Enable the schedule and keep dagster-daemon running','execution_timezone','an enabled automation condition sensor','A running webserver exposes /graphql','may introduce breaking changes','limited early access preview'],
  'zh/':['校验通过不代表资产已执行成功','OSS 部署需要启用对应调度，并保持 dagster-daemon 运行','execution_timezone','已启用的自动化条件传感器','运行中的 Webserver 通过 /graphql','可能出现破坏性变更','有限早期访问预览阶段'],
 };
 for(const [prefix,texts] of Object.entries(checks)){
  const html=fs.readFileSync(`out/${prefix}resources/scheduler/dagster.html`,'utf8');
  const main=html.match(/<div class="tool-main">[\s\S]*?<aside class="tool-aside"/)[0];
  for(const text of texts)assert(main.includes(text),prefix+text);
  const commands=main.match(/<section class="project-commands"[^>]*>[\s\S]*?<section class="project-references"[^>]*>/)[0];
  for(const command of ['dg --version','dg list defs','dg check defs','dg dev'])assert(commands.includes(command),prefix+command);
  const related=main.match(/<section class="project-related"[^>]*>[\s\S]*?<\/section>/)[0];
  for(const route of ['resources/scheduler','blog/agentic-data-stack-evaluation-framework','newsletter']){
   assert(related.includes('href="/'+prefix+route+'"'));
   assert(fs.existsSync('out/'+prefix+route+'.html'));
  }
 }
});

test('every Ontology tool publishes its localized capability evidence on its existing profile',()=>{
 for(const category of categories)for(const project of category.components){
  if(!project.ontologyEvidence)continue;
  for(const locale of ['en','zh']){
   const prefix=locale==='zh'?'/zh':'';
   const route=prefix+'/resources/'+category.slug+'/'+project.slug;
   const html=fs.readFileSync('out'+route+'.html','utf8');
   const references=html.match(/<section class="project-references"[^>]*>[\s\S]*?<\/section>/)?.[0];assert(references,route+' reference section');
   assert(plain(references).includes((locale==='zh'?'本体能力核查日期':'Ontology capability reviewed')+' · '+project.ontologyEvidence.reviewedAt),
    route+' current capability review is distinct from general source review');
   assert(html.includes('href="'+prefix+'/resources/ontology"'),route+' original profile links to capability category');
   for(const source of project.ontologyEvidence.sources){
    assert(references.includes('href="'+esc(source.url)+'"'),route+' capability source destination');
    assert(plain(references).includes(source.title[locale]),route+' translated capability source title');
    assert(plain(references).includes(source.description[locale]),route+' accurate capability and availability scope');
   }
   if(category.slug!=='ontology')assert(!fs.existsSync(`out${prefix}/resources/ontology/${project.slug}.html`),route+' no duplicated profile');
  }
 }
});

test('capability references merge without duplicating existing URLs or losing original localized references',()=>{
 const existing={title:'Official product or project reference',description:'Existing general overview.',url:'https://example.org/reference'};
 const added={url:'https://example.org/ontology',title:{en:'Ontology extension reference',zh:'本体扩展资料'},description:{en:'An experimental extension with explicit ontology mappings.',zh:'提供明确本体映射的实验性扩展。'}};
 const component={slug:'test-capability-reference',name:'Example',description:'Example project',externalLinks:[existing],
  ontologyEvidence:{mode:'extension',status:'experimental',availability:'experimental',reviewedAt:'2026-12-07',sources:[
   {url:existing.url,title:{en:'A second label for the same URL',zh:'同一链接的另一标签'},description:{en:'Duplicate source entry.',zh:'重复来源条目。'}},added,
  ]}};
 for(const locale of ['en','zh']){
  const {links}=projectDetails(component,locale);
  assert.deepEqual(links.map(link=>link.url),[existing.url,added.url],'each source URL appears once');
  assert.equal(links[0].title,locale==='en'?existing.title:'官方项目资料','original title or translation retained');
  assert.equal(links[0].description,locale==='en'?existing.description:'项目概览与技术信息的官方来源。','original scope retained');
  assert.deepEqual(links[1],{url:added.url,title:added.title[locale],description:added.description[locale]},'new capability evidence is fully localized');
 }
});
