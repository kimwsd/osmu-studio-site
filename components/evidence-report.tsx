'use client';

import {useState, useMemo, type ReactNode} from 'react';
import {records, summarize, searchProfiles, type Profile} from '@/lib/report-data';
import s from './evidence-report.module.css';

const n=(x:number,d=0)=>x.toLocaleString('ko-KR',{maximumFractionDigits:d});
const delta=(a:number,b:number)=>a?(b-a)/a*100:null;
const signed=(x:number|null)=>x===null?'—':(x>0?'+':'')+n(x,1)+'%';

function Card({id,title,note,children,foot}:{id:string;title:string;note:string;children:ReactNode;foot:ReactNode}) {
  return <div className={s.card}>
    <div className={s.title}><span>{id}</span>{title}</div>
    <div className={s.note}>{note}</div>
    <div className={s.plot}>{children}</div>
    <div className={s.foot}>{foot}</div>
  </div>;
}

export function EvidenceReport({profile,service,fold=false}:{profile?:Profile;service?:string;fold?:boolean}) {
  const p=service?searchProfiles[service]:profile;
  const [open,setOpen]=useState(!fold);
  return <div className={s.report} data-report="">
    {fold&&<button type="button" aria-expanded={open} className={s.toggle} onClick={()=>setOpen(!open)}>
      {p?.kpi??'광고 매출'} · 52주 분석 예시 {open?'접기 −':'펼치기 ＋'}</button>}
    {open&&<Charts p={p}/>}
  </div>;
}

