const model=await import('./semantic-layer-example-model.mjs'+new URL(import.meta.url).search);
const embedding=await import('./semantic-layer-example-embed.mjs'+new URL(import.meta.url).search);
for(const root of document.querySelectorAll('.semantic-example')) {
  const zh=document.documentElement.lang.startsWith('zh');
  const fields=Object.fromEntries(['date','status','region'].map(name=>[name,root.querySelector(`[name="${name}"]`)]));
  const params=new URLSearchParams(location.search);
  const embedded=embedding.embeddedMode(params,window.self!==window.top);
  if(embedded){
    document.documentElement.classList.add('semantic-example-embedded');
    for(const detail of root.querySelectorAll('.demo-details details'))detail.open=false;
  }
  const initial=model.normalize(Object.fromEntries(params));
  for(const [name,field] of Object.entries(fields))field.value=initial[name];
  const number=value=>new Intl.NumberFormat(zh?'zh-CN':'en-US').format(value);
  let current;
  const track=(name,extra={})=>{if(typeof window.gtag==='function')window.gtag('event',name,{site_language:zh?'zh':'en',...extra});};
  function update(announce=false) {
    current=model.evaluate(Object.fromEntries(Object.entries(fields).map(([name,field])=>[name,field.value])));
    for(const [selector,value] of [['.demo-governed',current.valueAtOrderGrain],['.demo-naive',current.joinedValue],['.demo-overcount',current.overcount],['.demo-count',current.matched.length]])root.querySelector(selector).textContent=number(value);
    root.querySelector('.demo-sql').textContent=current.sql;
    root.querySelector('.demo-naive-sql').textContent=current.naiveSql;
    root.querySelector('.demo-definition').textContent=JSON.stringify(current.definition,null,2);
    const matched=new Set(current.matched.map(order=>order.order_id));
    for(const row of root.querySelectorAll('.demo-order-row')) {
      const included=matched.has(row.querySelector('th').textContent);
      row.classList.toggle('is-excluded',!included);
      row.querySelector('.demo-included').textContent=included?(zh?'计入':'Included'):(zh?'不计入':'Excluded');
    }
    const share=model.shareUrl(root.querySelector('.demo-share-base').value,current.filters);
    root.querySelector('.demo-share-url').value=share;
    root.querySelector('.demo-linkedin').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(share);
    root.querySelector('.demo-embed-code').value=embedding.embedMarkup(zh?'zh':'en',current.filters);
    document.querySelector('.demo-embed-open').href=embedding.exampleReturnUrl(zh?'zh':'en',current.filters);
    if(announce)track('semantic_example_change',{date_dimension:current.filters.date,status_scope:current.filters.status,region:current.filters.region});
  }
  root.querySelector('.demo-controls').addEventListener('change',()=>update(true));
  root.querySelector('.demo-reset').addEventListener('click',()=>{
    for(const [name,field] of Object.entries(fields))field.value=model.defaults[name];
    update(true);
  });
  root.querySelector('.demo-download-definition').addEventListener('click',event=>{
    const blob=new Blob([JSON.stringify(current.definition,null,2)+'\n'],{type:'application/json'});
    const href=URL.createObjectURL(blob);const link=event.currentTarget;
    link.href=href;setTimeout(()=>URL.revokeObjectURL(href),10000);
    track('semantic_definition_download');
  });
  root.querySelector('.demo-copy-link').addEventListener('click',async()=>{
    const field=root.querySelector('.demo-share-url');const status=root.querySelector('.demo-share-status');
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent=zh?'示例链接已复制。':'Example link copied.';
      track('share',{method:'copy_link',content_type:'semantic_example'});
    } catch {
      root.querySelector('.demo-share-fallback').hidden=false;field.focus();field.select();
      status.textContent=zh?'请复制下方已选中的链接。':'Copy the selected link below.';
    }
  });
  root.querySelector('.demo-linkedin').addEventListener('click',()=>track('share',{method:'linkedin',content_type:'semantic_example'}));
  root.querySelector('.demo-copy-embed').addEventListener('click',async()=>{
    const field=root.querySelector('.demo-embed-code'),status=root.querySelector('.demo-embed-status');
    try{
      await navigator.clipboard.writeText(field.value);
      status.textContent=zh?'嵌入代码已复制。':'Embed code copied.';
      track('share',{method:'copy_embed',content_type:'semantic_example'});
    }catch{
      field.focus();field.select();
      status.textContent=zh?'请复制上方已选中的嵌入代码。':'Copy the selected embed code above.';
    }
  });
  update();
  for(const field of Object.values(fields))field.disabled=false;
  root.querySelector('.demo-reset').disabled=false;
  root.querySelector('.demo-copy-link').disabled=false;
  root.querySelector('.demo-copy-embed').disabled=false;
  root.classList.add('is-ready');
}
