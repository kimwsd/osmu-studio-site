'use client';
import {useEffect,useState} from 'react';
import {cmsClient} from '@/lib/cms-client';

type Entry={id:string;lead_type:string;contact_value:string;website_url:string;source_path:string;created_at:string;selected_topics:string[];memo:string;status:string;audit_context?:{checks?:{name:string;state:string}[]}};
const labels:Record<string,string>={contact:'무료 1차 진단',project_inquiry:'프로젝트 문의',deck:'소개서',checklist:'체크리스트',tool_audit:'진단 리포트'};
export function AdminFunnelLeads({readonly}:{readonly:boolean}){
 const [rows,setRows]=useState<Entry[]>([]),[message,setMessage]=useState(''),[offset,setOffset]=useState(0),[revision,setRevision]=useState(0);
 useEffect(()=>{if(readonly)return;let active=true;setMessage('조회 중…');setRows([]);
 void cmsClient().from('leads').select('id,lead_type,contact_value,website_url,source_path,created_at,selected_topics,memo,status,audit_context').order('created_at',{ascending:false}).order('id').range(offset,offset+24).then(({data,error})=>{if(!active)return;setRows(data||[]);setMessage(error?'통합 접수함 연결을 확인해 주세요.':data?.length?'':'접수 내역이 없습니다.')});
 return()=>{active=false}},[readonly,offset,revision]);
 if(readonly)return null;
 return <section className="admin-panel"><h2>통합 접수함</h2><button onClick={()=>setRevision(revision+1)}>새로고침</button><p role="status">{message}</p>{rows.map(r=><details key={r.id}><summary>{labels[r.lead_type]} · {r.contact_value} · {r.created_at.slice(0,10)}</summary><p>{r.website_url} · {r.source_path}</p><p>{r.selected_topics.join(' · ')} {r.memo}</p>{r.audit_context?.checks?.map(c=><p key={c.name}>{c.name} · {c.state}</p>)}<label>처리 상태 <select value={r.status} onChange={async e=>{const status=e.target.value;const {error}=await cmsClient().from('leads').update({status}).eq('id',r.id);if(error)setMessage('상태 저장에 실패했습니다.');else setRevision(v=>v+1)}}>{Object.entries({new:'접수',audited:'진단 완료',replied:'회신',closed:'종료'}).map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label></details>)}<button disabled={!offset} onClick={()=>setOffset(offset-25)}>이전</button><button disabled={rows.length<25} onClick={()=>setOffset(offset+25)}>다음</button></section>
}
