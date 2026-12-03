const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const cache={};
function load(file){file=path.resolve(file);if(cache[file])return cache[file].exports;const m={exports:{}};cache[file]=m;new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>name.endsWith('.json')?require(path.resolve(path.dirname(file),name)):name.startsWith('.')?load(path.resolve(path.dirname(file),name+'.ts')):require(name),m.exports,m);return m.exports;}
const {categories}=load('lib/categories.ts');
const translated=JSON.parse(fs.readFileSync('content/zh/project-details.json','utf8'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll("'",'&#x27;').replaceAll('<','&lt;').replaceAll('>','&gt;');
test('every project exposes the same features and reference destinations in both languages',()=>{
 for(const category of categories)for(const project of category.components){
  const en=fs.readFileSync(`out/resources/${category.slug}/${project.slug}.html`,'utf8');
  const zh=fs.readFileSync(`out/zh/resources/${category.slug}/${project.slug}.html`,'utf8');
  assert(!zh.includes('完整技术特性和第三方资料保留在英文资源页'));
  const counts=html=>(html.match(/<section class="project-features">[\s\S]*?<\/section>/)?.[0].match(/<li>/g)||[]).length;
  assert.equal(counts(en),project.mainFeatures?.length||0,project.slug+' English features');
  assert.equal(counts(zh),counts(en),project.slug+' Chinese features');
  for(const feature of translated[project.slug]?.mainFeatures||[])assert(zh.includes(esc(feature)),project.slug+' translated feature');
  for(const reference of project.externalLinks||[])for(const html of [en,zh])assert(html.includes('href="'+esc(reference.url)+'"'),project.slug+' '+reference.url);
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

test('all project pages retain the designer main column and information sidebar',()=>{
 for(const category of categories)for(const project of category.components)for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}resources/${category.slug}/${project.slug}.html`,'utf8');
  assert(html.includes('site-width tool-layout project-detail-body'),project.slug+' layout');
  assert(html.includes('class="tool-main"'),project.slug+' main content');
  assert(html.includes('class="tool-aside"'),project.slug+' sidebar');
  assert(html.includes('class="project-about"'),project.slug+' overview');
  const aside=html.slice(html.indexOf('<aside class="tool-aside"'));
  assert(aside.includes('class="aside-card"'),project.slug+' sidebar cards');
  if(project.cliSupport)assert(aside.includes('<h3>CLI</h3>'),project.slug+' CLI card');
  if(project.mcpSupport)assert(aside.includes(project.mcpRole==='client'||project.mcpRole==='gateway'?(prefix?'MCP 接入':'MCP Integration'):(prefix?'MCP 服务':'MCP Server')),project.slug+' MCP card');
  if(project.agentSkills?.length)assert(aside.includes('Agent Skills'),project.slug+' skills');
 }
 const cube=fs.readFileSync('out/resources/semantic-layer/cube.html','utf8');
 for(const title of ['About Cube','Key Features','External Links','Links','MCP Server','CLI','Playground'])assert(cube.includes('>'+title+'</h'),title);
});

test('all 38 additions contain researched bilingual content and explicit integration evidence',()=>{
 const enrichment=require('../../content/project-enrichment.json');
 const sources=require('../../content/project-research-sources.json');
 assert.equal(Object.keys(enrichment).length,38);
 for(const [slug,project] of Object.entries(enrichment)){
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
  const related=html.match(/<section class="project-related">[\s\S]*?<\/section>/)?.[0];
  assert(related);
  for(const route of ['resources/semantic-layer','blog/agentic-data-stack-evaluation-framework','newsletter']){
   assert(related.includes('href="/'+prefix+route+'"'));
   assert(fs.existsSync('out/'+prefix+route+'.html'));
  }
  assert(html.includes('class="tool-main"')&&html.includes('class="tool-aside"'));
 }
});
