'use client';
import {ReportExport} from './admin-export';
import {analyticsExport,rawTable,type ExportReport} from '@/lib/report-export';
import {useEffect,useState,useRef} from 'react';
import {ArrowUpRight,Users,MousePointer2,Newspaper,MessageSquare,CalendarDays,RefreshCw,Download,Plus,Activity,Link2,Target,Radio,CheckCircle2,Plug,ChevronRight} from 'lucide-react';
import {AdminUtm} from './admin-utm';
import type {CampaignLink} from '@/lib/utm-builder';
import {MiniBars,VisualMetrics} from './admin-visual-metrics';
import {AdminVisualOverview} from './admin-visual-overview';
import {AdminAITraffic} from './admin-ai-traffic';
import {AdminAnalytics} from './admin-analytics';
import {AdminChannelSummary} from './admin-channel-summary';
import {AdminSearchConsole} from './admin-search-console';
import {AdminAds} from './admin-ads';
import {AdminMarketing} from './admin-marketing';
import {OperationalSummary} from './admin-operational-summary';
import {cmsClient} from '@/lib/cms-client';
import {loadLeads,loadInquiryCount} from '@/lib/crm-client';
import {Lead,Report,period,kstDay,pipeline,dueLeads,amount,reportValue} from '@/lib/crm';
import type {DraftPost,PublishedPost,TrackingConfig} from '@/lib/cms-types';
type Props={readonly:boolean;posts:DraftPost[];published:PublishedPost[];release:{builtAt:string;posts:{id:string;updatedAt:string}[]}|null;tracking:TrackingConfig;utmCount:number;utmLinks:CampaignLink[];onNavigate:(view:'crm'|'posts'|'utm'|'integrations'|'tasks'|'performance'|'calendar'|'operations',id?:string)=>void;onNewPost:()=>void;onRefresh:()=>Promise<void>;onDeploy:()=>void};
const naverPrimaryReport='https://searchadvisor.naver.com/console/site/summary?site=https%3A%2F%2Fwww.osmu-studio.com';
const naverPreviousReport='https://searchadvisor.naver.com/console/site/summary?site=https%3A%2F%2Fosmu-studio.com';

function naverOrganicSessions(report:Report|undefined,kind:'quality'|'quality_leads') {
 const rows=report?.breakdowns??[];
 if(!rows.some(row=>row.kind==='journey_status'&&row.name===kind&&row.events===1))return null;
 return rows.reduce((total,row)=>row.kind===kind&&/^(?:naver|(?:[a-z0-9-]+\.)*naver\.com)\s*\/\s*organic$/i.test(row.name.trim())?total+(row.sessions??0):total,0);
}

