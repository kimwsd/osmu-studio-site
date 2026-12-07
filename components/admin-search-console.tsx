"use client";
import {ReportExport} from './admin-export';
import {useEffect,useRef,useState} from 'react';
import {RefreshCw,ArrowUpRight,Search} from 'lucide-react';
import {fetchChannelReport,searchCount,siteLabel,type SearchRow as Row,type SearchSummary} from '@/lib/channel-reports';
import {Trend} from './admin-analytics';
import './admin-measurement.css';
type SearchReport=SearchSummary&{timezone:string;latestDataDate:string|null;daily:Row[];queries:Row[];pages:Row[];devices:Row[];countries:Row[]};
const number=(n:number|null|undefined,digits=0)=>n==null?'—':new Intl.NumberFormat('ko-KR',{maximumFractionDigits:digits}).format(n);
const dimensions=[['queries','검색어'],['pages','검색된 페이지'],['devices','기기'],['countries','국가']] as const;
export function AdminSearchConsole({readonly,days}:{readonly:boolean;days:number}){
 const [report,setReport]=useState<SearchReport|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[dimension,setDimension]=useState<typeof dimensions[number][0]>('queries'),[metric,setMetric]=useState<'clicks'|'impressions'>('clicks');
 const request=useRef(0);
 const [site,setSite]=useState('');
 async function refresh(){
  const id=++request.current;setBusy(true);setError('');
  try{
   const next=await fetchChannelReport<SearchReport>('gsc-report',{days,site:site||undefined});
   if(id===request.current)setReport(next);
  }catch(e){if(id===request.current)setError(e instanceof Error?e.message:'조회에 실패했습니다.')}
  finally{if(id===request.current)setBusy(false)}
 }
 useEffect(()=>{if(!readonly)void refresh();return()=>{request.current++}},[days,readonly,site]);
 const data=!readonly&&report?.days===days&&(!site||report.site===site)?report:null;
 const trend=data?Array.from({length:days},(_,i)=>{const date=new Date(data.start+'T00:00:00Z');date.setUTCDate(date.getUTCDate()+i);const day=date.toISOString().slice(0,10),r=data.daily.find(x=>x.keys?.[0]===day);return {date:day,value:r?.[metric]??null}}):[];
 return <section className="measurement-hub"><header className="measurement-header"><div><span className="workspace-eyebrow">구글 검색 실적</span><h2>검색에서 만나는 오스무.</h2><p>어떤 검색어와 페이지가 노출되고 클릭되는지 확인하세요.</p></div><button className="admin-btn" disabled={readonly||busy} onClick={()=>void refresh()}><RefreshCw size={15} className={busy?'spin':''}/>{busy?'조회 중':'GSC 갱신'}</button></header>
 {!readonly&&report&&report.sites?.length>0&&<label className="dashboard-period">검색 속성 <select aria-label="검색 속성" value={site} onChange={e=>setSite(e.target.value)}><option value="">자동 · {site? '실적 있는 속성':siteLabel(report.site)}</option>{report.sites.map(url=><option key={url} value={url}>{siteLabel(url)}</option>)}</select></label>}
 <ReportExport disabled={readonly||!data||busy} report={()=>({title:'GSC 검색_'+dimensions.find(x=>x[0]===dimension)?.[1],source:'Google Search Console · '+data!.site,period:data!.start+' ~ '+data!.end+' (미국 태평양 시간)',collectedAt:data!.collected_at,filters:['상세 분류: '+dimensions.find(x=>x[0]===dimension)?.[1],'추이: '+(metric==='clicks'?'클릭':'노출')],notes:['확정 웹 검색 데이터 · 상세 항목은 클릭 기준 상위 500개입니다.','익명화 및 API 제한으로 상세 행의 합계가 전체 합계와 다를 수 있습니다. CTR은 클릭÷노출입니다.'],chart:{title:metric==='clicks'?'검색 클릭':'검색 노출',labels:trend.map(r=>r.date),values:trend.map(r=>r.value),unit:'회'},tables:[{name:'검색 요약',headers:['클릭','노출','CTR(0~1)','평균 순위'],rows:[[searchCount(data,'clicks'),searchCount(data,'impressions'),data?.totals?.impressions?data.totals.ctr:null,data?.totals?.impressions?data.totals.position:null]]},{name:'일별 검색',headers:['날짜','클릭','노출','CTR(0~1)','평균 순위'],rows:data!.daily.map(r=>[r.keys?.join(' / '),r.clicks,r.impressions,r.ctr,r.position])},{name:dimensions.find(x=>x[0]===dimension)![1],headers:[dimensions.find(x=>x[0]===dimension)![1],'클릭','노출','CTR(0~1)','평균 순위'],rows:data![dimension].map(r=>[r.keys?.join(' / '),r.clicks,r.impressions,r.ctr,r.position])}]})}/>
 {error&&<div className="admin-notice error" role="alert">{error}{data&&' 마지막 성공한 보고서를 표시합니다.'}</div>}
 {!data&&!error&&<div className="measurement-panel"><Search size={24}/><h3>{busy?'Google 검색 데이터를 불러옵니다.':'검색 통계 연결 대기'}</h3><p>OSMU 속성의 조회 권한과 Search Console API 연결이 완료되면 실제 통계가 표시됩니다. 미조회 수치는 0으로 처리하지 않습니다.</p></div>}
 <div className="measurement-kpis">{[['검색 클릭',number(searchCount(data,'clicks')),'회'],['검색 노출',number(searchCount(data,'impressions')),'회'],['클릭률',data?.totals?.impressions?number(data.totals.ctr*100,2):'—','%'],['평균 게재순위',data?.totals?.impressions?number(data.totals.position,1):'—','위']].map(([label,value,unit])=><article key={label}><span>{label}</span><strong>{value}<small>{unit}</small></strong></article>)}</div>
 {data?.totals===null&&<p className="measurement-note" role="status">조회 완료 · 이 속성과 기간에 Google이 보고한 확정 클릭·노출이 없습니다.</p>}
 {data&&<><p className="measurement-note">{data.start} — {data.end} · GSC 기준 미국 태평양 시간 · 웹 검색 · 확정 데이터만 표시 · 최신 데이터 {data.latestDataDate||'없음'}</p><div className="measurement-panel"><div className="measurement-toolbar"><h3>검색 성과 추이</h3><div className="workspace-toggle"><button aria-pressed={metric==='clicks'} onClick={()=>setMetric('clicks')}>클릭</button><button aria-pressed={metric==='impressions'} onClick={()=>setMetric('impressions')}>노출</button></div></div>{data.daily.length>0?<Trend key={data.site+data.start+data.end} title={metric==='clicks'?'검색 클릭':'검색 노출'} data={trend}/>:<p className="measurement-empty">Google이 이 기간에 반환한 일별 확정 데이터가 없습니다.</p>}<p className="measurement-note">값이 없는 날짜는 미보고 상태입니다. 확정 데이터의 최신 날짜를 확인하세요. 검색 클릭은 GA4 방문 세션과 집계 기준이 다릅니다.</p></div>
 <div className="measurement-panel"><div className="gsc-dimensions" aria-label="검색 데이터 분류">{dimensions.map(([id,label])=><button key={id} aria-pressed={dimension===id} onClick={()=>setDimension(id)}>{label}</button>)}</div><div className="measurement-scroll"><table><thead><tr><th>{dimensions.find(x=>x[0]===dimension)?.[1]}</th><th>클릭</th><th>노출</th><th>CTR</th><th>평균 순위</th></tr></thead><tbody>{data[dimension].map((r,i)=><tr key={(r.keys||[]).join('/')+i}><td>{(r.keys||[]).join(' / ')}</td><td>{number(r.clicks)}</td><td>{number(r.impressions)}</td><td>{number(r.ctr*100,2)}%</td><td>{number(r.position,1)}</td></tr>)}</tbody></table></div>{!data[dimension].length&&<p className="measurement-empty">해당 기간에 반환된 항목이 없습니다.</p>}<p className="measurement-note">클릭 기준 상위 500개 항목입니다. 익명화된 검색어와 API 제한으로 상세 행의 합계가 전체 합계와 다를 수 있습니다.</p></div><p className="measurement-note">마지막 조회 {new Date(data.collected_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})} · 속성 {data.site}</p></>}
 {data?.site==='https://osmu-studio.com/'&&<p className="measurement-note">이전 주소의 검색 실적입니다. 현재 www 주소는 별도 속성으로 집계됩니다.</p>}
 <footer className="measurement-links"><a href={'https://search.google.com/search-console/performance/search-analytics?resource_id='+encodeURIComponent(data?.site||'sc-domain:osmu-studio.com')} target="_blank" rel="noreferrer">Search Console 원본 보고서 <ArrowUpRight size={14}/></a></footer></section>
}
