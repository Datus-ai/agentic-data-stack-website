const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const load=require('../lib/load-typescript.cjs')(process.cwd());
const {categories}=load(path.resolve('lib/categories.ts'));
const {toolShareContent,toolProfileMetadata}=load(path.resolve('lib/tool-sharing.ts'));
const {getResourceBySlug}=load(path.resolve('lib/resources.ts'));
const {componentZh}=load(path.resolve('lib/zh-resources.ts'));
const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt|nbsp);/gi,(_,n)=>n[0]==='#'?String.fromCodePoint(/^#x/i.test(n)?parseInt(n.slice(2),16):Number(n.slice(1))):({amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '})[n]);
function head(html){
 const tags=[...html.split('</head>')[0].matchAll(/<(?:meta|link)\b[^>]*>/g)].map(([tag])=>Object.fromEntries([...tag.matchAll(/([^\s=<>/"']+)="([^"]*)"/g)].map(([,k,v])=>[k,decode(v)])));
 return key=>{const found=tags.filter(t=>(t.property||t.name||t.rel)===key);assert.equal(found.length,1,key+' unique');return found[0].content||found[0].href;};
}
test('all bilingual tool profiles preserve canonical titles and use specific OG/Twitter copy and images',()=>{
 execFileSync(process.execPath,['scripts/generate-tool-share-cards.cjs','--check']);
 let count=0;const images=new Set();
 for(const category of categories)for(const p of category.components)for(const locale of ['en','zh']){
  const share=toolShareContent(category,p,locale),metadata=toolProfileMetadata(category,p,locale);
  const html=fs.readFileSync('out'+share.path+'.html','utf8'),meta=head(html);
  const oldTitle=locale==='zh'?`${p.seoTitle?.zh||p.name} | Agentic Data Stack`:p.seoTitle?.en?`${p.seoTitle.en} | Agentic Data Stack`:`${getResourceBySlug(category.slug,p.slug)?.frontmatter.title||p.name} — ${category.title} — Agentic Data Stack`;
  assert.equal(metadata.title,oldTitle,'existing search title unchanged');
  const oldDescription=locale==='zh'?componentZh[p.slug]:getResourceBySlug(category.slug,p.slug)?.frontmatter.description||p.description;
  assert.equal(meta('description'),oldDescription,'existing search description unchanged');
  assert.equal(meta('canonical'),share.canonical);
  assert.equal(meta('og:url'),share.canonical);
  assert.equal(meta('og:title'),meta('twitter:title'));
  assert.equal(meta('description'),meta('twitter:description'));
  assert.equal(meta('og:description'),meta('description'));
  assert.equal(meta('og:image'),'https://agenticdatastack.org'+share.image);
  assert.equal(meta('twitter:image'),meta('og:image'));
  assert.equal(meta('og:image:width'),'1200');assert.equal(meta('og:image:height'),'630');
  assert.equal(meta('twitter:card'),'summary_large_image');
  const png=fs.readFileSync('public'+share.image),exported=fs.readFileSync('out'+share.image);
  assert(png.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])));assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);assert(png.equals(exported));
  images.add(share.image);count++;
 }
 assert.equal(count,categories.reduce((sum,c)=>sum+c.components.length,0)*2);assert.equal(images.size,count);
});

test('tool share controls reference the same localized profile, expose a copy fallback and route to the digest',()=>{
 for(const category of categories)for(const p of category.components)for(const locale of ['en','zh']){
  const share=toolShareContent(category,p,locale),html=fs.readFileSync('out'+share.path+'.html','utf8');
  const panel=html.match(/<section class="tool-share"[\s\S]*?<\/section>/)?.[0];assert(panel,p.slug);
  assert(panel.includes(`value="${share.shareUrl}"`));
  assert(panel.includes(`href="${share.linkedinUrl}"`));
  assert(panel.includes(`href="${locale==='zh'?'/zh':''}/newsletter"`));
  assert(panel.includes('aria-controls="tool-share-url"'));assert(panel.includes('aria-controls="tool-share-markdown"'));
  assert(panel.includes('role="status" aria-live="polite"'));
  assert(!panel.includes('<form'),'links to the actual digest signup rather than creating a new subscription mechanism');
  assert(decode(panel).includes(share.markdown));
  const external=new URL(share.linkedinUrl);assert.equal(external.origin,'https://www.linkedin.com');assert.equal(external.searchParams.get('url'),share.shareUrl);
  const copied=new URL(share.shareUrl);assert.equal(copied.search,'?via=tool-profile-share');assert.equal(copied.origin,'https://agenticdatastack.org');
 }
 const cube=categories.find(c=>c.slug==='semantic-layer').components.find(p=>p.slug==='cube');
 assert.throws(()=>toolShareContent(categories.find(c=>c.slug==='ontology'),cube,'en'),/canonical category/);
});
