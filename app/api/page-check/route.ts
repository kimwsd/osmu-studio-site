import {auditApplicant} from '@/lib/lead-contact';
import {validateLead} from '@/lib/lead-server';
import {sameSite,submitLead} from '@/lib/lead-transport';
import {auditPage,PageReadError} from '@/lib/public-page-audit';
import {auditUrl,auditAddressHint} from '@/lib/audit-url';
let concurrent=0;
export async function POST(req:Request){
 if(!sameSite(req))return new Response(null,{status:403});
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length')||0)>8000)return new Response(null,{status:415});
 if(concurrent>=4)return Response.json({error:'점검이 진행 중입니다. 잠시 뒤 시도해 주세요.'},{status:429});
 concurrent++;
 try{const reader=req.body?.getReader();if(!reader)throw Error();let size=0;const parts=[];while(true){const {done,value}=await reader.read();if(done)break;if((size+=value.length)>8000){await reader.cancel();throw Error()}parts.push(value)}
 const input=JSON.parse(Buffer.concat(parts).toString('utf8'));
 const applicant=auditApplicant(input?.applicant);
 if(!applicant)return Response.json({error:'업체명, 이메일, 업종과 필수 동의를 확인해 주세요.'},{status:422});
 const url=auditUrl(input?.url);
 if(!url)return Response.json({error:auditAddressHint},{status:422});
 const result=await auditPage(url);
 try{
  const payload={...applicant,request_id:crypto.randomUUID(),lead_type:'tool_audit',
   website_url:url.href,audit_context:{url:url.href,checks:result.checks},
   selected_topics:[],source_path:input.source_path==='/tools/audit/'?'/tools/audit/':'/',
   attribution:input.attribution};
  validateLead(payload);
  const receipt=await submitLead(payload);
  if(receipt.status===429)return Response.json({error:'신청 횟수 제한에 도달했습니다. 잠시 후 다시 시도해 주세요.'},{status:429});
  if(!receipt.ok||(await receipt.json())?.ok!==true)throw Error('not accepted');
 }catch{
  return Response.json({error:'진단 접수를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.'},{status:503});
 }
 return Response.json(result,{headers:{'Cache-Control':'no-store'}});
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
