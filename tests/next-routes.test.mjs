import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parse} from 'node-html-parser';
import {page, read, request, styles} from './helpers/next-site.mjs';

const canonical = 'https://www.osmu-studio.com';
const inventory = JSON.parse(readFileSync('lib/funnel-routes.json','utf8'));
const services = ['3eo','onpage','journey','website','content','performance','ax'].map(id=>'/services/'+id+'/');

async function retired(path) {
  const res = await request(path);
  assert.equal(res.status,410,path);
  assert.match(res.headers.get('x-robots-tag'),/noindex/,path);
  await res.text();
}

test('removed packaging URLs stay explicitly retired, not aliases for unrelated services', async()=>{
  for(const path of ['/services/packaging/','/service-packaging.html','/services/space-branding/']) await retired(path);
});

test('public pages keep the promo and contact in the header with one FAQ dialog with two contact routes', async()=>{
  const home=await page('/');
  const contact=await page('/contact/');
  for(const doc of [home,contact,await page('/services/geo/'),await page('/insights/')]){
    assert.ok(doc.querySelector('header.os-head button.os-promo[aria-haspopup=dialog]'));
    assert.ok(doc.querySelector('button.osmu-bar-mobile[aria-controls=osmu-navigation]'));
    assert.equal(doc.querySelectorAll('#os-chat,.os-chat-toggle,a[href*="channel.io"]').length,0);
    const direct=doc.querySelector('header.os-head .osmu-bar-row .os-direct');
    assert.equal(direct.querySelectorAll('a').length,1);
    assert.equal(direct.querySelector('a.os-contact').getAttribute('href'),doc===contact?'#project-brief':'/contact/');
    assert.equal(doc.querySelectorAll('header .os-kakao,main .os-kakao').length,0);
    assert.ok(doc.querySelector('button.os-help[aria-haspopup=dialog][aria-controls=os-consult]'));
    assert.ok(doc.querySelector('dialog#os-consult a[href="/contact/#project-brief"]'));
    const options=doc.querySelector('#os-consult .oc-options');
    const buttons=options.querySelectorAll('button');
    assert.deepEqual(buttons.filter(b=>!b.hasAttribute('aria-haspopup')).map(b=>b.text),[
      '비용은 어떻게 정해지나요?', '어떤 업종을 맡나요?', 'AI 검색은 어떻게 개선하나요?', '마케팅 실행도 맡길 수 있나요?'
    ]);
    assert.deepEqual(options.querySelectorAll('button[type=button][aria-haspopup=dialog]').map(b=>b.text),['서비스 소개서 받기']);
    assert.equal(doc.querySelector('#os-consult .oc-options a[href="/free-audit/"]')?.text,'무료 진단은 어떻게 받나요?');
    assert.equal(doc.querySelectorAll('#os-consult a.os-kakao').length,1);
    assert.ok(doc.querySelector('a.os-kakao[href="https://pf.kakao.com/_axoxhxmX/chat"][target="_blank"][rel="noopener noreferrer"][aria-label] svg'));
  }
  assert.ok(contact.querySelector('#project-brief'));
  const css=await styles(home);
  assert.match(css,/\.os-head\.fn-head\{position:fixed/);
  assert.doesNotMatch(css,/\.os-head\[data-away\]|\.os-quick|\.os-consult-start/);
  assert.match(css,/\.os-help\{[^}]*position:fixed[^}]*border-radius:32px/);
  assert.match(css,/\.os-direct a\{[^}]*min-height:44px/);
});

