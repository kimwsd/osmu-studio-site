"use client";
import {SessionCalendar,chartColors as palette} from './admin-data-figures';
import {ChartRing} from './admin-chart-ring';
import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {type Report,reportValue,amount} from '@/lib/crm';
import {calendarSeries,channelRows,eventCount,eventLabels} from '@/lib/analytics-display';
import {Trend} from './admin-analytics';

const fmt=(v:number|null|undefined)=>v==null?'—':amount(v);
export function AdminVisualOverview({ga,start,end,onOpen}:{ga?:Report;start:string;end:string;onOpen:(section:'ga4'|'visitors'|'campaigns'|'crm')=>void}){
 const [metric,setMetric]=useState<'sessions'|'users'>('sessions');
 const names:Record<string,string>={"Organic Search": "검색 유입", "Organic Social": "소셜 유입", "Unassigned": "분류 미확인", "Direct": "직접 방문", "Referral": "외부 사이트", "Paid Social": "소셜 광고", "Paid Search": "검색 광고", "Display": "디스플레이 광고"};
 const sessionCounts=new Map(ga?.series.map(row=>[row.date,row.sessions]));
 const calendarDays=calendarSeries(ga,start,end,'sessions').map(day=>({
   date:day.date, value:day.value === null ? null : sessionCounts.get(day.date) ?? null,
 }));
 const channels=channelRows(ga).map(r=>({...r,name:names[r.name]||r.name}));

 const devices=ga?.breakdowns.filter(r=>r.kind==='device')||[],deviceMax=Math.max(1,...devices.map(r=>r.sessions||0));
 const pages=[...(ga?.breakdowns.filter(r=>r.kind==='page')||[])].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5);
 const actions=['consultation_click','contact_start','generate_lead'];const actionMax=Math.max(1,...actions.map(a=>eventCount(ga,a)||0));
 return <div className="visual-board"><section className="visual-card visual-trend"><header><div><span>날짜별 방문 추이</span><h2>방문 흐름</h2></div><div className="workspace-toggle"><button aria-pressed={metric==='sessions'} onClick={()=>setMetric('sessions')}>세션</button><button aria-pressed={metric==='users'} onClick={()=>setMetric('users')}>방문자</button></div></header><div className="visual-total"><strong>{fmt(reportValue(ga,metric==='users'?'totalUsers':'sessions'))}</strong><span>{metric==='users'?'기간 전체 사용자':'기간 방문 세션'}</span><button onClick={()=>onOpen('ga4')}>GA4 상세 <ArrowUpRight size={14}/></button></div><Trend title={metric==='users'?'일별 사용자':'일별 방문 세션'} data={calendarSeries(ga,start,end,metric)} color={palette[0]}/><small>일별 사용자 합계는 기간 전체 사용자 수와 다릅니다.</small></section>
 <section className="visual-card"><header><div><span>유입 경로 분석</span><h2>유입 채널 구성</h2></div><button aria-label="플랫폼별 유입 상세" onClick={()=>onOpen('campaigns')}><ArrowUpRight size={18}/></button></header><ChartRing items={channels.map((r,i)=>({label:r.name,value:r.value,color:palette[i%palette.length]}))} label="채널 세션 합계"/><small>채널별 행 합계로 전체 세션과 다를 수 있습니다.</small>{!channels.length&&<p>조회된 채널 기록이 없습니다.</p>}</section>
 <section className="visual-card"><header><div><span>접속 기기 비교</span><h2>어떤 화면으로 방문했나요?</h2></div><button aria-label="방문자 행동 상세" onClick={()=>onOpen('visitors')}><ArrowUpRight size={18}/></button></header><div className="visual-bars">{devices.map((r,i)=><div key={r.name} tabIndex={0} data-chart-tip={r.name+" · "+fmt(r.sessions)+"세션 · 사용자 "+fmt(r.users)+"명"}><div><span>{({desktop:'PC',mobile:'모바일',tablet:'태블릿'} as Record<string,string>)[r.name]||r.name}</span><b>{fmt(r.sessions)} 세션</b></div><div className="visual-track"><i style={{width:(r.sessions||0)/deviceMax*100+'%',background:palette[i%palette.length]}}/></div><small>참여 세션 {fmt(r.engagedSessions)} · 사용자 {fmt(r.users)}명</small></div>)}</div><small>기기별 사용자는 중복될 수 있어 합산하지 않습니다.</small>{!devices.length&&<p>기기별 조회 기록이 없습니다.</p>}</section>
 <section className="visual-card"><header><div><span>상담 행동 분석</span><h2>상담으로 이어지는 행동</h2></div><button aria-label="문의 행동 상세" onClick={()=>onOpen('ga4')}><ArrowUpRight size={18}/></button></header><div className="visual-actions">{actions.map((a,i)=>{const v=eventCount(ga,a);return <div key={a} tabIndex={0} data-chart-tip={eventLabels[a]+" · "+fmt(v)+"회"}><span className="visual-step">0{i+1}</span><div><span>{eventLabels[a]}</span><div className="visual-track"><i style={{width:(v||0)/actionMax*100+'%',background:palette[i]}}/></div></div><strong>{fmt(v)}<small>회</small></strong></div>})}</div><p>단계별 이벤트 발생 횟수입니다. 동일 사용자의 순차 전환율이 아니며 테스트 이벤트가 포함될 수 있습니다.</p></section>
 <section className="visual-card visual-pages"><header><div><span>콘텐츠 성과</span><h2>관심을 받은 페이지</h2></div><button onClick={()=>onOpen('visitors')}>페이지·클릭 상세 <ArrowUpRight size={14}/></button></header><div className="measurement-scroll"><table><thead><tr><th>페이지</th><th>조회</th><th>사용자</th><th>조회 비교 · 상위 5개</th></tr></thead><tbody>{pages.map(r=><tr key={r.path||r.name}><td>{r.path||r.name}</td><td>{fmt(r.views)}</td><td>{fmt(r.users)}</td><td><div className="visual-track"><i style={{width:(r.views||0)/Math.max(1,...pages.map(p=>p.views||0))*100+'%',background:palette[1]}}/></div></td></tr>)}</tbody></table></div>{!pages.length&&<p>페이지 조회 기록이 없습니다.</p>}<small>막대 길이는 상위 페이지의 최대 조회 수 대비입니다.</small></section><SessionCalendar days={calendarDays}/></div>
}
