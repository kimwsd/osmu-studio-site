import test from 'node:test';
import assert from 'node:assert/strict';
import {page,read} from './helpers/next-site.mjs';
import {models,questions,counts,prompts,file,total,hits} from '../lib/citation-study.ts';

test('home comparison uses all twelve published observations and links to the free audit',async()=>{
 const csv=(await read(file)).trim().split(/\r?\n/).slice(1);
 assert.equal(csv.length,total);
 for(const model of models)prompts.forEach((q,i)=>{
  assert.ok(csv.includes(['2026-11-29','웹 검색 지원 API',model.name+' · '+model.version,q,model.links[i]?'있음':'없음'].join(',')));
 });
 assert.equal(hits,11);
 assert.deepEqual(counts,[4,3,4]);
 const panel=(await page('/')).querySelector('.ai-report');
 assert.equal(panel.querySelectorAll('.ar-play').length,2);
 assert.equal(panel.querySelector('.ar-original').text,prompts[1]);
 assert.ok(panel.querySelector('.ar-scan[aria-hidden=true]'));
 assert.equal(panel.querySelectorAll('.ar-models button').length,models.length);
 assert.equal(panel.querySelectorAll('.ar-questions button').length,questions.length);
 assert.equal(panel.querySelectorAll('.ar-stages button').length,4);
 assert.equal(panel.querySelector('.ar-source a[download]').getAttribute('href'),file);
 assert.equal(panel.querySelector('.ar-cta').getAttribute('href'),'/free-audit/');
});