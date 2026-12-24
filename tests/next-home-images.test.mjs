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

test('platform rows repeat seamlessly and expose each platform name once', async()=>{
  const home=await page('/');
  const section=home.querySelector('#measurement-tools');
  assert.ok(section.querySelector('input#pause-platforms[type=checkbox]'));
  assert.ok(section.querySelector('label[for=pause-platforms]'));
  const tracks=section.querySelectorAll('.brand-marquee-track');
  assert.equal(tracks.length,4);
  const names=new Set();
  assert.deepEqual(section.querySelectorAll('.platform-row h3').map(h=>h.text),['AI 검색','웹 검색','데이터 분석','소셜 미디어']);
  for(const [index,track] of tracks.entries()){
    const groups=track.querySelectorAll('.brand-marquee-group');
    assert.ok(groups.length>=2);
    assert.equal(groups[0].hasAttribute('aria-hidden'),false);
    for(const copy of groups.slice(1)){
      assert.equal(copy.getAttribute('aria-hidden'),'true');
      assert.equal(copy.innerHTML,groups[0].innerHTML);
    }
    const items=groups[0].querySelectorAll('li');
    assert.equal(items.length,[4,3,3,5][index]);
    for(const item of items){
      const name=item.querySelector('span').text.trim();
      const logo=item.querySelector('img');
      const url=logo.getAttribute('src');
      assert.ok(name && !names.has(name),name);
      names.add(name);
      assert.notEqual(logo.getAttribute('loading'),'lazy');
      assert.equal(logo.getAttribute('alt'),'');
      if(name==='Kakao')assert.match(url,/\/kakao-talk\.svg$/);
      const response=await request(url);
      assert.equal(response.status,200,url);
      assert.match(response.headers.get('content-type'),/^image\//);
      assert.ok((await response.arrayBuffer()).byteLength>0,url);
    }
  }
  assert.equal(names.size,15);
  assert.ok(names.has('Instagram')&&names.has('Threads'));
  const css=home.querySelectorAll('style').map(style=>style.innerHTML).join('');
  assert.match(css,/\.brand-marquee-group\{[^}]*gap:var\(--platform-gap\)[^}]*padding-inline-end:var\(--platform-gap\)/);
  assert.match(css,/@keyframes platform-slide\{to\{transform:translateX?\(-100%\)/);
  assert.match(css,/\.brand-marquee-toggle:checked[^{]+\{animation-play-state:paused/);
  assert.match(css,/@media\(prefers-reduced-motion:reduce\)[^{]*\{\.brand-marquee-window[\s\S]*?\.brand-marquee-group\[aria-hidden\][^{]*\{display:none/);
});
