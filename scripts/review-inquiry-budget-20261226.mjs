import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const {chromium}=await import('file:///tmp/osmu-playwright/node_modules/playwright/index.mjs');
const base='https://www.osmu-studio.com',slug='website-inquiry-budget-field',path='/insights/'+slug+'/',expected='https://www.osmu-studio.com'+path;
const browser=await chromium.launch({headless:true});
const rows=[];
await mkdir('review-artifacts',{recursive:true});
try{
 for(const width of [1440,320,390,430]){
  const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1});
  await page.route('**/*',async route=>{const req=route.request();if(!['GET','HEAD','OPTIONS'].includes(req.method()))return route.fulfill({status:200,contentType:'application/json',body:'{}'});return route.continue();});
  const errors=[];page.on('pageerror',e=>errors.push(String(e)));const response=await page.goto(base+path,{waitUntil:'domcontentloaded'});
  assert.equal(response.status(),200);
  await page.locator('main').waitFor();await page.evaluate(()=>document.fonts.ready);
  const imgs=page.locator('main img');
  for(const img of await imgs.all()){await img.scrollIntoViewIfNeeded();await img.evaluate(async i=>{await i.decode();});}
  await page.evaluate(()=>scrollTo(0,0));
  const result=await page.evaluate(({width,slug})=>{
   const main=document.querySelector('main');
   const nodes=[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(n=>{const d=JSON.parse(n.textContent);return d['@graph']||[d]});
   const article=nodes.find(n=>['Article','BlogPosting'].includes(n['@type']));
   const meta=n=>document.querySelector('meta[name="'+n+'"],meta[property="'+n+'"]')?.content||'';
   return {width,documentWidth:document.documentElement.scrollWidth,h1:document.querySelectorAll('h1').length,title:document.title,canonical:document.querySelector('link[rel=canonical]')?.href,description:meta('description'),robots:meta('robots'),og:meta('og:image'),ogAlt:meta('og:image:alt'),twitterAlt:meta('twitter:image:alt'),article:article&&{type:article['@type'],headline:article.headline,datePublished:article.datePublished,dateModified:article.dateModified,image:article.image,author:article.author,publisher:article.publisher,mainEntityOfPage:article.mainEntityOfPage},types:nodes.map(n=>n['@type']),bodyImages:[...main.querySelectorAll('img')].filter(i=>i.getAttribute('src')?.includes(slug)).map(i=>({src:i.getAttribute('src'),width:i.naturalWidth,height:i.naturalHeight,attrWidth:Number(i.getAttribute('width')),attrHeight:Number(i.getAttribute('height')),alt:i.alt,visible:i.getBoundingClientRect().width>0})),tables:[...main.querySelectorAll('table')].map(t=>({headers:t.querySelectorAll('th').length})),related:[...main.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')).filter(x=>x.includes('/insights/')||x.includes('/services/')),answer:main.innerText.includes('미정')};
  },{width,slug});
  result.errors=errors;rows.push(result);
  await page.screenshot({path:'review-artifacts/screen-'+width+'.png',fullPage:true});
  console.log(JSON.stringify(result));
  assert.equal(result.documentWidth,width,'horizontal overflow');
  assert.equal(result.h1,1);assert.equal(result.canonical,expected);assert.ok(result.description&&result.og&&result.ogAlt&&result.twitterAlt);assert.match(result.robots,/index/);assert.ok(result.article&&result.article.datePublished.includes('2026-12-26'));assert.ok(result.answer);
  assert.ok(result.bodyImages.length>=3,'missing article cover or body images');assert.ok(result.bodyImages.every(i=>i.width>0&&i.alt&&i.visible));assert.ok(result.bodyImages.filter(i=>i.src.endsWith('.svg')).every(i=>i.width===i.attrWidth&&i.height===i.attrHeight),'SVG dimension mismatch');assert.ok(result.tables.length>=2&&result.tables.every(t=>t.headers>0));assert.ok(!errors.length,'page errors');
  await page.close();
 }
 const listing=await (await fetch(base+'/insights/')).text();assert.ok(listing.includes(path));
 const sitemap=await (await fetch(base+'/sitemap.xml')).text();assert.ok(sitemap.includes(expected));
 for(const image of ['/images/insight-cards/'+slug+'.webp','/images/insight-cards/'+slug+'.wide.webp','/images/insight-research/'+slug+'-form-before-after.svg','/images/insight-research/'+slug+'-inquiry-flow.svg'])assert.equal((await fetch(base+image)).status,200,image);
 console.log('All article render and discovery checks passed');
}finally{await writeFile('review-artifacts/results.json',JSON.stringify(rows,null,2));await browser.close();}
