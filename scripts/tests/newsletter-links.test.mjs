import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,writeFile,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {newsletterDestination,newsletterLink,prepareNewsletterMarkdown} from '../prepare-newsletter-links.mjs';

test('only public website pages receive the fixed code; valid example filters and anchors survive',()=>{
 for(const prefix of ['', '/zh'])for(const path of ['', '/newsletter','/agentic-data-tools','/blog/test','/resources/data-agents/querio','/events/hangzhou/2026/recap','/speakers/zhang-chen','/compare-tools/databricks-vs-snowflake']){
  assert(newsletterDestination(prefix+path));
  assert.equal(new URL(newsletterLink('https://agenticdatastack.org'+prefix+path)).searchParams.get('via'),'biweekly-newsletter');
 }
 const url=new URL(newsletterLink('/zh/semantic-layer-example?date=completed_at&status=completed&region=APAC#example'));
 assert.equal(url.searchParams.get('date'),'completed_at');assert.equal(url.hash,'#example');
 for(const input of ['https://other.example/post','mailto:reader@example.invalid','#heading','/newsletter/confirmed','/newsletter/submitted','/images/card.png'])assert.equal(newsletterLink(input),input);
 for(const query of ['email=private@example.invalid','utm_source=anything','via=other','via=biweekly-newsletter&via=biweekly-newsletter','date=private','region=all&region=APAC'])assert.throws(()=>newsletterLink('/semantic-layer-example?'+query),/unapproved query/);
});

test('Markdown keeps images, code, external links, titles and nested labels unchanged',()=>{
 const before=`# Digest\n\n[**Read** the [guide]](https://agenticdatastack.org/zh/resources/semantic-layer "+ title")\n\n![Figure](https://agenticdatastack.org/images/figure.png)\n\n[Vendor](https://vendor.example/docs)\n\n\`[code](https://agenticdatastack.org/newsletter)\`\n\n\`\`\`md\n[code](https://agenticdatastack.org/newsletter)\n\`\`\`\n\n[Paper][paper]\n\n[paper]: /blog/paper "Source title"\n\n<https://agenticdatastack.org/newsletter>\n`;
 const result=prepareNewsletterMarkdown(before);assert.equal(result.taggedDestinations,3);
 for(const preserved of ['![Figure](https://agenticdatastack.org/images/figure.png)','[Vendor](https://vendor.example/docs)','`[code](https://agenticdatastack.org/newsletter)`','[**Read** the [guide]]','"+ title"','"Source title"'])assert(result.body.includes(preserved));
 const tree=fromMarkdown(result.body),urls=[];
 function walk(node){if(node.type==='link'||node.type==='definition')urls.push(node.url);for(const child of node.children||[])walk(child);}walk(tree);
 assert.equal(urls.filter(u=>u.includes('via=biweekly-newsletter')).length,3);
 const again=prepareNewsletterMarkdown(result.body);assert.equal(again.body,result.body);assert.equal(again.taggedDestinations,0);
});

test('unsafe destinations and shared image references fail before writing any output',async()=>{
 for(const markdown of ['[Read](/newsletter?email=private@example.invalid)','[Read][shared]\n![Image][shared]\n\n[shared]: /newsletter','<a href="/newsletter">Read</a>'])assert.throws(()=>prepareNewsletterMarkdown(markdown));
 const dir=await mkdtemp(join(tmpdir(),'ads-newsletter-links-')),input=join(dir,'input.md'),output=join(dir,'output.md');
 await writeFile(input,'[Read](/newsletter?email=private@example.invalid)');
 const tool=resolve('scripts/prepare-newsletter-links.mjs');
 let result=spawnSync(process.execPath,[tool,'--input',input,'--output',output],{encoding:'utf8'});assert.notEqual(result.status,0);await assert.rejects(access(output));
 await writeFile(input,'[Read](/newsletter)');
 result=spawnSync(process.execPath,[tool,'--input',input,'--output',output],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);const body=await readFile(output,'utf8');assert(body.includes('via=biweekly-newsletter'));assert.equal(await readFile(input,'utf8'),'[Read](/newsletter)');
 result=spawnSync(process.execPath,[tool,'--input',input,'--output',output],{encoding:'utf8'});assert.notEqual(result.status,0);assert.equal(await readFile(output,'utf8'),body);
});
