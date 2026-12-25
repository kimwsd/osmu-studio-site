'use client';
import {useEffect,useState} from 'react';
import {cmsClient} from '@/lib/cms-client';
import {checklistStatus} from '@/lib/checklist-reply';
import {ChecklistActions} from './checklist-actions';
import {AdminChecklistAnswers,type Submitted} from './admin-checklist-answers';

const labels:Record<string,string>={project_inquiry:'프로젝트 문의',contact:'무료 1차 진단',deck:'소개서',checklist:'체크리스트',checklist_result:'제출 답변',tool_audit:'진단 리포트'};
const statuses:Record<string,string>={new:'접수',audited:'진단 완료',replied:'회신',closed:'종료'};
type Entry=Submitted&{is_test:boolean;source_path:string;attribution:Record<string,string>|null;audit_context?:{region?:string;keywords?:string;competitors?:string}|null;lead_type:string;website_url:string;selected_topics:string[];memo:string;status:string;lead_deliveries:{channel:string;attempts:number;sent_at:string|null}[]};

const auditTemplate=`안녕하세요. 오스무스튜디오 대표 김시우입니다.
신청하신 [브랜드]의 무료 1차 진단 결과를 보내드립니다.

가장 먼저 권하는 작업은 [구체적인 수정 한 가지]입니다. [확인한 근거와 고객에게 미치는 영향]

1. 지역과 검색어에 따른 노출 차이
[조회일, 지역별 검색어]로 검색했습니다.
• 네이버에서 [자사와 경쟁사가 나타난 영역, 페이지 링크]
• 구글에서 [자사와 경쟁사가 나타난 영역, 페이지 링크]

2. AI 답변에 등장한 업체와 출처
두 서비스에 “[실제 질문]”이라고 물었습니다.
• ChatGPT [언급된 업체, 인용된 페이지와 해당 내용]
• Gemini [언급된 업체, 인용된 페이지와 해당 내용]
검색 결과와 AI 답변은 조회 시점에 따라 달라질 수 있습니다.

3. 홈페이지에서 문의까지
[고객이 확인하기 어려운 조건 또는 모바일에서 문의를 막는 지점과 해당 URL]

4. 개선 방법
직접 적용하실 수 있는 방법은 [수정 위치와 문구 예시]입니다.
오스무스튜디오는 [문제에 맞는 서비스, 구체적인 작업과 결과 확인 방법]을 도와드릴 수 있습니다.

궁금한 점은 이 메일에 편하게 회신해 주세요.
감사합니다.

김시우 | OSMU STUDIO 대표
osmu_studio@naver.com · https://www.osmu-studio.com`;

function AuditReply(){
 const [message,setMessage]=useState('');
 return <details className="checklist-tools"><summary><strong>무료 1차 진단 결과 회신 양식</strong></summary>
  <p>메일에 복사한 뒤 대괄호를 실제 확인한 내용으로 바꾸세요. AI가 업체만 언급하고 링크를 제공하지 않으면 ‘출처 확인 불가’로 표시하세요. 결과는 자동 발송되지 않습니다.</p>
  <textarea aria-label="무료 1차 진단 회신 양식" rows={12} readOnly value={auditTemplate} style={{width:'100%',fontSize:16,lineHeight:1.6,marginBlock:12}}/>
  <button className="admin-btn" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(auditTemplate);setMessage('양식을 복사했습니다.')}catch{setMessage('위 양식을 직접 선택해 복사해 주세요.')}}}>회신 양식 복사</button> <span role="status">{message}</span>
 </details>
}

