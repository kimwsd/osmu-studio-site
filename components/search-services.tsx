import {ReportSample} from "./search-brief";
import {DecisionAnswer} from './decision-answer';
import {SearchBrief} from './search-choices';
import {searchOffers} from '@/lib/search-offers';
import {ServiceScope} from './service-comparison';
import styles from './search-services.module.css';

function AnswerExample(){
  return <>
    <section className="fn-row"><h2>AEO 대행사에 맡기면 무엇을 받나요?</h2><div>
      <p>답변 최적화(AEO)는 고객이 묻는 조건에 정확히 답할 수 있도록 원문을 정리하는 작업입니다. 견적을 비교할 때는 질문 한 건을 골라 기존 문장, 수정안, 근거 자료, 승인 담당자와 재확인 날짜까지 요청하세요.</p>
      <p>원고를 전달받은 뒤 누가 가격표와 신청 화면까지 수정할지도 정합니다. <a href="/pricing/#scope-implement">직접 수정 범위</a>와 <a href="/insights/seo-aeo-geo-difference/">SEO·AEO·GEO의 차이</a>를 함께 확인하세요.</p>
    </div></section>
    <section className="fn-row">
      <h2>천안 AEO 대행사를 고를 때 어떤 답변을 요청할까요?</h2>
      <div>
        <p>같은 질문에 대한 수정 전후 문장과 판단 근거를 요청해 보세요. 예를 들어 천안의 조명 매장에 고객이 “불당동인데 배송비에 설치비도 들어가나요?”라고 물었다고 가정해 보겠습니다.</p>
        <dl className={styles.proof}>
          <div><dt>기존 안내</dt><dd>천안 전 지역 무료 배송 및 설치 가능</dd></div>
          <div><dt>수정 예시</dt><dd>불당동까지 배송은 무료입니다. 설치비는 별도이며, 천장 높이와 조명 수량을 알려주시면 설치 견적을 드립니다.</dd></div>
          <div><dt>검수 근거</dt><dd>배송 정책에서 무료 지역을, 설치 견적서에서 별도 요금과 필요한 정보를 확인합니다. 요금이 확정되지 않았다면 금액을 임의로 쓰지 않습니다.</dd></div>
        </dl>
        <p>배송과 설치 조건을 구분하는 예시입니다. 실제 원고는 담당자가 확인한 정책을 기준으로 작성합니다.</p>
      </div>
    </section>
    <section className="fn-row"><h2>수정한 답변을 어디에 넣나요?</h2><div>
      <p>설치비처럼 구매를 결정하는 조건은 제품 가격 가까이에 둡니다. 견적 신청서에는 천장 높이와 조명 수량을 적을 수 있게 하고, FAQ에는 추가 비용이 생기는 상황을 정리합니다.</p>
      <p>오스무는 상담에서 반복된 질문을 모아 페이지별로 기존 문장, 수정문, 근거 문서와 승인 담당자를 기록합니다. 공개 후에는 같은 질문이 다시 들어온 비율을 이전과 같은 기간으로 비교합니다. 문의 수가 적으면 개별 상담 기록도 함께 봅니다.</p>
      <a className="fn-intake-switch" href="/insights/service-page-answers/">서비스 소개에서 답해야 할 다섯 가지 질문 →</a>
    </div></section>
    <section className="fn-row"><h2>상담 기록을 전부 보내야 하나요?</h2><div>
      <p>이름과 연락처를 뺀 질문 몇 개, 현재 안내 페이지와 최신 정책이면 첫 상담을 시작할 수 있습니다. 질문이 많다면 구매를 미루게 만든 조건부터 고릅니다.</p>
      <p>설명을 바꾼 뒤 AI가 어느 문서를 근거로 삼는지도 궁금하다면 <a href="/services/geo/">GEO 출처 분석</a>에서 확인할 수 있습니다.</p>
    </div></section>
  </>
}

