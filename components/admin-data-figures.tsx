'use client';

import {useState} from 'react';

export const chartColors = ['#7563b6', '#4680ae', '#a785b4', '#638f98', '#9d814f', '#6773a4', '#936478', '#777b89'];

type Bucket = {label:string; count:number};

export function StatusDistribution({title, scope, items, unit}:{
  title:string; scope:string; items:Bucket[] | null; unit:string;
}) {
  const total = items?.reduce((sum, item) => sum + item.count, 0) ?? 0;
  return <section className="osmu-distribution">
    <header><h2>{title}</h2><p>{scope}</p></header>
    {items === null ? <p className="chart-state">데이터 조회 후 분포를 표시합니다.</p> :
      total === 0 ? <p className="chart-state">해당 범위에 집계할 기록이 없습니다.</p> : <>
        <div className="distribution-track" aria-hidden="true">
          {items.map((item,i) => item.count > 0 && <span key={item.label} style={{flex:item.count, background:chartColors[i % chartColors.length]}} />)}
        </div>
        <ul>{items.map((item,i) => <li key={item.label}>
          <i aria-hidden="true" style={{background:chartColors[i % chartColors.length]}}/>
          <span>{item.label}</span><b>{item.count.toLocaleString('ko-KR')}{unit}</b>
          <small>{(item.count / total * 100).toFixed(1)}%</small>
        </li>)}</ul>
      </>}
  </section>;
}

type Day = {date:string; value:number | null};
const weekdays = ['월','화','수','목','금','토','일'];
const dayLabel = (day:Day) => day.date + ' · ' + (day.value === null ? '미확인' : day.value.toLocaleString('ko-KR') + '세션');

export function SessionCalendar({days}:{days:Day[]}) {
  const [selected, select] = useState('');
  const peak = days.reduce<Day | undefined>((best, day) => {
    if (day.value === null) return best;
    return !best || day.value > (best.value ?? 0) ? day : best;
  }, undefined);
  const maximum = peak?.value ?? 0;
  const current = days.find(day => day.date === selected) ?? peak ?? days[0];
  const offset = days.length ? (new Date(days[0].date+'T00:00:00Z').getUTCDay()+6)%7 : 0;
  return <section className="visual-card session-calendar">
    <header><div><span>GA4 · 방문 세션</span><h2>요일별 방문 달력</h2></div></header>
      <div className="calendar-spread"><div>
        <p className="calendar-caption">{peak ? "날짜를 선택해 방문 세션 수를 확인하세요." : "선택한 기간에 확인할 수 있는 방문 기록이 없습니다."}</p>
        <div className="calendar-readout" aria-live="polite"><small>{current?.date}</small><strong>{current?.value?.toLocaleString('ko-KR') ?? '—'}</strong><span>{current?.value === null ? '미확인' : '세션'}</span></div>
        <small>방문이 많을수록 진한 보라색으로, 미확인 날짜는 빗금으로 표시합니다.</small>
      </div><div className="calendar-matrix">
        {weekdays.map((label,i) => <span key={label} style={{gridColumn:1,gridRow:i+1}}>{label}</span>)}
        {days.map((day,i) => {
          const level = day.value === null ? 'missing' : day.value === 0 ? 0 : Math.ceil(day.value / maximum * 4);
          return <button type="button" key={day.date} data-level={level} aria-pressed={day.date===current?.date}
            aria-label={dayLabel(day)} title={dayLabel(day)} onClick={()=>select(day.date)}
            style={{gridColumn:2+Math.floor((offset+i)/7),gridRow:1+(offset+i)%7}}>{Number(day.date.slice(-2))}</button>;
        })}
      </div></div>
  </section>;
}
