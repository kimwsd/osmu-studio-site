'use client';

import {useState} from 'react';
import {specialties} from '@/lib/specialties';
import {SearchOrbit} from './home-motion';

const examples = {
 clinic: {
  source:'진료 시간표와 초진 접수 기준',
  diagnose:'네이버 지도와 홈페이지에서 토요일 진료를 검색합니다. AI가 안내하는 시간이 진료 종료인지 초진 접수 마감인지 구분합니다.',
  report:'채널별 진료·접수 시간 대조표',
  action:'병원 담당자와 요일별 마감 시간을 확인합니다. 예약 버튼 위에 초진 접수 조건을 쓰고 신청과 예약 확정 안내를 구분합니다.',
  draft:'초진 안내문과 예약 화면 시안',
  review:'같은 요일의 예약 요청 중 확정된 비율을 수정 전후로 비교합니다. 미확정 건은 마감 이후 요청과 회신 대기를 나눠 봅니다.',
  measure:'예약 확정률',formula:'확정된 예약 수 ÷ 전체 예약 요청 수 × 100'
 },
 legal: {
  source:'취급 업무 목록과 상담 접수 절차',
  diagnose:'사건 유형별로 검색 결과와 AI 답변을 확인합니다. 사무소가 실제로 맡는 업무와 다르게 안내되거나 상담 준비 자료가 빠진 곳을 찾습니다.',
  report:'사건 유형별 질문·안내 대조표',
  action:'사무소 검토를 거쳐 상담 범위와 준비 자료를 분야별로 정리합니다. 신청 화면에는 상담 방식과 회신 절차를 안내합니다.',
  draft:'업무 분야별 소개 원고와 상담 신청서',
  review:'접수한 문의를 업무 분야에 맞는 상담과 그 외 문의로 나눕니다. 맞지 않는 문의가 반복되면 해당 검색어와 첫 화면의 설명을 다시 봅니다.',
  measure:'업무 분야 일치율',formula:'취급 업무에 해당하는 문의 수 ÷ 전체 문의 수 × 100'
 },
 b2c: {
  source:'상품별 출고 기준과 배송 정책',
  diagnose:'광고와 검색 결과, AI 답변에 표시되는 배송일을 상품 페이지와 비교합니다. 예약 상품과 일반 상품의 출고 조건이 섞인 곳을 찾습니다.',
  report:'상품 옵션별 배송 안내 비교표',
  action:'운영팀과 출고 마감 기준을 확인합니다. 상품 옵션을 선택할 때 예상 출고일과 합배송 조건이 보이도록 안내 위치와 문구를 바꿉니다.',
  draft:'상품 상세 원고와 옵션 선택 화면',
  review:'상품을 본 방문자 중 구매한 비율을 같은 기간 길이로 비교합니다. 취소·반품을 반영한 주문 수와 배송 문의도 함께 확인합니다.',
  measure:'상품 구매 전환율',formula:'구매한 방문자 수 ÷ 상품을 본 방문자 수 × 100'
 },
 b2b: {
  source:'제품 사양서와 영업팀의 검토 기준',
  diagnose:'도입 담당자가 쓰는 제품명과 연동 조건으로 검색합니다. AI가 인용한 문서와 최신 사양서를 비교해 지원 버전과 예외 조건을 점검합니다.',
  report:'도입 질문별 지원 조건·출처 비교표',
  action:'기술팀과 확인한 연동 범위를 제품 페이지에 명시합니다. 문의 양식에는 사용 환경과 도입 목적을 넣고 영업팀에 전달되는 항목을 확인합니다.',
  draft:'호환성 안내표와 견적·데모 신청서',
  review:'같은 기간에 들어온 문의를 기준으로 견적 제안이나 데모 진행까지 이어진 건을 셉니다. 검토가 멈춘 건은 추가로 필요했던 정보를 찾습니다.',
  measure:'견적·데모 진행률',formula:'견적 제안 또는 데모로 이어진 문의 수 ÷ 전체 문의 수 × 100'
 }
};

export function HomeProcess(){
 const [active,setActive]=useState(0);
 const field=specialties[active];
 const sample=examples[field.id];
 const steps=[
  ['질문과 출처 대조',sample.diagnose,sample.report],
  ['화면과 문구 개선',sample.action,sample.draft],
  ['공개 후 결과 확인',sample.review,'수정 전후 지표와 후속 개선 목록']
 ];
 return <section className="home-process" aria-label="오스무의 작업 방식">
  <div className="method-lead">
   <SearchOrbit/>
   <h2>오스무의 작업 방식</h2>
   <div className="method-switch" role="group" aria-label="업종별 작업 예시">
    {specialties.map(({id,name},i)=><button key={id} type="button" aria-pressed={active===i} onClick={()=>setActive(i)}>{name}</button>)}
   </div>
   <div aria-live="polite" aria-atomic="true">
    <small>{field.name} 마케팅 예시　/　{field.goal}</small>
    <blockquote>“{field.question}”</blockquote>
    <p><b>시작 자료</b> {sample.source}</p>
   </div>
  </div>
  <ol>{steps.map(([title,copy,output],i)=><li key={title}>
   <h3><span>0{i+1}</span>{title}</h3>
   <p>{copy}</p>
   <div><small>결과물</small>{output}</div>
  </li>)}</ol>
  <div className="method-check">
   <div><small>핵심 지표</small><strong>{sample.measure}</strong><p>{sample.formula}</p></div>
   <a href={'/solutions/'+field.id+'/'}>{field.name} 분석 예시 보기 ↗</a>
  </div>
  <div className="method-more"><p>실제 작업 범위와 결과물은 첫 상담 후 견적서에서 함께 정합니다.</p><a href="/process/">전체 작업 과정 보기 →</a></div>
 </section>
}
