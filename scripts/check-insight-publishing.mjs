// Offline publishing check. No CMS reads, writes or deployment requests.
import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import sharp from 'sharp';
import {insightCover,insightThumb,withInsightCover} from '../lib/insight-cards.ts';
import {validatePost} from '../lib/cms-types.ts';
import {articleExample,exampleUrl} from '../lib/editorial/insight-examples.ts';
import {headline,renderCard,renderExample} from './render-insight-cards.mjs';
import {selectArt} from './insight-art.mjs';

const draft={slug:'new-insight-test',title:'새로운 지역 매장의 검색 결과는 어떻게 확인할까?',category:'SEO',service:'3eo',author:'OSMU STUDIO',
 summary:'신규 글을 위한 제목과 카테고리만으로 표지가 만들어지는지 점검합니다.',
 cover:'',coverAlt:'',seoTitle:'',seoDescription:'',ogImage:'',blocks:[{type:'paragraph',id:'1',text:'제목과 표지 테스트'}],sources:[]};
const post=withInsightCover(draft);
assert.deepEqual(validatePost(post),[]);
assert.equal(post.cover,insightCover(post.slug));
assert.equal(post.coverAlt,post.title);
assert.equal(selectArt(post).art,'local');
assert.equal(selectArt({...post,slug:'seo-agency-cost-quote-checklist'}).art,'local');
const original={...post,cover:'/images/editorial-content.jpg',coverAlt:'기존 이미지'};
assert.deepEqual(withInsightCover(original),original);
assert.equal(withInsightCover({...post,title:'수정된 제목'}).coverAlt,'수정된 제목');
assert.equal(withInsightCover({...post,slug:'renamed'}).cover,insightCover('renamed'));
const long='AI & SEO <검색> '+ '구매 전 고객의 질문에 답하는 방법 '.repeat(8);
assert.equal(headline('🔍 검색 노출')[0],'검색 노출');
assert.equal(headline(long).length,3);
assert.match(headline(long).at(-1),/…$/);
assert.ok(headline('한'.repeat(100)).every(line=>line.length<21));
assert.notEqual(insightCover('abc'),insightThumb('abc-wide'));
const dir=await mkdtemp(join(tmpdir(),'osmu-card-'));
try{
 const demo={...post,sections:[],blocks:[...post.blocks,{type:'heading',id:'a',text:'첫 질문'},{type:'heading',id:'b',text:'두 번째 질문'}]};
 const example=articleExample(demo);
 assert.equal(example.after,'1');
 assert.equal(example.options.length,2);
 assert.ok(!example.custom);
 const filename=join(dir,exampleUrl(post.slug).split('/').pop());
 await renderExample(example,filename);
 assert.equal((await sharp(await readFile(filename)).metadata()).width,1000);
 for(const title of [post.title,long]){
  await renderCard({...post,title},dir);
  for(const [path,w,h] of [[insightThumb(post.slug),736,920],[post.cover,1200,675]]){
   const {width,height,format}=await sharp(await readFile(join(dir,path.split('/').pop()))).metadata();
   assert.deepEqual([width,height,format],[w,h,'webp']);
  }
 }
 console.log('Verified new post, retitle, existing media, long title, thumbnail and cover.');
}finally{await rm(dir,{recursive:true,force:true,maxRetries:4})}
