'use client';
import {useEffect,useState} from 'react';
import {cmsClient} from '@/lib/cms-client';

const labels:Record<string,string>={project_inquiry:'프로젝트 문의',contact:'무료 1차 진단',deck:'소개서',checklist:'체크리스트',tool_audit:'진단 리포트'};
const statuses:Record<string,string>={new:'접수',audited:'진단 완료',replied:'회신',closed:'종료'};
type Entry={id:string;lead_type:string;contact_value:string;website_url:string;created_at:string;selected_topics:string[];memo:string;status:string;audit_context?:{checks?:{name:string;state:string}[]};lead_deliveries:{channel:string;attempts:number;sent_at:string|null}[]};

export function AdminFunnelLeads({readonly}:{readonly:boolean}){
 const [rows,setRows]=useState<Entry[]>([]),[message,setMessage]=useState(''),[offset,setOffset]=useState(0),[revision,setRevision]=useState(0);
 const [filter,setFilter]=useState(''),[total,setTotal]=useState(0),[loading,setLoading]=useState(false);
 useEffect(()=>{
  if(readonly)return;
  let active=true;
  async function load(){
   setLoading(true);
   let query=cmsClient().from('leads').select('id,lead_type,contact_value,website_url,created_at,selected_topics,memo,status,audit_context,lead_deliveries(channel,attempts,sent_at)',{count:'exact'});
   if(filter)query=query.eq('lead_type',filter);
   const result=await query.order('created_at',{ascending:false}).order('id').range(offset,offset+24);
   if(!active)return;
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
  <div className="lead-filter" role="group" aria-label="접수 유형">{Object.entries({'':'전체',...labels}).map(([value,label])=><button key={value} className="admin-btn" aria-pressed={filter===value} onClick={()=>{if(value!==filter){setRows([]);setTotal(0);setOffset(0);setFilter(value)}}}>{label}</button>)}</div>
  <p role="status">{message||(loading?'조회 중…':(labels[filter]||'전체')+' '+total+'건')}</p>
  {rows.map(row=>{
   const notice=row.lead_deliveries.find(d=>d.channel==='operator');
   const receipt=notice?.sent_at?'메일 발송 접수':notice?.attempts?'메일 재시도 대기':'메일 발송 대기';
   return <details key={row.id}><summary><strong>{labels[row.lead_type]}</strong> · {row.website_url||row.contact_value} <small>{new Date(row.created_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})} · {statuses[row.status]}</small></summary>
    <dl className="inquiry-details"><dt>회신 연락처</dt><dd>{row.contact_value}</dd>
     {row.website_url&&<><dt>{row.lead_type==='project_inquiry'?'회사·브랜드':'웹사이트·브랜드'}</dt><dd>{row.website_url}</dd></>}
     {row.selected_topics.length>0&&<><dt>{row.lead_type==='project_inquiry'?'의뢰 희망 작업':'진단 과제'}</dt><dd>{row.selected_topics.join(' · ')}</dd></>}
     {row.memo&&<><dt>{row.lead_type==='project_inquiry'?'문의 내용':'추가 메모'}</dt><dd className="inquiry-message">{row.memo}</dd></>}
     <dt>접수번호</dt><dd>{row.id.slice(-8)}</dd><dt>관리자 알림</dt><dd>{receipt}</dd></dl>
    {row.audit_context?.checks?.map(c=><p key={c.name}>{c.name} · {c.state}</p>)}
    <label>처리 상태 <select value={row.status} onChange={e=>void updateStatus(row,e.target.value)}>{Object.entries(statuses).filter(([v])=>v!=='audited'||row.status===v||['contact','tool_audit'].includes(row.lead_type)).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
   </details>})}
  {total>25&&<div className="lead-filter"><button className="admin-btn" disabled={loading||!offset} onClick={()=>setOffset(offset-25)}>이전</button><button className="admin-btn" disabled={loading||offset+25>=total} onClick={()=>setOffset(offset+25)}>다음</button></div>}
 </section>;
}
