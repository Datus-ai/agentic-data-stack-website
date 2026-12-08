export const PAGE_SIZE = 20;
export function formatRequest(request) {
  const quote=value=>/^[A-Za-z0-9_./:,=-]+$/.test(value)?value:"'"+value.replaceAll("'","'\"'\"'")+"'";
  return ['dosi',...request,'--model','dosi','--db','warehouse/lakeshore_retail.duckdb','--execute','--format','json'].map(quote).join(' ');
}
export function resolveState(data, search) {
  const params = new URLSearchParams(search);
  const candidate = params.get('view');
  const view = Object.hasOwn(data.views,candidate) ? candidate : 'stock-low';
  const place = params.get('location');
  return {view,location:Object.hasOwn(data.views[view].snapshots,place) ? place : 'all'};
}
export function getSelection(data, state, page=0) {
  const view = data.views[state.view];
  const snapshot = view.snapshots[state.location];
  const pages = Math.max(1,Math.ceil(snapshot.rows.length/PAGE_SIZE));
  const current = Math.max(0,Math.min(Number.isInteger(page)?page:0,pages-1));
  return {view,snapshot,pages,page:current,rows:snapshot.rows.slice(current*PAGE_SIZE,(current+1)*PAGE_SIZE),columns:view.snapshots.all.columns};
}

