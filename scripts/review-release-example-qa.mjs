import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {mkdir} from 'node:fs/promises';
import sharp from 'sharp';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const origin='http://127.0.0.1:3001',slug='aeo-cost-per-question-20261229',path='/insights/'+slug+'/',image='/images/insight-cards/'+slug+'.example.webp';
await mkdir('review-artifacts',{recursive:true});
for(const [p,expected] of [[image,200],['/images/insight-cards/qa-future-release-hidden.example.webp',404],['/images/insight-release/qa-future-release-hidden.webp',404],['/insights/qa-future-release-hidden/',404],['/images/insight-cards/hospital-seo-aeo-geo-agency-scope.webp',200],['/images/insight-release/'+slug+'.webp',200],['/images/insight-release/'+slug+'.portrait.webp',200]]){
 const r=await fetch(origin+p,{redirect:'manual'});assert.equal(r.status,expected,p);if(p===image){assert.equal(r.headers.get('content-type'),'image/webp');const m=await sharp(Buffer.from(await r.arrayBuffer())).metadata();assert.equal(m.width,1000);assert.equal(m.height,1022);}console.log('HTTP',r.status,p);
}
const browser=await chromium.launch({channel:'chrome'});
try{for(const width of [1440,320,390,430]){
 const ctx=await browser.newContext({viewport:{width,height:900},isMobile:width<600,hasTouch:width<600,serviceWorkers:'block'});
 await ctx.route('**/*',r=>r.request().method()==='GET'&&new URL(r.request().url()).origin===origin?r.continue():r.abort());
 const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 assert.equal((await p.goto(origin+path)).status(),200);
 const img=p.locator('img[src="'+image+'"]');assert.equal(await img.count(),1);await img.scrollIntoViewIfNeeded();await img.evaluate(i=>i.decode());
 const actual=await img.evaluate(i=>({w:i.naturalWidth,h:i.naturalHeight,display:i.getBoundingClientRect().width,overflow:document.documentElement.scrollWidth-innerWidth,alt:i.alt}));
 assert.equal(actual.w,1000);assert.equal(actual.h,1022);assert.ok(actual.display>0&&actual.overflow<=1&&actual.alt);assert.equal(await p.locator('link[rel=canonical]').getAttribute('href'),'https://www.osmu-studio.com'+path);
 const ld=await p.locator('script[type="application/ld+json"]').allTextContents();assert.ok(ld.map(JSON.parse).some(x=>x['@type']==='BlogPosting'&&x.associatedMedia?.some(m=>m.contentUrl==='https://www.osmu-studio.com'+image)));
 assert.deepEqual(errors,[]);await p.screenshot({path:'review-artifacts/'+width+'.png',fullPage:true});console.log('RENDER',width,JSON.stringify(actual));await ctx.close();
}}finally{await browser.close()}
