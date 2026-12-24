import {StudioOrganization} from './studio-organization';
import {SpecialtyLinks} from './specialty-links';
import {CitationStudy} from './citation-study';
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
    <header className="studio-lead"><p>{business.name} · {business.englishName}</p>
     <h1>병의원·법률·B2C·B2B<br/><em>전문 마케팅 대행사</em></h1>
     <p>오스무스튜디오는 천안에서 전국의 병의원, 법률사무소, 소비자 브랜드와 기업을 대상으로 마케팅을 대행합니다. 고객이 검색하고 비교할 때 필요한 정보를 홈페이지와 콘텐츠에 담고, 광고를 보고 온 사람이 실제로 예약하거나 문의했는지 확인합니다.</p>
     <nav className="customer-shortcuts" aria-label="회사 소개 바로가기"><a href="#organization">조직도 ↓</a><a href="#client-fit">어떤 일을 맡길 수 있나요? ↓</a><a href="/services/">서비스 비교 <LinkArrow/></a><a href="#company-info">회사 정보와 연락처 ↓</a></nav>
    </header>
    <StudioOrganization/>
    <div id="client-fit"><SpecialtyLinks/></div>
    <section className="studio-method">
     <h2>B2B 마케팅 예시 · 제품 검색부터 견적 요청까지</h2>
     <p>예를 들어 제조사에 “알루미늄 부품 50개도 제작하나요?”라는 문의가 반복된다고 해보겠습니다. 오스무는 이 질문 하나를 따라가며 네 곳을 확인합니다.</p>
     <div>{[
      ['SEO','검색 결과에 제품이 보이나요?','구매자가 쓰는 재질·수량 표현으로 검색합니다. 제품 페이지가 빠졌다면 수집 설정과 제목, 내부 링크를 고칩니다.','주소별 진단표','3eo'],
      ['AEO','소량 주문 조건이 명확한가요?','영업팀과 최소 수량, 예외 조건을 확인합니다. 고객이 다시 전화하지 않아도 되도록 제품 설명과 FAQ를 씁니다.','질문별 답변 원고','aeo'],
      ['GEO','AI는 어디를 근거로 답하나요?','같은 질문을 AI에 묻고 연결된 주소를 엽니다. 이전 카탈로그가 인용된다면 최신 규격과 수정일을 공식 페이지에 명시합니다.','인용 출처 비교표','geo'],
      ['DATA','실제로 견적이 접수됐나요?','견적 버튼 클릭과 영업팀 접수 기록을 대조합니다. 도면과 수량이 빠져 검토하지 못한 문의도 따로 셉니다.','유입·접수 대조표','analytics']
     ].map(([code,title,body,output,slug])=><a key={code} href={'/services/'+slug+'/'}>
       <strong>{code}</strong><h3>{title}</h3><p>{body}</p><span>{output} <LinkArrow/></span>
     </a>)}</div>
    </section>
    <CitationStudy/>
    <section className="studio-pair"><h2>지금 겪는 문제에 맞는 작업을 살펴보세요</h2>
     <div><a href="/work/manufacturing/"><small>제조 · B2B</small><h3>견적을 받았는데 도면과 수량이 빠졌어요.</h3><p>제품 안내와 견적 양식을 연결해 기술팀이 바로 검토할 수 있는 조건을 정리합니다.</p><strong>견적 검토표 보기 →</strong></a>
     <a href="/work/commerce/"><small>쇼핑몰 · B2C</small><h3>배송비와 출고일을 매번 다시 설명해요.</h3><p>상품 옵션과 주문 시각에 따른 배송 약속을 상품 페이지와 상담 답변에 같은 기준으로 표시합니다.</p><strong>배송 안내 예시 보기 →</strong></a></div>
    </section>
    <section className="fn-row"><h2>진단부터 실행까지 어디까지 맡길 수 있나요?</h2><div><p>검색 결과와 AI 답변을 비교해 수정할 주소와 순서를 먼저 정합니다. 실행까지 맡기시면 홈페이지와 콘텐츠를 직접 제작하고, 필요에 따라 광고 운영과 문의 분류 자동화도 연결합니다.</p><p>첫 상담에서는 주력 상품 하나와 자주 받는 질문, 현재 페이지 주소를 알려주세요. 견적에는 수정할 화면, 원고와 개발 범위, 고객사가 준비할 자료, 검수 일정과 비용을 구분해 적습니다.</p><a href="/process/">작업 순서와 인계 방법 →</a></div></section>
    <details className="studio-journey"><summary>고객의 결정 과정 5단계와 단계별 결과물</summary><BuyerJourney/></details>
    <section className="studio-pair"><h2>어디서 시작하면 좋을까요?</h2><div>
     <a href="/free-audit/"><h3>문제부터 찾고 싶어요</h3><p>대표 페이지와 실제 검색어를 보내주세요. 경쟁사 노출과 AI 출처, 모바일 문의 경로를 보고 우선순위를 짚어드립니다.</p><strong>무료 진단 신청 →</strong></a>
     <a href="/contact/"><h3>맡길 일이 정해졌어요</h3><p>원하는 결과물과 희망 일정을 알려주시면 필요한 자료와 견적 범위를 확인해 회신합니다.</p><strong>프로젝트 문의 →</strong></a>
    </div><a href="/pricing/">비용 산정 기준 보기 →</a>　<a href="/solutions/ad-leads/">광고와 실제 문의 대조 방법 →</a></section>
    <section className="fn-row"><h2>천안에서 전국 고객과 어떻게 일하나요?</h2>
      <div><p>오스무스튜디오의 사무실은 충남 천안시 서북구 불당동 크리스탈프라자 8층에 있습니다. 첫 상담에서는 사업장 소재지와 실제 고객이 검색하는 지역을 나눠 봅니다. 병의원과 법률사무소는 방문 가능한 지역과 상담 시간, B2C 쇼핑몰은 배송 조건, 전국에 납품하는 B2B 기업은 제품명과 규격을 먼저 확인합니다.</p>
      <p>상담을 준비하실 때는 <a href="/free-audit/">무료 진단 신청서</a>에 홈페이지 주소와 고객이 실제로 쓰는 검색어를 남겨 주세요. 상담 방식과 일정은 문의 후 함께 정합니다.</p>
      <p>{business.consultation}</p><p><a href={officialChannels.place}>네이버 플레이스에서 사업장 위치 확인</a> · <a href={officialChannels.naver}>네이버 블로그</a> · <a href={officialChannels.instagram}>인스타그램</a></p></div>
    </section>
    <section id="company-info" className="fn-row"><h2>회사 정보와 연락처</h2><dl className="customer-profile">
      {Object.entries({'상호':business.name+' ('+business.englishName+')','대표자':business.representative,'사업자등록번호':business.registration,'소재지':business.address}).map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      <div><dt>이메일</dt><dd><a href={'mailto:'+business.email}>{business.email}</a></dd></div><div><dt>카카오톡</dt><dd><a href={officialChannels.kakao}>{business.name} 공식 채널</a></dd></div><div><dt>공식 위치</dt><dd><a href={officialChannels.place}>네이버 플레이스</a></dd></div><div><dt>방문 상담</dt><dd>{business.consultation}</dd></div>
    </dl></section>
  </article>;
}
