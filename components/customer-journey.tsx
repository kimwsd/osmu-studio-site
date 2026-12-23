import {LinkArrow} from './link-arrow';
import {business,officialChannels} from '@/lib/business';

const journey = [
  ['발견','우리 같은 업체는 고객이 어떤 말로 찾을까요?','제품 이름을 모르는 사람이 쓰는 표현을 상담 기록과 실제 검색 결과에서 찾습니다. 어떤 질문을 어느 페이지에서 답할지 정리한 지도를 받습니다.','고객 질문 지도','/services/journey/'],
  ['이해','검색이나 AI가 우리 제품을 제대로 설명하나요?','검색 결과와 AI가 안내한 가격·제공 범위를 공식 자료와 대조합니다. 설명이 갈리는 질문과 고칠 주소를 표로 확인할 수 있습니다.','검색·AI 브랜드 진단','/solutions/brand-check/'],
  ['비교','후보에 올랐는데 왜 같은 질문을 또 받을까요?','가격이 달라지는 조건, 포함 항목, 실제 사용 장면을 고객이 비교하는 순서로 정리합니다. 영업팀이 상담 전에도 보낼 수 있는 페이지나 원고가 남습니다.','비교를 돕는 콘텐츠','/services/content/'],
  ['문의','견적 버튼을 눌렀는데 신청은 왜 끝나지 않을까요?','휴대전화로 광고에서 접수까지 따라가 봅니다. 필수 자료를 뒤늦게 요구하거나 제출 결과가 보이지 않는 화면을 찾아 개선안을 만듭니다.','모바일 문의 경로 점검','/solutions/inquiry-path/'],
  ['후속 대응','접수 뒤에는 누가 어떤 문의를 맡나요?','접수 기록과 담당자 배정 과정을 맞춰 봅니다. 반복되는 분류는 자동화하고, 예외 건을 누가 확인할지 정해 인계 기준을 남깁니다.','문의 분류와 담당자 배정','/solutions/inquiry-ai/'],
] as const;

export function BuyerJourney(){
  return <ol className="buyer-journey">{journey.map(([phase,q,answer,label,url])=><li key={phase}><div><strong>{phase}</strong><h3>{q}</h3><p>{answer}</p><a href={url}>{label} 보기 →</a></div></li>)}</ol>;
}

