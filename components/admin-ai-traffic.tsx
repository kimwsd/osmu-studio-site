'use client';
import {useEffect,useState} from 'react';
import {cmsClient} from '@/lib/cms-client';
import {eventLabels} from '@/lib/analytics-display';
import type {AIReport,Landing} from '@/supabase/functions/analytics-report/ai';
import {ReportExport} from './admin-export';
import './admin-ai-traffic.css';

const number=(v:number|null|undefined)=>v==null?'—':v.toLocaleString('ko-KR');
const percent=(part:number,whole:number|null)=>whole?(part/whole*100).toFixed(2)+'%':'—';
const time=(total:number,sessions:number)=>{
  if(!sessions)return '—';
  const n=Math.floor(total/sessions);
  return (n>=60?Math.floor(n/60)+'분 ':'')+n%60+'초';
};
const event=(r:AIReport,key:string)=>r.events.find(e=>e.name===key);
const label=(path:string)=>path==='/'?'홈':path==='(미확인)'?'페이지 미확인':path;
const comparison=['플랫폼','첫 방문 페이지','세션','참여 세션','평균 참여 시간','상담 클릭','작성 시작','완료'];
export function platformSummary(pages:Landing[]){
  const platform=new Map<string,Landing>();
  for(const p of pages){
    const row=platform.get(p.platform);
    if(!row)platform.set(p.platform,{...p,path:''});
    else for(const k of ['sessions','engaged','seconds','clicks','starts','leads'] as const)row[k]+=p[k];
  }
  return [...platform.values()].sort((a,b)=>b.sessions-a.sessions);
}
const pinned=['ChatGPT','Gemini'];
function platformRows(r:AIReport){
  const rows=platformSummary(r.pages);
  const covered=(r.totals.all??0)>0;
  return [...pinned,...rows.map(p=>p.platform).filter(name=>!pinned.includes(name))].map(platform=>{
    const row=rows.find(p=>p.platform===platform);
    const available=covered && (!!row || (!r.partial && r.notes.length===0));
    const value=(key:'sessions'|'engaged'|'clicks'|'starts'|'leads')=>available?(row?.[key]??0):null;
    const sessions=value('sessions');
    return {platform,sessions,share:sessions===null?'—':percent(sessions,r.totals.sessions),
      engaged:value('engaged'),clicks:value('clicks'),starts:value('starts'),leads:value('leads')};
  });
}
const platformHeaders=['플랫폼','세션','AI 내 비중','참여 세션','상담 클릭','작성 시작','완료'];
function download(r:AIReport){
  const t=r.totals,d=r.receipts;
  return {title:'AI 유입과 문의',source:'GA4 · 오스무 접수 기록',period:r.start+' ~ '+r.end,collectedAt:r.collected,
    notes:['한국 시간 기준입니다. GA4 세션 출처와 상담 시 저장된 최초 경로의 집계 기준은 다릅니다. 사용자 수와 이벤트 횟수를 구분하세요.',
      ...r.notes,...(r.partial?['페이지별 합계와 전체 집계 차이 있음']:[]),...(!d?['접수 기록 미확인']:[])],
    tables:[
      {name:'방문 요약',headers:['전체 세션','AI 세션','활성 사용자','신규 사용자','참여 세션','페이지 조회','참여 시간 합계(초)'],rows:[[t.all,t.sessions,t.active,t.newUsers,t.engaged,t.views,t.seconds]]},
      {name:'플랫폼별 방문',headers:platformHeaders,rows:platformRows(r).map(p=>[p.platform,p.sessions??'—',p.share,p.engaged??'—',p.clicks??'—',p.starts??'—',p.leads??'—'])},
      {name:'행동',headers:['항목','이벤트','횟수','사용자'],rows:r.events.map(e=>[eventLabels[e.name],e.name,e.count,e.users])},
      {name:'첫 방문 페이지',headers:comparison,rows:r.pages.map(p=>[p.platform,p.path,p.sessions,p.engaged,time(p.seconds,p.sessions),p.clicks,p.starts,p.leads])},
      {name:'상담 접수',headers:['전체 접수','AI 출처 확인','출처 미확인'],rows:d?[[d.total,d.confirmed,d.unknown]]:[]}
    ]};
}

