import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {page,request} from './helpers/next-site.mjs';

const cases = JSON.parse(readFileSync('scripts/work-scenarios.json','utf8'));
test('latest insights replace the horizontal gallery and match the three newest published articles',async()=>{
  const [home,index]=await Promise.all([page('/'),page('/insights/')]);
  assert.equal(home.querySelector('.os-rail,.os-strip,img[src*="/services/sculptures/"]'),null);
  const latest=home.querySelectorAll('#latest-insights .fn-story');
  assert.equal(latest.length,3);
  assert.equal(home.querySelectorAll('.fn-story').length,latest.length);
  assert.ok(home.querySelector('#latest-insights a[href="/insights/"]'));
  const byDate=index.querySelectorAll('#insight-cards .fn-story').map(card=>({
    href:card.getAttribute('href'),title:card.querySelector('h2').text,
    date:card.querySelector('small').text.slice(-10)
  })).sort((a,b)=>b.date.localeCompare(a.date));
  for(const [i,card] of latest.entries()){
    const {href,title,date}=byDate[i];
    assert.equal(card.getAttribute('href'),href);
    assert.equal(card.querySelector('h3').text,title);
    assert.equal(card.querySelector('time').getAttribute('datetime'),date);
    const thumb=card.querySelector('img');
    assert.equal(thumb.getAttribute('src'),'/images/insight-cards/'+href.split('/')[2]+'.webp');
    assert.equal(thumb.getAttribute('loading'),'lazy');
    assert.equal((await request(thumb.getAttribute('src'))).status,200);
    assert.equal((await request(href)).status,200);
  }
});

test('the collapsed industry index keeps nine text links to the case details and disclosures', async()=>{
  const home = await page('/');
  const panel=home.querySelector('details.os-examples');
  assert.equal(panel.hasAttribute('open'),false);
  assert.equal(panel.querySelector('img'),null);
  const cards = panel.querySelectorAll('nav a');
  assert.equal(cards.length,9);
  for (const [i,card] of cards.entries()) {
    const {slug,title,sector} = cases[i];
    const path = '/work/'+slug+'/';
    assert.equal(card.getAttribute('href'),path);
    assert.equal(card.querySelector('strong').text,sector);
    assert.equal(card.querySelector('span').text,title);
    assert.doesNotMatch(card.text,/가상\s*사례/);
    const detail=await page(path);
    assert.equal(detail.querySelector('link[rel=canonical]').getAttribute('href'),'https://www.osmu-studio.com'+path);
    assert.equal(detail.querySelector('.work-article h1').text,title);
    assert.equal(detail.querySelector('.work-article header small').text,sector);
    assert.match(detail.querySelector('.work-article header').text,/설명하기 위해 구성한 예시/);
    assert.ok(detail.querySelector('#sample'));
    assert.ok(detail.querySelector('#comparison'));
  }
});

test('home keeps the platform graphics in the hero without a second scrolling logo section', async()=>{
  const home=await page('/');
  assert.equal(home.querySelectorAll('#measurement-tools,.brand-marquee,#pause-platforms').length,0);
  assert.equal(home.querySelectorAll('.os-intro .os-tile').length,15);
  assert.ok(home.querySelector('.os-intro a[href="#vision"]'));
  assert.ok(home.querySelector('#industry-examples a[href="/work/"]'));
});
