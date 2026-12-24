import {LinkArrow} from './link-arrow';
import {business,officialChannels} from '@/lib/business';
import {DecisionAnswer} from './decision-answer';

export function CheonanGuide(){
 return <article className="fn-section local-guide">
  <header>
   <nav aria-label="현재 위치"><a href="/">홈</a> / <a href="/about/">오스무스튜디오 소개</a> / <span aria-current="page">천안 가이드</span></nav>
   <h1>천안 마케팅 대행사 선택 가이드</h1>
   <p>{business.name} ({business.englishName})는 충남 천안시 서북구 불당동에 소재한 병의원·법률·B2C·B2B 전문 마케팅 대행사입니다. 홈페이지 제작과 구글·네이버 검색 최적화, AI 답변 검수, 문의 분석을 진행합니다. 의뢰 전에는 고객이 검색한 뒤 완료해야 할 행동부터 정해 보세요.</p>
  </header>
  <DecisionAnswer path="/cheonan"/>
  <h2>제조사와 매장의 검색 경로는 어떻게 다를까요?</h2>
  <p>아래 두 가지는 작업 범위를 설명하는 설계 예시입니다.</p>
  <div className="local-pair">
   <section><h3>제조사 · 도면 견적</h3>
    <p>“천안에서 알루미늄 시제품을 소량 가공할 수 있나요?”</p>
    <ol><li>검색에서 바로 열리는 공정 페이지에 재질과 대응 가능한 규격을 적습니다.</li><li>시제품과 양산의 최소 수량이 다르면 각각 표시하고 도면 전달 방식을 안내합니다.</li><li>파일 첨부 클릭과 기술팀이 검토할 수 있는 견적 요청을 따로 집계합니다.</li></ol>
    <a href="/solutions/manufacturing/">제조업 검색과 견적 설계 <LinkArrow/></a>
   </section>
   <section><h3>지역 매장 · 방문 예약</h3>
    <p>“불당동에서 퇴근 후 체험 수업을 예약할 수 있나요?”</p>
    <ol><li>플레이스와 홈페이지의 지점명·위치·휴무일을 대조합니다.</li><li>영업 종료와 마지막 수업 시작 시간을 나누고 해당 지점 예약 화면으로 연결합니다.</li><li>예약 요청, 확정, 실제 방문을 같은 기간과 지점으로 맞춰 확인합니다.</li></ol>
    <a href="/solutions/local/">지역 검색과 예약 분석 <LinkArrow/></a>
   </section>
  </div>
  <h2>대행사에 요청할 진단 자료</h2>
  <dl>
   <dt><a href="/services/3eo/">천안 SEO 대행사 <LinkArrow/></a></dt>
   <dd>회사명을 빼고 공정이나 지역 서비스로 검색했을 때 어떤 주소가 노출되나요? 네이버와 구글의 수집·색인 상태, 수정 대상과 개발 담당자를 표시한 목록을 요청하세요.</dd>
   <dt><a href="/services/aeo/">천안 AEO 대행사 <LinkArrow/></a></dt>
   <dd>‘당일 예약 가능’이라는 안내에 마감 시간과 예외가 포함됐나요? 실제 예약 정책과 수정 전후 답변을 나란히 비교하세요.</dd>
   <dt><a href="/services/geo/">천안 GEO 대행사 <LinkArrow/></a></dt>
   <dd>AI가 추천한 지점과 연결된 원문의 지점이 같은가요? 검색한 날짜와 질문, 업체 언급, 추천 사유, 공식 링크를 분리한 보고서를 확인하세요.</dd>
  </dl>
  <h2>천안 홈페이지 제작 상담 준비</h2>
  <p>현재 홈페이지 주소, 실제 납품·방문 가능 지역, 자주 받는 질문을 알려주세요. 신규 제작은 제품 자료를, 리뉴얼은 유지할 기존 주소와 신청 경로를 함께 확인합니다. 미팅 방식과 일정은 문의 후 조율합니다.</p>
  <address>{business.name} ({business.englishName}) · {business.address}<br/><a href={'mailto:'+business.email}>{business.email}</a><br/><a href={officialChannels.place}>네이버 플레이스에서 위치 확인</a> · <a href={officialChannels.kakao}>카카오톡 상담</a></address><p>{business.consultation}</p>
  <div className="fn-actions"><a href="/contact/" className="fn-button">프로젝트 문의하기 <LinkArrow/></a><a href="/free-audit/">무료 검색 진단 신청 <LinkArrow/></a></div>
 </article>;
}
