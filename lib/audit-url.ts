export const auditAddressHint='www.example.com 또는 example.com/page처럼 공개 웹페이지 주소를 입력해 주세요.';

// Parse on both sides. Public network checks still run on the server for every hop.
export function auditUrl(raw:unknown):URL|null{
 if(typeof raw!=='string')return null;
 const input=raw.trim().replace(/^www[。．｡]/i,'www.');
 if(!input||input.length>500||/[\u0000-\u001f\u007f\\]/.test(input))return null;
 const absolute=/^https?:\/\//i.test(input);
 if(!absolute&&/^[a-z][\w+.-]*:/i.test(input))return null;
 const value=absolute?input:'https://'+input.replace(/^\/\//,'');
 if(!/^https?:\/\/[^/?#\s@]+(?:[/?#]|$)/i.test(value))return null;
 try{
  const url=new URL(value);
  const host=url.hostname.replace(/\.$/,'');
  if(url.username||url.password||url.port||!host.includes('.')||host.endsWith('.local')||host.endsWith('.localhost')||host.length>253)return null;
  if(host.split('.').some(label=>!(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))))return null;
  url.hash='';
  return url.href.length<=500?url:null;
 }catch{return null}
}

// Offer a separate, user-confirmed retry only when the original host could not connect.
export function withoutWww(raw:unknown):URL|null{
 const url=auditUrl(raw);
 if(!url||!url.hostname.startsWith('www.'))return null;
 const host=url.hostname.slice(4);
 if(!host.includes('.')||/^\d+(?:\.\d+)*$/.test(host))return null;
 url.hostname=host;
 return url.hostname===host?auditUrl(url.href):null;
}
