const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('public/analytics.js','utf8');
const KEY='ads-website-source-v1', TTL=30*60*1000;
function browser({path='/semantic-layer-example',query='',locale='en',host='agenticdatastack.org',protocol='https:',storage=new Map(),now=10000000,blocked=false,id='',tool=false,username='agentic-data-stack'}={}){
 const handlers={},scripts=[];let clock=now;
 const FakeDate=class extends Date{static now(){return clock;}};
 const document={currentScript:{getAttribute:name=>name==='data-newsletter'?username:id},
  documentElement:{lang:locale},referrer:'https://example.org/?email=private@example.com',
  querySelector:selector=>selector==='link[rel="canonical"]'?{href:'https://agenticdatastack.org'+path}:selector==='.tool-share'&&tool?{}:null,
  createElement:tag=>({tagName:tag.toUpperCase()}),head:{appendChild:node=>scripts.push(node)},
  addEventListener:(name,fn)=>(handlers[name]??=[]).push(fn)};
 const sessionStorage={getItem:key=>{if(blocked)throw Error('Blocked storage');return storage.get(key)||null;},
  setItem:(key,value)=>{if(blocked)throw Error('Blocked storage');storage.set(key,value);},
  removeItem:key=>{if(blocked)throw Error('Blocked storage');storage.delete(key);}};
 const window={};const context=vm.createContext({window,document,Date:FakeDate,URL,sessionStorage,
  location:{hostname:host,protocol,origin:protocol+'//'+host,href:protocol+'//'+host+path+query}});
 vm.runInContext(source,context);
 return {window,storage,scripts,context,setNow:value=>{clock=value;},submit:(form,extra={})=>{
  const event={target:form,defaultPrevented:false,preventDefault(){throw Error('Must not prevent native POST');},...extra};
  for(const fn of handlers.submit||[])fn(event);},calls:()=>JSON.stringify(window.dataLayer||[])};
}
function form({resource=false,consent=false,locale='en',placement='page',valid=true,action='https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack',own=true}={}){
 const fields=new Map([
  ['metadata__lang',{type:'hidden',value:locale==='zh'?'chinese':'english'}],
  ['metadata__name',{type:'text',value:'PRIVATE NAME'}],
  ['metadata__newsletter_consent',{type:resource?'checkbox':'hidden',value:'agreed',checked:consent}],
 ]);
 return {tagName:'FORM',action,fields,checkValidity:()=>valid,
  classList:{contains:name=>resource?name==='resource-request-form':own&&name==='compact-subscribe'},
  closest:selector=>({footer:'footer',hero:'.home-hero',article:'article', tool_sidebar: '.tool-aside', tool_intro: '.tool-subscribe-mobile'}[placement]===selector?{}:null),
  querySelector:selector=>{
   if(selector==='input[type="checkbox"][name="metadata__newsletter_consent"]')return resource?fields.get('metadata__newsletter_consent'):null;
   const match=selector.match(/^input\[name="(metadata__website_[a-z_]+)"\]$/);
   assert(match,'No personal input may be queried: '+selector);return fields.get(match[1])||null;},
  appendChild:node=>{assert(node.name.startsWith('metadata__website_'));assert(!fields.has(node.name),'No duplicate hidden fields');fields.set(node.name,node);},
  get elements(){throw Error('No personal input may be enumerated');}};
}
const data=f=>Object.fromEntries([...f.fields].filter(([k])=>k.startsWith('metadata__website_')).map(([k,v])=>[k,v.value]));
test('recognized link survives internal navigation and reaches the native form, without GA4',()=>{
 const first=browser({query:'?via=data-engineering-weekly-semantic-example&email=private@example.com&utm_source=SECRET#TOKEN'});
 assert.equal(first.scripts.length,0);assert.deepEqual(JSON.parse(first.storage.get(KEY)),{code:'data-engineering-weekly-semantic-example',at:10000000});
 for(const locale of ['en','zh']){
  const next=browser({path:locale==='zh'?'/zh/newsletter':'/newsletter',storage:first.storage,locale,now:10000001});
  const f=form({locale,placement:'footer'});next.submit(f);
  assert.deepEqual(data(f),{metadata__website_source:'data_engineering_weekly',metadata__website_campaign:'semantic_layer_example',metadata__website_form_location:'footer',metadata__website_form_kind:'newsletter'});
  assert.equal(f.fields.get('metadata__lang').value,locale==='zh'?'chinese':'english');
  assert.equal(f.fields.get('metadata__newsletter_consent').value,'agreed');
  assert.equal(next.calls(),'[]');assert(!JSON.stringify([...first.storage]).includes('private'));assert(!JSON.stringify(data(f)).includes('SECRET'));
 }
});

