const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const issues=[
 {slug:'data-agent-ontology-memory-digest-november-2026-part-1',start:'2026-11-01',end:'2026-11-15',source:'https://www.snowflake.com/en/blog/business-ontology-context/'},
 {slug:'data-agent-workflows-mcp-observability-digest-november-2026-part-2',start:'2026-11-16',end:'2026-11-30',source:'https://www.youtube.com/watch?v=KrlfehIapEA'},
];
test('both digest translations retain coverage dates, sources, reciprocal SEO and a consent-aware signup',()=>{
 const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
 for(const issue of issues){
  for(const prefix of ['', 'zh/']){
  const html=fs.readFileSync(`out/${prefix}blog/${issue.slug}.html`,'utf8');
  assert(html.includes('rel="canonical" href="https://agenticdatastack.org/'+prefix+'blog/'+issue.slug+'"'));
  for(const alternate of ['', 'zh/']) assert(html.includes('href="https://agenticdatastack.org/'+alternate+'blog/'+issue.slug+'"'));
  assert(html.includes(issue.source));
  assert(html.includes(prefix ? '双周简报' : 'Agentic Data Stack Biweekly Digest'));
  assert(html.includes('name="metadata__newsletter_consent" value="agreed"'));
  assert(html.includes('name="metadata__lang" value="'+(prefix ? 'chinese' : 'english')+'"'));
  assert(html.includes('subscribe-card'));
  const schemas=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
  const article=schemas.find(schema=>schema['@type']==='BlogPosting');
  assert(article, 'BlogPosting schema');
  assert.equal(article.inLanguage,prefix ? 'zh-CN' : 'en');
  assert.equal(article.mainEntityOfPage,'https://agenticdatastack.org/'+prefix+'blog/'+issue.slug);
  assert.equal(article.temporalCoverage,issue.start+'/'+issue.end);
  assert(sitemap.includes('https://agenticdatastack.org/'+prefix+'blog/'+issue.slug));
  if(prefix) {
   const signup=html.match(/<section class="digest-subscribe"[\s\S]*?<\/section>/)?.[0];
   assert(signup && signup.includes('name="metadata__lang" value="chinese"'), 'in-article Chinese signup');
  }
  }
 }
});
test('industry digests link to the matching language in Insights, homepage and Chinese RSS',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}insights.html`,'utf8');
  for(const issue of issues)assert(html.includes('href="/'+prefix+'blog/'+issue.slug+'"'));
  assert(html.includes('kind-industry'));
  assert(html.includes('?tag=biweekly-digest'));
  const home=fs.readFileSync(prefix ? 'out/zh.html' : 'out/index.html','utf8');
  for(const issue of issues) assert(home.includes('href="/'+prefix+'blog/'+issue.slug+'"'));
 }
 const chineseFeed=fs.readFileSync('out/zh/feed.xml','utf8');
 for(const issue of issues) assert(chineseFeed.includes('<link>https://agenticdatastack.org/zh/blog/'+issue.slug+'</link>'));
 for(const file of ['out/newsletter.html']){
  const html=fs.readFileSync(file,'utf8');
  assert(html.includes('Biweekly Digest'));
  assert(!html.includes('Weekly Digest'));
 }
});

test('digest source figures retain attribution, descriptive alt text, dimensions and local full-size links',()=>{
 const sources=JSON.parse(fs.readFileSync('content/digest-image-sources.json','utf8'));
 assert.equal(sources.length,7);
 for(const source of sources){
  for(const prefix of ['', 'zh/']){
  const html=fs.readFileSync(`out/${prefix}blog/${source.articleSlug}.html`,'utf8');
  const figure=(html.match(/<figure>[\s\S]*?<\/figure>/g)||[]).find(f=>f.includes(`src="${source.path}"`));
  assert(figure,source.id+' figure rendered');
  assert(figure.includes('<figcaption>'),source.id+' semantic caption');
  assert(figure.includes(source.sourcePage),source.id+' source credit');
  assert(figure.includes(`href="${source.path}"`),source.id+' full-size link');
  assert(figure.includes(`width="${source.width}"`)&&figure.includes(`height="${source.height}"`),source.id+' intrinsic dimensions');
  if(prefix) assert.match(figure,/alt="[^"]*[\u4e00-\u9fff][^"]*"/,source.id+' Chinese alt text');
  else assert(source.alt.length>30&&figure.includes('alt="'+source.alt+'"'),source.id+' meaningful alt text');
  assert(fs.existsSync('out'+source.path),source.id+' exported local asset');
  }
 }
 for(const issue of issues){
  for(const prefix of ['', 'zh/']){
   const html=fs.readFileSync(`out/${prefix}blog/${issue.slug}.html`,'utf8');
   assert(html.includes('href="/'+prefix+'resources/'),issue.slug+' contextual internal tool or category links');
  }
 }
});
