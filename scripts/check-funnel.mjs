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
const sitemap=parse(await (await request('/sitemap.xml')).text());
const paths=sitemap.querySelectorAll('loc').map(x=>new URL(x.text).pathname);
const oldAudit=await request('/contact/?type=audit&utm_source=qa');
assert.equal(oldAudit.status,301);
const auditTarget=new URL(oldAudit.headers.get('location'),origin);
assert.equal(auditTarget.pathname,'/free-audit/');
assert.equal(auditTarget.searchParams.get('utm_source'),'qa');
assert.ok(paths.includes('/contact/')&&paths.includes('/free-audit/'));
const guides=['/services/3eo/','/services/onpage/','/services/journey/','/services/website/','/services/content/','/services/performance/','/services/ax/','/solutions/b2b-saas/','/solutions/professional/','/solutions/commerce/'];
const edition=JSON.parse(await readFile('lib/edition-index.json','utf8'));
const cases=JSON.parse(await readFile('scripts/work-scenarios.json','utf8'));
for(const path of [...Object.keys(edition).map(p=>p+'/'),...guides,...cases.map(c=>'/work/'+c.slug+'/')])assert.ok(paths.includes(path),path);
assert.equal(new Set(paths).size,paths.length);
for(const path of paths){
 const response=await request(path);
 assert.equal(response.status,200,path);
 const doc=parse(await response.text());
 assert.equal(doc.querySelectorAll('h1').length,1,path);
 assert.ok(doc.querySelector('link[rel=canonical]'),path);
 if(path==='/'){
  const primaryLinks=[['/about/','회사소개'],['/services/','서비스'],['/insights/','인사이트'],['/tools/','무료도구']];
  const linkInfo=link=>[link.getAttribute('href'),link.text.trim()];
  assert.deepEqual(doc.querySelectorAll('footer nav a').map(linkInfo),primaryLinks);
  assert.deepEqual(doc.querySelectorAll('header .studio-nav-item a').slice(0,4).map(linkInfo),primaryLinks);
  for(const [target] of primaryLinks)assert.ok(paths.includes(target),target);
  for(const target of ['/about/','/services/','/solutions/','/work/','/insights/','/tools/']){
   assert.ok(doc.querySelector('header nav a[href="'+target+'"]')?.text.trim(),target);
  }
 }
 if(path==='/about/'||path==='/')assert.equal(doc.querySelectorAll('main .buyer-journey li').length,5,path);
 if(path==='/about/')for(const target of ['/process/','/pricing/','/free-audit/','/contact/'])assert.ok(doc.querySelector('main a[href="'+target+'"]'),target);
 if(path.startsWith('/solutions/industries/'))assert.equal(doc.querySelectorAll('.buyer-context li').length,3,path);
 if(path.startsWith('/work/')&&path!=='/work/')assert.ok(doc.querySelectorAll('.buyer-journey li').length>=3,path);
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
  assert.ok(form.querySelector('button[type=submit][name=transfer][value=agree]'),path);
  assert.equal(form.querySelector('button[type=submit]').hasAttribute('disabled'),path==='/free-audit/',path);
  if(path==='/contact/'){
   for(const name of ['person','industry','channel','budget','timeline','topic'])assert.ok(form.querySelector('[name='+name+']'),name);
  }
  if(path==='/free-audit/'){
   const action=form.querySelector('.fn-material-action');
   assert.equal(action.text.trim(),'무료 진단 신청하기',path);
   assert.equal(action.querySelectorAll('a,small').length,0,path);
   assert.ok(form.querySelector('.fn-agreements a[href="/privacy/"]'),path);
  }else assert.ok(form.querySelector('a[href="/privacy/transfer/"]'),path);
  assert.equal(form.querySelector('textarea[name=memo]').hasAttribute('required'),path==='/contact/',path);
 }
 if(path==='/'){
  const graph=JSON.parse(doc.querySelector('head script[type="application/ld+json"]').innerHTML)['@graph'];
  const org=graph.find(x=>[x['@type']].flat().includes('ProfessionalService'));
  assert.equal(org.hasOfferCatalog.itemListElement.length,7);
  assert.equal(org.address.addressLocality,'천안시');
  assert.ok(org.alternateName.includes('OSMU STUDIO'));
  assert.equal(graph.find(x=>x['@type']==='FAQPage').mainEntity.length,5);
  assert.equal(doc.querySelectorAll('.fn-situation').length,3);
 }
 if(cms.articles.some(a=>path==='/insights/'+a.slug+'/'))assert.ok(doc.querySelector('.article-cta a[href*="audit"]'),path);
}
console.log('Verified redirects, retired routes, sitemap, initial HTML and insight CTAs.');