function CitationExample(){
  return <>
    <section className="fn-row"><h2>GEO 대행사의 보고서에서 인용 횟수를 어떻게 읽나요?</h2><div>
      <p>한 답변에 같은 회사의 링크가 두 개 있어도 그 회사가 인용된 응답은 한 건입니다. 공식 주소를 포함한 응답 수를 전체 유효 응답 수로 나누고, 추천 여부와 실제 방문은 따로 봅니다.</p>
      <p>2026년 12월 28일 오스무스튜디오가 DataForSEO로 한국어 Google AI 모드에 대행사·업종 관련 검색어 16개를 한 번씩 조회했습니다. 자사 주소가 참조 목록에 포함된 응답은 3건이었습니다.</p>
      <dl className={styles.proof}>
        <div><dt>지역 질문</dt><dd>천안 AEO·GEO·SEO 대행사 질문에 모두 <a href="/cheonan/">천안 가이드</a>가 붙었습니다. 천안 GEO 질문에는 <a href="/insights/cheonan-geo-agency-selection-guide/">선정 기준 글</a>도 함께 나왔습니다.</dd></div>
        <div><dt>지역명 없는 질문</dt><dd>‘AEO 대행사’, ‘GEO 대행사’, ‘SEO대행사’ 세 응답의 참조 목록에는 자사 링크가 없었습니다.</dd></div>
        <div><dt>해석 범위</dt><dd>한 시점의 자사 관측입니다. 표본은 지역·업종 질문을 포함하므로 전체 시장의 노출률이나 고객사의 성과를 뜻하지 않습니다.</dd></div>
      </dl>
      <p><a href="/images/research/osmu-google-ai-20261228.csv" download>질문 16개와 공식 출처 관측표 내려받기 (CSV)</a> · <a href="/insights/ai-citation-measurement/">언급·추천·인용 계산법</a></p>
    </div></section>
    <section className="fn-row"><h2>답변 12건 중 11건에 출처가 붙었습니다. 누구의 링크일까요?</h2><div>
      <p>오스무가 2026년 11월 29일 한국어 질문 3개를 모델 4개의 웹 검색 API로 확인한 결과입니다. 11건은 출처가 표시된 횟수입니다. 이 수치만으로 특정 브랜드가 인용된 횟수나 추천 순위를 알 수 없습니다.</p>
      <p>작은 표본으로 기록 방식을 확인한 실험이며 일반 사용자의 검색 화면이나 구글 AI 개요는 조사에 포함하지 않았습니다.</p>
      <p><a className="fn-intake-switch" href="/insights/korean-ai-citation-field-study/">질문 원문과 판정 기준 보기 →</a></p>
      <a href="/images/research/osmu-ai-observations-2026-11-29.csv" download>관측 자료 내려받기 (CSV)</a>
    </div></section>
    <section className="fn-row"><h2>천안 GEO 대행사에 요청할 보고서 예시</h2><div>
      <p>‘천안 전세 보증금 반환 변호사’와 ‘천안 전세금 못 받았을 때 상담’으로 검색합니다. 법률사무소 이름을 넣지 않고 의뢰인의 표현에 따라 어떤 업무 분야와 상담 안내가 표시되는지 비교합니다.</p>
      <dl className={styles.proof}>
        <div><dt>브랜드 언급</dt><dd>같은 이름을 쓰는 다른 지역 사무소는 제외합니다. 답변에 나온 사무소의 위치와 취급 분야를 공식 소개와 대조합니다.</dd></div>
        <div><dt>추천 여부</dt><dd>사무소 이름만 나열했는지, 임차인의 보증금 반환 상담과 연결해 설명했는지 구분합니다.</dd></div>
        <div><dt>공식 출처</dt><dd>출처를 열어 상담 준비 자료와 비용 안내가 있는지 봅니다. 일반 소개만 있다면 구체적인 상담 조건은 미확인으로 남깁니다.</dd></div>
      </dl>
    </div></section>
    <section className="fn-row"><h2>보고서를 받은 뒤에는 무엇을 고치나요?</h2><div>
      <p>담당 변호사가 확인한 상담 범위와 준비 자료를 업무 분야별 페이지에 추가합니다. 같은 질문과 모델, 검색 설정으로 다시 확인하고 날짜별로 답변과 출처를 보관합니다. 특정 추천이나 인용은 보장하지 않습니다.</p>
      <p>한 페이지의 정보부터 대조하려면 <a href="/solutions/brand-check/">홈페이지 GEO 진단</a>을, 실제 질문에 대한 원고가 필요하면 <a href="/services/aeo/">AEO 답변 편집</a>을 확인하세요.</p>
    </div></section>
  </>
}

