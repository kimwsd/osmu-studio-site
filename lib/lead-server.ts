import 'server-only';
import {safeLabel,safeSitePath} from './attribution';
import {createClient} from '@supabase/supabase-js';
import {resources,topics} from './funnel-catalog';
export function validateLead(p:Record<string,unknown>){
 const kind=p.lead_type;
 if(!['checklist','deck','contact','project_inquiry','tool_audit'].includes(String(kind))||(p.consent!==true||p.transfer_consent!==true))throw Error('접수 유형과 필수 동의를 확인해 주세요.');
 if(typeof p.request_id!=='string'||!/^\w{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(p.request_id)||!/^[a-f\d-]+$/i.test(p.request_id))throw Error('요청 번호가 올바르지 않습니다.');
 const contact=String(p.contact_value||'').trim(),site=String(p.website_url||'').trim();
 if(contact.length>254||(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)&&!(kind==='contact'&&/^\+?[\d ()-]{8,20}$/.test(contact)&&contact.replace(/\D/g,'').length>=8)))throw Error('회신받을 이메일 또는 연락처를 확인해 주세요.');
 const needsBrand=kind==='contact'||kind==='project_inquiry';
 if(kind==='project_inquiry' && (typeof p.memo!=='string'||!p.memo.trim()))throw Error('문의 내용을 적어주세요.');
 if(site.length>500||(needsBrand&&!site)||(!needsBrand&&site&&!/^https?:\/\//i.test(site)))throw Error('웹사이트 주소 또는 브랜드명을 확인해 주세요.');
 const tags=p.selected_topics||[];
 if(!Array.isArray(tags)||tags.length>7||tags.some(v=>!topics.includes(v)))throw Error('선택한 과제를 확인해 주세요.');
 if(typeof p.source_path!=='string'||!/^\/(?!\/)[\w/-]{0,200}$/.test(p.source_path)||String(p.memo||'').length>2000)throw Error('입력 내용이 너무 길거나 올바르지 않습니다.');
 let context=null;
 if(kind==='tool_audit'){
  const a=p.audit_context as {url?:string;checks?:{name:string;state:string;detail:string}[]};
  if(!site||a?.url!==site||!Array.isArray(a.checks)||!a.checks.length||a.checks.length>12||a.checks.some(c=>!c||!['확인','주의','누락'].includes(c.state)||typeof c.name!=='string'||c.name.length>50||typeof c.detail!=='string'||c.detail.length>600))throw Error('점검 결과를 다시 확인해 주세요.');
  context={url:site,checks:a.checks.map(({name,state,detail})=>({name,state,detail}))};
 }
 const attribution:Record<string,string>={};
 const source=p.attribution as Record<string,unknown>|undefined;
 if(source?.consent==='session-v1'){
  for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term']){const value=safeLabel(source[k]);if(value)attribution[k]=value}
  for(const k of ['landing_path','content_path']){const value=safeSitePath(source[k]);if(value)attribution[k]=value}
  attribution.consent='session-v1';
 }
 return {attribution,request_id:p.request_id,lead_type:kind,contact_value:contact,website_url:site,selected_topics:tags,memo:String(p.memo||''),source_path:p.source_path,audit_context:context};
}
export function leadDb(){
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key||!process.env.RESEND_API_KEY||!process.env.LEAD_PUBLIC_ORIGIN)throw Error('config');
 return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
type Delivery={lead:ReturnType<typeof validateLead>&{id:string};kind:string;attempt:number};
export async function deliver(target:string|null){
 const db=leadDb();const {data,error}=await db.rpc('claim_lead_deliveries',{target});
 if(error)throw Error('queue');
 let failed=0;
 await Promise.all(((data||[]) as Delivery[]).map(async({lead,kind,attempt})=>{
  try{
   const key=lead.id+'/'+kind, admin='osmu_studio@naver.com';
   const text=[lead.lead_type,lead.website_url,lead.contact_value,lead.selected_topics.join(', '),lead.source_path,lead.memo,lead.audit_context&&JSON.stringify(lead.audit_context)].filter(Boolean).join('\n');
   const isHook=kind==='webhook',resource=kind==='resource';
   const body=isHook?{event:'lead.created',id:lead.id,text}:{
    from:process.env.LEAD_EMAIL_FROM||'OSMU STUDIO <notifications@notify.osmu-studio.com>',to:[resource?lead.contact_value:admin],
    subject:resource?resources[lead.lead_type as keyof typeof resources].title:'[OSMU] '+(lead.lead_type==='project_inquiry'?'프로젝트 문의':lead.lead_type==='contact'?'무료 1차 진단':lead.lead_type)+' 접수',
    text:resource?'신청하신 자료입니다.\n'+new URL('/guides/'+lead.lead_type+'/',process.env.LEAD_PUBLIC_ORIGIN).href:text};
   const headers:Record<string,string>={'Content-Type':'application/json','Idempotency-Key':key};
   if(!isHook)headers.Authorization='Bearer '+process.env.RESEND_API_KEY;
   const response=await fetch(isHook?process.env.ADMIN_WEBHOOK_URL!:'https://api.resend.com/emails',{method:'POST',headers,body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(7000)});
   if(!response.ok)throw Error('delivery');
   const {error:save}=await db.from('lead_deliveries').update({sent_at:new Date().toISOString()}).eq('lead_id',lead.id).eq('channel',kind).eq('attempts',attempt);
   if(save)throw Error('receipt');
  }catch{failed++}
 }));
 return {claimed:data?.length||0,failed};
}
