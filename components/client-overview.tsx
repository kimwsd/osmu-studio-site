'use client';
import {LinkArrow} from './link-arrow';
import {useEffect,useState} from 'react';
import {ArrowUpRight, CalendarDays, Layers, MapPin, RefreshCw, Users} from 'lucide-react';
import {cmsClient} from '@/lib/cms-client';
import {loadLeads} from '@/lib/crm-client';
import {kstDay,type Lead,type Activity} from '@/lib/crm';

type Props={readonly:boolean;openClient:(id?:string)=>void;go:(view:'tasks'|'inquiries')=>void};
const filters=['전체','상담 중','진행','완료'] as const;
export function ClientOverview({readonly,openClient,go}:Props){
 const [leads,setLeads]=useState<Lead[]>([]),[history,setHistory]=useState<Activity[]>([]);
 const [filter,setFilter]=useState<string>('전체'),[busy,setBusy]=useState(!readonly),[error,setError]=useState(''),[revision,setRevision]=useState(0);
 useEffect(()=>{
  if(readonly)return;
  let current=true;
  async function load(){
   setBusy(true);setError('');
   try{
    const [clients,activity]=await Promise.all([loadLeads(),cmsClient().from('crm_activities').select('id,lead_id,kind,body,created_at,crm_leads!inner(id)').eq('crm_leads.is_test',false).is('crm_leads.archived_at',null).order('created_at',{ascending:false}).limit(6)]);
    if(activity.error)throw activity.error;
    if(current){setLeads(clients.filter(l=>!l.archived_at).sort((a,b)=>b.updated_at.localeCompare(a.updated_at)));setHistory(activity.data||[])}
   }catch{if(current)setError('고객 현황을 불러오지 못했습니다. 새로고침해 주세요.')}
   finally{if(current)setBusy(false)}
  }
  void load();return()=>{current=false};
 },[readonly,revision]);
 const visible=leads.filter(l=>filter==='전체'||l.stage===filter);
 const schedule=leads.filter(l=>l.next_contact&&!['완료','종료'].includes(l.stage)).sort((a,b)=>a.next_contact!.localeCompare(b.next_contact!));
 const today=kstDay();
 const empty=(message:string)=>readonly?'관리자 로그인 후 확인할 수 있습니다.':busy?'불러오는 중…':error?'조회할 수 없습니다.':message;
 return <section className="client-overview">
  <header className="client-title"><div><p>OSMU STUDIO</p><h1>클라이언트 현황</h1></div><button aria-label="고객 현황 새로고침" className="admin-btn icon" disabled={busy||readonly} onClick={()=>setRevision(n=>n+1)}><RefreshCw size={17}/></button></header>
  {error&&<p role="alert">{error}</p>}
  <div className="client-layout">
   <section className="client-panel"><div className="client-heading"><h2>관리 중인 클라이언트</h2><button onClick={()=>openClient()}>전체 보기 <LinkArrow/></button></div>
    <div className="client-filters">{filters.map(f=><button aria-pressed={f===filter} key={f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    <div className="client-cards">{visible.slice(0,3).map(l=><button className="client-tile" key={l.id} onClick={()=>openClient(l.id)}>
     <span>{l.stage}</span><strong>{l.company||l.name}</strong><small>{l.name}{l.owner?' · 담당 '+l.owner:''}</small><small><MapPin size={14}/>{l.address||'주소 미등록'}</small><ArrowUpRight size={19}/></button>)}</div>
    {!visible.length&&<p className="client-empty"><Users/>{empty('해당 단계에 등록된 고객이 없습니다.')}</p>}
   </section>
   <section className="client-panel"><div className="client-heading"><h2>연락 일정</h2><button onClick={()=>go('tasks')}>일정 관리 <LinkArrow/></button></div><p className="client-date"><CalendarDays size={16}/>오늘 {today.replaceAll('-','.')}</p>
    {schedule.slice(0,4).map(l=><button className="client-line" key={l.id} onClick={()=>openClient(l.id)}><time>{l.next_contact}</time><strong>{l.company||l.name}</strong><small>{l.next_contact!<today?'기한 지남':l.next_contact===today?'오늘 연락':l.stage}</small></button>)}
    {!schedule.length&&<p className="client-empty">{empty('예정된 연락이 없습니다.')}</p>}
   </section>
   <section className="client-panel"><div className="client-heading"><h2>최근 진행 이력</h2><Layers size={18}/></div>
    {history.map(a=>{const lead=leads.find(l=>l.id===a.lead_id);return lead&&<button className="client-line" key={a.id} onClick={()=>openClient(lead.id)}><time>{kstDay(new Date(a.created_at)).slice(5)}</time><strong>{lead.company||lead.name}</strong><span>{a.body}</span></button>})}
    {!history.length&&<p className="client-empty">{empty('기록된 진행 이력이 없습니다.')}</p>}
   </section>
   <section className="client-panel"><div className="client-heading"><h2>고객 업무</h2></div><button className="client-link" onClick={()=>openClient()}>고객 정보·주소 관리 <ArrowUpRight size={16}/></button><button className="client-link" onClick={()=>go('inquiries')}>접수된 문의 확인 <ArrowUpRight size={16}/></button></section>
  </div>
 </section>
}