export function AdminFunnelLeads({readonly,onOpenCustomer}:{readonly:boolean;onOpenCustomer:(id:string)=>void}){
 const [opening,setOpening]=useState(false);
 async function openCustomer(row:Entry){
  if(readonly||opening||row.is_test||!['contact','project_inquiry'].includes(row.lead_type))return;
  setOpening(true);
  try{
   const source=row.lead_type==='contact'?'홈페이지 무료 진단':'홈페이지 프로젝트 문의';
   // Use the lead UUID as the CRM key. Conflict handling never writes over a sales record.
   const db=cmsClient();
   const {error}=await db.from('crm_leads').upsert({
    id:row.id,source,name:(row.website_url.trim()||source).slice(0,200),
    company:row.website_url.slice(0,300),email:row.contact_value,services:row.selected_topics,
    created_at:row.created_at,request_message:[row.source_path,row.memo].filter(Boolean).join('\n'),
    attribution:row.attribution||{}
   },{onConflict:'id',ignoreDuplicates:true});
   if(error)throw error;
   const saved=await db.from('crm_leads').select('id,archived_at').eq('id',row.id).single();
   if(saved.error||!saved.data)throw Error();
   if(saved.data.archived_at){setMessage('보관된 고객입니다. CRM에서 먼저 복구하세요.');return}
   onOpenCustomer(row.id);
  }catch{setMessage('CRM 연결을 확인할 수 없습니다. 권한과 네트워크를 확인한 뒤 다시 시도하세요.')}
  finally{setOpening(false)}
 }
 const [rows,setRows]=useState<Entry[]>([]),[message,setMessage]=useState(''),[offset,setOffset]=useState(0),[revision,setRevision]=useState(0);
 const [filter,setFilter]=useState(()=>typeof window==='undefined'?'':window.location.hash==='#inquiries/answers'?'checklist_result':window.location.hash==='#inquiries/checklist'?'checklist':''),[total,setTotal]=useState(0),[loading,setLoading]=useState(false);
 const [linked,setLinked]=useState<Submitted[]|null>([]);
 function changeFilter(value:string){
  if(value===filter)return;
  setRows([]);setTotal(0);setOffset(0);setFilter(value);
  window.history.replaceState(window.history.state,'',value==='checklist_result'?'#inquiries/answers':value==='checklist'?'#inquiries/checklist':'#inquiries');
 }
 useEffect(()=>{
  if(readonly)return;
  let active=true;
  async function load(){
   setLoading(true);
   let query=cmsClient().from('leads').select('id,is_test,source_path,attribution,lead_type,contact_value,website_url,created_at,selected_topics,memo,status,audit_context,lead_deliveries(channel,attempts,sent_at)',{count:'exact'});
   if(filter==='checklist')query=query.in('lead_type',['checklist','checklist_result']);
   else if(filter)query=query.eq('lead_type',filter);
   const result=await query.order('created_at',{ascending:false}).order('id').range(offset,offset+24);
   if(!active)return;
   const ids=(result.data||[]).filter(r=>r.lead_type==='checklist').map(r=>r.id);
   const answers=ids.length?await cmsClient().from('leads').select('id,created_at,checklist_request_id,contact_value,audit_context')
    .eq('lead_type','checklist_result').in('checklist_request_id',ids).order('created_at',{ascending:false}):{data:[],error:null};
   if(!active)return;
   setLinked(answers.error?null:answers.data||[]);
   setRows(result.data||[]);setTotal(result.count||0);setLoading(false);
   setMessage(result.error?'접수 목록을 불러오지 못했습니다. 새로고침해 주세요.':'');
  }
  void load();
  const timer=setInterval(()=>{if(!document.hidden)void load()},30000);
  return()=>{active=false;clearInterval(timer)};
 },[readonly,filter,offset,revision]);
 if(readonly)return null;
 async function updateStatus(row:Entry,status:string){
  const {data,error}=await cmsClient().from('leads').update({status}).eq('id',row.id).eq('status',row.status).select('id').maybeSingle();
  if(error||!data){setMessage('처리 상태가 변경되었거나 저장하지 못했습니다. 새로고침해 주세요.');return}
  setRevision(v=>v+1);
 }
 return <section className="admin-card lead-inbox">
  <div className="admin-page-heading"><div><h1>홈페이지 접수함</h1><p>프로젝트 상담, 무료 진단, 자료 신청을 유형별로 확인하세요.</p></div><button className="admin-btn" onClick={()=>setRevision(v=>v+1)}>새로고침</button></div>
  <div className="lead-filter" role="group" aria-label="접수 유형">{Object.entries({'':'전체',...labels}).map(([value,label])=><button key={value} className="admin-btn" aria-pressed={filter===value} onClick={()=>changeFilter(value)}>{label}</button>)}</div>
  {filter==='checklist' && <section className="checklist-tools">
   <h2>체크리스트 보내기</h2>
   <p>홈페이지 신청 시 이메일이 자동 발송됩니다. 카카오톡이나 DM 문의에는 안내 문구를 복사해 보내세요.</p>
   <ChecklistActions/>
  </section>}
  {filter==='checklist_result'&&<p>고객이 직접 제출한 답변만 표시됩니다. 항목을 열면 18개 선택값과 회신 초안을 볼 수 있습니다.</p>}
  <p role="status">{message||(loading?'조회 중…':(labels[filter]||'전체')+' '+total+'건')}</p>
  {rows.map(row=>{
   const application=row.lead_type==='checklist';
   const response=row.lead_type==='checklist_result';
   const latest=application?linked?.find(a=>a.checklist_request_id===row.id):undefined;
   const notice=row.lead_deliveries.find(d=>d.channel==='operator');
   const receipt=notice?.sent_at?'메일 발송 접수':notice?.attempts?'메일 재시도 대기':'메일 발송 대기';
   const delivery=row.lead_type==='checklist'||row.lead_deliveries.some(d=>d.channel==='resource')?checklistStatus(row.lead_deliveries):null;
   return <details key={row.id}><summary><strong>{application?'체크리스트 신청':response?'체크리스트 답변':labels[row.lead_type]}</strong> · <span>{application||response?row.contact_value:row.website_url||row.contact_value}</span>
    {(application||response)&&<span className="checklist-badge" data-state={response||latest?'sent':'waiting'}>{response?'18문항 제출 완료':latest?'제출 답변 있음':linked?'제출된 답변 없음':'답변 조회 실패'}</span>}
    {delivery && <span className="checklist-badge" data-state={delivery.state}>{delivery.label}</span>}
    <small>{new Date(row.created_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})} · {statuses[row.status]}</small></summary>
    {['contact','project_inquiry'].includes(row.lead_type)&&!row.is_test&&<div className="checklist-tools">
     <p>접수 경로 {row.source_path} · 유입 {row.attribution?.ai_source||row.attribution?.utm_source||'미확인'}</p>
     <button type="button" disabled={opening} className="admin-btn" onClick={()=>void openCustomer(row)}>CRM 등록 또는 열기</button>
     <p>처음 열면 고객으로 등록합니다. 상담 단계와 계약일, 계약 금액은 CRM에서 기록하세요.</p>
    </div>}
    {response&&<AdminChecklistAnswers entry={row}/>}
    {latest&&<><p>같은 이메일로 제출된 최근 답변입니다. 전체 이력은 ‘제출 답변’에서 확인하세요.</p><AdminChecklistAnswers key={latest.id} entry={latest}/></>}
    {application&&!latest&&linked&&<p>자료 발송과 답변 제출은 별개입니다. 고객이 작성한 기기에서 링크를 다시 열고 ‘18개 답변 제출하기’를 누르면 확인할 수 있습니다.</p>}
    {delivery && <section className="checklist-tools">
     <strong>받는 사람 · {row.contact_value}</strong>
     <p>{delivery.time ? '자동 발송 접수 · '+delivery.time+' (한국 시간). 실제 수신 여부는 확인할 수 없습니다.' :
      delivery.state==='unknown'?'자동 발송 기록을 확인할 수 없습니다. 새로고침 후 다시 확인하세요.':'자동 발송 대기 중입니다. 중복 발송에 주의하세요.'}</p>
     {row.lead_type==='checklist'?<ChecklistActions address={row.contact_value}/>:<p>{row.lead_type==='deck'?'서비스 소개서 링크를 안내합니다.':'자동 메일은 접수 안내입니다. 검토를 마친 후 직접 회신해 주세요.'}</p>}
    </section>}
    <dl className="inquiry-details"><dt>회신 연락처</dt><dd>{row.contact_value}</dd>
     {row.website_url&&<><dt>{row.lead_type==='project_inquiry'?'회사·브랜드':'웹사이트·브랜드'}</dt><dd>{row.website_url}</dd></>}
     {row.lead_type==='contact'&&<>
      <dt>주요 고객 지역</dt><dd>{row.audit_context?.region||'미지정'}</dd>
      <dt>검색어·AI 질문</dt><dd>{row.audit_context?.keywords||'미지정'}</dd>
      <dt>비교할 경쟁사</dt><dd>{row.audit_context?.competitors||'미지정'}</dd>
     </>}
     {row.selected_topics.length>0&&<><dt>{row.lead_type==='project_inquiry'?'의뢰 희망 작업':'진단 과제'}</dt><dd>{row.selected_topics.join(' · ')}</dd></>}
     {row.memo&&<><dt>{row.lead_type==='project_inquiry'?'문의 내용':'추가 메모'}</dt><dd className="inquiry-message">{row.memo}</dd></>}
     <dt>접수번호</dt><dd>{row.id.slice(-8)}</dd><dt>관리자 알림</dt><dd>{receipt}</dd></dl>
    {row.lead_type==='contact'&&<AuditReply/>}
    {row.audit_context?.checks?.map(c=><p key={c.name}>{c.name} · {c.state}</p>)}
    <label>처리 상태 <select value={row.status} onChange={e=>void updateStatus(row,e.target.value)}>{Object.entries(statuses).filter(([v])=>v!=='audited'||row.status===v||['contact','tool_audit'].includes(row.lead_type)).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
   </details>})}
  {total>25&&<div className="lead-filter"><button className="admin-btn" disabled={loading||!offset} onClick={()=>setOffset(offset-25)}>이전</button><button className="admin-btn" disabled={loading||offset+25>=total} onClick={()=>setOffset(offset+25)}>다음</button></div>}
 </section>;
}
