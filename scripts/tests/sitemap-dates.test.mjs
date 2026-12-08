import {test} from 'node:test';
import assert from 'node:assert/strict';
import {articleLastModified} from '../../lib/sitemap-dates.ts';

const asOf='2026-12-08';
test('publication and substantive update dates remain stable across rebuilds',()=>{
 const article={date:'2026-12-03',updated:'2026-12-07'};
 assert.equal(articleLastModified(article,asOf),'2026-12-07');
 assert.equal(articleLastModified(article,'2026-12-09'),'2026-12-07');
 assert.equal(articleLastModified({date:'2026-12-03'},asOf),'2026-12-03');
});
test('invalid or unknown dates never become build dates',()=>{
 for(const value of [undefined,{}, {date:'missing'}, {date:'2026-02-30'}, {date:'2026-13-01'}, {date:Date.now()}, {date:new Date('invalid')}])
  assert.equal(articleLastModified(value,asOf),undefined);
 assert.equal(articleLastModified({date:'2026-12-03',updated:'2026-02-30'},asOf),'2026-12-03');
});
test('future dates are omitted and an older update cannot predate publication',()=>{
 assert.equal(articleLastModified({date:'2027-01-01'},asOf),undefined);
 assert.equal(articleLastModified({date:'2026-12-03',updated:'2027-01-01'},asOf),'2026-12-03');
 assert.equal(articleLastModified({date:'2026-12-03',updated:'2026-11-28'},asOf),'2026-12-03');
});
test('each locale uses its own authored dates, including YAML date values',()=>{
 const en={date:'2026-12-03',updated:'2026-12-07'};
 const zh={date:new Date('2026-12-04T00:00:00Z'),updated:'2026-12-06'};
 assert.equal(articleLastModified(en,asOf),'2026-12-07');
 assert.equal(articleLastModified(zh,asOf),'2026-12-06');
 assert.equal(articleLastModified({},asOf),undefined);
});
