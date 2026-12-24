import test from 'node:test';
import assert from 'node:assert/strict';
import {page} from './helpers/next-site.mjs';

const core = ['/services/aeo/','/services/seo/','/services/geo/'];
const links = (doc,selector)=>doc.querySelectorAll(selector).map(a=>a.getAttribute('href'));

test('search services are available before secondary services without opening a disclosure',async()=>{
  for(const path of ['/','/services/']){
    const doc=await page(path);
    assert.deepEqual(links(doc,'.search-options a'),core);
    assert.equal(doc.querySelectorAll('details .search-options').length,0);
    assert.ok(doc.querySelector('.search-next a[href="/free-audit/"]'));
    assert.ok(doc.querySelector('.search-choice').range[0]<doc.querySelector(path==='/'?'.os-services':'#compare').range[0]);
    for(const href of core)assert.ok(doc.querySelector('footer a[href="'+href+'"]'));
    if(path==='/'){
      assert.deepEqual(links(doc,'#studio .os-guides a'),[
        '/insights/service-page-answers/','/insights/seo-indexing-versus-ranking/','/insights/ai-citation-measurement/'
      ]);
      assert.ok(doc.querySelector('#studio > #faq'));
      assert.equal(doc.querySelectorAll('#vision .home-choices a').length,6);
      assert.deepEqual(links(doc,'#vision .search-next a'),['/services/journey/','/services/analytics/','/free-audit/']);
      assert.equal(doc.querySelectorAll('#vision .board-tabs button').length,3);
      assert.ok(doc.querySelector('#vision .home-choices .search-next a[href="/free-audit/"]'));
      assert.equal(doc.querySelectorAll('#vision .home-process li').length,3);
      assert.deepEqual(doc.querySelectorAll('#vision .method-switch button').map(b=>b.text),['병의원','법률','B2C','B2B']);
      assert.equal(doc.querySelectorAll('#vision .home-process li small').length,3);
      assert.match(doc.querySelector('#vision .method-check').text,/예약 확정률/);
      assert.ok(doc.querySelector('#vision .method-more a[href="/process/"]'));
      assert.ok(doc.querySelector('#vision details.home-extra .os-services'));
    }else{
      const rows=links(doc,'.service-answers a');
      assert.deepEqual(rows.slice(0,3),core);
      assert.ok(rows.includes('/services/3eo/'));
      assert.equal(new Set(rows).size,12);
    }
  }
});

test('each primary service explains preparation, deliverables and verification before its example',async()=>{
  for(const path of core){
    const doc=await page(path);
    const brief=doc.querySelector('.search-brief');
    assert.equal(doc.querySelectorAll('#'+brief.getAttribute('aria-labelledby')).length,1);
    assert.deepEqual(links(brief,'nav a'),core);
    assert.deepEqual(links(brief,'a[aria-current="page"]'),[path]);
    assert.deepEqual(brief.querySelectorAll('dt').map(dt=>dt.text),['준비할 자료','받는 결과물','확인 방법']);
    assert.equal(brief.querySelectorAll('dd').filter(d=>d.text.trim()).length,3);
    assert.ok(brief.querySelector('a[href^="/contact/"]'));
    assert.ok(brief.querySelector('a[href^="/insights/"]'));
    assert.ok(brief.range[0]<doc.querySelector('#decision-guide').range[0]);
  }
});

test('search and advertising tools each appear once in the directory',async()=>{
  const doc=await page('/tools/');
  const grids=doc.querySelectorAll('main .fn-grid');
  const tools=grids.flatMap(grid=>links(grid,'a'));
  assert.equal(grids.length,2);
  assert.equal(tools.length,9);
  assert.equal(new Set(tools).size,9);
  assert.ok(grids[0].querySelector('a[href="/tools/audit/"]'));
  assert.ok(grids[1].querySelector('a[href="/tools/roas/"]'));
});

test('service overview connects each sector to its process, cases and diagnosis',async()=>{
  const doc=await page('/services/');
  const show=doc.querySelector('#marketing-showcase');
  assert.ok(show.querySelector('h1'));
  assert.ok(show.querySelector('a[href="/free-audit/"]'));
  assert.equal(show.querySelectorAll('.mx-pick button[aria-pressed=true]').length,1);
  const solutions=await page('/solutions/');
  for(const id of ['clinic','legal','b2c','b2b']){
    assert.ok(show.querySelector('button[aria-controls="flow-'+id+'"]'));
    assert.ok(show.querySelector('#flow-'+id+' a[href="/solutions/'+id+'/"]'));
    assert.ok(solutions.querySelector('#'+id),id);
  }
  for(const href of links(show,'.mx-cases a, .mx-cards a'))assert.ok((await page(href)).querySelector('h1'));
});

test('solutions directory prioritizes only the four specialty destinations',async()=>{
 for(const path of ['/','/about/','/services/','/solutions/legal/','/solutions/clinic/']){
   const current=await page(path);
   assert.equal(current.querySelectorAll('a[href^="/work/clinic/"],a[href^="/work/legal/"]').length,0,path);
 }
 const doc=await page('/solutions/');
 assert.deepEqual(links(doc,'#by-industry a'),['/solutions/clinic/','/solutions/legal/','/solutions/b2c/','/solutions/b2b/']);
 assert.equal(doc.querySelectorAll('main a[href^="/solutions/industries/"]').length,0);
 assert.ok(doc.querySelector('#by-task'));
 assert.equal(doc.querySelector('#comparison'),null);
 for(const href of links(doc,'#by-industry a')){
   const detail=await page(href);
   assert.equal(detail.querySelectorAll('main h1').length,1);
   assert.equal(detail.querySelectorAll('#comparison tbody tr').length,3);
   assert.ok(detail.querySelector('link[rel=canonical]').getAttribute('href').endsWith(href));
   assert.ok(detail.querySelector('#verification'));
 }
});
