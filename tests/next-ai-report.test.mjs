import test from 'node:test';
import assert from 'node:assert/strict';
import {page,read} from './helpers/next-site.mjs';
import {models,counts,prompts,file,total,hits} from '../lib/citation-study.ts';

test('the original study retains its twelve published observations',async()=>{
 const csv=(await read(file)).trim().split(/\r?\n/).slice(1);
 assert.equal(csv.length,total);
 for(const model of models)prompts.forEach((q,i)=>{
  assert.ok(csv.includes(['2026-11-29','웹 검색 지원 API',model.name+' · '+model.version,q,model.links[i]?'있음':'없음'].join(',')));
 });
 assert.equal(hits,11);
 assert.deepEqual(counts,[4,3,4]);
});

test('home illustrates clinic visits without presenting study data as clinic results',async()=>{
 const panel=(await page('/')).querySelector('.ai-report');
 assert.equal(panel.querySelector('.ar-play'),null);
 assert.doesNotMatch(panel.text,/일시정지|자동 재생/);
 assert.match(panel.querySelector('.ar-original').text,/오산시 갈곶동에서 토요일에 진료하는 병원/);
 assert.equal(panel.querySelectorAll('.ar-answer li').length,3);
 assert.equal(panel.querySelector('.ar-reference').getAttribute('href'),'/solutions/clinic/');
 assert.match(panel.text,/초진 접수 마감/);
 assert.match(panel.text,/기관명과 일정은 설명을 위해/);
 assert.match(panel.querySelector('.ar-answer li:nth-child(2).ar-match strong').text,/모아별내과/);
 assert.match(panel.querySelector('.ar-summary').text,/모아별내과.*3곳 중 2번째/s);
 assert.match(panel.text,/법률 상담/);
 assert.ok(panel.querySelector('.ar-scan[aria-hidden=true]'));
 assert.equal(panel.querySelectorAll('.ar-questions button').length,3);
 assert.equal(panel.querySelectorAll('.ar-stages,.ar-source,.ar-analysis,a[download]').length,0);
 assert.doesNotMatch(panel.text,/오산세종|1670-8971|오스무 검색 기록 재생|2026.11.29|제조사|가격·재고/);
 assert.equal(panel.querySelector('.ar-cta').getAttribute('href'),'/free-audit/');
});
