import 'server-only';
import {safeLabel,safeSitePath,aiReferral} from './attribution';
import {createClient} from '@supabase/supabase-js';
import {topics} from './funnel-catalog';
import {customerReply} from './lead-reply';
import {validPhone,validEmail} from './lead-contact';
import {completeAnswers} from './journey-checklist';
export function validateLead(p:Record<string,unknown>){
 const kind=p.lead_type;
 if(typeof kind!=='string'||!['checklist','checklist_result','deck','contact','project_inquiry','tool_audit'].includes(kind)||(p.consent!==true||p.transfer_consent!==true))throw Error('접수 유형과 필수 동의를 확인해 주세요.');
 if(typeof p.request_id!=='string'||!/^\w{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(p.request_id)||!/^[a-f\d-]+$/i.test(p.request_id))throw Error('요청 번호가 올바르지 않습니다.');
 const contact=String(p.contact_value||'').trim(),site=String(p.website_url||'').trim();
 if(!validEmail(contact)||/[,;<>]/.test(contact))throw Error('회신받을 이메일 주소 한 개를 입력해 주세요.');
 let memo=String(p.memo||'');
 if(kind==='deck'||kind==='contact'){
  const person=typeof p.person==='string'?p.person.trim():'';
  const company=typeof p.company==='string'?p.company.trim():'';
  const phone=typeof p.phone==='string'?p.phone.trim():'';
  if(!person||person.length>50||/[\r\n]/.test(person))throw Error('이름을 확인해 주세요.');
  if(!company||company.length>150||/[\r\n]/.test(company))throw Error('회사명을 확인해 주세요.');
  if(!validPhone(phone))throw Error('연락처를 확인해 주세요.');
  memo=['이름 · '+person,'회사명 · '+company,'연락처 · '+phone,kind==='contact'?memo.trim():''].filter(Boolean).join('\n');
 }
 const needsBrand=kind==='contact'||kind==='project_inquiry';
 if(kind==='project_inquiry' && (typeof p.memo!=='string'||!p.memo.trim()))throw Error('문의 내용을 적어주세요.');
 if(site.length>500||(needsBrand&&!site)||(!needsBrand&&site&&!/^https?:\/\//i.test(site)))throw Error('웹사이트 주소 또는 브랜드명을 확인해 주세요.');
 const tags=p.selected_topics||[];
 if(!Array.isArray(tags)||tags.length>7||tags.some(v=>!topics.includes(v)))throw Error('선택한 과제를 확인해 주세요.');
 if(typeof p.source_path!=='string'||!/^\/(?!\/)[\w/-]{0,200}$/.test(p.source_path)||String(p.memo||'').length>2000)throw Error('입력 내용이 너무 길거나 올바르지 않습니다.');
 let context=null;
 if(kind==='contact'&&p.audit_focus!==undefined){
  const focus=p.audit_focus;
  if(!focus||typeof focus!=='object'||Array.isArray(focus))throw Error('비교 조건을 확인해 주세요.');
  function readFocus(key:string,limit:number){
   const value=(focus as Record<string,unknown>)[key]??'';
   if(typeof value!=='string'||value.length>limit||/[\r\n]/.test(value))throw Error('비교 조건의 길이와 형식을 확인해 주세요.');
   return value.trim();
  }
  const region=readFocus('region',120),keywords=readFocus('keywords',300),competitors=readFocus('competitors',350);
  if(region||keywords||competitors)context={region,keywords,competitors};
 }
 if(kind==='checklist_result'){
  if(p.version!=='journey-v1'||!completeAnswers(p.answers)||p.source_path!=='/guides/checklist/'||typeof p.contact_value!=='string'||tags.length||memo)throw Error('18개 문항의 답변을 확인해 주세요.');
  context={version:'journey-v1',answers:p.answers};
 }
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
  Object.assign(attribution,aiReferral(source.utm_source,source.referrer_host));
  attribution.consent='session-v1';
 }
 return {attribution,request_id:p.request_id,lead_type:kind,contact_value:contact,website_url:site,selected_topics:tags,memo,source_path:p.source_path,audit_context:context};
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
 const deliveries=(data||[]) as Delivery[];
 const signature=deliveries.some(d=>d.kind==='resource')
  ? db.from('lead_reply_signature').select('phone').eq('id',1).single().then(r=>r.data?.phone)
  : null;
 await Promise.all(deliveries.map(async({lead,kind,attempt})=>{
  try{
   const key=lead.id+'/'+kind, admin=process.env.LEAD_OPERATOR_EMAIL||'osmu_studio@naver.com';
   const labels:Record<string,string>={project_inquiry:'프로젝트 문의',contact:'무료 1차 진단',deck:'소개서',checklist:'체크리스트',checklist_result:'체크리스트 답변',tool_audit:'진단 리포트'};
   const label=labels[String(lead.lead_type)]||'홈페이지 신청';
   const receipt=lead.id.slice(-8);
   const text=[lead.lead_type,lead.website_url,lead.contact_value,lead.selected_topics.join(', '),lead.source_path,lead.memo,lead.audit_context&&JSON.stringify(lead.audit_context)].filter(Boolean).join('\n');
   const isHook=kind==='webhook',resource=kind==='resource';
   if(lead.lead_type==='checklist_result'&&kind!=='operator')throw Error('unexpected delivery channel');
   let bcc:string[]=[];
   if(kind==='operator'){
    const copies=await db.from('lead_alert_mailboxes').select('email');
    if(copies.error)throw Error('operator mailboxes unavailable');
    bcc=(copies.data||[]).map(row=>String(row.email)).filter(email=>email!==admin);
   }
   const from=process.env.LEAD_EMAIL_FROM||'OSMU STUDIO <notifications@notify.osmu-studio.com>';
   const body=isHook?{event:'lead.created',id:lead.id,text}:resource?{
    from:'김시우 | OSMU STUDIO <'+(from.match(/<([^<>]+)>/)?.[1]||from)+'>',
    to:[lead.contact_value],
    ...customerReply(String(lead.lead_type),await signature,process.env.LEAD_PUBLIC_ORIGIN!)
   }:{
    from,to:[admin],...(bcc.length?{bcc}:{}),
    subject:'[오스무스튜디오] '+label+' 접수 · '+receipt,
    text:label+' 1건이 접수됐습니다.\n접수번호 '+receipt+'\n연락처와 요청 내용은 관리자 접수함에서 확인해 주세요.\n'+new URL(lead.lead_type==='checklist_result'?'/admin/#inquiries/answers':'/admin/#inquiries',process.env.LEAD_PUBLIC_ORIGIN).href};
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