test('all sitemap URLs are canonical, indexable HTML with one heading',async()=>{
  const urls = parse(await read('/sitemap.xml')).querySelectorAll('loc').map(e=>e.text);
  assert.equal(new Set(urls).size,urls.length);
  for(const path of ['/','/work/','/insights/','/contact/',...services]) assert.ok(urls.includes(canonical+path),path);
  for(const url of urls) {
    const {pathname,origin} = new URL(url);
    assert.equal(origin,canonical);
    assert.ok(pathname.endsWith('/'),url);
    const doc = await page(pathname);
    assert.equal(doc.querySelectorAll('h1').length,1,url);
    assert.match(doc.querySelector('meta[name=robots]')?.getAttribute('content')??'',/^index,\s*follow\b/,url);
    assert.equal(doc.querySelector('link[rel=canonical]')?.getAttribute('href'),url,url);
  }
});

test('public pages and admin respond, with slash normalization and admin excluded from search',async()=>{
  for(const path of ['/','/about/','/work/','/services/','/process/','/contact/','/privacy/','/terms/',...services,'/robots.txt','/sitemap.xml']) {
    assert.ok((await read(path)).length>0,path);
  }
  for(const path of ['/services','/work','/contact','/work/manufacturing']) {
    const res=await request(path);
    assert.equal(res.status,308,path);
    assert.equal(new URL(res.headers.get('location'),canonical).pathname,path+'/');
  }
  assert.match((await page('/admin/')).querySelector('meta[name=robots]').getAttribute('content'),/noindex/);
});

test('legacy redirects preserve campaign parameters, retired routes return 410',async()=>{
  assert.equal(inventory.redirect['/home.html'],'/');
  assert.equal(inventory.redirect['/admin.html'],'/admin/');
  assert.equal(inventory.redirect['/work.html'],'/work/');
  assert.equal(inventory.redirect['/studio'],'/about/');
  for(const [from,to] of Object.entries(inventory.redirect)) {
    const res=await request(from+'?utm_source=qa');
    assert.equal(res.status,301,from);
    const url=new URL(res.headers.get('location'),canonical);
    assert.equal(url.pathname+url.hash,to,from);
    assert.equal(url.searchParams.get('utm_source'),'qa',from);
    await res.text();
  }
  for(const path of ['/service-branding.html','/project-cafe-mono.html','/project.html?slug=identity-system',
    '/work/identity-system/','/work/cafe-mono/','/work/odd-hours/','/work/mora/','/work/zest-club/','/work/dianas/','/work/bastet/']) await retired(path);
});

test('unknown project and service URLs return 404 after slash normalization',async()=>{
  for(const path of ['/work/does-not-exist/','/services/does-not-exist/']) {
    assert.equal((await request(path)).status,404,path);
  }
});

test('retired inquiries API is absent and the live leads handler rejects foreign origins',async()=>{
  for(const method of ['GET','POST']) assert.equal((await request('/api/inquiries',{method})).status,404);
  assert.equal((await request('/api/leads')).status,405);
  const response=await request('/api/leads',{method:'POST',headers:{origin:'https://example.invalid','content-type':'application/json'},body:'{}'});
  assert.equal(response.status,403);
  assert.match((await response.json()).error,/출처/);
});

test('the studio video referenced in the home guide supports byte ranges',async()=>{
  const src=(await page('/')).querySelector('#studio video').getAttribute('src');
  const res=await request(src,{headers:{Range:'bytes=0-1023'}});
  assert.equal(res.status,206);
  assert.equal((await res.arrayBuffer()).byteLength,1024);
  assert.match(res.headers.get('content-range'),/^bytes 0-1023\/\d+$/);
});