export function AIResults({data:r}:{data:AIReport}){
  const [source,setSource]=useState('');
  const t=r.totals,d=r.receipts;
  const platforms=platformRows(r);
  const visible=r.pages.filter(p=>!source||p.platform===source);
  const leads=event(r,'generate_lead');
  const coverage=t.all!=null&&t.all>0;
  return <div className="ai-report">
    <header><div><span className="workspace-eyebrow">GA4 · 세션 소스</span>
      <h2>AI에서 들어온 방문은 문의로 이어졌나요?</h2>
      <p>{r.start} – {r.end} · 한국 시간 · {new Date(r.collected).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})} 조회</p></div>
      <ReportExport report={()=>download(r)}/>
    </header>
    {r.notes.length>0&&<p role="status">GA4 집계 유의사항 · {r.notes.join(' · ')}</p>}
    {r.partial&&<p role="status">첫 방문 페이지 합계가 전체 집계와 다릅니다. 상단의 GA4 전체 집계를 기준으로 확인하세요.</p>}
    {!coverage?<div className="ai-box">이 기간의 GA4 전체 세션을 확인할 수 없습니다. 다른 기간을 선택하거나 데이터 수집 상태를 확인하세요.</div>:<>
    <div className="ai-grid">
      {[
        ['AI 유입 세션',number(t.sessions)+'회','전체 '+number(t.all)+'회 중 '+percent(t.sessions,t.all)],
        ['활성 사용자',number(t.active)+'명','신규 사용자 '+number(t.newUsers)+'명'],
        ['참여 세션',number(t.engaged)+'회','평균 참여 시간 '+time(t.seconds,t.sessions)],
        ['GA4 문의 완료',number(leads?.count)+'회','완료 사용자 '+number(leads?.users)+'명']
      ].map(([title,value,note])=><div key={title}><span>{title}</span><strong>{value}</strong><small>{note}</small></div>)}
    </div>
    </>}
    <section className="ai-box"><h3>플랫폼별 방문과 상담 행동</h3>
      <div className="ai-scroll"><table><thead><tr>
        {platformHeaders.map(h=><th scope="col" key={h}>{h}</th>)}
      </tr></thead><tbody>{platforms.map(p=><tr key={p.platform}><th scope="row">{p.platform}</th><td>{number(p.sessions)}</td>
        <td><span className="ai-share"><i style={{background:'var(--studio-cobalt,#3359e8)',width:Math.min(100,100*(p.sessions??0)/(t.sessions||1))+'%'}}/></span>{p.share}</td>
        <td>{number(p.engaged)}</td><td>{number(p.clicks)}</td><td>{number(p.starts)}</td><td>{number(p.leads)}</td>
      </tr>)}</tbody></table></div>
      <p>0은 선택한 기간에 확인된 기록이 없다는 뜻입니다. 집계가 불완전하거나 비중을 계산할 수 없으면 —로 표시합니다.</p>
      <p>ChatGPT, Gemini, Perplexity, Claude, Copilot 등 확인된 세션 출처만 집계합니다. 일반 검색과 직접 방문에서 AI 사용을 추정하지 않습니다.</p>
    </section>
    {coverage&&<>
    <section className="ai-box"><h3>방문 후 행동</h3>
      <div className="ai-actions"><div><span>페이지 조회</span><strong>{number(t.views)}회</strong></div>
      {r.events.map(e=><div key={e.name}><span>{eventLabels[e.name]||e.name}</span><strong>{number(e.count)}회</strong><small>{number(e.users)}명</small></div>)}</div>
      <p>한 사람이 여러 번 행동할 수 있습니다. 각 항목은 같은 사람이 순서대로 진행했다는 의미가 아닙니다.</p>
    </section>
    {r.pages.length>0&&<section className="ai-box"><header><h3>첫 방문 페이지별 상담 행동</h3>
      <select aria-label="첫 방문 페이지의 AI 플랫폼" value={source} onChange={e=>setSource(e.target.value)}>
        <option value="">전체 플랫폼</option>{platforms.map(p=><option key={p.platform}>{p.platform}</option>)}</select></header>
      <div className="ai-scroll" tabIndex={0}><table><thead><tr>{comparison.map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
      <tbody>{visible.map(p=><tr key={p.platform+p.path}><th scope="row">{p.platform}</th><td className="ai-path" dir="ltr">{label(p.path)}</td>
        <td>{number(p.sessions)}</td><td>{number(p.engaged)}</td><td>{time(p.seconds,p.sessions)}</td><td>{number(p.clicks)}</td><td>{number(p.starts)}</td><td>{number(p.leads)}</td></tr>)}</tbody>
      </table></div>{!visible.length&&<p role="status">{source}에서 확인된 첫 방문 페이지가 없습니다.</p>}<p>세션의 첫 페이지를 기준으로 이후 발생한 이벤트를 묶었습니다. 평균 참여 시간은 세션당 활성 화면 시간입니다. 내려받기에는 전체 플랫폼이 포함됩니다.</p>
    </section>}
    </>}
    <section className="ai-box"><h3>실제 문의 접수 · 사이트 기록</h3>
      {d?<><div className="ai-actions">
        <div><span>전체 접수</span><strong>{number(d.total)}건</strong></div>
        <div><span>AI 출처 확인</span><strong>{number(d.confirmed)}건</strong></div>
        <div><span>기타 출처 확인</span><strong>{number(d.total-d.confirmed-d.unknown)}건</strong></div>
        <div><span>출처 미확인</span><strong>{number(d.unknown)}건</strong></div>
      </div><p>{Array.from(new Set([...pinned,...Object.keys(d.byPlatform)])).map(s=>s+' '+number(d.byPlatform[s]??0)+'건').join(' · ')}</p></>:<p role="alert">접수 기록을 불러오지 못했습니다. 다시 조회해 주세요.</p>}
      <p>프로젝트 문의, 무료 진단, 이전 문의함의 접수 기록을 합산하며 테스트와 자료 신청은 제외합니다. 상담 경로 저장에 동의한 방문에서 확인한 최초 출처를 사용합니다. 출처가 없었던 문의는 AI 성과로 계산하지 않습니다.</p>
    </section>
    <p>GA4 문의 완료는 분석 동의 후 기록한 generate_lead 이벤트입니다. 접수 기록과 일대일로 연결되지 않습니다. AI 답변에서의 인용 횟수나 질문은 이 보고서에서 알 수 없습니다.</p>
  </div>;
}

