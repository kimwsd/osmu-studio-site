import {validateLead} from '@/lib/lead-server';
import {sameSite,submitLead} from '@/lib/lead-transport';
export async function POST(req:Request){
 const respond=(status:number,error?:string)=>Response.json(error?{error}:{ok:true},{status,headers:{'Cache-Control':'no-store'}});
 if(!sameSite(req))return respond(403,'요청 출처를 확인해 주세요.');
 if(!req.headers.get('content-type')?.startsWith('application/json'))return respond(415,'JSON 형식으로 접수해 주세요.');
 const reader=req.body?.getReader();if(!reader)return respond(400,'입력 내용이 없습니다.');
 let payload;
 try{let bytes=0;const chunks:Uint8Array[]=[];while(true){const {value,done}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>16000){await reader.cancel();return respond(413,'입력 내용이 너무 깁니다.')}chunks.push(value)}
 payload=JSON.parse(Buffer.concat(chunks).toString('utf8'));validateLead(payload)}catch(e){return respond(400,e instanceof Error&&!(e instanceof SyntaxError)&&!(e instanceof TypeError)?e.message:'입력값을 확인해 주세요.')}
 try{return await submitLead(payload)}catch{return respond(503,'현재 접수 연결을 확인 중입니다. osmu_studio@naver.com으로 문의해 주세요.')}
}
