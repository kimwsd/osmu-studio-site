import {auditPage} from '@/lib/public-page-audit';
let concurrent=0;
export async function POST(req:Request){
 if(req.headers.get('origin')!==new URL(process.env.LEAD_PUBLIC_ORIGIN||req.url).origin)return new Response(null,{status:403});
 if(!req.headers.get('content-type')?.startsWith('application/json')||Number(req.headers.get('content-length')||0)>2400)return new Response(null,{status:415});
 if(concurrent>=4)return Response.json({error:'점검이 진행 중입니다. 잠시 뒤 시도해 주세요.'},{status:429});
 concurrent++;
 try{const reader=req.body?.getReader();if(!reader)throw Error();let size=0;const parts=[];while(true){const {done,value}=await reader.read();if(done)break;if((size+=value.length)>2400){await reader.cancel();throw Error()}parts.push(value)}
 const {url}=JSON.parse(Buffer.concat(parts).toString('utf8'));if(typeof url!=='string'||url.length>500)throw Error();
 return Response.json(await auditPage(new URL(url)),{headers:{'Cache-Control':'no-store'}});
 }catch{return Response.json({error:'공개 HTML을 읽지 못했습니다. 주소와 사이트의 외부 접근 허용 여부를 확인해 주세요.'},{status:422})}
 finally{concurrent--}
}
