import {parse} from 'node-html-parser';
import assert from 'node:assert/strict';
import {buildSync} from 'esbuild';
const {outputFiles}=buildSync({entryPoints:['lib/search-intents.ts'],bundle:true,format:'esm',write:false});
const {searchIntents}=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'));
const origin=process.env.FUNNEL_TEST_ORIGIN||'http://127.0.0.1:3187';
assert.ok(['localhost','127.0.0.1'].includes(new URL(origin).hostname));
const sitemap=await (await fetch(origin+'/sitemap.xml')).text();
const urls=new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]));
const failures=[],titles=new Set(),descriptions=new Set(),questions=new Set(),topics=new Set();
for(const [path,[topic,question,answer,href,label]] of Object.entries(searchIntents)){
 try{
  const page=path==='/'?'/':path+'/';
  const response=await fetch(origin+page,{redirect:'manual'});
  assert.equal(response.status,200);
  const doc=parse(await response.text());
  const one=selector=>{
   const list=doc.querySelectorAll(selector);
   assert.equal(list.length,1,selector+' x'+list.length);
   return list[0];
  };
  const meta=name=>one('meta[name="'+name+'"],meta[property="'+name+'"]').getAttribute('content');
  const url=one('link[rel="canonical"]').getAttribute('href');
  assert.equal(new URL(url).pathname,page);
  assert.ok(urls.has(url),'sitemap missing');
  assert.equal(meta('og:url'),url);
  assert.match(meta('robots'),/^index, follow/);
  const data=doc.querySelectorAll('script[type="application/ld+json"]').flatMap(s=>{const d=JSON.parse(s.rawText);return d['@graph']||d});
  assert.ok(data.some(n=>n['@type']==='WebSite'));
  const entity=data.find(n=>n['@id']==='https://www.osmu-studio.com/#organization');
  assert.ok(entity&&[entity['@type']].flat().includes('LocalBusiness'),'canonical LocalBusiness missing');
  assert.equal(entity.url,page==='/'?'https://www.osmu-studio.com':'https://www.osmu-studio.com/');
  assert.equal(entity.name,page==='/'?'OSMU STUDIO':'오스무스튜디오');
  assert.ok(one('main h1').text.trim());
  const section=one('main #decision-guide');
  assert.equal(one('#decision-title').text,question);
  assert.ok(section.text.includes(answer)&&section.text.includes(topic),'visible text');
  assert.ok(section.querySelector('a[href="'+href+'"]')?.text.includes(label),'link label');
  assert.ok(urls.has(new URL(href,url).href),'destination '+href);
  assert.ok(meta('keywords').includes(topic),'missing subject');
  for(const [key,value,seen] of [['title',one('head > title').text,titles],['description',meta('description'),descriptions],['question',question,questions],['topic',topic,topics]]){
   assert.ok(value&&!seen.has(value),key+' empty or duplicate');
   seen.add(value);
  }
 }catch(e){failures.push([path,e.message.slice(0,125)])}
}
console.log({pages:Object.keys(searchIntents).length,sitemap:urls.size,titles:titles.size,descriptions:descriptions.size,questions:questions.size,topics:topics.size,failures});
if(failures.length)process.exitCode=1;
