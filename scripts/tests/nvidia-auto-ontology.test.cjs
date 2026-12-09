const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const load=require('../lib/load-typescript.cjs')(process.cwd());
const {categories,getCategoryProjects}=load(path.resolve('lib/categories.ts'));
const project=categories.flatMap(c=>c.components).find(p=>p.slug==='nvidia-auto-ontology');
test('NVIDIA has one canonical ontology profile and a semantic-layer membership with native release evidence',()=>{
 assert.equal(categories.flatMap(c=>c.components).filter(p=>p.slug===project.slug).length,1);
 assert.equal(categories.find(c=>c.components.includes(project)).slug,'ontology');
 assert.equal(project.github,'https://github.com/NVIDIA/auto-ontology');assert.equal(project.license,'Apache-2.0');
 for(const id of ['ontology','semantic-layer'])assert(getCategoryProjects(id).some(p=>p.component.slug===project.slug));
 assert.equal(project.ontologyEvidence.status,'released');assert.equal(project.cliSupport,false);assert.equal(project.agentSkills.length,3);
});
test('both final exports include complete localized content, integrations, logo, share cards and canonical metadata',()=>{
 for(const prefix of ['','zh/']){
  const route='/'+prefix+'resources/ontology/'+project.slug,html=fs.readFileSync('out'+route+'.html','utf8');
  assert(html.includes('https://agenticdatastack.org'+route));assert(html.includes('Apache-2.0'));
  for(const marker of ['tool-features','tool-references','tool-related','tool-share','MCP','nvidia-ontology-setup'])assert(html.includes(marker));
  assert(html.includes(prefix?'专家':'expert'));assert(!html.includes('Ontology · GA'));
  const hub=fs.readFileSync('out/'+prefix+'agentic-data-tools.html','utf8');assert(hub.includes('href="'+route+'"'));assert(hub.includes(project.logo));
  assert(fs.readFileSync('out/sitemap.xml','utf8').includes('https://agenticdatastack.org'+route));
 }
 assert(fs.existsSync('out'+project.logo));assert(fs.existsSync('out/images/tool-profiles/nvidia-auto-ontology-en.png'));assert(fs.existsSync('out/images/tool-profiles/nvidia-auto-ontology-zh.png'));
});
