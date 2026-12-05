import {deliver,leadDb,validateLead} from './lead-server';
export async function acceptLead(input:unknown){
 const payload=validateLead(input as Record<string,unknown>);
 const {data,error}=await leadDb().rpc('record_conversion_lead',{p:payload,webhook:Boolean(process.env.ADMIN_WEBHOOK_URL)});
 if(error||!data)throw Error('storage unavailable');
 if(data==='limit')return Response.json({error:'접수 요청이 많습니다. 잠시 후 다시 시도해 주세요.'},{status:429});
 try{await deliver(payload.request_id)}catch{console.error('lead_delivery_queued')}
 return Response.json({ok:true},{status:201,headers:{'Cache-Control':'no-store'}});
}
