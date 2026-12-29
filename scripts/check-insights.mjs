// Check the initial HTML returned by an existing local production build. No form submissions.
import assert from 'node:assert/strict';
import {parse} from 'node-html-parser';
import sharp from 'sharp';

const origin=process.env.FUNNEL_TEST_ORIGIN||'http://127.0.0.1:3187';
assert.ok(['127.0.0.1','localhost'].includes(new URL(origin).hostname));
async function get(path){
 const res=await fetch(new URL(path,origin),{redirect:'manual',signal:AbortSignal.timeout(15000)});
 assert.equal(res.status,200,path);
 return res;
}
const xml=await (await get('/sitemap.xml')).text();
const pages=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1])).filter(u=>u.pathname.startsWith('/insights/'));
const details=pages.filter(u=>!u.pathname.includes('/category/')&&u.pathname!=='/insights/');
const urls=new Set(details.map(u=>u.href));
const titles=new Set(),descriptions=new Set(),categories=new Map();
const listed=new Map();
const thumbs=new Set();
const figures={examples:0,originals:0,tables:0,flows:0,charts:0};
async function checkCard(card){
 const slug=card.getAttribute('href').split('/')[2];
 const img=card.querySelector('img');
 const path='/images/insight-cards/'+slug+'.webp';
 assert.equal(img?.getAttribute('src'),path);
 assert.equal(img.getAttribute('width'),'736');
 assert.equal(img.getAttribute('height'),'920');
 if(!thumbs.has(path)){
  const response=await get(path);
  const {width,height,format}=await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  assert.deepEqual([width,height,format],[736,920,'webp']);
  thumbs.add(path);
 }
}
const home=parse(await (await get('/')).text());
for(const card of home.querySelectorAll('.fn-story'))await checkCard(card);
assert.ok(details.length);
for(const {pathname,href} of pages){
 const doc=parse(await (await get(pathname)).text());
 const one=selector=>{
  const result=doc.querySelectorAll(selector);
  assert.equal(result.length,1,pathname+' '+selector);
  return result[0];
 };
 const meta=name=>{
  const value=one('meta[name="'+name+'"],meta[property="'+name+'"]').getAttribute('content');
  assert.ok(value,pathname+' '+name);
  return value;
 };
 const graph=doc.querySelectorAll('script[type="application/ld+json"]').map(s=>JSON.parse(s.rawText)).flatMap(g=>g['@graph']||g);
 function entity(type){
  const nodes=graph.filter(n=>[n['@type']].flat().includes(type));
  assert.equal(nodes.length,1,pathname+' '+type);
  return nodes[0];
 }
 const h1=one('h1').text.trim();
 assert.equal(one('link[rel=canonical]').getAttribute('href'),href);
 assert.equal(meta('og:url'),href);
 assert.equal(meta('twitter:card'),'summary_large_image');
 assert.equal(meta('twitter:description'),meta('description'));
 assert.equal(meta('og:description'),meta('description'));
 assert.equal(meta('twitter:title'),meta('og:title'));
 assert.match(meta('robots'),/^index, follow/);
 titles.add(one('title').text);
 descriptions.add(meta('description'));
 const org=entity('LocalBusiness'),site=entity('WebSite');
 assert.equal(site.publisher['@id'],org['@id']);
 if(!urls.has(href)){
  const collection=entity('CollectionPage');
  const list=collection.mainEntity;
  assert.equal(list['@type'],'ItemList');
  assert.equal(list.numberOfItems,list.itemListElement.length);
  const items=list.itemListElement.map((item,i)=>{
   assert.equal(item.position,i+1);
   assert.ok(urls.has(item.url));
   assert.ok(doc.querySelector('a[href="'+new URL(item.url).pathname+'"]'),item.url);
   return item.url;
  });
  assert.equal(new Set(items).size,items.length);
  const cards=doc.querySelectorAll('a.fn-story');
  assert.equal(cards.length,items.length);
  for(const card of cards)await checkCard(card);
  listed.set(pathname,items);
  continue;
 }
 const post=entity('BlogPosting'),web=entity('WebPage'),crumbs=entity('BreadcrumbList');
 assert.equal(post.url,href);
 assert.equal(web.url,href);
 assert.equal(web.isPartOf['@id'],site['@id']);
 assert.equal(web.mainEntity['@id'],post['@id']);
 assert.equal(web.breadcrumb['@id'],crumbs['@id']);
 assert.equal(crumbs.itemListElement.at(-1).name,h1);
 assert.equal(post.mainEntityOfPage['@id'],web['@id']);
 assert.equal(post.isPartOf['@id'],web['@id']);
 assert.equal(post.headline,h1);
 assert.equal(post.description,one('.os-summary').text.trim());
 assert.equal(post.author.name,one('a[rel=author]').text);
 assert.equal(post.author.name,meta('author'));
 assert.equal(post.author.name,meta('article:author'));
 assert.equal(post.publisher['@id'],org['@id']);
 assert.equal(org.logo['@type'],'ImageObject');
 assert.equal(org.logo['@id'],new URL(href).origin+'/#logo');
 assert.equal(post.publisher.logo['@id'],org.logo['@id']);
 assert.ok(org.logo.url.startsWith(new URL(href).origin+'/'));
 assert.equal(post.articleSection,meta('article:section'));
 categories.set(href,post.articleSection);
 assert.equal(post.datePublished,one('.os-article>header time').getAttribute('datetime'));
 assert.equal(web.datePublished,meta('article:published_time'));
 assert.equal(post.datePublished,web.datePublished);
 assert.equal(post.dateModified,meta('article:modified_time'));
 assert.equal(post.dateModified,web.dateModified);
 assert.equal(post.dateModified,meta('og:updated_time'));
 assert.ok(Date.parse(post.dateModified)>=Date.parse(post.datePublished));
 assert.match(post.timeRequired,/^PT\d+M$/);
 assert.equal(meta('og:type'),'article');
 assert.deepEqual(doc.querySelectorAll('meta[property="article:tag"]').map(n=>n.getAttribute('content')),post.keywords);
 assert.equal(meta('twitter:image'),meta('og:image'));
 assert.equal(meta('twitter:image:alt'),meta('og:image:alt'));
 assert.equal(post.image['@type'],'ImageObject');
 assert.equal(post.image['@id'],web.primaryImageOfPage['@id']);
 assert.equal(post.image.url,new URL(one('.insight-cover').getAttribute('src'),href).href);
 assert.equal(post.image.caption,one('.insight-cover').getAttribute('alt'));
 if(new URL(post.image.url).origin===new URL(href).origin){
  const res=await get(new URL(post.image.url).pathname);
  const {width,height}=await sharp(Buffer.from(await res.arrayBuffer())).metadata();
  assert.equal(post.image.width,width);
  assert.equal(post.image.height,height);
  if(meta('og:image')===post.image.url){
   assert.equal(+meta('og:image:width'),width);
   assert.equal(+meta('og:image:height'),height);
   assert.equal(meta('og:image:type'),res.headers.get('content-type').split(';')[0]);
  }
 }
 assert.equal(post.thumbnailUrl,new URL('/images/insight-cards/'+pathname.split('/')[2]+'.webp',href).href);
 for(const card of doc.querySelectorAll('.insight-picks>a'))await checkCard(card);
 const body=one('.os-copy');
 const example=body.querySelector('.insight-example img');
 if(Array.isArray(post.associatedMedia)){
  assert.ok(post.associatedMedia.length);
  for(const figure of post.associatedMedia){
   assert.equal(figure['@type'],'ImageObject');
   const img=body.querySelectorAll('img').find(el=>new URL(el.getAttribute('src'),href).href===figure.contentUrl);
   assert.ok(img,figure.contentUrl);
   if(img.closest('.insight-example')){
    const example=img.closest('.insight-example');
    assert.ok(figure.caption?.trim() && example.querySelector('figcaption').text.endsWith(figure.caption),figure.contentUrl);
    assert.ok(img.getAttribute('alt')?.includes(example.querySelector('details b').text),figure.contentUrl);
   }else assert.equal(img.getAttribute('alt'),figure.caption);
   figures.examples++;
  }
 }else if(post.associatedMedia){
  assert.equal(new URL(example.getAttribute('src'),href).href,post.associatedMedia.contentUrl);
  assert.ok(body.querySelector('.insight-example details'));
  figures.examples++;
 }
 for(const img of body.querySelectorAll('.insight-graphic img')){
  const file=img.getAttribute('src');
  assert.ok(img.getAttribute('alt')?.trim(),file);
  assert.equal(img.parentNode.getAttribute('href'),file);
  if(!file.startsWith('/images/'))continue;
  if(!file.endsWith('.example.webp'))figures.originals++;
  const res=await get(file);
  const info=await sharp(Buffer.from(await res.arrayBuffer())).metadata();
  if(img.getAttribute('width')){
   assert.equal(info.width,+img.getAttribute('width'),file);
   assert.equal(info.height,+img.getAttribute('height'),file);
  }
 }
 for(const table of body.querySelectorAll('table[id^="article-chart-"]')){
  const rates=new Set();
  for(const meter of table.querySelectorAll('meter')){
   const cell=meter.parentNode;
   const data=cell.getAttribute('data-label');
   assert.ok(data.includes(' · 0–'),data);
   if(data.endsWith('%'))rates.add(meter.getAttribute('max'));
   assert.ok(!cell.text.trim().endsWith('%p'));
  }
  assert.ok(rates.size<=1,pathname+' comparison uses inconsistent scales');
 }
 for(const meter of body.querySelectorAll('meter')){
  const value=Number(meter.getAttribute('value'));
  assert.ok(value>=0&&value<=Number(meter.getAttribute('max')));
 }
 figures.tables+=body.querySelectorAll('table.guide-table').length;
 figures.flows+=body.querySelectorAll('.insight-action-flow').length;
 figures.charts+=body.querySelectorAll('table,.lead-outcomes').filter(el=>el.querySelector('meter')).length;
 const picks=doc.querySelectorAll('.insight-picks>a').map(a=>new URL(a.getAttribute('href'),href).href);
 assert.equal(new Set(picks).size,Math.min(3,urls.size-1));
 assert.ok(picks.every(url=>url!==href&&urls.has(url)));
 for(const a of doc.querySelectorAll('.os-toc a,.insight-next a'))one(a.getAttribute('href'));
 one('.article-cta a[href="/free-audit/"]');
 one('#insight-inquiry form');
 for(const key of ['site','contact','memo','consent'])one('.insight-form [name="'+key+'"][required]');
 assert.equal(doc.querySelectorAll('.insight-form input[name=transfer],.insight-form a[href="/privacy/transfer/"],.insight-form dialog[data-transfer]').length,0);
 one('.insight-form .insight-submit[type=submit][name=transfer][value=agree]');
 assert.match(one('.insight-form button[name=transfer]').text,/국외 이전에 동의하고/);
 one('.insight-pair input[name=contact]');
 one('.insight-form input[type=radio][name=consent][value=decline]');
}
assert.equal(titles.size,pages.length);
assert.equal(descriptions.size,pages.length);
assert.deepEqual(new Set(listed.get('/insights/')),urls);
listed.delete('/insights/');
for(const items of listed.values())assert.equal(new Set(items.map(url=>categories.get(url))).size,1);
assert.deepEqual([...listed.values()].flat().sort(),[...urls].sort());
assert.equal(thumbs.size,details.length);
console.log(figures);
console.log('Verified',details.length,'articles,',listed.size,'categories and insight index. Metadata, JSON-LD, local images, links, navigation and inquiry controls passed.');
