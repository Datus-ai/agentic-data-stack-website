const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const matter=require('gray-matter');
const entries=JSON.parse(execFileSync('python3',['-c',`
import json,xml.etree.ElementTree as E
n={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','x':'http://www.w3.org/1999/xhtml'}
r=E.parse('out/sitemap.xml').getroot()
print(json.dumps([{'url':x.findtext('s:loc',namespaces=n),'lastmod':x.findtext('s:lastmod',namespaces=n),'languages':{a.attrib['hreflang']:a.attrib['href'] for a in x.findall('x:link',n)}} for x in r.findall('s:url',n)]))
`],{encoding:'utf8'}));
const byUrl=new Map(entries.map(e=>[e.url,e]));

test('every dated sitemap URL uses only its own language frontmatter',()=>{
 let dated=0;
 for(const entry of entries){
  const parts=new URL(entry.url).pathname.split('/').filter(Boolean);
  const zh=parts[0]==='zh';if(zh)parts.shift();
  const [kind,slug]=parts;
  if(parts.length!==2||!['blog','newsletter'].includes(kind)){
   assert.equal(entry.lastmod,null,entry.url);continue;
  }
  const source=['md','mdx'].map(ext=>`content/${zh?'zh/':''}${kind}/${slug}.${ext}`).find(f=>fs.existsSync(f));
  assert(source,entry.url);
  const data=matter(fs.readFileSync(source,'utf8')).data;
  assert(!data.draft);
  const known=[data.date,data.updated].filter(x=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)).sort();
  assert.equal(entry.lastmod,known.at(-1)||null,entry.url);
  if(entry.lastmod)dated++;
 }
 assert(dated>=8,'Published articles with known dates retain their freshness signals');
});
test('digest coverage windows are not mistaken for publication or update dates',()=>{
 for(const prefix of ['', '/zh'])for(const slug of ['data-agent-ontology-memory-digest-november-2026-part-1','data-agent-workflows-mcp-observability-digest-november-2026-part-2']){
  const url='https://agenticdatastack.org'+prefix+'/blog/'+slug;
  assert.equal(byUrl.get(url).lastmod,'2026-12-07');
 }
});
test('canonical URLs and reciprocal language alternates remain available',()=>{
 assert.equal(byUrl.size,entries.length);
 assert(byUrl.has('https://agenticdatastack.org/compare-tools'));
 assert(byUrl.has('https://agenticdatastack.org/zh/compare-tools'));
 for(const entry of entries)for(const [language,url]of Object.entries(entry.languages)){
  assert(byUrl.has(url),entry.url+' → '+url);
  assert.deepEqual(byUrl.get(url).languages,entry.languages);
  assert(['en','zh-CN'].includes(language));
 }
 const drafts=fs.readdirSync('content/blog').filter(f=>/\.mdx?$/.test(f)&&matter(fs.readFileSync('content/blog/'+f,'utf8')).data.draft);
 for(const draft of drafts)assert(!byUrl.has('https://agenticdatastack.org/blog/'+draft.replace(/\.mdx?$/,'')));
});
