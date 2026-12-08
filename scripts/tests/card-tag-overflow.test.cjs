const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

// Model a bottom-aligned tag group: hiding a row moves the whole group down.
// A marker must fit in row three without that movement hiding earlier links.
function fixture(count=8,perRow=2){
 let observer,ready,available=true;
 const links=Array.from({length:count},()=>({hidden:false}));
 const more={hidden:true};
 const visible=()=>[...links,more].filter(n=>!n.hidden);
 const row=n=>Math.floor(visible().indexOf(n)/perRow)*30;
 const top=()=>500-Math.ceil(visible().length/perRow)*30;
 const group={querySelectorAll:()=>links,querySelector:()=>more,getBoundingClientRect:()=>({width:available?240:0,top:top()})};
 for(const node of [...links,more]){
  Object.defineProperty(node,'offsetTop',{get:()=>top()+row(node)});
  node.getBoundingClientRect=()=>({top:top()+row(node)});
 }
 vm.runInNewContext(fs.readFileSync('public/card-tag-overflow.js','utf8'),{
  document:{querySelectorAll:()=>[group],fonts:{ready:{then:fn=>ready=fn}}},
  window:{ResizeObserver:true},WeakMap,
  ResizeObserver:class{constructor(fn){observer=fn}observe(){}},
 });
 return{links,more,group,row,ready,resize(width){perRow=width;observer([{target:group,contentRect:{width:width*120}}]);},hide(){available=false;},show(){available=true;observer([{target:group,contentRect:{width:240}}]);}};
}
function check(f){
 const shown=f.links.filter(n=>!n.hidden);
 assert(shown.length>0,'At least one real tag remains visible');
 assert(shown.every((n,i)=>n===f.links[i]),'Visible tags preserve the original prefix');
 assert(new Set([...shown,...(!f.more.hidden?[f.more]:[])].map(f.row)).size<=3,'Tags and ellipsis fit within three rows');
 assert.equal(f.more.hidden,shown.length===f.links.length);
}
test('bottom-aligned cards retain real tags while reserving an ellipsis',()=>{
 const f=fixture();check(f);assert.equal(f.links.filter(n=>!n.hidden).length,5);
 f.ready();check(f);
});
test('resizing restores tags and filtering does not leave marker-only cards',()=>{
 const f=fixture();f.resize(4);check(f);assert(f.links.every(n=>!n.hidden));
 f.resize(1);check(f);assert.equal(f.links.filter(n=>!n.hidden).length,2);
 f.hide();f.ready();f.show();check(f);
});
test('short lists keep all tags and hide the overflow marker',()=>{
 const f=fixture(3);check(f);assert(f.links.every(n=>!n.hidden));assert(f.more.hidden);
});