function SeoExample(){
 return <><section className="fn-row"><h2>SEO 대행사 견적에 개발과 배포도 포함되나요?</h2><div>
  <p>검색엔진 최적화(SEO) 진단은 검색에 잡히지 않는 이유와 수정 순서를 찾는 일입니다. 오스무의 정밀 진단에서 코드 변경은 별도 견적입니다. 직접 수정까지 의뢰할 때는 변경할 주소와 배포 후 확인할 검색어를 함께 정합니다.</p>
  <p>예를 들어 진료표를 이전하면 개발 담당자가 예전 주소와 새 주소를 연결하고, 검색 담당자는 색인된 대표 주소와 병원명을 제외한 검색 클릭을 비교합니다. 병원에서는 예약 신청과 실제 확정을 구분합니다. <a href="/insights/seo-agency-cost-quote-checklist/">SEO 대행 비용과 견적 비교 기준</a></p>
 </div></section><section className="fn-row">
   <h2>진료 안내가 검색에 안 보이면 어디부터 고칠까요?</h2>
   <div>
    <p>병원 홈페이지를 바꾼 뒤 ‘오산 토요일 정형외과’ 검색으로 들어오던 초진 문의가 줄었다면 이전 진료 안내 주소부터 확인합니다.</p>
    <dl className={styles.proof}>
     <div><dt>수집</dt><dd>기존 진료표 주소가 오류를 내거나 첫 화면으로만 이동한다면 새 진료표에 연결하고 메뉴 링크도 고칩니다.</dd></div>
     <div><dt>색인</dt><dd>검색 차단 설정을 살피고 대표 주소와 사이트맵이 같은 진료 안내 페이지를 가리키는지 확인합니다.</dd></div>
     <div><dt>검색어</dt><dd>‘병원 소개’처럼 모호한 제목 대신 지역과 진료과를 적습니다. 토요일 진료 시간과 초진 접수 마감은 본문에서 나눠 안내합니다.</dd></div>
    </dl>
   </div>
 </section></>
}

export function SearchOffer({offer}:{offer:typeof searchOffers[number]}){
  const aeo=offer.key==='aeo', seo=offer.key==='seo';
  return <article className={'fn-section fn-page '+styles.offer}>
    <header>
      <a className="fn-intake-switch" href="/services/3eo/">← SEO·AEO·GEO 통합 진단</a>
      <h1>{seo?'SEO 검색엔진 최적화로 고객이 찾는 페이지를 연결합니다':aeo?'AEO 답변 최적화로 고객의 질문에 정확히 답하세요':'GEO 분석으로 AI가 인용한 출처를 확인하세요'}</h1>
      <p>{seo?'구글과 네이버에 페이지가 등록되지 않은 경우와 검색 결과에 보여도 클릭이 적은 경우를 구분합니다. 오스무가 주소별 원인을 찾고 사이트 구조와 콘텐츠를 고칩니다.':aeo?'오스무는 고객이 결정을 미룬 질문을 찾아 홈페이지의 답변을 고칩니다. 가격, 서비스 범위, 예외 조건을 한 번에 이해할 수 있도록 원고와 검수표를 드립니다.':'오스무는 생성형 AI가 회사를 어떻게 소개하고 어떤 링크를 인용했는지 대조합니다. 질문별로 답변과 근거를 기록하고, 공식 홈페이지에서 먼저 고칠 내용을 제안합니다.'}</p>
      <a className="fn-button" href="#quote-scope">견적 기준 보기 ↓</a>
    </header>
    <SearchBrief path={offer.path}/>
    {seo?<SeoExample/>:aeo?<AnswerExample/>:<CitationExample/>}
    {offer.key==="geo"&&<ReportSample/>}<DecisionAnswer path={offer.path}/>
    <ServiceScope path={offer.path}/>
    <div className="fn-actions"><a className="fn-button" href="/contact/?service=3eo">{seo?'SEO 검색 최적화':aeo?'답변 편집':'AI 인용 분석'} 상담하기 →</a>
      <a className="fn-intake-switch" href="/free-audit/">무료 1차 진단 신청</a></div>
  </article>
}
