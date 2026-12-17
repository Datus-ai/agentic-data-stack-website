const {test}=require('node:test');
const assert=require('node:assert/strict'),path=require('node:path');
const load=require('../lib/load-typescript.cjs')(process.cwd());
const {buildToolFeed,toolFeedFiles,toolFeedPath}=load(path.resolve('lib/tool-feeds.ts'));
const {renderRss}=load(path.resolve('lib/rss.ts'));
test('feed routes map only to canonical project identities',()=>{
 const files=toolFeedFiles().map(x=>x.file);assert(files.length>70);assert.equal(new Set(files).size,files.length);
 for(const file of ['../langgraph.xml','unknown.xml','langgraph','langgraph.xml?source=private'])assert.equal(buildToolFeed(file,'en'),null);
 assert.throws(()=>toolFeedPath('../langgraph','en'));
 assert.equal(toolFeedPath('langgraph','zh'),'/zh/feeds/tools/langgraph.xml');
});
test('published digest eligibility applies before feed generation in both languages',()=>{
 for(const lang of ['en','zh']){
  const before=buildToolFeed('langgraph.xml',lang,Date.parse('2026-01-01'));
  assert(!before.includes('<item>'));assert(!before.includes('<lastBuildDate>'));
  const after=buildToolFeed('langgraph.xml',lang,Date.parse('2026-12-17'));
  assert(after.includes('<item>'));assert(after.includes('#update-'));
  assert(after.includes(lang==='zh'?'/zh/newsletter':'/newsletter'));
  assert(after.includes(lang==='zh'?'原始来源':'Original source'));
 }
});
test('undated and unsafe sources do not become invented dates or executable links',()=>{
 const channel={title:'Example',description:'Example',url:'https://example.org',feedUrl:'https://example.org/a.xml',language:'en',newsletterUrl:'https://example.org/newsletter'};
 const entry={title:'A < B',description:'<script>example</script>',url:'https://example.org/article#update-id',author:'Community',language:'en',tags:[],sourceUrl:'https://source.example.org/a?x=1&y=2'};
 const xml=renderRss(channel,[entry]);assert(!xml.includes('<pubDate>'));assert(!xml.includes('<script>'));assert(xml.includes('Original source'));
 for(const sourceUrl of ['javascript:alert(1)','http://source.example.org','https://user:secret@source.example.org'])assert.throws(()=>renderRss(channel,[{...entry,sourceUrl}]));
});