async function initialize() {
  const root = document.querySelector('#ontology-explorer');
  if (!root) return;
  const zh = document.documentElement.lang.toLowerCase().startsWith('zh'), locale=zh?'zh':'en';
  const $ = selector => root.querySelector(selector);
  const controls=$('.ontology-example-controls'), viewControl=$('[name="view"]'), placeControl=$('[name="location"]');
  try {
    const version=new URL(import.meta.url).searchParams.get('v')||'1';
    const response=await fetch('/ontology-example-data.json?v='+encodeURIComponent(version));
    if(!response.ok) throw new Error('Snapshot unavailable');
    const data=await response.json();
    if(data.schemaVersion!==1) throw new Error('Unknown snapshot schema');
    let state=resolveState(data,window.location.search), page=0;
    const set=(selector,value)=>{$(selector).textContent=value;};
    const cell=(tag,value)=>{const element=document.createElement(tag);element.textContent=String(value??'—');return element;};
    function updateGraph(graph) {
      for(const [selector,key] of [['root','root'],['note','note'],['first','first'],['second','second'],['role1','role1'],['role2','role2']]) set('.ontology-graph-'+selector,graph[key]);
      set('#ontology-live-title',data.views[state.view].path);
      set('#ontology-live-desc',data.views[state.view].description[locale]);
      const first=$('.ontology-live-target1'), second=$('.ontology-live-target2');
      first.setAttribute('transform',graph.chain?'translate(-310 85)':'');
      second.setAttribute('transform',graph.chain?'translate(0 -85)':'');
      const paths=graph.chain?['M320 150H370','M660 150H680']:['M320 150H470V65H680','M320 150H470V235H680'];
      for(const n of [1,2]) {
        const edge=$('.edge-'+n);edge.classList.toggle('is-active',graph.active.includes(n));
        edge.querySelector('path').setAttribute('d',paths[n-1]);
        const label=edge.querySelector('text');label.setAttribute('x',graph.chain?(n===1?'324':'672'):'490');label.setAttribute('y',graph.chain?'97':(n===1?'46':'216'));
        if(graph.chain && n===2) {label.setAttribute('x','740');label.setAttribute('y','97');}
      }
    }
    function render(syncUrl=true) {
      const selection=getSelection(data,state,page);page=selection.page;
      const {view,snapshot,rows,columns,pages}=selection;
      viewControl.value=state.view;placeControl.value=state.location;
      set('.ontology-current-title',view.title[locale]);set('.ontology-current-description',view.description[locale]);set('.ontology-current-path',view.path);set('.ontology-current-rule',view.rule);set('.ontology-current-grain',view.grain[locale]);
      set('.ontology-business-meaning',view.businessMeaning[locale]);set('.ontology-business-next-step',view.nextStep[locale]);set('.ontology-empty',view.empty[locale]);
      updateGraph(view.graph);
      const mapping=$('.ontology-current-mappings');mapping.replaceChildren();
      for(const [concept,field] of view.mappings){const box=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.append(cell('code',concept));dd.append(cell('code',field));box.append(dt,dd);mapping.append(box);}
      const header=$('.ontology-result-table thead tr');header.replaceChildren();for(const label of view.headers[locale]){const th=cell('th',label);th.scope='col';header.append(th);}
      const body=$('.ontology-result-table tbody');body.replaceChildren();for(const row of rows){const tr=document.createElement('tr');for(const column of columns)tr.append(cell('td',row[column]));body.append(tr);}
      set('.ontology-result-status',zh?`共 ${snapshot.rows.length} 条记录${snapshot.rows.length?`，显示 ${page*PAGE_SIZE+1}–${page*PAGE_SIZE+rows.length}`:''}`:`${snapshot.rows.length} records${snapshot.rows.length?`; showing ${page*PAGE_SIZE+1}–${page*PAGE_SIZE+rows.length}`:''}`);
      set('.ontology-table-caption',view.title[locale]+' · '+(state.location==='all'?(zh?'全部地点':'All locations'):data.locations.find(place=>place.location_id===state.location).name));
      $('.ontology-empty').hidden=!!snapshot.rows.length;$('.ontology-prev').disabled=page===0;$('.ontology-next').disabled=page===pages-1;set('.ontology-page-label',`${page+1} / ${pages}`);
      set('.ontology-current-request',formatRequest(snapshot.request));set('.ontology-current-sql',snapshot.sql);
      if(syncUrl){const url=new URL(window.location.href);url.search='';if(state.view!=='stock-low')url.searchParams.set('view',state.view);if(state.location!=='all')url.searchParams.set('location',state.location);window.history.replaceState(null,'',url);}
    }
    controls.addEventListener('submit',event=>event.preventDefault());
    controls.addEventListener('change',()=>{state={view:viewControl.value,location:placeControl.value};page=0;render();});
    controls.addEventListener('reset',event=>{event.preventDefault();state={view:'stock-low',location:'all'};page=0;render();});
    for(const link of root.querySelectorAll('.ontology-scenario-card')) link.addEventListener('click',event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();state=resolveState(data,new URL(link.href).search);page=0;render();controls.scrollIntoView({behavior:'smooth',block:'start'});});
    $('.ontology-prev').addEventListener('click',()=>{page--;render(false);});$('.ontology-next').addEventListener('click',()=>{page++;render(false);});
    window.addEventListener('popstate',()=>{state=resolveState(data,window.location.search);page=0;render(false);});
    $('.ontology-copy').addEventListener('click',async()=>{const url=new URL(window.location.pathname+window.location.search,window.location.origin).href;try{await navigator.clipboard.writeText(url);set('.ontology-copy-status',zh?'已复制当前示例链接。':'Example link copied.');$('.ontology-copy-fallback').hidden=true;}catch{const fallback=$('.ontology-copy-fallback');fallback.value=url;fallback.hidden=false;fallback.focus();fallback.select();set('.ontology-copy-status',zh?'请复制下方链接。':'Copy the link below.');}});
    for(const element of root.querySelectorAll('.ontology-example-controls select,.ontology-reset,.ontology-copy')) element.disabled=false;
    $('.ontology-js-note').hidden=true;render();root.dataset.ready='true';
  }catch {setNote();}
  function setNote(){const note=$('.ontology-js-note');note.hidden=false;note.textContent=zh?'交互数据暂未加载，仍可阅读默认关系、映射和结果。请刷新重试。':'Interactive data could not load. The default relationships, mappings and results remain readable. Reload to try again.';}
}
if(typeof document!=='undefined')initialize();
