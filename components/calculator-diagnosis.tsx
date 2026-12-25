'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {diagnoseCalculator,estimateRevenue,readComparison,saveCalculatorBrief,serviceNames,validCalculatorValues,type CalculatorTool,type CalculatorValues} from '@/lib/calculator-diagnosis';
import {initializeMeasurement,measurementAllowed,trackEvent} from '@/lib/tracking';
import './calculator-diagnosis.css';

type Field=[string,string,string,number?];
const fields:Record<CalculatorTool,Field[]>={
 'ad-budget':[['budget','실제 집행 가능 광고 예산','원']],
 roas:[['breakEven','손익분기 ROAS','%'],['targetRoas','목표 ROAS','%']],
 'break-even-roas':[['actualCpa','실제 구매당 광고비 (CPA)','원']],
 'ad-metrics':[['targetCpa','목표 CPA','원'],['previousCpm','이전 기간 CPM','원'],['previousCtr','이전 기간 CTR','%',100],['previousCvr','이전 기간 CVR','%',100],['aov','예상 구매 객단가','원']]
};
const insightLinks:Record<CalculatorTool,[string,string]>={
 'ad-budget':['/insights/ad-budget-conversion-scenario/','예산 증액과 전환율 개선을 비교하는 방법'],
 roas:['/insights/utm-campaign-naming/','매체별 광고 성과를 같은 기준으로 비교하기'],
 'break-even-roas':['/insights/ecommerce-cart-abandonment-checkout-ux/','장바구니에서 실제 구매까지 점검하기'],
 'ad-metrics':['/insights/ad-impressions-ctr-cvr-revenue/','노출·클릭·전환율·객단가로 매출 계산하는 방법']
};
const solutionLinks:Partial<Record<string,[string,string]>>={
 budget_gap:['/solutions/ad-leads/','광고비와 유효 문의 연결 방법'],
 landing_review:['/solutions/inquiry-path/','모바일 문의 경로 점검'],
 zero_conversion:['/solutions/ad-leads/','광고 유효 문의 분석'],
 roas_below_break_even:['/solutions/commerce/','주문과 광고 매출을 비교하는 방법'],
 cpa_above_limit:['/solutions/commerce/','자사몰 수익과 주문 데이터 검토'],
};
export function CalculatorDiagnosis({tool,values,edited,resetCount=0}:{tool:CalculatorTool;values:CalculatorValues|null;edited:boolean;resetCount?:number}){
 const [inputs,setInputs]=useState<Record<string,string>>({});
 const extras=['광고 수익성','홈페이지 전환 경로','GA4 전환 측정'];
 const [checks,setChecks]=useState<string[]>([]);
 const [purchases,setPurchases]=useState(false);
 const [submitted,setSubmitted]=useState(false);
 const tracked=useRef(new Set<string>());
 useEffect(()=>{setChecks([]);setInputs({});setPurchases(false);setSubmitted(false)},[resetCount]);
 const panel=useRef<HTMLDivElement>(null);
 const comparison:Partial<CalculatorValues>={};
 for(const [key,,,max] of fields[tool]){
  const n=readComparison(inputs[key]||'');
  if(n!==undefined&&(max===undefined||n<=max)&&(key==='aov'?purchases:true))comparison[key]=n;
 }
 const valid=!!values&&validCalculatorValues(tool,values);
 const hasInvalid=fields[tool].some(([key,,,max])=>!!inputs[key]?.trim()&&(readComparison(inputs[key])===undefined||(max!==undefined&&Number(inputs[key])>max)));
 const active=edited||submitted;
 const d=valid&&active&&!hasInvalid?diagnoseCalculator(tool,values!,comparison):null;
 const revenue=tool==='ad-metrics'&&valid&&purchases&&comparison.aov!==undefined?estimateRevenue(values!,comparison.aov):null;
 const params={tool_id:tool,...(d?{result_type:d.type,recommended_service:d.service}:{}),page_path:typeof window==='undefined'?'/tools/'+tool+'/':location.pathname};
 function once(name:string){
  if(tracked.current.has(name)||!measurementAllowed('analytics'))return;
  initializeMeasurement();trackEvent(name,params);tracked.current.add(name);
 }
 useEffect(()=>{once('calculator_view')},[tool]);
 useEffect(()=>{if(active)once('calculator_start');if(d)once('calculator_complete')},[active,d?.type]);
 useEffect(()=>{
  if(!d||!panel.current)return;
  if(!('IntersectionObserver' in window)){once('calculator_recommendation_view');return}
  const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){once('calculator_recommendation_view');observer.disconnect()}},{threshold:0.1});
  observer.observe(panel.current);return()=>observer.disconnect();
 },[d?.type]);
 const [insightHref,insightLabel]=insightLinks[tool];
 const related=d&&solutionLinks[d.type];
 function click(name:string,href:string,ctaType:string){trackEvent(name,{...params,link_url:location.origin+href,cta_type:ctaType})}
 return <section className="calculator-diagnosis" aria-label="계산 결과별 광고 성과 진단">
  <h2>{tool==='ad-metrics'?'광고 성과 진단 및 예상 매출':'계산 결과로 다음 작업 찾기'}</h2>
  <p>비교 기준을 입력하면 무엇을 먼저 점검할지 안내합니다. 모든 값은 선택 사항이며 동일한 기간과 전환 기준을 사용하세요.</p>
  <div className="diagnosis-inputs">
   {fields[tool].map(([key,label,unit,max])=><label key={key}>{label} <small>(선택)</small><div><input type="number" min={0} max={max} step="any" inputMode="decimal" value={inputs[key]||''} placeholder="입력하지 않음" disabled={key==='aov'&&!purchases} onChange={e=>setInputs(prev=>({...prev,[key]:e.target.value}))}/><span>{unit}</span></div></label>)}
  </div>
  {tool==='ad-metrics'&&<label className="diagnosis-check"><input type="checkbox" checked={purchases} onChange={e=>setPurchases(e.target.checked)}/>입력한 전환이 구매 건수입니다 (예상 매출 계산)</label>}
  {tool==='ad-metrics'&&<p className="diagnosis-note">예상 매출 = 노출 × 클릭률 × 구매 전환율 × 객단가. 매출 추정이며 이익이나 실제 광고 성과는 아닙니다.</p>}
  {!active&&<><p className="diagnosis-note">{tool==='roas'?'매체별 광고비와 매출을 입력하세요.':'위 예시 값을 실제 캠페인 수치로 바꾸거나, 현재 입력 조건을 직접 확인하세요.'}</p>{valid&&<button className="diagnosis-secondary" type="button" onClick={()=>setSubmitted(true)}>현재 입력 조건으로 분석</button>}</>}
  {hasInvalid&&<p role="status">비교 기준에 올바른 0 이상의 수를 입력해 주세요.</p>}
  {active&&!valid&&<p role="status">위 계산 조건을 올바르게 입력하면 맞춤 안내를 표시합니다.</p>}
  {d&&<div className="diagnosis-result" ref={panel}>
   {revenue!==null&&<p className="diagnosis-forecast">예상 매출 <strong>{revenue.toLocaleString('ko-KR')}원</strong></p>}
   <p className="diagnosis-service">추천 작업 · {serviceNames[d.service]}</p>
   <h3>{d.title}</h3><p>{d.description}</p>
   <fieldset style={{border:0,padding:0,margin:'18px 0'}}>
    <legend>함께 상담할 항목을 골라주세요 (선택)</legend>
    {extras.map(label=><label className="diagnosis-check" key={label}><input type="checkbox" checked={checks.includes(label)} onChange={e=>setChecks(e.target.checked?[...checks,label]:checks.filter(x=>x!==label))}/>{label}</label>)}
   </fieldset>
   <div className="diagnosis-actions">
    <Link className="diagnosis-primary" href="/contact/#project-brief" onClick={()=>{saveCalculatorBrief(tool,values!,comparison,d,checks);click('calculator_cta_click','/contact/','consultation')}}>{d.cta}</Link>
    <a className="diagnosis-secondary" href={'/services/'+d.service+'/'} onClick={()=>click('calculator_service_click','/services/'+d.service+'/','service')}>추천 서비스 범위 보기</a>
   </div>
   {related&&<p><a href={related[0]} onClick={()=>click('calculator_service_click',related[0],'solution')}>{related[1]}</a></p>}
   <p className="diagnosis-note">상담을 선택하면 계산 요약을 문의 화면에서 추가할 수 있습니다. 결과만으로 원인이나 광고 성과를 확정하지 않습니다.</p>
  </div>}
  <p className="diagnosis-reading"><a href={insightHref} onClick={()=>click('calculator_insight_click',insightHref,'insight')}>{insightLabel} 읽기</a></p>
 </section>
}
