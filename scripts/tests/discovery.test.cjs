const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const taxonomy=JSON.parse(fs.readFileSync('content/stack-taxonomy.json'));
test('taxonomy has stable unique homepage layers and blocks',()=>{
 assert.equal(taxonomy.layers.length,3);assert.equal(taxonomy.blocks.length,26);
 assert.equal(new Set(taxonomy.blocks.map(b=>b.id)).size,26);
 for(const b of taxonomy.blocks){assert(taxonomy.layers.some(l=>l.id===b.layer));assert(b.label.en&&b.label.zh);}
});
test('exported hubs preserve filters and navigation in both languages',()=>{
 for(const prefix of ['','zh/'])for(const kind of ['agentic-data-tools','insights','resources']){
  const html=fs.readFileSync(`out/${prefix}${kind}.html`,'utf8');assert(html.includes('discovery-grid'));
  const form=html.match(/<form[^>]*class="discovery-filters"[\s\S]*?<\/form>/)?.[0];assert(form);
  assert(!form.includes('embed-subscribe'));for(const field of ['category','layer','block','type','tag','q'])assert(form.includes(`name="${field}"`));
 }
});
function filtered(search=''){
 const fields=Object.fromEntries(['category','layer','block','type','tag','q'].map(n=>[n,{value:''}]));fields.namedItem=n=>fields[n];
 const events={};const form={elements:fields,addEventListener:(n,f)=>events[n]=f};
 const cards=[['category-semantic-layer','layer-modern-data-stack','block-semantic-layer','tag-semantic-layer','tag-architecture','kind-practice'],['category-agent-memory','layer-agent-infra','block-agent-memory','tag-agent-memory','kind-industry']].map((classes,i)=>({classList:{contains:v=>classes.includes(v)},textContent:i?'Memory update':'Semantic practice',hidden:false}));
 const count={},empty={};let changed;
 const hub={querySelector:s=>s==='.discovery-filters'?form:s==='.discovery-count'?count:s==='.discovery-empty'?empty:null,querySelectorAll:()=>cards};
 const script=fs.readFileSync('scripts/designer-theme/assets/site.js','utf8').split('// Shared Stack filters:')[1];
 vm.runInNewContext('// Shared Stack filters:'+script,{document:{querySelectorAll:()=>[hub],documentElement:{lang:'en'}},location:{search,href:'https://example.org/insights'+search},URLSearchParams,URL,history:{replaceState:(_,__,v)=>changed=v},setTimeout:f=>f()});
 return {cards,fields,events,count,empty,url:()=>changed};
}
test('shared URLs and combined filtering work without cross-layer matches',()=>{
 const a=filtered('?block=agent-memory');assert(a.cards[0].hidden);assert(!a.cards[1].hidden);
 a.fields.layer.value='modern-data-stack';a.events.change();assert(a.empty.hidden===false);assert.equal(a.count.textContent,'0 entries');
 assert(a.url().includes('layer=modern-data-stack'));
});
test('keyword search and reset restore entries',()=>{
 const a=filtered();a.fields.q.value='semantic';a.events.input();assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.q.value='';a.events.reset();assert(a.cards.every(c=>!c.hidden));assert.equal(a.count.textContent,'2 entries');
});

test('asset versions change with the stylesheet and script contents',()=>{
 const html=fs.readFileSync('out/zh/agentic-data-tools.html','utf8');
 assert.match(html,/site\.css\?v=[a-f0-9]{12}/);
 assert.match(html,/site\.js\?v=[a-f0-9]{12}/);
});

test('project categories filter independently and combine with Stack tags',()=>{
 const a=filtered('?category=semantic-layer');assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.layer.value='agent-infra';a.events.change();assert(a.cards.every(c=>c.hidden));
 assert(a.url().includes('category=semantic-layer'));
});
test('all project cards have local logos, category links and working detail pages',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  const cards=html.match(/<article class="discovery-card[\s\S]*?<\/article>/g)||[];
  assert(cards.length>32);
  for(const card of cards){
   const logo=card.match(/src="(\/images\/projects\/[^"?]+)"/);assert(logo,card.slice(0,100));assert(fs.existsSync('public'+logo[1]));
   const href=card.match(/<h[23]><a href="([^"]+)"/)[1];assert(fs.existsSync('out'+href+'.html'),href);
  }
  for(const category of ['agent-memory','agent-sandbox','agent-observability','semantic-layer'])assert(html.includes('?category='+category));
  assert(html.includes('>DOSI</a>'));
 }
});

test('curated market additions are unique, bilingual and present in category detail routes',()=>{
 const sources=JSON.parse(fs.readFileSync('content/ecosystem-sources.json','utf8'));
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}agentic-data-tools.html`,'utf8');
  const links=[...html.matchAll(/<h[23]><a href="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(links).size,links.length,'one project entry per directory');
  for(const slug of Object.keys(sources.projects)){
   const path=links.find(h=>h.endsWith('/'+slug));assert(path,slug);assert(fs.existsSync('out'+path+'.html'),path);
   const detail=fs.readFileSync('out'+path+'.html','utf8');assert(!detail.includes('"price":"0"'),'no invented price claim');
  }
 }
});

test('tools directory uses descriptive bilingual SEO URLs and keeps legacy bookmarks working',()=>{
 const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
 for(const prefix of ['','zh/']){
  const route='/'+prefix+'agentic-data-tools';
  const html=fs.readFileSync('out'+route+'.html','utf8');
  assert(html.includes(prefix?'Agentic Data Stack 工具目录':'Agentic Data Stack Tools'));
  assert(html.includes(`rel="canonical" href="https://agenticdatastack.org${route}"`));
  assert(html.includes('href="https://agenticdatastack.org/agentic-data-tools"'));
  assert(html.includes('href="https://agenticdatastack.org/zh/agentic-data-tools"'));
  assert(sitemap.includes('https://agenticdatastack.org'+route));
  assert(!sitemap.includes('https://agenticdatastack.org/'+prefix+'ecosystem'));
  assert(!html.includes('href="/'+prefix+'ecosystem'));
  const old=fs.readFileSync(`out/${prefix}ecosystem.html`,'utf8');
  assert(old.includes('noindex'));
  assert(old.includes(`location.replace("${route}"+location.search+location.hash)`));
 }
});

test('homepage component CTA opens the tools directory in its own language',()=>{
 for(const [file,prefix,label] of [['index.html','','Explore the components'],['zh.html','zh/','探索架构中的组件']]){
  const html=fs.readFileSync('out/'+file,'utf8');
  assert(new RegExp('<a[^>]+href="/'+prefix+'agentic-data-tools"[^>]*>\\s*'+label).test(html),label);
 }
});

test('content topics filter independently of broad Stack layers and combine with content type',()=>{
 const a=filtered('?tag=architecture');assert(!a.cards[0].hidden);assert(a.cards[1].hidden);
 a.fields.type.value='industry';a.events.change();assert(a.cards.every(c=>c.hidden));
 assert(a.url().includes('tag=architecture'));assert(a.url().includes('type=industry'));
 a.fields.tag.value='';a.fields.type.value='';a.events.reset();assert(a.cards.every(c=>!c.hidden));
 for(const prefix of ['','zh/'])for(const kind of ['insights','resources']){
  const html=fs.readFileSync(`out/${prefix}${kind}.html`,'utf8');
  assert(html.includes('discovery-topic-nav'));
  assert(html.includes('?tag=evaluation'));
  assert(html.includes('tag-evaluation'));
  assert(html.includes('name="tag"'));
  assert(html.includes('Data Agent'));
 }
});
