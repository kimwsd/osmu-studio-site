'use client';

import {useState} from 'react';
import {ArrowRight, ArrowUpRight, Search, MousePointerClick, ChartNoAxesCombined, Check, Stethoscope, Scale, ShoppingBag, Building2} from 'lucide-react';
import {specialties} from '@/lib/specialties';
import {serviceExamples,exampleHref} from '@/lib/buyer-decisions';
import {heroPlatforms} from './platform-band';
import './marketing-showcase.css';

const examples = [
 {query:'토요일 초진 가능한 병원',before:'진료 시간만 있고 초진 접수 마감은 보이지 않아요.',after:'토요일 초진 안내',items:['초진 접수 마감 시간','방문 전 준비할 자료'],action:'예약 가능 시간 확인'},
 {query:'임대차 분쟁 변호사 상담',before:'업무 분야만 나열되어 내 상황에 맞는지 알기 어려워요.',after:'임대차 상담 안내',items:['상담 가능한 분쟁 유형','계약서 등 준비 자료'],action:'상담 일정 문의'},
 {query:'주말 전 배송 가능한 선물',before:'결제 직전까지 배송비와 발송일을 알 수 없어요.',after:'주문 전 배송 안내',items:['지역별 예상 도착일','배송비와 교환 조건'],action:'옵션 선택하기'},
 {query:'기존 ERP와 연동되는 솔루션',before:'기능 소개는 많지만 우리 환경에서 쓸 수 있는지 모르겠어요.',after:'도입 전 확인 사항',items:['지원하는 ERP와 연동 방식','구축 범위와 견적 기준'],action:'데모 및 견적 요청'}
];
const icons=[Stethoscope,Scale,ShoppingBag,Building2];
const benefits=[
 {icon:Search,title:'고객이 쓰는 말로 찾습니다',body:'검색어와 상담 기록을 비교해 고객이 결정을 내리기 직전에 묻는 질문을 찾습니다.',link:'/services/3eo/',label:'SEO · AEO · GEO'},
 {icon:MousePointerClick,title:'선택에 필요한 답을 보여줍니다',body:'광고를 눌러 들어온 화면에서 비용, 일정, 이용 조건을 확인하고 바로 문의할 수 있게 만듭니다.',link:'/services/website/',label:'홈페이지 제작'},
 {icon:ChartNoAxesCombined,title:'실제 접수까지 대조합니다',body:'광고에 기록된 클릭과 담당자가 받은 문의를 비교해 어떤 채널에서 유효한 상담이 왔는지 확인합니다.',link:'/services/analytics/',label:'데이터 분석'}
];

function IndustryWalkthrough(){
 const [active,select]=useState(0);
 return <section className="mx-process">
  <h2>우리 업종이라면<br/><em>어떻게 바뀔까요?</em></h2>
  <div className="mx-pick" role="group" aria-label="업종별 작업 예시">
   {specialties.map((s,i)=>{
    const Icon=icons[i];
    return <button key={s.id} type="button" aria-pressed={i===active} aria-controls={'flow-'+s.id} onClick={()=>select(i)}><Icon size={20} aria-hidden="true"/>{s.name}</button>
   })}
  </div>
  <div aria-live="polite">
   {specialties.map((s,i)=>{
    const ex=examples[i];
    return <div key={s.id} id={'flow-'+s.id} hidden={i!==active} className="mx-flow">
     <div className="mx-steps">
      <div><b>01</b><div><h3>고객이 검색한 질문</h3><p>“{s.question}”</p></div></div>
      <div><b>02</b><div><h3>{s.goal} 전 망설이는 이유</h3><p>{ex.before}</p></div></div>
      <div><b>03</b><div><h3>오스무가 바꾸는 부분</h3><p>{s.work}</p></div></div>
      <a href={'/solutions/'+s.id+'/'}>{s.name} 마케팅 자세히 보기 <ArrowUpRight size={17}/></a>
     </div>
     <div className="mx-preview">
      <div className="mx-device">
       <small>{s.name} · 화면 구성 예시</small>
       <span className="mx-query"><Search size={17}/>{ex.query}</span>
       <strong>{ex.after}</strong>
       {ex.items.map(x=><span key={x}><Check size={16}/>{x}</span>)}
       <b><span>{ex.action}</span> <ArrowRight size={16}/></b>
      </div>
      <div className="mx-goal"><span>확인 지표</span> <strong>{s.measure}</strong></div>
     </div>
    </div>
   })}
  </div>
 </section>
}

export function MarketingShowcase(){
 return <div id="marketing-showcase">
  <section className="mx-hero">
   <div className="mx-city" aria-hidden="true"><i/><i/><i/><i/></div>
   <h1>병의원·법률·B2C·B2B 마케팅 서비스</h1>
   <p>검색해서 들어온 고객,<br/><strong>왜 문의 없이 떠날까요?</strong></p>
   <a href="/free-audit/">우리 사이트 무료 진단 받기 <ArrowRight size={19}/></a>
  </section>
  <div className="mx-logos" aria-label="검색과 AI 답변을 확인하는 플랫폼">
   {[...heroPlatforms.slice(4,6),...heroPlatforms.slice(0,4)].map(([name,src])=><span key={name}><img alt="" src={src} width={29} height={29}/>{name}</span>)}
  </div>
  <div className="mx-content">
   <section>
    <h2>검색부터 <em>예약과 구매까지</em></h2>
    <p>오스무는 고객이 우리 브랜드를 발견하고, 비교하고, 선택하는 과정에서 어디가 막히는지 살핍니다.</p>
    <div className="mx-cards">{benefits.map(({icon:Icon,title,body,link,label})=><a key={link} href={link}>
     <Icon size={42} strokeWidth={1.6} aria-hidden="true"/><h3>{title}</h3><p>{body}</p><span>{label}<ArrowUpRight size={18}/></span>
    </a>)}</div>
   </section>
   <IndustryWalkthrough/>
   <section className="mx-cases">
    <h2>작업 예시 <em>살펴보기</em></h2>
    <div>{['website','journey','analytics'].map((key,i)=>{
     const [title,slug]=serviceExamples[key];
     return <a href={exampleHref(slug)} key={key}><small>{['병의원 · 초진 예약','법률 · 첫 상담','광고 · 성과 측정'][i]}</small><strong>{title}</strong><ArrowUpRight/></a>
    })}</div>
   </section>
  </div>
 </div>
}
