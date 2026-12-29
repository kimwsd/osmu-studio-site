import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {parse} from 'node-html-parser';
const origin=process.env.FUNNEL_TEST_ORIGIN||'http://127.0.0.1:3001';
const request=path=>fetch(new URL(path,origin),{redirect:'manual'});
const inventory=JSON.parse(await readFile('lib/funnel-routes.json','utf8'));
const cms=JSON.parse(await readFile('lib/cms-snapshot.json','utf8'));
for(const [path,destination] of Object.entries(inventory.redirect)){
 const response=await request(path);
 assert.equal(response.status,301,path);
 const target=new URL(response.headers.get('location'),origin);
 assert.equal(target.pathname+target.hash,destination,path);
}
for(const path of inventory.gone){
 const response=await request(path);
 assert.equal(response.status,410,path);
 assert.match(response.headers.get('x-robots-tag'),/noindex/);
}
for(const path of ['/cheonan','/privacy','/privacy/transfer','/terms']){
 const response=await request(path);
 assert.equal(response.status,308,path);
 assert.equal(new URL(response.headers.get('location'),origin).pathname,path+'/');
}
for(const [path,target] of [['/cheonan/index.html','/cheonan/'],['/services/3eo/index.html','/services/3eo/']]){
 const response=await request(path+'?utm_source=qa');
 assert.equal(response.status,301,path);
 const url=new URL(response.headers.get('location'),origin);
 assert.equal(url.pathname,target,path);
 assert.equal(url.searchParams.get('utm_source'),'qa');
}
const sitemap=parse(await (await request('/sitemap.xml')).text());
const paths=sitemap.querySelectorAll('loc').map(x=>new URL(x.text).pathname);
const oldAudit=await request('/contact/?type=audit&utm_source=qa');
assert.equal(oldAudit.status,301);
const auditTarget=new URL(oldAudit.headers.get('location'),origin);
assert.equal(auditTarget.pathname,'/free-audit/');
assert.equal(auditTarget.searchParams.get('utm_source'),'qa');
assert.ok(paths.includes('/contact/')&&paths.includes('/free-audit/'));
const searchImprovements={
 '/':{title:'오스무스튜디오 (OSMU STUDIO)',copy:'오스무스튜디오(OSMU STUDIO)는 천안에서 전국 고객과 일하는 SEO·GEO·AEO 전문 마케팅 대행사',links:['/services/aeo/','/services/geo/','/services/ax/','/tools/audit/','/solutions/brand-check/','/services/3eo/']},
 '/solutions/commerce/':{title:'자사몰 광고 솔루션',copy:'자사몰 광고 운영 방식별 선택 기준',links:['/solutions/industries/ecommerce/','/contact/?service=performance']},
 '/services/performance/':{title:'퍼포먼스 마케팅',copy:'실제 결과당 비용과 결과당 비용 목표',links:['/tools/ad-metrics/','/solutions/ad-leads/']},
 '/services/seo/':{title:'SEO 대행사',copy:'구글과 네이버에 페이지가 등록되지 않은 경우',links:['/services/3eo/','/tools/audit/']},
 '/services/3eo/':{title:'SEO·AEO·GEO 통합 대행사',copy:'주소별 수집·색인 진단표와 수정 순서',links:['/insights/seo-aeo-geo-difference/','/contact/?service=3eo']},
 '/tools/roas/':{title:'ROAS 계산기',copy:'광고비 10만 원에 광고 기여 매출 30만 원',links:['#roas-input','/tools/break-even-roas/']},
 '/tools/ad-metrics/':{title:'CPC·CPA 계산기',copy:'구매나 실제 문의 한 건에 든 비용은 CPA',links:['#ad-metrics-input','/tools/ad-budget/']},
 '/insights/ga4-lead-not-click/':{title:'GA4 generate_lead 설정 기준',copy:'정상적으로 접수된 시점에 GA4의 generate_lead',links:['/services/analytics/']},
};
const regionalTargets={
 '/services/3eo/':'SEO·AEO·GEO 통합 대행사', '/services/aeo/':'AEO 대행사', '/services/geo/':'GEO 대행사',
 '/tools/audit/':'홈페이지 SEO', '/solutions/brand-check/':'홈페이지 GEO', '/services/ax/':'AX 대행사'
};
for(const path of [...Object.keys(searchImprovements),...Object.keys(regionalTargets)])assert.ok(paths.includes(path),path);
const guides=['/services/3eo/','/services/onpage/','/services/journey/','/services/website/','/services/content/','/services/performance/','/services/ax/','/solutions/b2b-saas/','/solutions/professional/','/solutions/commerce/'];
const edition=JSON.parse(await readFile('lib/edition-index.json','utf8'));
const cases=JSON.parse(await readFile('scripts/work-scenarios.json','utf8'));
for(const path of [...Object.keys(edition).map(p=>p+'/'),...guides,...cases.map(c=>'/work/'+c.slug+'/')])assert.ok(paths.includes(path),path);
assert.equal(new Set(paths).size,paths.length);
const landingPages = new Set(['/work/','/process/','/services/','/tools/','/solutions/','/services/consulting/','/faq/']);
const landingTitles = new Set();
const landingDescriptions = new Set();
for(const path of paths){
 const response=await request(path);
 assert.equal(response.status,200,path);
 const html=await response.text();
 assert.doesNotMatch(html,/가상\s*(?:(?:설계|작업|콘텐츠|응대|제조업|마케팅)\s*)?(?:사례|프로젝트)/,path);
 const doc=parse(html);
 assert.equal(doc.querySelectorAll('h1').length,1,path);
 assert.equal(doc.querySelector('link[rel=canonical]')?.getAttribute('href'),'https://www.osmu-studio.com'+path,path+' exact canonical');
 assert.ok(doc.querySelector('title')?.text.includes('오스무스튜디오'),path+' primary name');
 assert.equal(doc.querySelector('meta[property="og:site_name"]')?.getAttribute('content'),'오스무스튜디오',path+' OG site name');
 assert.ok(!doc.querySelector('title')?.text.includes('오스무 스튜디오'),path+' alias must not be primary');
 assert.match(doc.querySelector('meta[name=robots]')?.getAttribute('content') || '', /^index,\s*follow\b/, path);
 if (landingPages.has(path)) {
  const title=doc.querySelector('title').text.trim();
  const description=doc.querySelector('meta[name=description]').getAttribute('content').trim();
  assert.ok(title.length >= 30 && title.length <= 60,path+' search title');
  assert.ok(description.length >= 100 && description.length <= 160,path+' search description');
  assert.ok(!landingTitles.has(title) && !landingDescriptions.has(description),path+' duplicate metadata');
  landingTitles.add(title);
  landingDescriptions.add(description);
  assert.equal(doc.querySelector('meta[property="og:description"]').getAttribute('content'),description,path);
 }
 for (const image of doc.querySelectorAll('img.stage-art, .fn-story img')) {
  assert.ok(image.getAttribute('alt')?.trim(),path+' missing illustration or cover description');
 }
 const seo=searchImprovements[path];
 if(regionalTargets[path]){
  const target=regionalTargets[path];
  assert.ok(doc.querySelector('title').text.includes(target),path+' title');
  const regionalCopy=path==='/services/geo/'?'천안 전세 보증금 반환 변호사':'천안 '+target;
  assert.ok(doc.querySelector('main').text.includes(regionalCopy),path+' regional example');
  const canonical=doc.querySelector('link[rel=canonical]').getAttribute('href');
  assert.equal(new URL(canonical).pathname,path);
  assert.equal(doc.querySelector('meta[property="og:url"]').getAttribute('content'),canonical);
  assert.match(doc.querySelector('meta[name=robots]').getAttribute('content'),/^index,\s*follow\b/);
  const nodes=doc.querySelectorAll('script[type="application/ld+json"]').flatMap(n=>JSON.parse(n.rawText)['@graph']||[]);
  for(const kind of ['WebPage','BreadcrumbList',...(path==='/tools/audit/'?[]:['Service'])]){
   assert.equal(nodes.filter(n=>n['@type']===kind&&n['@id']?.startsWith(canonical+'#')).length,1,path+' '+kind);
  }
 }
 if(seo){
  assert.ok(doc.querySelector('title')?.text.includes(seo.title),path);
  assert.ok(doc.querySelector('meta[name=description]')?.getAttribute('content'),path);
  assert.match(doc.querySelector('meta[name=robots]')?.getAttribute('content')||'',/^index,\s*follow\b/,path);
  assert.doesNotMatch(response.headers.get('x-robots-tag')||'',/noindex/i,path);
  assert.equal(new URL(doc.querySelector('link[rel=canonical]').getAttribute('href')).pathname,path);
  assert.ok(doc.querySelector('main')?.text.includes(seo.copy),path);
  for(const destination of seo.links||[])assert.ok(doc.querySelector('main a[href="'+destination+'"]'),path+' '+destination);
 }
 if(path==='/'){
  const icons=doc.querySelectorAll('.fn-hero .fn-platform-logos img');
  assert.equal(icons.length,9);
  for(const name of ['네이버 버드','메타 뮤즈','피클'])assert.ok(icons.some(icon=>icon.getAttribute('alt')?.includes(name)),name);
  const primaryLinks=[['/about/','회사소개'],['/services/','서비스'],['/insights/','인사이트'],['/tools/','무료도구']];
  const linkInfo=link=>[link.getAttribute('href'),link.text.trim()];
  assert.deepEqual(doc.querySelectorAll('footer nav a').map(linkInfo),[...primaryLinks,['/solutions/','솔루션'],['/work/','작업 사례'],['/services/aeo/','AEO 답변 개선'],['/services/seo/','SEO 검색 최적화'],['/services/geo/','GEO 출처 분석'],['/services/3eo/','3EO 통합 진단'],['/process/','진행 과정'],['/pricing/','비용 안내'],['/resources/','자료실'],['/faq/','자주 묻는 질문']]);
  assert.deepEqual(doc.querySelectorAll('header .studio-nav-item a').slice(0,4).map(linkInfo),primaryLinks);
  assert.equal(doc.querySelectorAll('.os-chat-toggle,#os-chat,a[href*="channel.io"]').length,0);
  assert.deepEqual(doc.querySelectorAll('header .os-direct a').map(link=>link.getAttribute('href')),[
    '/contact/'
  ]);
  assert.equal(doc.querySelector('a.os-kakao')?.getAttribute('href'),'https://pf.kakao.com/_axoxhxmX/chat');
  for(const [target] of primaryLinks)assert.ok(paths.includes(target),target);
  for(const target of ['/about/','/services/','/solutions/','/work/','/insights/','/tools/']){
   assert.ok(doc.querySelector('header nav a[href="'+target+'"]')?.text.trim(),target);
  }
 }
 if(path==='/about/'||path==='/')assert.equal(doc.querySelectorAll('main .buyer-journey li').length,5,path);
 if(path==='/about/')for(const target of ['/process/','/pricing/','/free-audit/','/contact/'])assert.ok(doc.querySelector('main a[href="'+target+'"]'),target);
 if(path.startsWith('/solutions/industries/'))assert.equal(doc.querySelectorAll('.buyer-context li').length,3,path);
 if(path.startsWith('/solutions/')&&!['/solutions/','/solutions/brand-check/'].includes(path)){
  const copy=doc.querySelector('main').text;
  const graph=doc.querySelectorAll('script[type="application/ld+json"]').flatMap(node=>{
   const data=JSON.parse(node.rawText);
   return data['@graph']||[data];
  });
  const byType=type=>graph.filter(item=>item['@type']===type);
  for(const type of ['Service','FAQPage','BreadcrumbList','WebPage'])assert.equal(byType(type).length,1,path+' '+type);
  const faq=byType('FAQPage')[0].mainEntity;
  assert.ok(faq.length>=3,path);
  for(const q of faq)assert.ok(copy.includes(q.name)&&copy.includes(q.acceptedAnswer.text),path+' '+q.name);
  assert.ok(copy.includes(byType('Service')[0].description),path);
  assert.equal(doc.querySelectorAll('#comparison tbody tr').length,3,path);
  assert.match(doc.querySelector('#comparison figcaption').text,/적용 예시/,path);
  assert.ok(doc.querySelector('#verification'),path);
 }
 if(path.startsWith('/work/')&&path!=='/work/')assert.ok(doc.querySelectorAll('.buyer-journey li').length>=3,path);
 if(path==='/work/'){
  assert.ok(doc.querySelectorAll('main .work-card').length>=cases.length);
  assert.equal(doc.querySelectorAll('.wc-common summary').length,4);
 }
 if(doc.querySelector('.work-article #sample')){
  assert.match(doc.querySelector('#sample').text,/결과물 예시/);
  assert.equal(doc.querySelectorAll('#sample dt').length,3,path);
  assert.ok(doc.querySelector('#measurement .wc-estimate output'),path);
  const faq=doc.querySelectorAll('script[type="application/ld+json"]').map(node=>JSON.parse(node.rawText)).find(x=>x['@type']==='FAQPage');
  assert.equal(faq.mainEntity.length,5,path);
  for(const q of faq.mainEntity)assert.ok(doc.querySelector('#questions').text.includes(q.name)&&doc.querySelector('#questions').text.includes(q.acceptedAnswer.text),path);
 }
 if(guides.includes(path)){
  assert.ok(doc.querySelectorAll('.fn-offer-steps li').length>=4,path);
  assert.ok(doc.querySelectorAll('.fn-offer-guide details').length>=2,path);
  assert.ok(doc.querySelector('.fn-offer-guide a[href="/contact/"]'),path);
  assert.equal(new URL(doc.querySelector('link[rel=canonical]').getAttribute('href')).pathname,path);
 }
 if(path.startsWith('/work/')&&path!=='/work/')assert.ok(doc.querySelector('a[href^="/solutions/"]'),path);
 if(path==='/contact/'||path==='/free-audit/'){
  const form=doc.querySelector('form.fn-form');
  assert.ok(form,path);
  assert.equal(form.querySelectorAll('input[type=checkbox][required]').length,1,path);
  assert.ok(form.querySelector('input[name=consent][required]'),path);
  assert.equal(form.querySelectorAll('button[type=submit][name=transfer][value=agree]').length,1,path);
  assert.equal(form.querySelectorAll('dialog[data-transfer],input[name=transfer]').length,0,path);
  assert.equal(form.querySelectorAll('a[href="/privacy/transfer/"]').length,path==='/contact/'?1:0,path);
  assert.match(form.querySelector('button[name=transfer]').text,/국외 이전에 동의하고/);
  assert.ok(!form.querySelector('.fn-material-action button[aria-haspopup=dialog]'),path);
  assert.equal(form.querySelector('button[type=submit]').hasAttribute('disabled'),path==='/free-audit/',path);
  if(path==='/contact/'){
   for(const name of ['person','industry','channel','budget','timeline','topic'])assert.ok(form.querySelector('[name='+name+']'),name);
  }
  if(path==='/free-audit/'){
   const action=form.querySelector('.fn-material-action');
   assert.equal(action.text.trim(),'국외 이전에 동의하고 무료 진단 신청하기',path);
   assert.equal(action.querySelectorAll('a,small').length,0,path);
   assert.ok(form.querySelector('.fn-agreements a[href="/privacy/"]'),path);
  }else assert.ok(form.querySelector('a[href="/privacy/#collection"]'),path);
  assert.equal(form.querySelector('textarea[name=memo]').hasAttribute('required'),path==='/contact/',path);
 }
 if(path==='/'){
  const graph=JSON.parse(doc.querySelector('head script[type="application/ld+json"]').innerHTML)['@graph'];
  const businesses=graph.filter(x=>[x['@type']].flat().includes('LocalBusiness'));
  assert.equal(businesses.length,1);
  const [org]=businesses;
  assert.ok(org,'LocalBusiness entity missing');
  assert.equal(org.name,'OSMU STUDIO');
  assert.equal(org['@id'],'https://www.osmu-studio.com/#organization');
  assert.ok(org.alternateName.includes('오스무 스튜디오'));
  assert.match(org.address.streetAddress,/크리스탈프라자 8층/);
  assert.equal(org.address.addressCountry,'KR');
  assert.equal(org.address.postalCode,'31163');
  assert.ok(org.sameAs.includes('https://m.place.naver.com/place/2038239797/home'));
  assert.ok(doc.querySelector('footer a[href="https://m.place.naver.com/place/2038239797/home"]'));
  assert.ok(!org.telephone,'No public phone number was authorized');
  assert.equal(org.hasOfferCatalog.itemListElement.length,12);
  for(const suffix of ['/services/aeo/','/services/geo/']){
   assert.ok(org.hasOfferCatalog.itemListElement.some(offer=>new URL(offer.url).pathname===suffix),suffix);
  }
  assert.equal(org.address.addressLocality,'천안시');
  assert.ok(org.alternateName.includes('오스무스튜디오'));
  const questions=graph.find(x=>x['@type']==='FAQPage').mainEntity;
  assert.equal(questions.length,8);
  assert.deepEqual(questions.map(q=>q.name),doc.querySelectorAll('#faq details summary').map(el=>el.text.trim()));
  assert.ok(org.description.includes('SEO·GEO·AEO 전문 마케팅 대행사'));
  assert.equal(doc.querySelectorAll('.fn-situation').length,3);
 }
 if(cms.articles.some(a=>path==='/insights/'+a.slug+'/'))assert.ok(doc.querySelector('.article-cta a[href*="audit"]'),path);
}
console.log('Verified redirects, retired routes, sitemap, initial HTML and insight CTAs.');