export function AdminAITraffic({days,readonly}:{days:number;readonly:boolean}){
  const [data,setData]=useState<AIReport|null>(null),[error,setError]=useState(''),[retry,setRetry]=useState(0);
  useEffect(()=>{
    if(readonly)return;
    let active=true;
    async function load(){
      try{
        const result=await cmsClient().functions.invoke('analytics-report',{body:{view:'ai',days}});
        if(result.error||!result.data?.ai?.totals){
          let reason='GA4 AI 유입 보고서를 불러오지 못했습니다. 로그인과 조회 권한을 확인해 주세요.';
          try{reason=(await result.error.context.json()).error||reason}catch{}
          throw Error(reason);
        }
        if(active)setData(result.data.ai);
      }catch(e){if(active)setError(e instanceof Error?e.message:'AI 유입 조회에 실패했습니다.')}
    }
    void load();
    return ()=>{active=false};
  },[days,readonly,retry]);
  if(readonly)return <p>관리자 로그인 후 확인할 수 있습니다.</p>;
  if(error)return <div className="admin-notice error" role="alert">{error} <button className="admin-btn" onClick={()=>{setError('');setRetry(i=>i+1)}}>다시 조회</button></div>;
  return data?<AIResults data={data}/>:<p role="status">GA4와 사이트 접수 기록을 조회하고 있습니다.</p>;
}