test('renewed home presents industry examples before services and AI research and keeps service, work and consultation links',async()=>{
  const home=await page('/');
  const selectors=['.os-intro','#industry-examples','#vision','.os-services','.ai-report','#latest-insights','#studio','.os-platforms','footer.os-footer'];
  let previous=-1;
  for(const selector of selectors) {
    const sections=home.querySelectorAll(selector);
    assert.equal(sections.length,1,selector);
    assert.ok(sections[0].range[0]>previous,selector);
    previous=sections[0].range[0];
  }
  assert.deepEqual(home.querySelectorAll('.os-services > a').map(a=>a.getAttribute('href')),services);
  assert.ok(home.querySelector('#studio .os-examples a[href="/work/"]'));
  assert.ok(home.querySelector('#studio details video[preload=none]'));
  assert.equal(home.querySelectorAll('.os-platforms img').length,9);
  assert.ok(home.querySelector('footer img[src="/logo.svg"]'));
  for(const dest of ['/contact/','/privacy/','/terms/']) assert.ok(home.querySelector('footer a[href="'+dest+'"]'));
  const footerActions=home.querySelector('footer .os-social');
  assert.equal(footerActions.querySelectorAll('a').length,0);
  assert.equal(footerActions.querySelector('button[type=button]').text,'서비스 소개서 ↓');
  const css=await styles(home);
  assert.ok(css.includes('.os-footer{background:var(--red)'));
  assert.ok(css.includes('--red:#3359e8'));
  assert.ok(css.includes('.os-footer{grid-template-columns:1fr}'));
  assert.ok(css.includes('.os-footer{grid-template-columns:1fr 1.8fr;'));
});

test('Work exposes problem-based filters with accurate counts and accessible initial state',async()=>{
  const work=await page('/work/');
  const buttons=work.querySelectorAll('.wc-filters[role=group] button');
  const labels=buttons.map(b=>b.text.replace(/\s*\d+$/,''));
  assert.deepEqual(labels,['전체','상담·견적','검색·콘텐츠','신청·예약','고객 응대','광고·성과']);
  const counts=buttons.map(b=>Number(b.querySelector('span').text));
  assert.deepEqual(counts,[9,3,2,2,1,1]);
  assert.equal(counts[0],work.querySelectorAll('a.work-card').length);
  buttons.forEach((b,i)=>assert.equal(b.getAttribute('aria-pressed'),String(i===0)));
  assert.ok(work.querySelector('.wc-count[role=status]'));
});

test('current pages expose search metadata, AI discovery and FAQ schema on pages with questions',async()=>{
  const graph = doc => doc.querySelectorAll('script[type="application/ld+json"]').flatMap(tag=>{
    const data=JSON.parse(tag.rawText);
    return data['@graph']??data;
  });
  const home=await page('/');
  assert.ok(home.querySelector('meta[name=description]').getAttribute('content').length>80);
  const entities=graph(home);
  const organizations=entities.filter(n=>[n['@type']].flat().some(t=>['Organization','LocalBusiness'].includes(t)));
  assert.equal(organizations.length,1);
  const [org]=organizations;
  assert.deepEqual(org['@type'],['Organization','LocalBusiness']);
  assert.equal(org.name,'OSMU STUDIO');
  assert.equal(org.url,'https://www.osmu-studio.com');
  assert.equal(org['@id'],org.url+'/#organization');
  assert.equal(entities.find(n=>n['@type']==='WebSite').publisher['@id'],org['@id']);
  assert.deepEqual(org.sameAs,[
    'https://www.instagram.com/osmu___studio/',
    'https://www.threads.com/@osmu.siwoo',
    'https://blog.naver.com/osmu_studio',
    'https://m.place.naver.com/place/2038239797/home'
  ]);
  assert.ok(graph(await page('/process/')).some(item=>item['@type']==='WebPage'));
  assert.ok(graph(await page('/faq/')).some(item=>item['@type']==='FAQPage' && item.mainEntity.length>0));
  const project = await page('/work/manufacturing/');
  assert.ok(project.querySelector('meta[name=description]').getAttribute('content').length>=80);
  const robots=await read('/robots.txt');
  for(const bot of ['OAI-SearchBot','PerplexityBot','Yeti']) assert.ok(robots.includes(bot));
  const sitemap=await read('/sitemap.xml');
  assert.match(sitemap,/<lastmod>/);
  assert.doesNotMatch(sitemap,/cafe-mono|identity-system/);
  assert.match(await read('/llms.txt'),/오스무\s*스튜디오/);
});
