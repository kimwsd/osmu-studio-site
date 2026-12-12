'use client';
import {useState} from 'react';

const fields=[
 ['월 방문자 수 (명)','10000',1,100000000],
 ['평균 주문액 (원)','50000',1,100000000],
 ['현재 구매 전환율 (%)','1.5',0.01,100],
 ['비교할 구매 전환율 (%)','2.0',0.01,100],
] as const;
const won=(amount:number)=>new Intl.NumberFormat('ko-KR',{maximumFractionDigits:0}).format(amount)+'원';

export function CheckoutRevenueCalculator(){
 const [inputs,setInputs]=useState<string[]>(fields.map(([,value])=>value));
 const values=inputs.map(Number);
 const [visitors,orderValue,beforeRate,afterRate]=values;
 const valid=inputs.every((value,i)=>value.trim()!==''&&Number.isFinite(values[i])&&values[i]>=0&&values[i]<=fields[i][3]&&(i>=2||Number.isInteger(values[i])));
 const current=visitors*orderValue*beforeRate/100;
 const scenario=visitors*orderValue*afterRate/100;
 return <section data-checkout-revenue-calculator aria-label="쇼핑몰 전환율 개선 계산기" style={{border:'1px solid #e4d3cc',borderRadius:16,padding:'clamp(16px, 4vw, 24px)',background:'#fbf4f0',color:'#221923',margin:'24px 0'}}>
  <strong>전환율 가정별 월 주문액 비교</strong>
  <p>기본값은 가상 예시입니다. 입력값은 저장하거나 전송하지 않습니다.</p>
  <div style={{display:'grid',gap:10}}>
   {fields.map(([label,,step,max],i)=><label key={label} style={{display:'grid',gap:4}}>{label}<input type="number" inputMode={i<2?'numeric':'decimal'} min={0} max={max} step={step} value={inputs[i]} onChange={event=>setInputs(old=>old.map((value,j)=>i===j?event.target.value:value))} style={{width:'100%',padding:'9px 12px',border:'1px solid #93696c',borderRadius:8,background:'#fff',color:'#261c25',font:'inherit'}}/></label>)}
  </div>
  <div aria-live="polite" aria-atomic="true" style={{marginTop:16}}>
   {valid?<><p>현재 전환율 가정 <strong>{won(current)}</strong> · 비교 전환율 가정 <strong>{won(scenario)}</strong></p><p>가정별 차이 <strong>{scenario>current?'+':''}{won(scenario-current)}</strong></p></>:<p>방문자 수와 주문액은 0~1억 사이의 정수, 전환율은 0~100%로 입력하세요.</p>}
  </div>
 </section>;
}
