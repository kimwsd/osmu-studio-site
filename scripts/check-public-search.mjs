// Run against a public deployment after release: node scripts/check-public-search.mjs
import {parse} from 'node-html-parser';
import assert from 'node:assert/strict';
const origin='https://www.osmu-studio.com';
const get=async url=>{
 const response=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(30000)});
 assert.equal(response.status,200,url);
 assert.doesNotMatch(response.headers.get('x-robots-tag')||'',/noindex/i,url);
 return response.text();
};
const urls=[...(await get(origin+'/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(urls).size,urls.length);
const transition=[...(await get(origin+'/migration-20261224.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(transition).size,23);
assert.equal(transition.length,23);
for(const url of transition)assert.ok(urls.includes(url),'Migration target missing in canonical sitemap: '+url);
for(const slug of ['audit','utm-builder','checklist','share-preview'])assert(urls.includes(origin+'/tools/'+slug+'/'));
const pending=[...urls],titles=new Set();
async function worker(){
 while(pending.length){
  const url=pending.shift();
  assert.equal(new URL(url).origin,origin);
  const old=new URL(url);
  old.hostname='osmu-studio.com';
  const redirect=await fetch(old,{redirect:'manual',signal:AbortSignal.timeout(30000)});
  assert.ok([301,308].includes(redirect.status),old.href+' needs a permanent redirect');
  assert.equal(redirect.headers.get('location'),url,old.href+' should go directly to www');
  await redirect.body?.cancel();
  const root=parse(await get(url));
  assert.equal(root.querySelectorAll('link[rel=canonical]').length,1,url);
  assert.equal(root.querySelector('link[rel=canonical]')?.getAttribute('href'),url,url);
  assert.equal(root.querySelectorAll('h1').length,1,url);
  const title=root.querySelector('title')?.text.trim();
  assert(title&&!titles.has(title),url);titles.add(title);
  assert(root.querySelector('meta[name=description]')?.getAttribute('content'),url);
  for(const meta of root.querySelectorAll('meta[name=robots],meta[name=googlebot]'))assert.doesNotMatch(meta.getAttribute('content')||'',/noindex/i,url);
  for(const a of root.querySelectorAll('a[href]')){
   const href=new URL(a.getAttribute('href'),url);
   if(href.origin===origin&&urls.includes(origin+href.pathname+'/'))assert.fail('Noncanonical link on '+url+': '+href.pathname);
  }
  for(const link of root.querySelectorAll('a[href],link[rel=canonical]')){
   const href=new URL(link.getAttribute('href'),url);
   assert.notEqual(href.hostname,'osmu-studio.com',url);
  }
  assert.equal(root.querySelector('meta[property="og:url"]')?.getAttribute('content'),url,url);
  if(url===origin+'/process/')for(const title of root.querySelectorAll('svg title'))assert(title.text.trim(),url);
  if(url===origin+'/tools/break-even-roas/')assert(root.querySelector('.calc-table-scroll[tabindex="0"]'),url);
  const blocks=root.querySelectorAll('script[type="application/ld+json"]');
  assert(blocks.length,url);
  for(const block of blocks)JSON.parse(block.rawText);
 }
}
await Promise.all([worker(),worker(),worker()]);
console.log('Passed:',urls.length);
