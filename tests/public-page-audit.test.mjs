import test from 'node:test';
import assert from 'node:assert/strict';
import {auditPage,ReadFailure} from '../lib/public-page-audit.ts';

const url=new URL('https://example.com/intro');
const response=(u,html)=>({url:u.href,html,robots:''});
test('audit follows declared local sitemap and distinguishes HTML checks',async()=>{
 const r=await auditPage(url,async (u,kind)=>{
  if(kind==='page')return response(u,'<title>Home</title><meta name="robots" content="noindex"><img src="a"><img alt="">');
  if(kind==='robots')return response(u,'User-agent: *\nSitemap: https://example.com/site-index.xml');
  assert.equal(u.pathname,'/site-index.xml');
  return response(u,'<sitemapindex><sitemap><loc>https://example.com/a.xml</loc></sitemap></sitemapindex>');
 });
 assert.equal(r.checks.length,12);
 const find=name=>r.checks.find(c=>c.name===name);
 assert.equal(find('색인 제한').state,'주의');
 assert.match(find('이미지 대체 텍스트').detail,/없음 1개/);
 assert.match(find('XML 사이트맵').detail,/하위 사이트맵 1개/);
});
test('blocked HTML yields only file checks and ignores unrelated sitemap domains',async()=>{
 const r=await auditPage(url,async (u,kind)=>{
  if(kind==='page')throw new ReadFailure(403,u.href,'denied');
  if(kind==='robots')return response(u,'Sitemap: https://other.example/s.xml');
  assert.equal(u.href,'https://example.com/sitemap.xml');
  return response(u,'<html>Missing</html>');
 });
 assert.match(r.partial,/403/);
 assert.deepEqual(r.checks.map(c=>c.name),['robots.txt','XML 사이트맵']);
 assert.equal(r.checks[1].state,'주의');
});
test('429 stops further requests',async()=>{
 let count=0;
 await assert.rejects(auditPage(url,async u=>{count++;throw new ReadFailure(429,u.href,'limit')}),/limit/);
 assert.equal(count,1);
});
test('missing robots does not prevent checking default sitemap',async()=>{
 const r=await auditPage(url,async (u,kind)=>{
  if(kind==='robots')throw new ReadFailure(404,u.href,'missing');
  return response(u,kind==='page'?'<h1>Home</h1>':'<urlset><url><loc>https://example.com/</loc></url></urlset>');
 });
 assert.deepEqual(r.checks.slice(-2).map(c=>c.state),['누락','확인']);
});
