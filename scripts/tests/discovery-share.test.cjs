const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {shareURL}=require('../../public/discovery-share');
const options={category:['semantic-layer','agent-memory'],layer:['agent-infra'],block:['ontology'],type:['open-source'],tag:['evaluation']};
test('shared views use production URLs and preserve combined recognized filters in either language',()=>{
 for(const prefix of ['', '/zh'])for(const path of ['/agentic-data-tools','/insights','/resources']){
  const u=new URL(shareURL(prefix+path,{category:'agent-memory',type:'open-source',q:'  记忆 & context  '},options));
  assert.equal(u.origin,'https://agenticdatastack.org');assert.equal(u.pathname,prefix+path);
  assert.equal(u.searchParams.get('q'),'记忆 & context');assert.equal(u.searchParams.get('type'),'open-source');assert.equal(u.searchParams.get('category'),'agent-memory');
 }
});
test('unrelated parameters, invalid selections and fragments cannot travel in a copied view',()=>{
 const u=new URL(shareURL('/insights',{tag:'evaluation',type:'invalid',email:'private@example.invalid',utm_source:'untrusted',via:'whatever',hash:'secret'},options));
 assert.deepEqual([...u.searchParams],[['tag','evaluation']]);assert.equal(u.hash,'');
 assert.throws(()=>shareURL('//evil.invalid',{},options));assert.throws(()=>shareURL('/resources/some-tool',{},options));
});
test('search text is encoded as data and oversized or control-bearing text is refused',()=>{
 assert(new URL(shareURL('/resources',{q:'<script> & " #'},options)).searchParams.get('q').startsWith('<script>'));
 assert.throws(()=>shareURL('/resources',{q:'x'.repeat(161)},options));
 assert.throws(()=>shareURL('/resources',{q:'x\ny'},options));
});
test('an empty selection produces the clean directory URL',()=>{
 assert.equal(shareURL('/agentic-data-tools',{q:'  ',category:''},options),'https://agenticdatastack.org/agentic-data-tools');
});
test('all exported hubs provide one progressive sharing control with a versioned local asset',()=>{
 for(const prefix of ['', 'zh/'])for(const path of ['agentic-data-tools','insights','resources']){
  const html=fs.readFileSync('out/'+prefix+path+'.html','utf8');
  assert.equal((html.match(/<button[^>]*class="[^"]*discovery-share-button[^"]*"/g)||[]).length,1);
  assert.match(html,/<button[^>]*class="[^"]*discovery-share-button[^"]*"[^>]*hidden/);
  assert.match(html,/discovery-share\.js\?v=[a-f0-9]{12}/);
  assert.match(html,/class="discovery-share-manual"[^>]*hidden/);
  assert(html.includes('metadata__newsletter_consent'));assert(html.includes('metadata__lang'));
 }
 assert.equal(fs.readFileSync('out/discovery-share.js','utf8'),fs.readFileSync('public/discovery-share.js','utf8'));
});
