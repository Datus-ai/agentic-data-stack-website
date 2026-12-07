const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const fullScript=readFileSync('scripts/designer-theme/assets/site.js','utf8');
const start=fullScript.indexOf('// Keep only submission intent,');
const end=fullScript.indexOf('\n})();',start)+'\n})();'.length;
assert(start>=0&&end>start,'Receipt interaction must be present');
const script=fullScript.slice(start,end);
function run({kind='resources',newsletter=false,confirmed=false,locale='zh',pageLocale=locale,missing=false,expired=false,blocked=false,browserLocale='en'}={}) {
 const nodes=Object.fromEntries(['title','lead','verification','consent'].map(k=>['.receipt-'+k,{textContent:'generic',hidden:k==='consent'}]));
 let saved=missing?null:JSON.stringify({kind,newsletter,locale,at:Date.now()-(expired?86400001:0)}),submit,redirect;
 const form={classList:{contains:()=>kind==='resources'},querySelector:()=>({checked:newsletter}),addEventListener:(_,handler)=>submit=handler};
 const receipt={classList:{contains:()=>confirmed},querySelector:s=>nodes[s]};
 vm.runInNewContext(script,{
  document:{documentElement:{lang:pageLocale},querySelectorAll:()=>[form],querySelector:()=>receipt},
  sessionStorage:{getItem:()=>{if(blocked)throw Error();return saved},setItem:(_,v)=>{if(blocked)throw Error();saved=v}},
  navigator:{language:browserLocale,languages:[browserLocale]},location:{replace:v=>redirect=v},Date,JSON
 });
 return {nodes,submit,saved:()=>JSON.parse(saved),redirect};
}
test('resource receipt distinguishes optional newsletter consent',()=>{
 const a=run();assert.match(a.nodes['.receipt-lead'].textContent,/PPT/);assert.match(a.nodes['.receipt-consent'].textContent,/未选择/);
 assert.match(run({newsletter:true}).nodes['.receipt-consent'].textContent,/同时选择/);
});
test('newsletter confirmation and resource email verification are separate',()=>{
 const a=run({kind:'newsletter',confirmed:true});assert.match(a.nodes['.receipt-title'].textContent,/邮箱已确认/);assert.equal(a.nodes['.receipt-consent'].hidden,true);
 assert.equal(run({confirmed:true}).nodes['.receipt-verification'].hidden,true);
});
test('missing, expired and blocked context keeps generic copy',()=>{
 for(const options of [{missing:true},{expired:true},{blocked:true}])assert.equal(run(options).nodes['.receipt-title'].textContent,'generic');
});
test('matches language and stores no personal form fields',()=>{
 assert.equal(run({pageLocale:'en'}).redirect,'/zh/newsletter/submitted');
 const a=run();a.submit();assert.deepEqual(Object.keys(a.saved()).sort(),['at','kind','locale','newsletter']);
 assert.doesNotThrow(()=>run({blocked:true}).submit());
});

test('neutral receipt falls back to browser language without looping',()=>{
 assert.equal(run({missing:true,pageLocale:'en',browserLocale:'zh-CN'}).redirect,'/zh/newsletter/submitted');
 assert.equal(run({missing:true,confirmed:true,pageLocale:'en',browserLocale:'zh-TW'}).redirect,'/zh/newsletter/confirmed');
 assert.equal(run({blocked:true,pageLocale:'en',browserLocale:'zh-CN'}).redirect,'/zh/newsletter/submitted');
 assert.equal(run({missing:true,pageLocale:'zh',browserLocale:'zh-CN'}).redirect,undefined);
 assert.equal(run({locale:'en',browserLocale:'zh-CN'}).redirect,undefined);
});
