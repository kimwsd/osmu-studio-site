'use client';
import {useRef,useState} from 'react';
import {channels,weeks,reports} from './sample-reports';
import {ReportFigure,Cover} from './report-figures';
import c from './report-figures.module.css';
import s from './output-guide.module.css';

function Dashboard(){
 const [period,setPeriod]=useState(1);
 const [channel,setChannel]=useState(-1);
 const [measure,setMeasure]=useState(1);
 const rows=weeks.map(week=>week.reduce(([v,n],[x,y],i)=>channel===-1||channel===i?[v+x,n+y]:[v,n],[0,0]));
 const part=rows.slice(period*4,period*4+4);
 const [visits,count]=part.reduce(([v,n],[x,y])=>[v+x,n+y],[0,0]);
 const peak=Math.max(...rows.map(r=>r[measure]));
 return <div data-demo>
  <div className={s.filters}>
   <label>기간<select value={period} onChange={e=>setPeriod(+e.target.value)}><option value={0}>직전 4주</option><option value={1}>최근 4주</option></select></label>
   <label>유입 경로<select value={channel} onChange={e=>setChannel(+e.target.value)}><option value={-1}>전체 채널</option>{channels.map((c,i)=><option key={c} value={i}>{c}</option>)}</select></label>
  </div>
  <div className={s.metrics} aria-live="polite">{['방문','문의 접수','접수율'].map((t,i)=><div key={t}>{t}<strong>{[visits.toLocaleString('ko-KR'),count,(100*count/visits).toFixed(2)+'%'][i]}</strong></div>)}</div>
  <div className={s.toggle}>{['주별 방문','주별 접수'].map((v,i)=><button key={v} aria-pressed={i===measure} onClick={()=>setMeasure(i)}>{v}</button>)}</div>
  <div className={s.chart}>{part.map((row,i)=><div key={i}><span>{4*period+i+1}주</span><div><i style={{width:row[measure]/peak*100+'%'}}/></div><b>{row[measure]}{measure?'건':'회'}</b></div>)}</div>
  <p>접수율은 중복을 제외한 접수 건수 ÷ 방문 세션 수 × 100입니다. 막대 길이는 선택한 경로의 8주 중 최댓값을 기준으로 합니다.</p>
 </div>
}
export function SampleViewer({home=false}:{home?:boolean}){
 const modal=useRef<HTMLDialogElement>(null);
 const [index,choose]=useState(0);
 const [page,setPage]=useState(0);
 const [opened,setOpened]=useState(false);
 function go(n:number){setPage(n);if(modal.current)modal.current.scrollTop=0}
 const report=reports[index];
 const item=report?.pages[page];
 function show(n:number){setOpened(true);choose(n);go(0);modal.current?.showModal();if(modal.current)modal.current.scrollTop=0}
 return <div className={s.viewer} data-samples>
  {home?<div className={c.showcase} data-home-preview>
   <div className={c.caption}>결과물 미리보기 <span>가상 제조업체 예시 · 실제 고객 성과가 아닙니다.</span></div>
   <div className={c.cards}>{[0,5].map(n=><div className={c.card} key={n}>
    <Cover dashboard={n===5}/>
    <button type="button" aria-haspopup="dialog" onClick={()=>show(n)}>{n===5?'기간·채널별로 살펴보기':'42쪽 보고서 미리보기'}　↗</button>
   </div>)}</div>
  </div>:<div className={s.launch}>
   <button onClick={()=>show(0)} aria-haspopup="dialog">샘플 보고서 5종 보기</button>
   <button onClick={()=>show(5)} aria-haspopup="dialog">성과 대시보드 체험</button>
  </div>}
  <dialog onClose={()=>setOpened(false)} className={s.modal} ref={modal} aria-label="결과물 미리보기">
   <header><strong>OSMU STUDIO</strong><button onClick={()=>modal.current?.close()}>닫기 ×</button></header>
   {(!home||opened)&&<div className={s.body}>
    <small>가상 제조업체 · 예시 데이터</small>
    <p>실제 고객의 성과나 실시간 수치가 아닙니다.</p>
    <select aria-label="미리 볼 결과물" value={index} onChange={e=>{choose(+e.target.value);go(0)}}>
     {reports.map((r,i)=><option key={r.name} value={i}>{r.name} ({r.pages.length}쪽)</option>)}
     <option value={5}>성과 대시보드</option>
    </select>
    {report?<><div className={s.paper} aria-live="polite" data-report>
     <small>{String(page+1).padStart(2,'0')}　/　{item[0]}</small>
     <h3>{item[1]}</h3>
     <ReportFigure index={index} page={page}/>
     <strong>{report.labels[0]}</strong><p>{item[2]}</p>
     <strong>{report.labels[1]}</strong><p>{item[3]}</p>
    </div>
    <div className={s.pager}>
     <button disabled={!page} onClick={()=>go(page-1)}>이전</button>
     <select aria-label="보고서 페이지" value={page} onChange={e=>go(+e.target.value)}>{report.pages.map(([title],i)=><option key={title} value={i}>{i+1} / {report.pages.length} · {title}</option>)}</select>
     <button disabled={page===report.pages.length-1} onClick={()=>go(page+1)}>다음</button>
    </div></>:<Dashboard/>}
   </div>}
  </dialog>
 </div>
}
