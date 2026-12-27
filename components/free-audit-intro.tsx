import {ArrowDown,Check,Clock3} from 'lucide-react';
import './free-audit.css';

const checks=[
 '페이지 제목','페이지 설명','대표 주소(Canonical)','대표 제목(H1)',
 '구조화 데이터(JSON-LD)','HTTPS 연결','색인 제한(noindex)','모바일 화면 설정',
 '공유 미리보기(OG)','이미지 대체 텍스트','robots.txt','XML 사이트맵'
];

const scope=[
 ['네이버·구글 검색 노출','지역명과 서비스명으로 검색해 우리 브랜드와 경쟁사가 홈페이지, 지도, 블로그 중 어디에 노출되는지 비교합니다.'],
 ['ChatGPT·Gemini의 브랜드 언급과 출처','같은 고객 질문으로 두 AI의 답변을 비교합니다. 우리 브랜드와 경쟁사 중 누가 언급됐고 어떤 페이지가 근거로 쓰였는지 확인합니다.'],
 ['모바일 예약·상담·구매 경로','검색한 내용과 방문 페이지가 맞는지, 가격과 이용 조건을 확인한 고객이 휴대폰에서 예약이나 문의, 구매까지 진행할 수 있는지 살핍니다.'],
 ['우선 개선할 항목','먼저 고칠 부분 한 곳을 선정하고, 어떤 문구나 버튼을 어디에 배치하면 좋을지 이유와 함께 제안합니다.']
];

export function FreeAuditIntro(){
 return <div className="fa-intro">
  <h1>검색·AI 노출 무료 1차 진단 신청</h1>
  <p className="fa-lead">고객이 검색한 뒤 예약이나 상담, 구매, 견적 요청까지 갈 수 있나요?</p>
  <p>진료과, 법률 업무 분야, 판매 상품이나 기업용 서비스 중 한 가지를 알려주세요. 오스무가 경쟁사와 검색 노출을 비교합니다. AI가 인용한 페이지와 홈페이지에서 먼저 고칠 부분을 이메일로 보내드립니다.</p>
  <div className="fa-time"><Clock3 size={17} aria-hidden="true"/>영업일 기준 24시간 이내 회신 · 진단 비용 없음</div>
  <a href="#audit-request" className="fa-jump">전문가 진단 신청서로 이동 <ArrowDown size={16} aria-hidden="true"/></a>
  <h2>전문가 비교 진단 · 먼저 고칠 한 곳</h2>
  <ol className="fa-scope">{scope.map(([name,body],i)=><li key={name}>
   <span aria-hidden="true">0{i+1}</span><div><h3>{name}</h3><p>{body}</p></div>
  </li>)}</ol>
  <p className="fa-note">대표 페이지 한 곳과 주요 검색어를 중심으로 살펴봅니다. AI가 출처를 표시하지 않으면 ‘출처 확인 불가’로 기록합니다. 검색 결과와 AI 답변은 조회 시점에 따라 달라질 수 있습니다.</p>
  <section className="fa-auto" aria-labelledby="fa-auto-title">
   <h2 id="fa-auto-title">홈페이지 즉시 진단 항목</h2>
   <p>주소와 업체명, 이메일, 업종을 입력하면 최대 {checks.length}개 기술 항목을 화면에서 바로 확인하고 개선 우선순위 세 가지를 이메일로 받습니다. 경쟁사와 AI 답변 비교는 위 전문가 진단을 신청해 주세요.</p>
   <ul>{checks.map(name=><li key={name}><Check size={16} aria-hidden="true"/>{name}</li>)}</ul>
   <a href="/tools/audit/">홈페이지 즉시 점검하기 →</a>
  </section>
  <a className="fn-intake-switch" href="/contact/">제작·운영 견적은 프로젝트 문의 →</a>
 </div>
}
