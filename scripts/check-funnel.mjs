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
assert.equal(paths.length,7+cms.articles.length);
for(const path of paths){
 const response=await request(path);
 assert.equal(response.status,200,path);
 const doc=parse(await response.text());
 assert.equal(doc.querySelectorAll('h1').length,1,path);
 assert.ok(doc.querySelector('link[rel=canonical]'),path);
 if(path==='/'){
  const graph=JSON.parse(doc.querySelector('head script[type="application/ld+json"]').innerHTML)['@graph'];
  assert.equal(graph.find(x=>x['@type']==='ProfessionalService').hasOfferCatalog.itemListElement.length,7);
  assert.equal(graph.find(x=>x['@type']==='FAQPage').mainEntity.length,5);
  assert.equal(doc.querySelectorAll('.fn-situation').length,3);
 }
 if(cms.articles.some(a=>path==='/insights/'+a.slug+'/'))assert.ok(doc.querySelector('.article-cta a[href*="audit"]'),path);
}
console.log('Verified redirects, retired routes, sitemap, initial HTML and insight CTAs.');
