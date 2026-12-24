import test from 'node:test';
import assert from 'node:assert/strict';
import {auditUrl,withoutWww} from '../lib/audit-url.ts';

test('public page checker defaults to HTTPS and keeps the supplied host, path and query',()=>{
 for(const [input,expected] of [
  ['www.osmu-studio.com','https://www.osmu-studio.com/'],
  [' osmu-studio.com ','https://osmu-studio.com/'],
  ['WWW.Example.com/products/view?id=2#price','https://www.example.com/products/view?id=2'],
  ['//example.com/test','https://example.com/test'],
  ['HTTP://example.com/','http://example.com/'],
  ['https://www.example.com','https://www.example.com/'],
  ['예시.한국/검색',new URL('https://예시.한국/검색').href],
 ]){
  assert.equal(auditUrl(input)?.href,expected,input);
  assert.equal(auditUrl(expected)?.href,expected,input);
 }
});
test('invalid inputs are rejected before any page request',()=>{
 for(const input of [undefined,null,{},false,'',' ','abc','https://','http:/example.com','https:///example.com','not valid.com','bad..example','example.com:9000','http://who:secret@example.com','ftp://example.com','test@example.com','https://localhost','a.local','www.','a\\b.com','example.com\n/path','https://example.com/'+'a'.repeat(501)]){
  assert.equal(auditUrl(input),null,String(input));
 }
});

test('www connection recovery preserves the path and requires a valid alternative',()=>{
 assert.equal(auditUrl('www．osmu-studio.com')?.href,'https://www.osmu-studio.com/');
 assert.equal(withoutWww('WWW.Example.com/shop?sku=1#item')?.href,'https://example.com/shop?sku=1');
 assert.equal(withoutWww('http://www.osmu-studio.com/about/')?.href,'http://osmu-studio.com/about/');
 for(const input of ['example.com','www.com','www.127.0.0.1','www.example.local','www.','www.user@example.com'])assert.equal(withoutWww(input),null);
});
