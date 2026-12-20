import {resolve4} from 'node:dns/promises';
import https from 'node:https';
import http from 'node:http';
import ipaddr from 'ipaddr.js';
import {parse} from 'node-html-parser';

export class PageReadError extends Error {}

async function readPage(url:URL, depth=0):Promise<{html:string;url:string}>{
 if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.port||!url.hostname.includes('.')||url.hostname.endsWith('.local'))throw new PageReadError('공개 웹 주소를 입력해 주세요.');
 const ips=await resolve4(url.hostname);
 if(!ips.length||ips.some(ip=>ipaddr.parse(ip).range()!=='unicast'))throw new PageReadError('공개 웹 주소만 점검할 수 있습니다.');
 const response=await new Promise<import('node:http').IncomingMessage>((ok,fail)=>{
 const request=(url.protocol==='https:'?https:http).get(url,{agent:false,family:4,lookup:(_name,_options,cb)=>cb(null,ips[0],4),headers:{Accept:'text/html','Accept-Encoding':'identity','User-Agent':'OSMU-PageCheck/1.0'},signal:AbortSignal.timeout(6000)},ok);
 request.on('error',fail)});
 if([301,302,303,307,308].includes(response.statusCode||0)&&response.headers.location){response.destroy();if(depth>=3)throw new PageReadError('이동 횟수가 너무 많습니다.');return readPage(new URL(response.headers.location,url),depth+1)}
 if(response.statusCode!==200){
  response.destroy();
  if(response.statusCode===404)throw new PageReadError('페이지를 찾지 못했습니다. 도메인 뒤의 경로를 확인해 주세요.');
  if([401,403,429].includes(response.statusCode||0))throw new PageReadError('해당 사이트가 외부 요청을 제한했습니다. 로그인 없이 열리는 공개 페이지인지 확인해 주세요.');
  throw new PageReadError('해당 사이트가 정상적인 페이지를 반환하지 않았습니다. 잠시 후 다시 시도해 주세요.');
 }
 if(!/^text\/html\b/i.test(response.headers['content-type']||'')){response.destroy();throw new PageReadError('파일 대신 HTML 웹페이지 주소를 입력해 주세요.')}
 const parts:Buffer[]=[];let size=0;
 for await(const chunk of response){size+=chunk.length;if(size>1500000){response.destroy();throw new PageReadError('페이지가 점검 용량을 초과했습니다.')}parts.push(chunk)}
 return {url:url.href,html:Buffer.concat(parts).toString('utf8')};
}
export async function auditPage(url:URL){
 const page=await readPage(url),doc=parse(page.html);
 const checks:{name:string;state:'확인'|'누락'|'주의';detail:string}[]=[];
 const item=(name:string,value:string)=>checks.push({name,state:value?'확인':'누락',detail:value.slice(0,220)||'초기 HTML에서 찾을 수 없습니다.'});
 item('페이지 제목',doc.querySelector('title')?.text.trim()||'');
 item('페이지 설명',doc.querySelector('meta[name=description]')?.getAttribute('content')?.trim()||'');
 item('대표 주소',doc.querySelector('link[rel=canonical]')?.getAttribute('href')?.trim()||'');
 const headings=doc.querySelectorAll('h1');checks.push({name:'대표 제목 H1',state:headings.length===1?'확인':headings.length?'주의':'누락',detail:headings.length+'개 · '+(headings[0]?.text.trim().slice(0,120)||'대표 제목을 추가하세요.')});
 const schema=doc.querySelectorAll('script[type="application/ld+json"]');const valid=schema.filter(s=>{try{return Boolean(JSON.parse(s.innerHTML))}catch{return false}});
 checks.push({name:'구조화 데이터',state:!schema.length?'누락':schema.length===valid.length?'확인':'주의',detail:'JSON 구문 확인 '+valid.length+' / '+schema.length+'개'});
 return {url:page.url,checks};
}
