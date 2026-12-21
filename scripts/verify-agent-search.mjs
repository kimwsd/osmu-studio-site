// Run after the CMS sync and Next build. GET only. No forms, analytics or third-party actions.
import {spawn} from 'node:child_process';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
import {parse} from 'node-html-parser';
import {buildSync} from 'esbuild';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const bundle=buildSync({stdin:{contents:"export * from './lib/attribution';export * from './lib/service-directory';export {articles} from './lib/content'",resolveDir:process.cwd()},bundle:true,platform:'node',format:'cjs',write:false});
const mod={exports:{}};
new Function('module','exports','require',bundle.outputFiles[0].text)(mod,mod.exports,require);
const {safeSitePath,aiReferral,directory,articles}=mod.exports;
for(const path of ['/cheonan/','/work/','/work/manufacturing/','/insights/category/seo/','/faq/','/resources/'])assert.equal(safeSitePath(path),path);
for(const path of ['/admin/','/api/leads','/work/../../admin','/work/test?email=x','//','/work/private/a'])assert(!safeSitePath(path));
assert.equal(aiReferral('chatgpt.com','').ai_source,'chatgpt');
assert.equal(aiReferral('','chatgpt.com').ai_source_basis,'referrer');
assert.deepEqual(aiReferral('newsletter','chatgpt.com'),{});
assert.deepEqual(aiReferral('','chatgpt.com.example.org'),{});
const origin=process.argv.includes('--live')?'https://www.osmu-studio.com':'http://127.0.0.1:3481';
const proc=origin.startsWith('http:')?spawn(process.execPath,[require.resolve('next/dist/bin/next'),'start','-H','127.0.0.1','-p','3481'],{stdio:'inherit'}):null;
async function get(path){
 const res=await fetch(origin+path,{redirect:'manual',signal:AbortSignal.timeout(15000)});
 assert.equal(res.status,200,path);
 return res.text();
}
async function page(path){
 const html=parse(await get(path));
 assert.equal(html.querySelectorAll('h1').length,1,path+' h1');
 const canonical=html.querySelector('link[rel="canonical"]')?.getAttribute('href');
 assert(canonical && new URL(canonical).pathname===path,path+' canonical');
 if(!proc)assert(!/noindex/i.test(html.querySelector('meta[name="robots"]')?.getAttribute('content')||''),path+' noindex');
 const graph=html.querySelectorAll('script[type="application/ld+json"]').flatMap(s=>{const value=JSON.parse(s.innerHTML);return value['@graph']||value});
 return {html,graph,canonical,links:html.querySelectorAll('main a[href]').map(x=>x.getAttribute('href'))};
}
try{
 if(proc)for(let n=0;n<60;n++){try{await fetch(origin+'/robots.txt');break}catch{await wait(250)}}
 const index=await page('/services/');
 const servicesList=index.html.querySelectorAll('#compare .service-list > details');
 assert.equal(servicesList.length,directory.length);
 for(const item of directory){
   const row=servicesList.find(el=>el.id===item.key);
   assert.ok(row?.querySelector('summary')?.text.includes(item.name),item.key+' summary');
   assert.ok(row.querySelector('a[href="'+item.path+'/"]'),item.key+' detail');
 }
 for(const item of directory){
   const path=item.path+'/';
   assert(index.links.includes(path),path);
   const {links,graph,html,canonical}=await page(path);
   const services=graph.filter(x=>x['@type']==='Service');
   assert.equal(services.length,1,path);
   assert.equal(services[0]['@id'],canonical+'#service');
   assert.equal(services[0].provider['@id'],new URL('/#organization',canonical).href);
   assert(graph.some(x=>x['@id']===canonical+'#webpage'&&x.mainEntity?.['@id']===services[0]['@id']));
   // Service-specific consultation links retain their preselection query.
   for(const link of ['/pricing/','/contact/','/free-audit/']){
     const target=new URL(link,canonical);
     assert(links.some(href=>{
       const url=new URL(href,canonical);
       return url.origin===target.origin&&url.pathname===target.pathname;
     }),path+' missing '+link);
   }
   if(item.key==='3eo')assert(html.querySelector('#agent-search'));
 }
 for(const p of ['/contact/','/free-audit/']){
   const {html}=await page(p);
   assert(html.querySelector('main form[aria-label] input[required]'),p);
   assert(html.querySelector('main form button[type="submit"]'),p);
 }
 const work=await page('/work/');
 const cases=work.graph.find(x=>x['@type']==='CollectionPage').mainEntity.itemListElement;
 assert(cases.length>0);
 for(const item of cases){
   const path=new URL(item.url).pathname;
   assert.equal(safeSitePath(path),path);
   const detail=await page(path);
   assert(detail.graph.some(x=>x.genre&&x['@type']==='WebPage'));
   assert(detail.links.includes('/contact/'));
 }
 for(const {slug} of articles){
   const path='/insights/'+slug+'/';
   const {graph,links}=await page(path);
   const article=graph.filter(x=>['Article','BlogPosting'].includes(x['@type']));
   assert.equal(article.length,1,path);
   const web=graph.find(x=>x['@type']==='WebPage');
   assert.equal(web.mainEntity['@id'],article[0]['@id']);
   for(const link of web.relatedLink)assert(links.includes(new URL(link).pathname),path+' '+link);
 }
 console.log('Agent search checks passed',directory.length,'services,',cases.length,'work pages,',articles.length,'articles, 2 contact forms');
}finally{proc?.kill('SIGTERM')}
