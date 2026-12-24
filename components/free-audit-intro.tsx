import {ArrowDown,ChevronDown,Clock3} from 'lucide-react';
import './free-audit.css';

const scope=[
 ['지역·검색어별 노출 비교','네이버와 구글에서 지역명과 서비스명을 조합해 검색합니다. 우리 브랜드와 경쟁사가 각각 홈페이지, 지도, 블로그 중 어디에 보이는지 비교합니다.'],
 ['AI가 언급한 경쟁사와 인용 출처','ChatGPT와 Gemini에 같은 질문을 던져 브랜드 언급과 출처 링크를 구분합니다. 경쟁사 홈페이지가 인용됐는지, 외부 후기를 근거로 소개됐는지 원문에서 확인합니다.'],
 ['홈페이지에서 문의가 막히는 지점','대표 페이지의 제목과 설명이 검색어와 맞는지 살피고, 고객이 가격·작업 범위·사례를 확인한 뒤 휴대폰으로 문의까지 갈 수 있는지 점검합니다.'],
 ['먼저 고칠 한 가지와 오스무스튜디오의 역할','직접 고칠 수 있는 문구나 위치를 짚어드립니다. 검색어에 맞춘 페이지 개편, AI가 참고할 제품 비교표와 FAQ 제작, 모바일 견적 양식 개선 중 어떤 작업이 필요한지 이유와 함께 제안합니다.']
];

export function FreeAuditIntro(){
 return <div className="fa-intro">
  <h1>검색·AI 노출 무료 1차 진단 신청</h1>
  <p className="fa-lead">고객이 검색한 뒤 예약이나 상담, 구매, 견적 요청까지 갈 수 있나요?</p>
  <p>진료과, 법률 업무 분야, 판매 상품이나 기업용 서비스 중 한 가지를 알려주세요. 오스무가 경쟁사와 검색 노출을 비교합니다. AI가 인용한 페이지와 홈페이지에서 먼저 고칠 부분을 이메일로 보내드립니다.</p>
  <div className="fa-time"><Clock3 size={17} aria-hidden="true"/>영업일 기준 24시간 이내 회신 · 진단 비용 없음</div>
  <a href="#audit-request" className="fa-jump">신청서로 바로 가기 <ArrowDown size={16} aria-hidden="true"/></a>
  <h2>이메일로 받는 진단 결과</h2>
  <ol className="fa-scope">{scope.map(([name,body],i)=><li key={name}>
   <span aria-hidden="true">0{i+1}</span><div><h3>{name}</h3><p>{body}</p></div>
  </li>)}</ol>
  <details className="fa-sample">
   <summary>진단 예시 보기 · 소량 포장 박스 제작사 <ChevronDown size={18} aria-hidden="true"/></summary>
   <div>
    <p>진단서 작성 예시입니다. 실제 진단에는 확인 날짜와 검색어, AI에 입력한 질문, 확인 가능한 출처 주소를 함께 적습니다.</p>
    <dl>
     <dt>지역을 바꿔 검색하면</dt>
     <dd>‘천안 소량 박스 제작’에서는 자사 상품 페이지가 보이지만, ‘아산 소량 박스 제작’에서는 경쟁사 납품 사례만 보입니다.</dd>
     <dt>고객의 질문을 AI에 입력하면</dt>
     <dd>“아산에서 박스 100개를 주문할 수 있는 곳은?”이라는 질문에 ChatGPT는 경쟁사 A의 주문 안내를 인용했습니다. Gemini에도 A가 언급됐지만 출처 링크는 없어 근거를 확인할 수 없었습니다.</dd>
     <dt>우리 페이지에서 빠진 정보</dt>
     <dd>경쟁사 페이지에는 최소 수량과 납기 표가 있습니다. 자사 페이지에는 ‘소량 가능’만 있어 100개 주문이 가능한지 판단하기 어렵습니다.</dd>
     <dt>먼저 고칠 부분과 오스무의 지원</dt>
     <dd>실제 최소 주문 수량과 지역별 납기를 견적 버튼 위에 표시하세요. 오스무스튜디오는 주문 조건을 비교표와 자주 묻는 질문으로 구성하고, 수정 후 같은 질문으로 노출과 인용 변화를 다시 확인할 수 있습니다.</dd>
    </dl>
   </div>
  </details>
  <p className="fa-note">대표 페이지 한 곳과 주요 검색어를 중심으로 살펴봅니다. AI가 출처를 표시하지 않으면 ‘출처 확인 불가’로 기록합니다. 검색 결과와 AI 답변은 조회 시점에 따라 달라질 수 있습니다.</p>
  <a className="fn-intake-switch" href="/contact/">제작·운영 견적은 프로젝트 문의 →</a>
 </div>
}
