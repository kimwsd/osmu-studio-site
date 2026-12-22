'use client';
import {Children,useState,type ReactNode} from 'react';

export function CasePicker({groups,children}:{groups:string[];children:ReactNode}){
 const [active,setActive]=useState('');
 const options=[...new Set(groups.filter(Boolean))];
 const cards=Children.toArray(children).filter((_,i)=>!active||groups[i]===active);
 return <>
  {options.length>1&&<div className="wc-filters" role="group" aria-label="고민별 사례 선택">
   {['',...options].map(group=><button key={group} type="button" aria-pressed={active===group} onClick={()=>setActive(group)}>{group||'전체'} <span>{group?groups.filter(g=>g===group).length:groups.length}</span></button>)}
  </div>}
  <p className="wc-count" role="status">{active||'전체'} 사례 {cards.length}개</p>
  <div className="fn-grid">{cards}</div>
 </>
}

export function TimeEstimate({volume,before,after,monthly}:{volume:number;before:number;after:number;monthly:number}){
 const start=[volume,before,after,30000,monthly].map(String);
 const [values,set]=useState(start);
 const labels=['월 처리 건수','기존 시간 (분/건)','목표 시간 (분/건)','시간당 인건비 (원)','월 도구비 (원)'];
 const [count,oldMin,newMin,rate,cost]=values.map(Number);
 const valid=values.every((v,i)=>/^\d{1,8}$/.test(v)&&Number(v)<=[1000000,1440,1440,99999999,99999999][i]);
 const hours=count*(oldMin-newMin)/60;
 const net=Math.round(hours*rate-cost);
 return <details className="wc-estimate">
  <summary>우리 팀의 처리 시간과 비용으로 계산하기</summary>
  <p>예시 값을 우리 팀의 업무량으로 바꿔 보세요. 계산 결과는 이 화면에서만 표시됩니다.</p>
  <div>{values.map((value,i)=><label key={i}>{labels[i]}<input type="text" inputMode="numeric" maxLength={8} value={value} onChange={e=>set(values.map((v,j)=>i===j?e.target.value:v))}/></label>)}
   <button type="button" onClick={()=>set(start)}>예시로 초기화</button>
  </div>
  <output aria-live="polite">{valid?<><span>월 {Math.abs(hours).toLocaleString('ko-KR',{maximumFractionDigits:2})}시간 {hours>=0?'절약':'증가'}</span> <span>도구비를 뺀 시간 가치 {net.toLocaleString('ko-KR')}원</span></>:'숫자만 입력해 주세요. 월 100만 건, 건당 1,440분까지 계산합니다.'}</output>
  <p>월 처리 건수에 건당 줄어드는 시간을 곱한 뒤 시간 단위로 환산합니다. 여기에 시간당 인건비를 곱하고 월 도구비를 뺍니다. 초기 구축비와 유지관리 비용은 제외하며 실제 현금 절감액과 다를 수 있습니다.</p>
 </details>
}
