'use client';

import {useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Search,MessageSquareText,FileCheck2,ChartColumn,Check} from 'lucide-react';
import './deliverables.css';

const examples = [
 {slug:'manufacturing',sector:'제조업',query:'알루미늄 브래킷 소량 제작',title:'견적 검토표',
  lead:'도면은 받았는데, 바로 견적을 낼 수 있을까요?',
  rows:[['품목과 수량','알루미늄 브래킷 · 100개'],['희망 납기','다음 달 초 · 날짜 확인 필요'],['도면 대조','요청서와 도면의 재질 표기 확인']],
  steps:['제품별 가공 범위를 검색 결과에 표시','소량 주문 조건을 제품 페이지에 안내','도면과 요청서의 재질을 비교','첫 접수에 사양이 갖춰진 비율 확인']},
 {slug:'b2b-saas',sector:'B2B SaaS',query:'기존 CRM과 연동되는 영업 관리 툴',title:'데모 준비 메모',
  lead:'첫 미팅에서 고객이 가장 보고 싶은 기능은 뭘까요?',
  rows:[['사용 부서','영업팀 · 12명'],['도입 목적','고객 정보 이전과 상태 동기화'],['시연 전 확인','현재 CRM 이름과 연동 방향']],
  steps:['연동 기능을 찾는 검색어로 제목 작성','지원하는 CRM과 연동 조건을 안내','데모 신청 내용을 시연 순서로 정리','담당자를 바로 배정할 수 있는 요청 집계']},
 {slug:'commerce',sector:'이커머스',query:'오늘 주문하면 바로 출고되나요?',title:'배송 상담 메모',
  lead:'당일 출고 광고를 봤는데, 왜 배송이 늦어질까요?',
  rows:[['결제 시각','오후 1시 40분'],['주문 구성','일반 상품과 예약 상품 합배송'],['답변 전 확인','분리 출고 가능 여부와 배송비']],
  steps:['당일 출고 검색어와 광고 문구 대조','예약 상품 예외를 결제 전에 안내','주문 옵션에 맞춰 배송 답변 작성','첫 답변으로 해결된 문의 비율 확인']}
];
const actions = ['검색','답변','실무 문서','성과 확인'];
const icons = [Search,MessageSquareText,FileCheck2,ChartColumn];

export function Deliverables(){
 const rail=useRef<HTMLDivElement>(null);
 const [index,setIndex]=useState(0);
 function go(to:number){
  const el=rail.current;
  if(el)el.scrollTo({left:el.clientWidth*((to+examples.length)%examples.length)});
 }
 return <section className="od-stage" aria-label="업종별 결과물 예시" aria-roledescription="슬라이드">
  <div className="od-top">
   <a href="/work/">전체 사례 보기 ↗</a>
   <div><span aria-live="polite" aria-atomic="true">{examples[index].sector}　0{index+1} / 0{examples.length}</span>
    <button type="button" aria-label="이전 결과물" onClick={()=>go(index-1)}><ArrowLeft/></button>
    <button type="button" aria-label="다음 결과물" onClick={()=>go(index+1)}><ArrowRight/></button>
   </div>
  </div>
  <div className="od-sheet">
   <h2>고객이 검색한 질문이<br/><em>어떤 결과물</em>로 바뀔까요?</h2>
   <div className="od-rail" ref={rail} onScroll={e=>{
    const el=e.currentTarget;
    setIndex(Math.max(0,Math.min(examples.length-1,Math.round(el.scrollLeft/el.clientWidth))));
   }}>
    {examples.map((ex,i)=><article key={ex.slug} aria-label={ex.sector+' 결과물 예시'}>
     <div className="od-sky">
      <div className="od-phone">
       <div className="od-status">9:41<i/>● ▰</div>
       <div className="od-query"><Search size={14}/>{ex.query}</div>
       <small>{ex.sector}　/　작성 예시</small>
       <strong>{ex.title}</strong>
       {ex.rows.map(([label,text])=><div className="od-note" key={label}><b><Check size={13}/>{label}</b>{text}</div>)}
      </div>
     </div>
     <div className="od-body">
      <h3>{ex.lead}</h3>
      <div className="od-grid">{ex.steps.map((step,j)=>{
       const Icon=icons[j];
       return <div key={step}><b><Icon size={17}/>{actions[j]}</b>{step}</div>
      })}</div>
      <a href={'/work/'+ex.slug+'/#sample'} onFocus={()=>go(i)}>{ex.title} 자세히 보기 <ArrowRight size={18}/></a>
     </div>
    </article>)}
   </div>
   <div className="od-dots" aria-hidden="true">{examples.map((ex,i)=><i key={ex.slug} data-active={i===index}/>)}</div>
  </div>
 </section>
}
