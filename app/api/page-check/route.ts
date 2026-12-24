import {sameSite} from '@/lib/lead-transport';
import {auditPage,PageReadError} from '@/lib/public-page-audit';
import {auditUrl,auditAddressHint} from '@/lib/audit-url';
let concurrent=0;
export async function POST(req:Request){
 if(!sameSite(req))return new Response(null,{status:403});
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length')||0)>2400)return new Response(null,{status:415});
 if(concurrent>=4)return Response.json({error:'점검이 진행 중입니다. 잠시 뒤 시도해 주세요.'},{status:429});
 concurrent++;
 try{const reader=req.body?.getReader();if(!reader)throw Error();let size=0;const parts=[];while(true){const {done,value}=await reader.read();if(done)break;if((size+=value.length)>2400){await reader.cancel();throw Error()}parts.push(value)}
 const url=auditUrl(JSON.parse(Buffer.concat(parts).toString('utf8'))?.url);
 if(!url)return Response.json({error:auditAddressHint},{status:422});
 return Response.json(await auditPage(url),{headers:{'Cache-Control':'no-store'}});
 }catch(error){
  const message=error instanceof PageReadError?error.message:
   error instanceof Error&&['AbortError','TimeoutError'].includes(error.name)?'사이트 응답이 늦어 점검을 중단했습니다. 잠시 후 다시 시도해 주세요.':
   '사이트에 연결하지 못했습니다. 주소를 확인해 주세요. HTTP로만 열리는 사이트라면 http://를 붙여 주세요.';
  const connectionFailed=error instanceof Error&&'code' in error&&
   ['ENOTFOUND','ENODATA','ECONNREFUSED','ERR_TLS_CERT_ALTNAME_INVALID'].includes(String(error.code));
  return Response.json({error:message,connectionFailed},{status:422})
 }
 finally{concurrent--}
}
