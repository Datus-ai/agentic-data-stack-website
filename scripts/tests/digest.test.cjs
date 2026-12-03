const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const issues=[
 {slug:'data-agent-ontology-memory-digest-november-2026-part-1',start:'2026-11-01',end:'2026-11-15',source:'https://www.snowflake.com/en/blog/business-ontology-context/'},
 {slug:'data-agent-workflows-mcp-observability-digest-november-2026-part-2',start:'2026-11-16',end:'2026-11-30',source:'https://www.youtube.com/watch?v=KrlfehIapEA'},
];
test('both English digests retain coverage dates, sources, SEO and an English consent-aware signup',()=>{
 const sitemap=fs.readFileSync('out/sitemap.xml','utf8');
 for(const issue of issues){
  const html=fs.readFileSync(`out/blog/${issue.slug}.html`,'utf8');
  assert(html.includes('rel="canonical" href="https://agenticdatastack.org/blog/'+issue.slug+'"'));
  assert(!html.includes('href="https://agenticdatastack.org/zh/blog/'+issue.slug+'"'));
  assert(html.includes(issue.source));
  assert(html.includes('receive the biweekly digest by email'));
  assert(html.includes('Agentic Data Stack Biweekly Digest'));
  assert(html.includes('name="metadata__newsletter_consent" value="agreed"'));
  assert(html.includes('name="metadata__lang" value="english"'));
  assert(html.includes('subscribe-card'));
  assert(html.includes('application/ld+json'));
  assert(html.includes(issue.start+'/'+issue.end));
  assert(sitemap.includes('https://agenticdatastack.org/blog/'+issue.slug));
  assert(!sitemap.includes('https://agenticdatastack.org/zh/blog/'+issue.slug));
 }
});
test('industry digests appear in Insights in both languages with English fallback and topic filters',()=>{
 for(const prefix of ['','zh/']){
  const html=fs.readFileSync(`out/${prefix}insights.html`,'utf8');
  for(const issue of issues)assert(html.includes('href="/blog/'+issue.slug+'"'));
  assert(html.includes('kind-industry'));
  assert(html.includes('?tag=biweekly-digest'));
 }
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
  const html=fs.readFileSync(`out/blog/${source.articleSlug}.html`,'utf8');
  const figure=(html.match(/<figure>[\s\S]*?<\/figure>/g)||[]).find(f=>f.includes(`src="${source.path}"`));
  assert(figure,source.id+' figure rendered');
  assert(figure.includes('<figcaption>'),source.id+' semantic caption');
  assert(figure.includes(source.sourcePage),source.id+' source credit');
  assert(figure.includes(`href="${source.path}"`),source.id+' full-size link');
  assert(figure.includes(`width="${source.width}"`)&&figure.includes(`height="${source.height}"`),source.id+' intrinsic dimensions');
  assert(source.alt.length>30&&figure.includes('alt="'+source.alt+'"'),source.id+' meaningful alt text');
  assert(fs.existsSync('out'+source.path),source.id+' exported local asset');
 }
 for(const issue of issues){
  const html=fs.readFileSync(`out/blog/${issue.slug}.html`,'utf8');
  assert(html.includes('href="/resources/'),issue.slug+' contextual internal tool or category links');
 }
});