function AdminNaverSearch({days,readonly,initial}:{days:number;readonly:boolean;initial:Report|undefined}) {
 const [report,setReport]=useState<Report>(),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const request=useRef(0);
 async function refresh(){
  if(readonly)return;
  const id=++request.current;
  setBusy(true);setError('');
  try{
   const {data,error}=await cmsClient().functions.invoke('analytics-report',{body:{days}});
   if(error){let message='GA4에서 네이버 유입을 조회하지 못했습니다.';try{message=(await error.context.json()).error||message}catch{}throw Error(message)}
   if(!data?.report)throw Error('GA4 보고서 응답이 없습니다.');
   if(id===request.current)setReport(data.report);
  }catch(e){if(id===request.current)setError(e instanceof Error?e.message:'GA4 조회에 실패했습니다.')}
  finally{if(id===request.current)setBusy(false)}
 }
 useEffect(()=>{void refresh();return()=>{request.current++}},[days,readonly]);
 const active=readonly?undefined:report??initial;
 const sessions=naverOrganicSessions(active,'quality'),leadSessions=naverOrganicSessions(active,'quality_leads');
 return <section className="measurement-hub" aria-label="네이버 검색 유입">
  <header className="measurement-header"><div><span className="workspace-eyebrow">네이버 자연검색 · GA4</span><h2>네이버에서 방문한 고객</h2><p>네이버 검색을 통해 홈페이지에 들어온 방문과 문의를 확인하세요.</p></div><button className="admin-btn" disabled={readonly||busy} onClick={()=>void refresh()}><RefreshCw size={16}/>{busy?'조회 중':'네이버 유입 갱신'}</button></header>
  {error&&<p className="admin-notice error" role="alert">{error}{active?' 마지막으로 조회한 보고서를 표시합니다.':''}</p>}
  <div className="measurement-kpis">{([['네이버 자연검색 방문',sessions],['상담 접수가 발생한 방문',leadSessions]] as const).map(([label,value])=><article key={label}><span>{label}</span><strong>{typeof value==='number'?amount(value):'—'}<small>회</small></strong></article>)}</div>
  <p className="measurement-note">{readonly?'로그인 후 조회할 수 있습니다.':active?active.period_start+' — '+active.period_end+' · 한국 시간 · 마지막 조회 '+new Date(active.collected_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}):busy?'GA4 데이터를 불러오는 중입니다.':'아직 조회된 GA4 보고서가 없습니다.'}</p>
  <p className="measurement-note">GA4에서 네이버 자연검색으로 분류된 방문만 집계합니다. 상담 접수가 발생한 방문은 접수 이벤트가 한 번 이상 발생한 세션입니다. 검색결과의 노출·클릭·클릭률 및 색인 현황은 아래 서치어드바이저 원본에서 확인해 주세요.</p>
  <footer className="measurement-links"><a href={naverPrimaryReport} target="_blank" rel="noreferrer">서치어드바이저 원본 열기 <ArrowUpRight size={14}/></a><a href={naverPreviousReport} target="_blank" rel="noreferrer">기존 주소 리포트 <ArrowUpRight size={14}/></a></footer>
 </section>;
}

