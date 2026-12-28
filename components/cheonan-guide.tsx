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
  <h2>천안 마케팅 대행사 미팅에 어떤 자료를 가져가나요?</h2>
  <p>최근 고객이 물어본 질문 한 가지와 그 답을 제공하는 홈페이지 주소, 지도에 등록된 지점 정보를 준비하세요. 이름과 연락처는 지우고 질문만 가져오셔도 됩니다.</p>
  <dl>
   <dt>견적을 받을 때</dt><dd>현장 방문과 촬영, 원고 검토, 홈페이지 수정 중 포함된 일을 표시하고 별도 비용과 담당자를 적습니다. 방문 상담은 미리 일정을 조율합니다.</dd>
   <dt>작업을 확인할 때</dt><dd>같은 검색어로 찾은 페이지와 AI가 연결한 주소를 나란히 놓고 지점과 예약 조건이 맞는지 봅니다. <a href="/insights/cheonan-geo-agency-selection-guide/">천안 업체의 제안서와 측정 예시 보기</a></dd>
   <dt>운영을 넘겨받을 때</dt><dd>계정 소유자, 원본 파일, 수정 내역과 다음 점검일을 확인하세요. 월 보고서에는 문의 버튼 클릭과 실제 접수 건수를 따로 기록합니다.</dd>
  </dl>
  <h2>병의원과 법률사무소의 검색 경로는 어떻게 다를까요?</h2>
  <p>아래 두 가지는 작업 범위를 설명하는 설계 예시입니다.</p>
  <div className="local-pair">
   <section><h3>병의원 · 초진 예약</h3>
    <p>“천안 불당동 토요일 진료 내과”</p>
    <ol><li>지도와 홈페이지의 토요일 진료 시간을 비교합니다.</li><li>초진 접수 마감과 당일 예약 가능 여부를 나눠 표시합니다.</li><li>예약 요청과 병원에서 확정한 건수를 구분합니다.</li></ol>
    <a href="/solutions/clinic/">병의원 검색과 예약 설계 <LinkArrow/></a>
   </section>
   <section><h3>법률 · 상담 신청</h3>
    <p>“천안 전세 보증금 반환 변호사 상담”</p>
    <ol><li>임차인이 검색한 상황에 맞는 업무 분야로 연결합니다.</li><li>첫 상담 비용 확인 방법과 준비 서류를 정리합니다.</li><li>신청 후 상담 일정이 잡힌 건수를 확인합니다.</li></ol>
    <a href="/solutions/legal/">법률 검색과 상담 설계 <LinkArrow/></a>
   </section>
  </div>
  <h2>대행사에 요청할 진단 자료</h2>
  <dl>
   <dt><a href="/services/seo/">천안 SEO 대행사 <LinkArrow/></a></dt>
   <dd>회사명을 빼고 진료과나 사건 유형으로 검색했을 때 어떤 주소가 노출되나요? 네이버와 구글의 수집·색인 상태, 수정 대상과 개발 담당자를 표시한 목록을 요청하세요.</dd>
   <dt><a href="/services/aeo/">천안 AEO 대행사 <LinkArrow/></a></dt>
   <dd>‘당일 예약 가능’이라는 안내에 마감 시간과 예외가 포함됐나요? 실제 예약 정책과 수정 전후 답변을 나란히 비교하세요.</dd>
   <dt><a href="/services/geo/">천안 GEO 대행사 <LinkArrow/></a></dt>
   <dd>AI가 추천한 지점과 연결된 원문의 지점이 같은가요? 검색한 날짜와 질문, 업체 언급, 추천 사유, 공식 링크를 분리한 보고서를 확인하세요.</dd>
  </dl>
  <h2>천안 홈페이지 제작 상담 준비</h2>
  <p>홈페이지 주소, 주요 지역과 진료과 또는 법률 업무 분야를 알려주세요. 개편 시 유지할 페이지 주소와 예약·상담 경로를 함께 확인합니다.</p>
  <address>{business.name} ({business.englishName}) · {business.address}<br/><a href={'mailto:'+business.email}>{business.email}</a><br/><a href={officialChannels.place}>네이버 플레이스에서 위치 확인</a> · <a href={officialChannels.kakao}>카카오톡 상담</a></address><p>{business.consultation}</p>
  <div className="fn-actions"><a href="/contact/" className="fn-button">프로젝트 문의하기 <LinkArrow/></a><a href="/free-audit/">무료 검색 진단 신청 <LinkArrow/></a></div>
 </article>;
}
