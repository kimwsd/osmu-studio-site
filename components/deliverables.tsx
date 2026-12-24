'use client';

import {useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,Search,MessageSquareText,FileCheck2,ChartColumn,Check} from 'lucide-react';
import './deliverables.css';

const examples = [
 {slug:'clinic',sector:'병의원',query:'갈곶동 토요일 진료 내과',title:'초진 예약 안내',
  lead:'진료 시간과 접수 마감 시간을 구분할 수 있나요?',
  rows:[['방문 목적','토요일 첫 방문'],['방문 전 확인','초진 접수 마감과 예약 가능 여부'],['예약 상태','신청 후 병원에서 확정 안내']],
  steps:['지역과 진료과로 검색한 화면 확인','진료 시간과 접수 마감을 구분','첫 방문 안내와 예약 신청 연결','신청과 예약 확정 건수 비교']},
 {slug:'legal',sector:'법률',query:'수원 보증금 반환 변호사 상담',title:'상담 준비 안내',
  lead:'어떤 자료를 준비해야 하는지 신청 전에 알 수 있나요?',
  rows:[['상담 분야','임대차 계약'],['준비 자료','상담 전 확인할 문서 목록'],['제출 방법','예약 후 별도 전달 경로 안내']],
  steps:['업무 분야별 상담 검색어 확인','첫 상담에서 다루는 범위 안내','상담 전 준비 목록과 연락 절차 작성','업무 분야에 맞는 상담 접수 확인']},
 {slug:'manufacturing',sector:'B2B 제조',query:'알루미늄 브래킷 소량 제작',title:'견적 검토표',
  lead:'도면은 받았는데, 바로 견적을 낼 수 있을까요?',
  rows:[['품목과 수량','알루미늄 브래킷 · 100개'],['희망 납기','다음 달 초 · 날짜 확인 필요'],['도면 대조','요청서와 도면의 재질 표기 확인']],
  steps:['제품별 가공 범위를 검색 결과에 표시','소량 주문 조건을 제품 페이지에 안내','도면과 요청서의 재질을 비교','첫 접수에 사양이 갖춰진 비율 확인']},
 {slug:'b2b-saas',sector:'B2B SaaS',query:'기존 CRM과 연동되는 영업 관리 툴',title:'데모 준비 메모',
  lead:'첫 미팅에서 고객이 가장 보고 싶은 기능은 뭘까요?',
  rows:[['사용 부서','영업팀 · 12명'],['도입 목적','고객 정보 이전과 상태 동기화'],['시연 전 확인','현재 CRM 이름과 연동 방향']],
  steps:['연동 기능을 찾는 검색어로 제목 작성','지원하는 CRM과 연동 조건을 안내','데모 신청 내용을 시연 순서로 정리','담당자를 바로 배정할 수 있는 요청 집계']},
 {slug:'commerce',sector:'B2C 쇼핑몰',query:'오늘 주문하면 바로 출고되나요?',title:'배송 상담 메모',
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
 return <section id="industry-examples" className="od-stage" aria-label="업종별 결과물 예시" aria-roledescription="슬라이드">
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
       <div className="od-status" aria-hidden="true"><i/></div>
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
      <a href={ex.slug==='clinic'||ex.slug==='legal'?'/solutions/'+ex.slug+'/#comparison':'/work/'+ex.slug+'/#sample'} onFocus={()=>go(i)}>{ex.title} 자세히 보기 <ArrowRight size={18}/></a>
     </div>
    </article>)}
   </div>
   <div className="od-dots" aria-hidden="true">{examples.map((ex,i)=><i key={ex.slug} data-active={i===index}/>)}</div>
  </div>
 </section>
}
