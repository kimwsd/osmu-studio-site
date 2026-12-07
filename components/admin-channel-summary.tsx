'use client';
import {useEffect,useState} from 'react';
import {fetchChannelReport,searchCount,siteLabel,type SearchSummary} from '@/lib/channel-reports';
import {amount, reportValue, type Report} from '@/lib/crm';

type Section='gsc'|'meta';
type Summary={value:string;note:string;period:string};
const count=(n:number|null,unit:string)=>n===null?'—':amount(n)+unit;

async function getSummary(source:'search'|'pixel'|'ads',days:number):Promise<Summary>{
 if(source==='search'){
  const r=await fetchChannelReport<SearchSummary>('gsc-report',{days,summary:true});
  return {value:count(searchCount(r,'clicks'),'회'),note:'노출 '+count(searchCount(r,'impressions'),'회')+' · '+siteLabel(r.site),period:r.start+' ~ '+r.end+' · 확정 웹 검색'};
 }
 if(source==='pixel'){
  const r=await fetchChannelReport<Report>('meta-report',{days:7});
  return {value:count(reportValue(r,'pageViews'),'회'),note:'접수 완료 '+count(reportValue(r,'leads'),'회'),period:r.period_start+' ~ '+r.period_end+' · 최근 7일'};
 }
 const r=await fetchChannelReport<Report>('meta-ads-report',{days});
 const campaigns=r.breakdowns.filter(row=>row.kind==='campaign').length;
 return {value:count(campaigns,'개'),note:'노출 '+count(reportValue(r,'impressions'),'회')+' · 클릭 '+count(reportValue(r,'clicks'),'회'),period:r.period_start+' ~ '+r.period_end+' · 광고 계정 기준'};
}

function ChannelCard({source,days,title,readonly,onOpen}:{source:'search'|'pixel'|'ads';days:number;title:string;readonly:boolean;onOpen:()=>void}){
 const [data,setData]=useState<Summary>(),[error,setError]=useState('');
 useEffect(()=>{
  if(readonly)return;
  let active=true;
  getSummary(source,days).then(row=>{if(active)setData(row)},e=>{if(active)setError(e instanceof Error?e.message:'조회에 실패했습니다.')});
  return ()=>{active=false};
 },[source,days,readonly]);
 return <article className="ops-kpi"><div><span>{title}</span><button className="admin-text-button" onClick={onOpen}>상세 보기 →</button></div>
  <strong>{data?.value??'—'}</strong><small role="status">{data?.note??(readonly?'관리자 로그인 필요':error||'조회 중…')}</small>
  {data&&<footer>{data.period}</footer>}
 </article>;
}

export function AdminChannelSummary({days,readonly,onOpen}:{days:number;readonly:boolean;onOpen:(section:Section)=>void}){
 return <section aria-label="검색·메타 성과"><h2>검색·메타 성과</h2><div className="ops-kpis channel-summary">
  <ChannelCard key={'search'+days+readonly} source="search" days={days} title="구글 검색 클릭" readonly={readonly} onOpen={()=>onOpen('gsc')}/>
  <ChannelCard key={'pixel'+readonly} source="pixel" days={7} title="메타 픽셀 페이지 조회" readonly={readonly} onOpen={()=>onOpen('meta')}/>
  <ChannelCard key={'ads'+days+readonly} source="ads" days={days} title="집행 실적이 있는 캠페인" readonly={readonly} onOpen={()=>onOpen('meta')}/>
 </div></section>;
}