test('newsletter labels survive navigation without changing consent, language or later GA4 source',()=>{
 for(const locale of ['en','zh']){
  const prefix=locale==='zh'?'/zh':'';
  const first=browser({path:prefix+'/resources/semantic-layer/cube',query:'?via=biweekly-newsletter',locale});
  const next=browser({path:prefix+'/newsletter',storage:first.storage,locale,id:'G-ZC8VS99QS0'});
  const f=form({locale});next.submit(f);
  assert.equal(data(f).metadata__website_source,'newsletter');
  assert.equal(data(f).metadata__website_campaign,'biweekly_digest');
  assert.equal(f.fields.get('metadata__lang').value,locale==='zh'?'chinese':'english');
  assert.equal(f.fields.get('metadata__newsletter_consent').value,'agreed');
  const config=next.window.dataLayer.map(x=>Array.from(x)).find(x=>x[0]==='config')[2];
  assert.equal(config.campaign_source,undefined,'Internal navigation must not reattribute the visit');
  const resource=form({resource:true,consent:false,locale});next.submit(resource);
  assert.equal(resource.fields.get('metadata__newsletter_consent').checked,false);
 }
});
test('all predeclared source labels and profile shares remain consistent with GA4',()=>{
 for(const [code,path,channel,campaign] of [
  ['linkedin-metabase-guide','/resources/bi-tools/metabase','linkedin','metabase_guide'],
  ['linkedin-semantic-example','/semantic-layer-example','linkedin','semantic_layer_example'],
  ['embedded-semantic-example','/semantic-layer-example','community_embed','semantic_layer_example'],
  ['embedded-semantic-newsletter','/newsletter','community_embed','semantic_layer_example'],
  ['dbt-semantic-example','/semantic-layer-example','dbt_community','semantic_layer_example'],
  ['locally-optimistic-semantic-example','/semantic-layer-example','locally_optimistic','semantic_layer_example'],
  ['datatalks-semantic-example','/semantic-layer-example','datatalks_club','semantic_layer_example'],
  ['tool-profile-share','/resources/semantic-layer/cube','reader_share','tool_profiles'],
 ]){
  const b=browser({path,query:'?via='+code,id:'G-ZC8VS99QS0',tool:code==='tool-profile-share'});const f=form();b.submit(f);
  assert.equal(data(f).metadata__website_source,channel);assert.equal(data(f).metadata__website_campaign,campaign);
  assert.equal(b.window.adsWebsiteSource.current().channel,channel);assert(!b.calls().includes('PRIVATE NAME'));
 }
});
test('resource-only requests remain resource-only; consent and language are untouched',()=>{
 for(const consent of [false,true]){
  const b=browser({path:'/zh/semantic-layer-example',query:'?via=dbt-semantic-example',locale:'zh'});
  const f=form({resource:true,consent,locale:'zh'});b.submit(f);
  assert.equal(data(f).metadata__website_form_kind,'resources');assert.equal(f.fields.get('metadata__newsletter_consent').checked,consent);
  assert.equal(f.fields.get('metadata__lang').value,'chinese');assert.equal(f.fields.get('metadata__name').value,'PRIVATE NAME');
 }
});
test('tool entry points retain their distinct placement in both source metadata and GA4',()=>{
 for(const placement of ['tool_sidebar','tool_intro'])for(const locale of ['en','zh']){
  const b=browser({path:(locale==='zh'?'/zh':'')+'/resources/semantic-layer/cube',locale,id:'G-ZC8VS99QS0'});
  const f=form({placement,locale});b.submit(f);
  assert.equal(data(f).metadata__website_form_location,placement);
  assert.equal(data(f).metadata__website_form_kind,'newsletter');
  assert.equal(f.fields.get('metadata__lang').value,locale==='zh'?'chinese':'english');
  assert.equal(f.fields.get('metadata__newsletter_consent').value,'agreed');
  const calls=b.window.dataLayer.map(args=>Array.from(args)).filter(call=>call[1]==='newsletter_signup_submit');
  assert.equal(calls.length,1);assert.equal(calls[0][2].form_location,placement);
  assert.equal(calls[0][2].site_language,locale);assert(!b.calls().includes('PRIVATE NAME'));
 }
});
test('missing, expired, future, malformed and forged source values stay unattributed',()=>{
 for(const record of [null,'{invalid',JSON.stringify({code:'unknown@private.com',at:10000000}),
  JSON.stringify({code:'__proto__',at:10000000}),JSON.stringify({code:'constructor',at:10000000}),
  JSON.stringify({code:'linkedin-semantic-example',at:10000001}),
  JSON.stringify({code:'linkedin-semantic-example',at:10000000-TTL-1}),
  JSON.stringify({code:'linkedin-semantic-example',at:'10000000'})]){
  const storage=new Map(record?[[KEY,record]]:[]);const b=browser({path:'/newsletter',storage});const f=form();b.submit(f);
  assert.equal(data(f).metadata__website_source,'unattributed');assert.equal(data(f).metadata__website_campaign,'none');
 }
});
test('unknown/duplicate labels and wrong destinations cannot create attribution',()=>{
 for(const [path,query,tool] of [
  ['/semantic-layer-example','?via=unknown@private.com',false],
  ['/semantic-layer-example','?via=linkedin-semantic-example&via=dbt-semantic-example',false],
  ['/newsletter','?via=linkedin-semantic-example',false],
  ['/semantic-layer-example','?utm_source=private',false],
  ['/resources/semantic-layer/cube','?via=tool-profile-share',false],
  ['/newsletter','?via=tool-profile-share',true],
 ]){const b=browser({path,query,tool});const f=form();b.submit(f);assert.equal(data(f).metadata__website_source,'unattributed');assert(!b.storage.has(KEY));}
});
test('only the most recent recognized link within 30 minutes labels a submission',()=>{
 const storage=new Map();browser({query:'?via=dbt-semantic-example',storage});
 browser({query:'?via=linkedin-semantic-example',storage,now:10000010});
 const b=browser({path:'/newsletter',storage,now:10000020});let f=form();b.submit(f);assert.equal(data(f).metadata__website_source,'linkedin');
 b.setNow(10000010+TTL+1);f=form();b.submit(f);assert.equal(data(f).metadata__website_source,'unattributed');
});
test('storage denial and repeated execution never block submission or duplicate fields',()=>{
 const b=browser({query:'?via=dbt-semantic-example',blocked:true});const f=form();b.submit(f);
 assert.equal(data(f).metadata__website_source,'dbt_community');
 vm.runInContext(source,b.context);b.submit(f);assert.equal(Object.keys(data(f)).length,4);
 b.setNow(10000000+TTL+1);b.submit(f);assert.equal(data(f).metadata__website_source,'unattributed');
});
test('preview hosts, unrelated forms, other newsletters and canceled attempts are untouched',()=>{
 for(const options of [{host:'localhost'},{host:'127.0.0.1'},{host:'preview.example.org'},{protocol:'http:'}]){
  const b=browser({...options,query:'?via=dbt-semantic-example'});const f=form();b.submit(f);assert.deepEqual(data(f),{});assert.equal(b.storage.size,0);
 }
 const b=browser({query:'?via=dbt-semantic-example'});
 for(const config of [{valid:false},{own:false},{action:'https://buttondown.com/api/emails/embed-subscribe/other-newsletter'},
  {action:'https://evil.example/api/emails/embed-subscribe/agentic-data-stack'}]){const f=form(config);b.submit(f);assert.deepEqual(data(f),{});}
 const canceled=form();b.submit(canceled,{defaultPrevented:true});assert.deepEqual(data(canceled),{});
});
test('metadata insertion failures cannot cancel or replace native form POST',()=>{
 const b=browser({query:'?via=dbt-semantic-example'});const f=form();f.appendChild=()=>{throw Error('DOM failure');};
 assert.doesNotThrow(()=>b.submit(f));assert.equal(f.action,'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack');
});
