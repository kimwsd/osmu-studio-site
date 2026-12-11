'use client';

import {useState} from 'react';

export function BookingOutcomeCalculator(){
 const [inputs,setInputs]=useState(['200','10','8']);
 const numbers=inputs.map(Number);
 const [sessions,booked,visited]=numbers;
 const valid=inputs.every((value,index)=>/^\d+$/.test(value)&&Number.isSafeInteger(numbers[index]))&&sessions>=booked&&booked>=visited;
 const rate=(numerator:number,denominator:number)=>valid&&denominator>0?(100*numerator/denominator).toFixed(1)+'%':'—';
 return <div data-booking-outcome-calculator style={{border:'1px solid #ddd4fa',borderRadius:16,padding:'clamp(16px, 4vw, 24px)',background:'#f6f2ff',color:'#221737',margin:'24px 0'}}>
  <strong>직접 계산하기</strong>
  <p>기본값은 가상 예시입니다. 입력값을 저장하거나 전송하지 않습니다.</p>
  <div style={{display:'grid',gap:12}}>
   {['홈페이지 세션 수','해당 세션에서 예약한 세션 수','그 예약 중 방문 완료 건수'].map((label,index)=><label key={label} style={{display:'grid',gap:4}}>{label}<input inputMode="numeric" type="text" value={inputs[index]} aria-invalid={!valid} onChange={event=>setInputs(old=>old.map((value,i)=>i===index?event.target.value:value))} style={{width:'100%',padding:'10px 12px',border:'1px solid #796798',borderRadius:8,background:'#fff',color:'#221737',font:'inherit'}}/></label>)}
  </div>
  <div aria-live="polite" aria-atomic="true" style={{marginTop:16}}>
   {!valid&&<p>0 이상의 정수를 입력하세요. 방문 완료 ≤ 예약한 세션 ≤ 전체 세션이어야 합니다.</p>}
   <p>예약 전환율 <strong>{rate(booked,sessions)}</strong> · 예약 대비 방문율 <strong>{rate(visited,booked)}</strong></p>
   {valid&&booked===0&&<p>분모가 0인 비율은 계산하지 않습니다.</p>}
  </div>
 </div>;
}
