import {resolve4} from 'node:dns/promises';
import https from 'node:https';
import http from 'node:http';
import ipaddr from 'ipaddr.js';
import {parse} from 'node-html-parser';

export class PageReadError extends Error {}

export class ReadFailure extends PageReadError{
 readonly status:number;
 readonly address:string;
 constructor(status:number,address:string,message:string){super(message);this.status=status;this.address=address}
}

async function readPage(url:URL,kind:'page'|'robots'|'map',depth=0):Promise<ReadResult>{
 if(!['http:','https:'].includes(url.protocol)||url.username||url.password||url.port||!url.hostname.includes('.')||url.hostname.endsWith('.local'))throw new PageReadError('공개 웹 주소를 입력해 주세요.');
 const ips=await resolve4(url.hostname);
 if(!ips.length||ips.some(ip=>ipaddr.parse(ip).range()!=='unicast'))throw new PageReadError('공개 웹 주소만 점검할 수 있습니다.');
 const response=await new Promise<import('node:http').IncomingMessage>((ok,fail)=>{
 const request=(url.protocol==='https:'?https:http).get(url,{agent:false,family:4,lookup:(_name,_options,cb)=>cb(null,ips[0],4),headers:{Accept:kind==='page'?'text/html':kind==='map'?'application/xml, text/xml, */*':'text/plain, */*','Accept-Encoding':'identity','User-Agent':'OSMU-PageCheck/1.0'},signal:AbortSignal.timeout(kind==='page'?6000:3000)},ok);
 request.on('error',fail)});
 if([301,302,303,307,308].includes(response.statusCode||0)&&response.headers.location){response.destroy();if(depth>=3)throw new PageReadError('이동 횟수가 너무 많습니다.');const next=new URL(response.headers.location,url);if(kind!=='page'&&next.origin!==url.origin)throw new PageReadError('외부 파일 이동');return readPage(next,kind,depth+1)}
 if(response.statusCode!==200){
  response.destroy();
  const status=response.statusCode||0;
  if(kind!=='page'||[401,403,429].includes(status))throw new ReadFailure(status,url.href,accessMessage(status));
  if(response.statusCode===404)throw new PageReadError('페이지를 찾지 못했습니다. 도메인 뒤의 경로를 확인해 주세요.');
  if([401,403,429].includes(response.statusCode||0))throw new PageReadError('해당 사이트가 외부 요청을 제한했습니다. 로그인 없이 열리는 공개 페이지인지 확인해 주세요.');
  throw new PageReadError('해당 사이트가 정상적인 페이지를 반환하지 않았습니다. 잠시 후 다시 시도해 주세요.');
 }
 if(kind==='page'&&!/^text\/html\b/i.test(response.headers['content-type']||'')){response.destroy();throw new PageReadError('파일 대신 HTML 웹페이지 주소를 입력해 주세요.')}
 const parts:Buffer[]=[];let size=0;
 for await(const chunk of response){size+=chunk.length;if(size>(kind==='robots'?512000:1500000)){response.destroy();throw new PageReadError('페이지가 점검 용량을 초과했습니다.')}parts.push(chunk)}
 return {url:url.href,robots:String(response.headers['x-robots-tag']||''),html:Buffer.concat(parts).toString('utf8')};
}
type Check={name:string;state:'확인'|'누락'|'주의';detail:string};
type ReadResult={url:string;html:string;robots:string};
type Reader=(url:URL,kind:'page'|'robots'|'map')=>Promise<ReadResult>;

function accessMessage(status:number){
 if(status===401)return '로그인이 필요합니다 (401).';
 if(status===403)return '사이트에서 진단기의 접근을 거부했습니다 (403).';
 if(status===429)return '요청 횟수 제한에 도달했습니다 (429). 잠시 후 다시 시도해 주세요.';
 return '사이트 응답 코드 '+status;
}