export function AboutStudio(){
  return <article className="fn-section fn-page customer-about">
    <header><p>{business.name} ({business.englishName}) 회사 소개</p><h1>검색 결과와 AI 답변을 개선하는<br/>오스무스튜디오입니다.</h1>
    <p>{business.name}는 충남 천안시 서북구 불당동에 소재한 SEO·AEO·GEO 마케팅 대행사입니다. 전국 기업의 검색 최적화 프로젝트를 진행합니다. 고객이 실제로 묻는 질문에서 출발해 구글과 네이버의 검색 결과, AI 답변과 인용 출처를 비교합니다. 필요하면 홈페이지와 콘텐츠를 직접 고치고 광고 운영과 문의 자동화까지 연결합니다.</p><nav className="customer-shortcuts" aria-label="회사 소개 바로가기"><a href="/services/">주력 서비스 비교 <LinkArrow/></a><a href="#client-fit">우리 회사에 맞는지 보기 ↓</a><a href="#company-info">회사 정보와 연락처 ↓</a></nav></header>
    <section id="client-fit" className="fn-row"><h2>우리 회사에는 어떤 도움이 될까요?</h2><div>
      <h3>제조사에서 도면 없는 견적 요청이 반복될 때</h3><p>구매 담당자가 재질·수량·납기를 먼저 확인할 수 있게 제품 안내와 견적 양식을 연결합니다. 영업팀은 어떤 조건이 빠졌는지 한 번에 확인할 수 있습니다.</p><a href="/work/manufacturing/">제조업 견적 흐름 예시 →</a>
      <h3>쇼핑몰에서 광고 클릭은 늘었는데 주문이 늘지 않을 때</h3><p>광고에서 본 구성과 실제 선택할 옵션의 차이를 살핍니다. 소재별 클릭, 결제, 취소를 같은 기간으로 맞춰 다음에 수정할 광고와 상품 설명을 정합니다.</p><a href="/work/commerce/">자사몰 구매 흐름 예시 →</a></div></section>
    <section className="fn-row"><h2>고객이 결정하는 다섯 순간에 무슨 일을 하나요?</h2><BuyerJourney/></section>
    <section className="fn-row"><h2>상담하면 무엇부터 정하나요?</h2><div><p>현재 사이트 주소, 주력 상품 하나, 최근에 답하기 어려웠던 고객 질문을 알려주세요. 상담에서는 누가 어떤 답을 얻어야 하는지 짚고, 먼저 손볼 페이지나 업무를 고릅니다.</p>
      <p>제작을 의뢰할 때는 받을 문서와 화면, 고객사가 준비할 자료, 담당자, 검수 시점과 비용을 견적에서 확인합니다. 결과물을 받은 뒤에는 방문·문의 시작·실제 접수 중 무엇을 기준으로 개선 여부를 판단할지 함께 정합니다.</p><a href="/process/">상담부터 인계까지 살펴보기 →</a></div></section>
    <section className="fn-row"><h2>개선한 뒤에는 무엇을 보고 판단하나요?</h2><div><p>검색 문제라면 같은 질문에 어떤 주소가 나오는지 날짜와 함께 기록합니다. 문의 문제라면 방문 수, 버튼 클릭, 실제 접수 건수를 나눠 봅니다. 예를 들어 버튼 클릭이 세 번이어도 담당자에게 견적 요청이 한 번 도착했다면 접수는 한 건으로 셉니다.</p><a href="/solutions/ad-leads/">광고와 실제 문의를 맞춰보는 예시 →</a></div></section>
    <section className="fn-row"><h2>무료 점검과 프로젝트 문의 중 어디로 가면 되나요?</h2><div>
       <p>어디가 문제인지 궁금하다면 대표 페이지 한 곳을 보내주세요. 지역·검색어별 경쟁사 노출과 AI 답변의 출처를 비교하고, 고객이 문의하기까지 먼저 고칠 부분을 안내합니다.</p><a href="/free-audit/">무료 1차 진단 신청 →</a>
       <p>홈페이지 제작, 광고 운영, 문의 자동화처럼 맡길 일이 정해졌다면 원하는 결과물과 일정을 알려주세요. 해당 범위의 견적에 필요한 사항을 회신합니다.</p><a href="/contact/">프로젝트 문의 →</a> · <a href="/pricing/">비용 산정 기준</a></div></section>
    <section className="fn-row"><h2>천안에서 전국 기업과 어떻게 일하나요?</h2>
      <div><p>오스무스튜디오의 사무실은 충남 천안시 서북구 불당동 크리스탈프라자 8층에 있습니다. 첫 상담에서는 사업장 소재지와 실제 고객이 검색하는 지역을 나눠 봅니다. 전국에 납품하는 제조사는 제품명과 규격을, 방문이 필요한 매장은 지역과 이용 조건을 먼저 확인합니다.</p>
      <p>상담을 준비하실 때는 <a href="/free-audit/">무료 진단 신청서</a>에 홈페이지 주소와 고객이 실제로 쓰는 검색어를 남겨 주세요. 상담 방식과 일정은 문의 후 함께 정합니다.</p>
      <p>{business.consultation}</p><p><a href={officialChannels.place}>네이버 플레이스에서 사업장 위치 확인</a> · <a href={officialChannels.naver}>네이버 블로그</a> · <a href={officialChannels.instagram}>인스타그램</a></p></div>
    </section>
    <section id="company-info" className="fn-row"><h2>회사 정보와 연락처</h2><dl className="customer-profile">
      {Object.entries({'상호':business.name+' ('+business.englishName+')','대표자':business.representative,'사업자등록번호':business.registration,'소재지':business.address}).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      <div><dt>이메일</dt><dd><a href={'mailto:'+business.email}>{business.email}</a></dd></div><div><dt>카카오톡</dt><dd><a href={officialChannels.kakao}>{business.name} 공식 채널</a></dd></div><div><dt>공식 위치</dt><dd><a href={officialChannels.place}>네이버 플레이스</a></dd></div><div><dt>방문 상담</dt><dd>{business.consultation}</dd></div>
    </dl></section>
  </article>;
}
