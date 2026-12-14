import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {embeddedMode,embedMarkup,exampleReturnUrl} from '../../public/semantic-layer-example-embed.mjs';
import {normalize} from '../../public/semantic-layer-example-model.mjs';

test('compact mode requires an explicit unique flag inside a frame',()=>{
 for(const query of ['', '?embed=0', '?embed=true', '?embed=1&embed=1', '?embed=1&embed=0'])assert.equal(embeddedMode(new URLSearchParams(query),true),false);
 assert.equal(embeddedMode(new URLSearchParams('?embed=1'),false),false);
 assert.equal(embeddedMode(new URLSearchParams('?embed=1'),true),true);
});

test('embed and return links preserve every public filter combination with localized fixed destinations',()=>{
 for(const locale of ['en','zh'])for(const date of ['created_at','completed_at'])for(const status of ['completed','all'])for(const region of ['all','APAC','EMEA','AMER']){
  const filters={date,status,region},markup=embedMarkup(locale,filters);
  const src=markup.match(/src="([^"]+)"/)[1].replaceAll('&amp;','&'),url=new URL(src);
  assert.equal(url.origin,'https://agenticdatastack.org');
  assert.equal(url.pathname,(locale==='zh'?'/zh':'')+'/semantic-layer-example');
  assert.deepEqual(Object.fromEntries(url.searchParams),{...filters,embed:'1'});
  assert(markup.includes('title="')&&markup.includes('referrerpolicy="no-referrer"')&&markup.includes('loading="lazy"'));
  const back=new URL(exampleReturnUrl(locale,filters));
  assert.equal(back.pathname,url.pathname);
  assert.deepEqual(Object.fromEntries(back.searchParams),{...filters,via:'embedded-semantic-example'});
 }
});

test('arbitrary query values, fragments and fields cannot leak into embed markup',()=>{
 const input={date:'bad',status:'bad',region:'\"><script>PRIVATE</script>',email:'PRIVATE',token:'PRIVATE',host:'https://private.example/'};
 for(const locale of ['en','zh','PRIVATE']){
  const markup=embedMarkup(locale,input),back=exampleReturnUrl(locale,input);
  assert(!markup.includes('PRIVATE')&&!back.includes('PRIVATE'));
  assert.equal(new URL(back).hash,'');
  const params=new URL(back).searchParams;
  assert.deepEqual(Object.fromEntries([...params].filter(([k])=>k!=='via')),normalize(input));
 }
});

test('both final exports retain accessible copying, one canonical and an explicit no-tracking embed note',()=>{
 for(const locale of ['en','zh']){
  const html=readFileSync('out/'+(locale==='zh'?'zh/':'')+'semantic-layer-example.html','utf8');
  assert(html.includes('id="semantic-embed-code"')&&html.includes('for="semantic-embed-code"'));
  assert(html.includes('demo-copy-embed')&&html.includes('demo-embed-open'));
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  assert(html.includes(locale==='zh'?'嵌入框不加载 Google Analytics':'The frame does not load Google Analytics'));
 }
 assert.equal(readFileSync('out/semantic-layer-example-embed.mjs','utf8'),readFileSync('public/semantic-layer-example-embed.mjs','utf8'));
});
