const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),ts=require('typescript');
const {execFileSync}=require('node:child_process');
const parseYaml=require('gray-matter').engines.yaml.parse;
const cache={};
function load(file){
 file=path.resolve(file);if(cache[file])return cache[file].exports;
 const m={exports:{}};cache[file]=m;
 new Function('require','exports','module',ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText)(name=>{
  const target=name.startsWith('@/')?path.resolve(name.slice(2)):name.startsWith('.')?path.resolve(path.dirname(file),name):null;
  return !target?require(name):target.endsWith('.json')?require(target):load(target+'.ts');
 },m.exports,m);return m.exports;
}
const {toolSubmissionFields,toolIssueUrl,toolIssueFormUrl,toolIssueBody,toolIssueTemplate,toolIssueForm,toolPromptPath,toolAgentPrompt,toolFieldOptions}=load('lib/tool-submissions.ts');
const {categories}=load('lib/categories.ts');
const {stackBlocks}=load('lib/stack-taxonomy.ts');

test('both GitHub forms parse as YAML and require every tool-page section except news',()=>{
 execFileSync(process.execPath,['scripts/generate-tool-submissions.cjs','--check']);
 assert.equal(new Set(toolSubmissionFields.map(f=>f.id)).size,toolSubmissionFields.length);
 assert.deepEqual(toolSubmissionFields.filter(f=>!f.required).map(f=>f.id),['updates']);
 const mapped=new Set(toolSubmissionFields.flatMap(f=>f.pageFields));
 for(const field of ['name','slug','website','overview.en','overview.zh','logo','categorySlugs','categoryDescriptions.en','categoryDescriptions.zh','ontologyEvidence','stackBlocks','stackLayers','mainFeatures','externalLinks','docsUrl','apiDocsUrl','github','license','cliSupport','cliDocsUrl','mcpSupport','mcpRole','agentSkills','integrationNotes','commandExamples','toolLearningPaths'])assert(mapped.has(field),field+' has an intake source');
 for(const locale of ['en','zh']){
  const form=parseYaml(fs.readFileSync('.github/ISSUE_TEMPLATE/'+toolIssueTemplate(locale),'utf8'));
  assert.deepEqual(form,toolIssueForm(locale),'valid generated YAML');
  const fields=form.body.filter(f=>f.type!=='markdown');
  assert.deepEqual(fields.map(f=>f.id),toolSubmissionFields.map(f=>f.id));
  for(const field of fields){
   const source=toolSubmissionFields.find(f=>f.id===field.id);
   assert.equal(field.validations.required,source.required);assert(field.attributes.label&&field.attributes.description);
   if(field.type==='textarea'&&source.required)assert.equal(field.attributes.value,source.placeholder[locale],'editable scaffolding stays visible inside the field');
   if(field.type==='dropdown'){assert(field.attributes.multiple);assert.deepEqual(field.attributes.options,toolFieldOptions(source,locale));}
  }
  assert.equal(fields.find(f=>f.id==='categories').attributes.options.length,categories.length);
  const blocks=fields.find(f=>f.id==='stack_blocks').attributes.options;
  for(const block of stackBlocks)assert(blocks.some(option=>option.startsWith(block.id+' — ')));
  assert(blocks.some(option=>option.startsWith('no-exact-block — ')),'frameworks need not select a false capability');
 }
});

test('agent prompts retain the complete checklist, real submission target and review/fallback instructions',()=>{
 for(const locale of ['en','zh']){
  const prompt=toolAgentPrompt(locale);
  assert.equal(fs.readFileSync('public'+toolPromptPath(locale),'utf8'),prompt);
  assert(prompt.includes(toolIssueFormUrl(locale)));
  for(const field of toolSubmissionFields){assert(prompt.includes('### '+field.label[locale]));for(const option of toolFieldOptions(field,locale))assert(prompt.includes(option));}
  for(const token of ['Datus-ai/agentic-data-stack-website','--body-file','[Tool]:','GA','CLI','MCP','Agent Skills'])assert(prompt.includes(token));
  assert(prompt.includes(locale==='zh'?'只有我确认草稿后才提交':'Submit only after I approve the draft'));
  assert(prompt.includes(locale==='zh'?'不要声称已经提交':'do not claim submission succeeded'));
  assert(prompt.includes(locale==='zh'?'不要自动创建 PR':'Do not create a PR'));
 }
});

test('final directory and every tool profile expose localized working submission paths',()=>{
 for(const locale of ['en','zh']){
  const prefix=locale==='zh'?'/zh':'';
  const html=fs.readFileSync(`out${prefix}/agentic-data-tools.html`,'utf8');
  assert(html.includes('href="#submit-tool"'));
  assert.equal((html.match(/id="submit-tool"/g)||[]).length,1);
  assert(html.includes(`href="${toolIssueUrl(locale).replaceAll('&','&amp;')}"`));
  assert(html.includes(locale==='zh'?'提交工具到目录':'Submit a tool to the directory'));
  assert(!html.includes('English or Chinese is welcome'));
  assert(!html.includes('中英文均可'));
  assert(html.includes(`href="${toolPromptPath(locale)}"`));
  assert.equal(fs.readFileSync('out'+toolPromptPath(locale),'utf8'),toolAgentPrompt(locale));
  assert(html.includes('class="button button-outline tool-prompt-copy"'));
  assert(html.includes('aria-controls="tool-entry-agent-prompt"'));
  assert(html.includes('id="tool-entry-agent-prompt"'));
  assert(html.includes('class="tool-prompt-status" role="status" aria-live="polite"'));
  assert(html.includes(locale==='zh'?'产品动态选填':'Product updates are optional'));
  for(const category of categories)for(const p of category.components){
   const profile=fs.readFileSync(`out${prefix}/resources/${category.slug}/${p.slug}.html`,'utf8');
   const panel=profile.match(/<section class="aside-card tool-contribute">[\s\S]*?<\/section>/)?.[0];assert(panel,p.slug);
   assert(panel.includes(`href="${prefix}/agentic-data-tools#submit-tool"`));
  }
 }
});


test('the website issue URL carries a complete editable Markdown template without a default-branch dependency',()=>{
 for(const locale of ['en','zh']){
  const url=new URL(toolIssueUrl(locale)),body=url.searchParams.get('body');
  assert.equal(url.origin,'https://github.com');assert.equal(url.pathname,'/Datus-ai/agentic-data-stack-website/issues/new');
  assert.equal(url.searchParams.get('title'),'[Tool]: ');
  assert(!url.searchParams.has('template'),'do not depend on an unmerged GitHub form');
  assert.equal(body,toolIssueBody(locale));
  assert(url.href.length<7500,'compact URL stays below typical request-line limits');
  for(const field of toolSubmissionFields)assert(body.includes('### '+field.label[locale]));
  assert(body.includes(locale==='zh'?'产品动态可留空':'Product updates are optional'));
  assert(!body.includes('English or Chinese is welcome'));assert(!body.includes('中英文均可'));
 }
});