function Charts({p}:{p?:Profile}) {
  const rows=useMemo(()=>records(p),[p]);
  const [filter,setFilter]=useState('');
  const [page,setPage]=useState(0);
  const [week,setWeek]=useState(52);
  const groups=rows.slice(0,3).map(r=>r.group);
  const recent=rows.slice(-36);
  const before=summarize(recent.slice(0,12)),after=summarize(recent.slice(-12));
  const metric=p?'rate':'roas';
  const label=p?'충족률':'ROAS';
  const weekly=Array.from({length:52},(_,i)=>summarize(rows.slice(i*3,i*3+3)));
  const values=weekly.map(x=>p?x.hits:x.revenue/10000);
  const avg=values.map((_,i)=>values.slice(i-7,i+1).reduce((a,b)=>a+b,0)/8);
  const high=Math.ceil(Math.max(...values)*1.06);
  const low=Math.floor(Math.min(...values)*.88);
  const x=(i:number)=>44+i*7.3;
  const y=(v:number)=>151-125*(v-low)/(high-low||1);
  const line=(a:number[],start:number)=>a.slice(start).map((v,i)=>x(i+start)+','+y(v)).join(' ');
  const metrics:[string, keyof typeof before,string][] = p?
    [['충족률','rate','%'],['충족','hits','건'],['미충족','miss','건'],[p.groups?'검토 시간':'처리 시간','time','분']]:
    [['구매 전환율','rate','%'],['ROAS','roas','%'],['CPA','cpa','원'],['CPC','cpc','원']];
  const scale=Math.max(1,...metrics.map(([,k])=>Math.abs(delta(before[k],after[k])??0)));
  const bars=weekly.slice(-12).map(r=>r[metric]);
  const max=Math.max(...bars,1);
  const mean=summarize(recent)[metric];
  const changes=bars.slice(1).map((v,i)=>v-bars[i]);
  const pivot=changes.indexOf(changes.reduce((a,b)=>Math.abs(a)>Math.abs(b)?a:b))+1;
  const split=['전체',...groups].map((name,i)=>{
    const set=i?recent.filter(r=>r.group===name):recent;
    const a=summarize(set.slice(0,set.length/2))[metric],b=summarize(set.slice(set.length/2))[metric];
    return {name,a,b,d:delta(a,b)};
  });
  const standout=split.slice(1).reduce((a,b)=>Math.abs(a.d??0)>Math.abs(b.d??0)?a:b);
  const filtered=filter?rows.filter(r=>r.group===filter):rows;
  const pages=Math.ceil(filtered.length/6);
  const columns=p?['주','구분','전체','충족','로그','분']:['주','광고','클릭','비용','주문','로그','매출'];
  const cells=(r:typeof rows[number])=>p?[r.week,r.group,r.total,r.hits,r.logged,r.minutes]:[r.week,r.group,r.total,r.cost,r.hits,r.logged,r.revenue];
  const download=()=>{
    const csv=[columns,...filtered.map(cells)].map(row=>row.join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download='osmu-example.csv';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const diff=after.logged-after.hits;
  return <div className={s.sheet}>
    <div className={s.intro}><b>{p?.kpi??'광고에 기록된 구매와 확정 주문은 왜 다를까요?'}</b>
    <span>예시 데이터 · {p?'4주를 한 달로 환산한 목표 시나리오':'52주간의 광고 집계와 주문 대조 연습'}</span></div>
    <div className={s.grid}>
      <Card id="01" title={p?'주별 기준 충족 건수':'주별 매출 추이'} note={p?'52주 · 단위 건':'52주 · 단위 만원'}
        foot={<label>{week}주 · {n(values[week-1])}{p?'건':'만원'} {week>=8&&' / 8주 평균 '+n(avg[week-1],1)}
          <input aria-label="주차별 수치 확인" type="range" min="1" max="52" value={week} onChange={e=>setWeek(+e.target.value)}/></label>}>
        <svg viewBox="0 0 440 190" role="img" aria-label="회색 주별 수치와 빨간색 8주 이동 평균">
          {[low,(low+high)/2,high].map(v=><g key={v}><path d={'M44 '+y(v)+'h375'} stroke="#dddcd6"/><text x="39" y={y(v)+4} textAnchor="end">{n(v)}</text></g>)}
          {[0,12,25,38,51].map(i=><text key={i} x={x(i)} y="176" textAnchor="middle">{i+1}주</text>)}
          <polyline points={line(values,0)} fill="none" stroke="#a69f93" strokeWidth="2"/>
          <polyline points={line(avg,7)} fill="none" stroke="#ec3951" strokeWidth="3.5"/>
          <path d={'M'+x(week-1)+' 22V151'} stroke="#383736" strokeDasharray="3 4"/>
          <circle cx={x(week-1)} cy={y(values[week-1])} r="5" fill="#df1937"/>
          <text x="416" y="14" textAnchor="end" fill="#bd1832">━ 8주 이동 평균</text>
        </svg>
      </Card>
      <Card id="02" title="주요 지표 증감률" note="41–44주 → 49–52주 · 각 4주 합산 기준" foot="이전 값 대비 증감률 · 왼쪽은 감소, 오른쪽은 증가">
        {metrics.map(([name,k,u])=>{
          const d=delta(before[k],after[k]);
          return <div key={k} className={s.compare}><div><b>{name}</b><div>{n(before[k],1)} → {n(after[k],1)}{u}</div></div>
          <div className={s.axis}><i style={{width:Math.abs(d??0)/scale*48+'%',...((d??0)<0?{right:'50%'}:{left:'50%',background:'#ee415a'})}}/></div><b>{signed(d)}</b></div>
        })}
      </Card>
      <Card id="03" title={p?'주별 기준 충족률':'주별 광고비 대비 매출'} note={label+' (%) · 41–52주'} foot={pivot+41+'주에 전주 대비 '+n(Math.abs(changes[pivot-1]),1)+'%p '+(changes[pivot-1]>0?'상승':'하락')}>
        <div className={s.bars}>
          {bars.map((v,i)=><div key={i} style={{height:v/max*79+'%',background:i===pivot?'#ef435c':'#d5d1c7'}}><b>{n(v)}</b><span>{41+i}</span></div>)}
          <div className={s.mean} style={{bottom:mean/max*79+'%'}}/>
        </div><div className={s.legend}>┄ 12주 통합 {label} {n(mean,1)}%</div>
      </Card>
      <Card id="04" title={p?'항목별 충족률 비교':'캠페인별 ROAS 비교'} note={label+' (%) · 앞 6주와 뒤 6주'} foot={standout.name+'의 상대 변화 폭이 가장 큽니다.'}>
        <table><thead><tr>{['구분','41–46주','47–52주','증감률'].map(t=><th key={t}>{t}</th>)}</tr></thead>
        <tbody>{split.map(r=><tr key={r.name} className={r===standout?s.tint:''}><th scope="row">{r.name}</th><td>{n(r.a,1)}</td><td>{n(r.b,1)}</td>
        <td><i style={{width:Math.abs(r.d??0)/Math.max(1,Math.abs(standout.d??0))*32+'%'}}/>{signed(r.d)}</td></tr>)}</tbody></table>
      </Card>
      <Card id="05" title="주별 집계 내역" note={p?'건수와 총 소요 시간(분)':'비용·매출 단위 · 표는 만원, CSV는 원'} foot={<div className={s.actions}>
        <button type="button" onClick={download}>CSV 저장 ↓</button>
        <button type="button" disabled={!page} onClick={()=>setPage(page-1)}>이전</button><span aria-live="polite">{page+1} / {pages}</span>
        <button type="button" disabled={page===pages-1} onClick={()=>setPage(page+1)}>다음</button></div>}>
        <div className={s.tools}>{filtered.length}행 · 원본 표 필터<select aria-label="원본 표 필터" value={filter} onChange={e=>{setFilter(e.target.value);setPage(0)}}><option value="">전체</option>{groups.map(g=><option key={g}>{g}</option>)}</select></div>
        <table className={s.raw}><thead><tr>{columns.map(c=><th key={c}>{c}</th>)}</tr></thead>
        <tbody>{filtered.slice(page*6,page*6+6).map(r=><tr key={r.group+r.week} className={r.group===(filter||standout.name)?s.tint:''}>
          {cells(r).map((v,i)=><td key={i}>{typeof v==='string'?v:!p&&(i===3||i===6)?n(v/10000,2):n(v)}</td>)}
        </tr>)}</tbody></table>
      </Card>
      <Card id="06" title={p?'기록과 충족 건수 비교':'구매 기록과 확정 주문'} note={'49–52주 · 중복 포함 로그와 '+(p?'충족 건수':'확정 주문')+' 비교'} foot={p?'같은 건이 여러 번 기록되면 로그가 늘어납니다.':'확정 주문 기준 매출 '+n(after.revenue)+'원'}>
        <div className={s.match}>
          <div><b>{n(after.logged)}</b>{groups.map(g=>{
            const v=summarize(recent.slice(-12).filter(r=>r.group===g)).logged;
            return <span key={g} style={{flexGrow:v}}>{g} {v}</span>
          })}<strong>로그 합계</strong></div>
          <b>+{diff}건<br/>{signed(delta(after.hits,after.logged))}</b>
          <div style={{height:after.hits/after.logged*100+'%',background:'#202020'}}><b>{n(after.hits)}</b><strong>{p?'충족 건수':'확정 주문'}</strong></div>
        </div>
      </Card>
    </div>
    <div className={s.key}>{p?'충족률 = 충족 건수 ÷ 전체 건수 × 100. 시간은 전체 건당 평균입니다.':'ROAS = 매출 ÷ 광고비 × 100. CPA는 주문당 비용, CPC는 클릭당 비용입니다.'} 비율은 기간 합계로 계산하고 표시할 때 반올림했습니다. CSV에는 필터에 맞는 52주 자료가 담깁니다.</div>
  </div>;
}