export function AdminDashboard({readonly,posts,published,release,tracking,utmCount,utmLinks,onNavigate,onNewPost,onRefresh,onDeploy}:Props){
 const [days,setDays]=useState(30),[leads,setLeads]=useState<Lead[]>([]),[reports,setReports]=useState<Report[]>([]),[inquiryCount,setInquiryCount]=useState<number|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[loaded,setLoaded]=useState(false),[chart,setChart]=useState<'ga4'|'crm'>('ga4');
 const [aiDays,setAiDays]=useState(0);
 const [section,selectSection]=useState(()=>typeof window!=='undefined'&&window.location.hash==='#reports/ai'?'ai':'overview'),[refreshVersion,setRefreshVersion]=useState(0);
 useEffect(()=>{const nav=document.querySelector('.dashboard-report-tabs');if(nav&&nav.getBoundingClientRect().top<0)nav.scrollIntoView({block:'start',behavior:'instant'})},[section]);
 function setSection(next:string){
   selectSection(next);
   if(window.location.hash==='#reports/ai'||next==='ai')window.history.replaceState(window.history.state,'',next==='ai'?'#reports/ai':'#reports');
 }
 useEffect(()=>{
   function sync(){if(location.hash==='#reports/ai')selectSection('ai');else if(location.hash==='#reports')selectSection(x=>x==='ai'?'overview':x)}
   window.addEventListener('hashchange',sync);
   return ()=>window.removeEventListener('hashchange',sync);
 },[]);
 const dashboardTabs=[['overview','성과 요약'],['ai','AI 유입 · 문의'],['ga4','GA4 · 방문 분석'],['visitors','방문자 · 행동'],['gsc','GSC · 검색'],['naver','네이버 · 검색'],['meta','메타 · 광고/픽셀'],['campaigns','플랫폼 유입'],['utm','UTM 링크 설정'],['crm','고객 · 운영'],['tags','GTM · 태그 상태']];
 const range=period(days);
 const aiRange=aiDays===0?{start:'2020-01-01',end:range.end}:period(aiDays);
 const loadRequest=useRef(0);
 async function load(){if(readonly)return;const request=++loadRequest.current;setBusy(true);setLoaded(false);setError('');try{
 const [l,r]=await Promise.all([loadLeads(true),cmsClient().from('cms_report_snapshots').select('*').eq('period_end',range.end)]);
 if(r.error)throw Error(r.error.message);const count=await loadInquiryCount(range.start,range.end,l);
 if(request!==loadRequest.current)return;setLeads(l);setReports(r.data||[]);setInquiryCount(count);setLoaded(true);
 }catch(e){if(request===loadRequest.current){setLoaded(false);setError(e instanceof Error?e.message:'데이터를 불러오지 못했습니다.')}}finally{if(request===loadRequest.current)setBusy(false)}}
 useEffect(()=>{setReports([]);void load();return()=>{loadRequest.current++}},[days,readonly]);

 const active=leads.filter(l=>!l.archived_at&&!l.is_test),stages=pipeline(active),due=dueLeads(active),ga=reports.find(r=>r.source==='ga4'&&r.period_start===range.start&&r.period_end===range.end),pixel=reports.filter(r=>r.source==='meta_pixel'&&r.period_end===range.end).sort((a,b)=>b.collected_at.localeCompare(a.collected_at))[0],capi=reports.find(r=>r.source==='capi'&&r.period_start===range.start&&r.period_end===range.end);
 const live=release?published.filter(p=>release.posts.some(r=>r.id===p.id&&r.updatedAt===p.updated_at)):null;
 const inRange=(date:string)=>{const day=kstDay(new Date(date));return day>=range.start&&day<=range.end};
 const newLeads=leads.filter(l=>!l.is_test&&inRange(l.created_at)),opportunities=active.filter(l=>['신규 문의','상담 중','제안·견적'].includes(l.stage)),forecast=opportunities.reduce((n,l)=>n+Number(l.expected_value),0);
 const display=(n:number|null)=>n===null?'—':amount(n);
 const metrics=[{label:'방문자',value:reportValue(ga,'totalUsers'),unit:'명',icon:Users,note:ga?(ga.totals.generalReportAvailable===0?'GA4 일반 보고서 기록 없음':'GA4 · 선택 기간 전체 사용자'):'GA4 보고서 연결 대기',tone:'lavender'},{label:'방문 세션',value:reportValue(ga,'sessions'),unit:'회',icon:MousePointer2,note:ga?'GA4 · 선택 기간':'GA4 보고서 연결 대기',tone:''},{label:'신규 문의',value:loaded?inquiryCount:null,unit:'건',icon:MessageSquare,note:'홈페이지 접수 · 선택 기간 · 테스트 제외',tone:'lime'},{label:'공개 인사이트',value:readonly?null:live?.length??null,unit:'편',icon:Newspaper,note:'운영 사이트 반영 완료 · 전체',tone:''}];
 const series=chart==='ga4'?(ga?.series||[]).map(x=>({date:x.date,value:x.sessions??null})):Array.from({length:days},(_,i)=>{const date=new Date(range.start+'T00:00:00Z');date.setUTCDate(date.getUTCDate()+i);const day=date.toISOString().slice(0,10);return {date:day,value:loaded?leads.filter(l=>!l.is_test&&kstDay(new Date(l.created_at))===day).length:null}});
 const max=Math.max(1,...series.map(d=>d.value||0));
 const rows=stages.filter(s=>s.count>0),colors=['#a9a0ea','#c4ef65','#7bcbb6','#a9c8e7','#e6bf8b','#6fa58e','#b7a3c5','#c0c2c7'];
 let cursor=0;const donut=rows.length?'conic-gradient('+rows.map(r=>{const begin=cursor;cursor+=r.count/active.length*100;return colors[stages.findIndex(s=>s.stage===r.stage)]+' '+begin+'% '+cursor+'%'}).join(',')+')':'conic-gradient(#ececf1 0% 100%)';
 function overviewExport():ExportReport{const base=ga?analyticsExport(ga,'성과 요약',['channel','device','page','event','report_quality']):{title:'성과 요약',source:'GA4 · CRM · CMS',period:range.start+' ~ '+range.end,tables:[]};return {...base,source:'GA4 · CRM · CMS',tables:[{name:'대시보드 요약',headers:['지표','값','단위','집계 기준'],rows:metrics.map(m=>[m.label,m.value,m.unit,m.note])},...base.tables]}}
 function crmExport():ExportReport{return {title:'고객 운영 요약',source:'관리자 CRM · CMS',period:range.start+' ~ '+range.end,notes:['현재 파이프라인은 전체 기간 활성 고객·테스트 제외입니다. 신규 고객은 선택 기간·테스트 제외입니다.','개인 연락처·문의 본문은 포함하지 않습니다. 미수금·할 일 상세는 포함하지 않은 고객·콘텐츠 요약입니다.'],tables:[{name:'운영 요약',headers:['지표','값','집계 기준'],rows:[['활성 고객',active.length,'현재 전체'],['신규 등록',newLeads.length,'선택 기간'],['연락 예정',due.length,'오늘까지 연락 예정'],['예상 계약금액',forecast,'계약 전 활성 기회'],['공개 인사이트',live?.length??null,'실제 반영 전체']]},{name:'단계별 고객',headers:['단계','고객 수','예상 금액(원)'],rows:stages.map(s=>[s.stage,s.count,s.value])}]}}

 return <div className="ops-dashboard"><div className="workspace-page-title"><div><span className="workspace-eyebrow">OSMU STUDIO</span><h1>마케팅 대시보드</h1><p>유입 · 광고 · 페이지 참여 · 문의 · 계약을 연결해 확인하세요.</p></div><div className="dashboard-actions"><label className="dashboard-period"><CalendarDays size={16}/>{section==='ai'?<select aria-label="AI 유입 조회 기간" value={aiDays} onChange={e=>setAiDays(Number(e.target.value))}><option value={0}>전체 누적</option>{[7,28,30,90].map(d=><option key={d} value={d}>최근 {d}일</option>)}</select>:<select aria-label="대시보드 조회 기간" value={days} onChange={e=>setDays(Number(e.target.value))}><option value={7}>최근 7일</option><option value={30}>최근 30일</option><option value={90}>최근 90일</option></select>}</label>{section==='overview'&&<ReportExport disabled={readonly||!loaded} report={overviewExport}/>} {section==='crm'&&<ReportExport disabled={readonly||!loaded} report={crmExport}/>} <button className="admin-btn icon" aria-label="대시보드 새로고침" disabled={readonly||busy} onClick={()=>{setRefreshVersion(v=>v+1);void Promise.all([load(),onRefresh()]).catch(e=>setError(e instanceof Error?e.message:'새로고침하지 못했습니다.'))}}><RefreshCw size={17} className={busy?'spin':''}/></button></div></div>
 <div className="dashboard-quick-actions"><button className="admin-btn" onClick={()=>setSection('utm')}><Link2 size={16}/>UTM 링크 만들기</button><span>GA4 · GSC · 메타 · CRM / 실제 조회 데이터</span></div><div className="dashboard-context"><span>{section==='ai'?aiRange.start+' — '+aiRange.end+' · 한국 시간':section==='gsc'?'최근 '+days+'일 · GSC 미국 태평양 시간 · 확정 데이터':range.start.replaceAll('-','.')+' — '+range.end.replaceAll('-','.')+' · 한국 시간'}</span><span><i/>{busy?'조회 중':error?'확인 필요':'관리자 데이터 기준'}</span></div>{error&&<div className="admin-notice error" role="alert">{error}</div>}
 <nav className="dashboard-report-tabs" role="tablist" aria-label="마케팅 데이터 분류">{dashboardTabs.map(([id,label],i)=><button key={id} id={'report-tab-'+id} role="tab" aria-selected={section===id} aria-controls="dashboard-report-panel" tabIndex={section===id?0:-1} onClick={()=>{setSection(id);const nav=document.querySelector('.dashboard-report-tabs');if(nav&&nav.getBoundingClientRect().top<0)nav.scrollIntoView({block:'start',behavior:'instant'})}} onKeyDown={e=>{let next=i;if(e.key==='ArrowRight')next=(i+1)%dashboardTabs.length;else if(e.key==='ArrowLeft')next=(i+dashboardTabs.length-1)%dashboardTabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=dashboardTabs.length-1;else return;e.preventDefault();setSection(dashboardTabs[next][0]);document.getElementById('report-tab-'+dashboardTabs[next][0])?.focus()}}>{label}</button>)}</nav>
 <div id="dashboard-report-panel" role="tabpanel" aria-labelledby={'report-tab-'+section} tabIndex={0}>
 {section==='ai'&&<AdminAITraffic key={aiDays+':'+refreshVersion+':'+String(readonly)} days={aiDays} readonly={readonly}/>}
 {section==='overview'&&<>
 <div className="ops-kpis">{metrics.map(m=><article className={'ops-kpi '+m.tone} key={m.label}><div><span><m.icon size={17}/>{m.label}</span><ArrowUpRight size={16}/></div><strong>{display(m.value)}<small>{m.unit}</small></strong>{(m.label==='방문자'||m.label==='방문 세션')&&<MiniBars values={(ga?.series||[]).slice(-14).map(r=>m.label==='방문자'?r.users??null:r.sessions??null)} label={'최근 보고일 '+m.label+' 추이'}/>}<footer><span className="metric-dot"/>{m.note}</footer></article>)}</div>
 <AdminChannelSummary key={refreshVersion} days={days} readonly={readonly} onOpen={setSection}/>
 <VisualMetrics ga={ga} start={range.start} end={range.end}/><AdminVisualOverview ga={ga} start={range.start} end={range.end} onOpen={setSection}/><details className="visual-detail"><summary>유입 품질 · 참여 시간 · 계약 성과 상세 분석</summary><AdminMarketing ga={ga} leads={leads} loaded={loaded} start={range.start} end={range.end} onCRM={()=>onNavigate('performance')}/></details></>}
 {['ga4','visitors','meta','campaigns','tags'].includes(section)&&<AdminAnalytics utmLinks={utmLinks} onUtm={()=>setSection('utm')} key={section+refreshVersion} section={section as 'ga4'|'visitors'|'meta'|'campaigns'|'tags'} ga={ga} initialMeta={pixel} tracking={tracking} days={days} readonly={readonly} onRefresh={load}/>}
 {section==='utm'&&<AdminUtm links={utmLinks} readonly={readonly} onRefresh={onRefresh} embedded/>}
 {section==='gsc'&&<AdminSearchConsole key={refreshVersion} readonly={readonly} days={days}/>}
 {section==='naver'&&<AdminNaverSearch key={days} days={days} readonly={readonly} initial={ga}/>}
 {section==='meta'&&<AdminAds key={refreshVersion} readonly={readonly} days={days}/>}
 {section==='crm'&&<OperationalSummary readonly={readonly} onNavigate={onNavigate}/>}
 {section==='crm'&&<div className="ops-main-grid"><section className="ops-card traffic-card"><div className="ops-card-heading"><div><h2>유입과 문의 추이</h2><p>{chart==='ga4'?'방문 세션 · GA4':'CRM 등록 건수 · 보관 고객 포함'}</p></div><div className="workspace-toggle"><button aria-pressed={chart==='ga4'} onClick={()=>setChart('ga4')}>방문</button><button aria-pressed={chart==='crm'} onClick={()=>setChart('crm')}>고객</button></div></div>{(chart==='ga4'&&(!ga||ga.totals.generalReportAvailable===0))||!loaded?<div className="analytics-awaiting"><div className="analytics-grid"/><div><span className="empty-icon"><Activity size={24}/></span><h3>{readonly?'로그인 후 데이터를 확인하세요.':'방문 흐름이 여기에 연결됩니다.'}</h3><p>처리된 GA4 보고서가 있어야 날짜별 세션과 유입 채널을 표시합니다. 실시간 수신과 일반 보고서는 처리 시점이 다릅니다.</p><button className="admin-text-button" onClick={()=>onNavigate('integrations')}>연결 설정 보기 <ArrowUpRight size={14}/></button></div></div>:<div className="ops-chart" role="img" aria-label={series.map(d=>d.date+': '+(d.value??'미확인')).join(', ')}><div className="chart-y"><span>{max}</span><span>{Math.round(max/2)}</span><span>0</span></div><div className="chart-bars">{series.map((d,i)=><div key={d.date} title={d.date+' · '+(d.value??'미확인')+'건'}><span style={{height:d.value===null?'0%':Math.max(d.value>0?2:0,d.value/max*100)+'%'}}/><small>{i===0||i===series.length-1||i%Math.ceil(series.length/5)===0?d.date.slice(5).replace('-','/'):''}</small></div>)}</div></div>}<footer className="traffic-footer"><span>기간 내 CRM 등록 <strong>{loaded?newLeads.length:'—'}건</strong></span><span>GA4 최근 수집 <strong>{ga?new Date(ga.collected_at).toLocaleString('ko-KR'):'연결 대기'}</strong></span></footer></section>
 <section className="ops-card pipeline-card"><div className="ops-card-heading"><div><h2>고객 파이프라인</h2><p>현재 활성 고객 · 전체 기간</p></div><button aria-label="CRM 열기" onClick={()=>onNavigate('crm')}><ArrowUpRight size={18}/></button></div><div className="pipeline-donut" style={{background:donut}}><div><strong>{loaded?active.length:'—'}</strong><span>관리 중인 고객</span></div></div><div className="pipeline-legend">{stages.map((s,i)=><div key={s.stage}><span><i style={{background:colors[i]}}/>{s.stage}</span><strong>{loaded?s.count:'—'}</strong></div>)}</div><button className="pipeline-link" onClick={()=>onNavigate('crm')}>고객 관리하기 <ChevronRight size={16}/></button></section></div>
 }
 {section==='crm'&&<div className="ops-secondary-grid"><section className="ops-card"><div className="ops-card-heading"><div><h2>측정 연결</h2><p>연결 상태와 수집된 수치를 구분합니다.</p></div><button onClick={()=>onNavigate('integrations')} className="admin-text-button">설정 <ArrowUpRight size={14}/></button></div><div className="measurement-list">{[{name:'Google Analytics 4',label:'방문자 / 세션',value:ga?display(reportValue(ga,'totalUsers'))+' / '+display(reportValue(ga,'sessions')):'연결 대기',icon:Activity,configured:!!tracking.ga4MeasurementId},{name:'Google Tag Manager',label:'태그 배포 관리',value:tracking.gtmContainerId?'동의 후 실행 · '+tracking.gtmContainerId:'연결 대기',icon:Plug,configured:!!tracking.gtmContainerId},{name:'Meta Pixel',label:pixel?'브라우저 이벤트 · '+pixel.period_start+' — '+pixel.period_end:'브라우저 이벤트',value:pixel?display(reportValue(pixel,'events'))+'건':tracking.metaPixelId?'현재 기간 집계 미조회':'연결 대기',icon:Target,configured:!!tracking.metaPixelId},{name:'Conversions API',label:'서버 수락 / 실패 이벤트 · 현재 보류',value:capi?display(reportValue(capi,'accepted'))+' / '+display(reportValue(capi,'failed')):'연결 대기',icon:Radio,configured:!!tracking.capiEndpoint}].map(x=><button key={x.name} className="measurement-row" onClick={()=>onNavigate('integrations')}><span className="measurement-icon"><x.icon size={17}/></span><span><strong>{x.name}</strong><small>{x.label}</small></span><em>{x.value}</em><ChevronRight size={14}/></button>)}</div><div className="utm-mini"><Link2 size={17}/><span><strong>{utmCount}개 UTM 링크</strong><small>생성한 링크 수 · 캠페인 성과는 GA4에서 확인</small></span><button aria-label="UTM 관리" onClick={()=>onNavigate('utm')}><ArrowUpRight size={17}/></button></div></section>
 <section className="ops-card followup-card"><div className="ops-card-heading"><div><h2>놓치지 않을 다음 연락</h2><p>오늘까지 연락 예정인 활성 고객</p></div><span className="count-pill">{loaded?due.length:'—'}</span></div>{due.length?due.slice(0,5).map(l=><button className="followup-row" key={l.id} onClick={()=>onNavigate('crm',l.id)}><span className="contact-initial">{(l.company||l.name).slice(0,1)}</span><span><strong>{l.company||l.name}</strong><small>{l.owner||'담당자 미지정'} · {l.stage}</small></span><time>{l.next_contact?.slice(5).replace('-','/')}</time></button>):<div className="followup-empty"><CalendarDays size={28}/><h3>{loaded?'예정된 연락이 없습니다.':'고객 데이터를 확인하세요.'}</h3><p>고객별 다음 연락일을 지정하면<br/>이곳에서 일정이 모입니다.</p><button className="admin-btn" onClick={()=>onNavigate('crm')}>CRM 열기 <ArrowUpRight size={14}/></button></div>}<div className="forecast-box"><span>계약 전 기회 예상 금액</span><strong>₩ {loaded?amount(forecast):'—'}</strong><small>신규 문의 · 상담 중 · 제안·견적 합계</small></div></section>
 <section className="ops-card publishing-card"><div className="ops-card-heading"><div><h2>콘텐츠 발행</h2><p>초안과 실제 공개 상태</p></div><button aria-label="새 인사이트 작성" className="new-post-icon" onClick={onNewPost}><Plus size={18}/></button></div><div className="publishing-stats"><div><strong>{live?.length??'—'}</strong><span>게시 중</span></div><div><strong>{posts.filter(p=>!p.deleted_at&&!published.some(x=>x.id===p.id)).length}</strong><span>초안</span></div><div><strong>{live?published.length-live.length:'—'}</strong><span>반영 대기</span></div></div><div className="recent-posts">{published.slice(0,3).map(p=><button key={p.id} onClick={()=>onNavigate('posts')}><span className="post-icon"><Newspaper size={17}/></span><span><strong>{p.document.title}</strong><small>{p.document.category} · {new Date(p.updated_at).toLocaleDateString('ko-KR')}</small></span></button>)}</div><button className="admin-btn full" onClick={()=>onNavigate('posts')}>인사이트 관리 <ArrowUpRight size={15}/></button><button className="admin-text-button" disabled={readonly||busy} onClick={onDeploy}>사이트 반영 · 다시 시도 <RefreshCw size={13}/></button><small className="publish-date">최근 사이트 반영 {release?new Date(release.builtAt).toLocaleString('ko-KR'):'확인 필요'}</small></section></div>
 }
 </div><div className="dashboard-bottom"><span><CheckCircle2 size={14}/>문의·CRM·콘텐츠는 실제 저장 데이터입니다.</span><span>방문 통계는 제공자 수집·처리 후 갱신됩니다. CAPI는 보류 중입니다.</span></div></div>
}
