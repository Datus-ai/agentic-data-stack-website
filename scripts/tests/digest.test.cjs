const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const issues=[
 {slug:'data-agent-ontology-memory-evaluation-digest-december-2026-part-1',start:'2026-12-01',end:'2026-12-11',source:'https://gravitino.apache.org/blog/gravitino-2-0-0-release-notes/'},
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
test('industry digests remain in Insights and Chinese RSS while the newest edition appears on the homepage',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}insights.html`,'utf8');
  for(const issue of issues)assert(html.includes('href="/'+prefix+'blog/'+issue.slug+'"'));
  assert(html.includes('kind-industry'));
  assert(html.includes('?tag=biweekly-digest'));
  const home=fs.readFileSync(prefix ? 'out/zh.html' : 'out/index.html','utf8');
  // The homepage is a finite recent-content window; older editions remain in the archive.
  assert(home.includes('href="/'+prefix+'blog/'+issues[0].slug+'"'));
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
 assert.equal(sources.length,11);
 for(const source of sources){
  for(const prefix of ['', 'zh/']){
  const html=fs.readFileSync(`out/${prefix}blog/${source.articleSlug}.html`,'utf8');
  const figure=(html.match(/<figure>[\s\S]*?<\/figure>/g)||[]).find(f=>f.includes(`src="${source.path}"`));
  assert(figure,source.id+' figure rendered');
  assert(figure.includes('<figcaption>'),source.id+' semantic caption');
  assert(source.attribution==='inline-body' ? html.includes(source.sourcePage)&&figure.includes(source.credit) : figure.includes(source.sourcePage),source.id+' source credit');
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

test('December edition keeps bilingual update coverage, unlinked titles and announcements inside prose',()=>{
 const matter=require('gray-matter');
 const slug='data-agent-ontology-memory-evaluation-digest-december-2026-part-1';
 const ids=prefix=>[...fs.readFileSync(`content/${prefix}blog/${slug}.mdx`,'utf8').matchAll(/<DigestUpdate id="([^"]+)"/g)].map(match=>match[1]);
 const english=ids('');assert.equal(english.length,31);assert.deepEqual(ids('zh/'),english);
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}blog/${slug}.html`,'utf8');
  const sections=html.match(/<section class="digest-update"[\s\S]*?<\/section>/g)||[];
  assert.equal(sections.length,english.length);
  for(const id of english){
   const canonical=matter(fs.readFileSync(`content/updates/${id}.mdx`,'utf8')).data;
   assert(canonical.date>='2026-12-01'&&canonical.date<='2026-12-11',id+' actual coverage date');
   const section=sections.find(section=>section.includes(`id="update-${id}"`));assert(section,id+' stable destination');
   const heading=section.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1];assert(heading&&!heading.includes('<a'),id+' plain-text headline');
   const body=section.slice(section.indexOf('class="digest-update-body"'));
   assert(body.includes(`href="${canonical.sourceUrl}"`),id+' announcement is linked within body prose');
   assert(!/<p>\s*<a[^>]*>Official source<\/a>/.test(body),id+' source is not a separate generic link paragraph');
  }
 }
 const astro=matter(fs.readFileSync('content/updates/2026-12-08-apache-airflow-december-update.mdx','utf8')).data;
 assert.deepEqual(astro.projectIds,[],'a commercial Astro release is not attributed to Apache Airflow core');
});