async function siteFiles(page:URL,read:Reader){
 const checks:Check[]=[];
 let map=new URL('/sitemap.xml',page);
 let stopped=false;
 const report=(name:string,error:unknown)=>{
  const code=error instanceof ReadFailure?error.status:0;
  if(code===429)stopped=true;
  checks.push({name,state:code===404?'누락':'주의',detail:code===404?'해당 경로에서 파일을 찾지 못했습니다 (404).':code?accessMessage(code):'파일을 읽지 못했습니다. 공개 여부와 응답 시간을 확인하세요.'});
 };
 try{
  const file=await read(new URL('/robots.txt',page),'robots');
  const lines=file.html.replace(/#.*$/gm,'').split(/\r?\n/).map(s=>s.trim());
  const maps=lines.filter(l=>/^sitemap\s*:/i.test(l)).map(l=>l.slice(l.indexOf(':')+1).trim());
  const declared=maps.find(l=>URL.canParse(l)&&new URL(l).origin===page.origin);
  if(declared)map=new URL(declared);
  const agents=lines.filter(l=>/^user-agent\s*:\s*\S/i.test(l)).length;
  const ok=!/<(?:!doctype|html|body)\b/i.test(file.html)&&(agents||maps.length);
  checks.push({name:'robots.txt',state:ok?'확인':'주의',detail:ok?
    'User-agent '+agents+'개 · 사이트맵 선언 '+maps.length+'개'+(maps.length&&!declared?' · 같은 도메인에 있는 기본 경로만 확인합니다.':''):
    'robots.txt에서 크롤러 규칙이나 사이트맵 선언을 찾지 못했습니다.'});
 }catch(e){report('robots.txt',e)}
 if(stopped)return checks;
 try{
  const file=await read(map,'map');
  const xml=file.html.replace(/<!--[\s\S]*?-->/g,'').replace(/^\s*<\?xml[^>]*>/i,'').trim();
  const root=xml.match(/^<(urlset|sitemapindex)\b/)?.[1];
  const count=xml.match(/<loc\b[^>]*>\s*https?:\/\/[^<\s]+\s*<\/loc>/gi)?.length||0;
  const ok=root&&xml.endsWith('</'+root+'>')&&count;
  checks.push({name:'XML 사이트맵',state:ok?'확인':'주의',detail:((ok?(root==='urlset'?'페이지 주소 ':'하위 사이트맵 ')+count+'개':'XML 목록과 주소를 확인하지 못했습니다.')+' · '+new URL(file.url).pathname).slice(0,220)});
 }catch(e){report('XML 사이트맵',e)}
 return checks;
}

export async function auditPage(url:URL,read:Reader=readPage){
 const checks:Check[]=[];
 let page:ReadResult;
 try{page=await read(url,'page')}
 catch(e){
  if(!(e instanceof ReadFailure)||![401,403].includes(e.status))throw e;
  const target=new URL(e.address);
  checks.push(...await siteFiles(target,read));
  return {url:target.href,partial:accessMessage(e.status),checks};
 }
 const doc=parse(page.html);
 const item=(name:string,value:string)=>checks.push({name,state:value?'확인':'누락',detail:value.slice(0,220)||'초기 HTML에서 찾을 수 없습니다.'});
 item('페이지 제목',doc.querySelector('title')?.text.trim()||'');
 item('페이지 설명',doc.querySelector('meta[name=description]')?.getAttribute('content')?.trim()||'');
 item('대표 주소',doc.querySelector('link[rel=canonical]')?.getAttribute('href')?.trim()||'');
 const headings=doc.querySelectorAll('h1');checks.push({name:'대표 제목 H1',state:headings.length===1?'확인':headings.length?'주의':'누락',detail:headings.length+'개 · '+(headings[0]?.text.trim().slice(0,120)||'대표 제목을 추가하세요.')});
 const schema=doc.querySelectorAll('script[type="application/ld+json"]');const valid=schema.filter(s=>{try{return Boolean(JSON.parse(s.innerHTML))}catch{return false}});
 checks.push({name:'구조화 데이터',state:!schema.length?'누락':schema.length===valid.length?'확인':'주의',detail:'JSON 구문 확인 '+valid.length+' / '+schema.length+'개'});
 const target=new URL(page.url);
 checks.push({name:'HTTPS 연결',state:target.protocol==='https:'?'확인':'주의',detail:'최종 페이지 연결 방식 · '+target.protocol.slice(0,-1).toUpperCase()});
 const rules=[page.robots,...doc.querySelectorAll('meta[name=robots],meta[name=googlebot]').map(m=>m.getAttribute('content'))].filter(Boolean).join(', ');
 checks.push({name:'색인 제한',state:/\b(noindex|none)\b/i.test(rules)?'주의':'확인',detail:rules.slice(0,220)||'HTML과 응답 헤더에서 색인 제한 지시를 찾지 못했습니다.'});
 item('모바일 화면 설정',doc.querySelector('meta[name=viewport]')?.getAttribute('content')?.trim()||'');
 const tags=['og:title','og:description','og:image'].filter(key=>!doc.querySelector('meta[property="'+key+'"]')?.getAttribute('content')?.trim());
 checks.push({name:'공유 미리보기',state:tags.length?'누락':'확인',detail:tags.length?'빠진 태그 · '+tags.join(', '):'제목, 설명, 이미지 태그 확인'});
 const images=doc.querySelectorAll('img');
 const missing=images.filter(img=>!img.hasAttribute('alt')).length;
 checks.push({name:'이미지 대체 텍스트',state:missing?'주의':'확인',detail:images.length?'이미지 '+images.length+'개 중 alt 속성 없음 '+missing+'개':'초기 HTML에 이미지 없음'});
 checks.push(...await siteFiles(target,read));
 return {url:page.url,checks};
}
