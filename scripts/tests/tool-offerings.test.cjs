const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const load=require('../lib/load-typescript.cjs')(process.cwd());
const {categories}=load(path.resolve('lib/categories.ts'));
const {toolOffering,offeringKinds,offeringLabels}=load(path.resolve('lib/tool-offerings.ts'));
const records=require('../../content/tool-offerings.json');
const projects=categories.flatMap(category=>category.components);
const detailLabel=(html,kind,locale)=>html.includes('offering-'+kind)&&html.includes(offeringLabels[kind][locale]);

test('every current tool has a dated first-party classification, including service versus SDK boundaries',()=>{
 for(const project of projects){
  const value=toolOffering(project);
  if(records[project.slug]){
   assert.match(value.reviewedAt,/^\d{4}-\d{2}-\d{2}$/);
   assert.equal(new Date(value.reviewedAt).toISOString().slice(0,10),value.reviewedAt);
  }
  else assert(project.license&&project.github,project.slug+' explicit project license');
  assert(Object.hasOwn(offeringLabels,value.kind));
  assert.equal(new URL(value.sourceUrl).protocol,'https:');assert(value.license&&value.note.en&&value.note.zh);
 }
 for(const slug of ['dbt-semantic-layer','zep','composio','arcade','snowflake','databricks','dosi'])assert.equal(records[slug].kind,'commercial',slug);
 for(const slug of ['airbyte','arize-phoenix'])assert.equal(records[slug].kind,'source-available',slug);
 for(const slug of ['unity-catalog','datusai','memsearch','deepnote','langfuse'])assert.equal(records[slug].kind,'open-source',slug);
 assert(records.composio.note.en.includes('SDK'));assert(records.zep.note.en.includes('Graphiti'));
});

test('a public repository alone or an unspecified license never implies an open-source product',()=>{
 for(const license of [undefined,'Open Source','Commercial','Elastic-2.0','BUSL-1.1'])assert.throws(()=>toolOffering({slug:'new-tool',github:'https://github.com/example/sdk',license}),/Review/);
 assert.throws(()=>toolOffering({slug:'new-tool',github:'https://github.com/example',license:'Apache-2.0'}),/Review/);
 const nvidia=toolOffering({slug:'nvidia-auto-ontology',github:'https://github.com/NVIDIA/auto-ontology',license:'Apache-2.0'});
 assert.equal(nvidia.kind,'open-source');assert.equal(nvidia.license,'Apache-2.0');
});

test('all bilingual directory cards, category entries, tool profiles and comparison records agree',()=>{
 for(const locale of ['en','zh']){
  const prefix=locale==='zh'?'zh/':'',hub=fs.readFileSync('out/'+prefix+'agentic-data-tools.html','utf8');
  const cards=hub.match(/<article\b[^>]*\bdiscovery-card\b[\s\S]*?<\/article>/g)||[];
  assert.equal(cards.length,projects.length);
  for(const kind of Object.keys(offeringLabels))assert(hub.includes(`value="${kind}"`));
  const comparison=JSON.parse(fs.readFileSync('out/'+prefix+'compare-tools.html','utf8').match(/<script id="comparison-catalog-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  for(const category of categories)for(const project of category.components){
   const offering=toolOffering(project),marker='offering-'+offering.kind,label=offeringLabels[offering.kind][locale];
   const route='/'+prefix+'resources/'+category.slug+'/'+project.slug;
   const card=cards.find(card=>card.includes(`href="${route}"`));assert(card,route);
   assert(card.includes(marker)&&card.includes(label),route+' directory label');
   for(const kind of offeringKinds(offering)){assert(card.includes('offering-'+kind)&&card.includes('kind-'+kind),route+' all labels and filters');assert(detailLabel(comparison[project.slug],kind,locale));}assert(card.includes('kind-'+offering.kind));
   const detail=fs.readFileSync('out'+route+'.html','utf8');assert(detail.includes(marker)&&detail.includes(label));
   assert(detail.includes('class="tool-offering-details"'));assert(detail.includes(offering.sourceUrl.replaceAll('&','&amp;')));
   const categoryHtml=fs.readFileSync('out/'+prefix+'resources/'+category.slug+'.html','utf8');assert(categoryHtml.includes(label),route+' category label');
   assert(comparison[project.slug].includes(marker)&&comparison[project.slug].includes(label));
  }
 }
});

test('dual offerings have positive commercial evidence; unrelated vendor products do not make projects commercial',()=>{
 for(const [slug,r] of Object.entries(records)){if((r.additionalKinds||[]).includes('commercial')){assert(r.commercialEdition?.name,slug);assert.equal(new URL(r.commercialEdition.sourceUrl).protocol,'https:');}}
 for(const slug of ['cube','clickhouse','metabase','lightdash','deepnote','langfuse','mem0','e2b','evermind','nebulagraph'])assert.deepEqual(offeringKinds(records[slug]),['open-source','commercial']);
 assert.deepEqual(offeringKinds(records.airbyte),['source-available','commercial']);
 for(const slug of ['apache-polaris','apache-airflow','memsearch','pydanticai','ragas','datusai'])assert.deepEqual(offeringKinds(records[slug]),['open-source']);
});
