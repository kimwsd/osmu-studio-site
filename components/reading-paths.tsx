type Guide = [string,string,[string,string][]];
const guides:Record<string,Guide>={
 '/solutions/clinic':['예약 버튼을 누르면 초진이 확정된 걸까요?','외부 예약 화면으로 이동한 횟수와 실제 예약 확정 인원을 구분합니다. 예를 들어 같은 기간 초진 신청 20건 중 16건이 확정됐다면 확정률은 80%입니다. 아직 방문일이 오지 않은 예약은 미방문으로 세지 않습니다. 병원에서 전달받은 합계로 확인하며 환자 명단은 필요하지 않습니다.',[
 ['/insights/gangnam-dermatology-booking-information/','피부과 예약 전 환자가 확인하는 정보'],['/solutions/industries/professional-care/','진료 시간과 초진 접수 조건 안내'],['/solutions/industries/beauty/','뷰티 서비스 예약 전 선택 기준']]],
 '/solutions/legal':['법률사무소의 상담 신청과 실제 수임을 어떻게 구분하나요?','처음 접수한 달을 기준으로 중복을 뺀 신청, 취급 분야에 맞는 상담 완료, 위임계약을 나눕니다. 가령 신청 20건 중 상담을 마친 10건에서 3건을 수임했다면 신청 대비 15%, 상담 완료 대비 30%입니다. 결정 대기 건은 다음 달 같은 집단에서 다시 셉니다. 마케팅 보고서에는 당사자 이름과 사건 내용을 담지 않습니다.',[
 ['/solutions/professional/','첫 상담에서 제공하는 업무 범위 정하기'],['/insights/ga4-lead-not-click/','상담 버튼 클릭과 실제 접수 구분하기'],['/contact/?industry=legal&service=3eo#project-brief','법률사무소의 상담 경로 점검 요청']]],
 '/solutions/b2b':['견적을 보낸 뒤 발주까지 오래 걸리면 언제 성과를 보나요?','첫 문의가 들어온 달을 기준으로 30일에는 사양과 일정이 맞는 문의, 60일에는 정식 견적, 90일에는 발주를 확인하는 방식이 있습니다. 예를 들어 한 설비의 견적서를 세 번 고쳐도 영업 기회는 한 건입니다. 발주 전 견적 금액은 매출에서 제외합니다.',[
 ['/solutions/it-tech/','기술 연동 조건을 공개하는 방법'],['/insights/manufacturing-rfq-search-questions/','제조사 견적에 필요한 질문'],['/solutions/social-impact/','여러 기관이 함께 결정하는 프로젝트의 신청 경로']]],
 '/solutions/b2c':['구매가 늘어도 매출이 그대로라면 무엇을 대조할까요?','같은 기간에 결제한 주문을 기준으로 전액 환불과 일부 환불을 구분합니다. 결제 45건 중 5건을 전액 환불했다면 남은 주문은 40건입니다. 일부 환불은 주문 수를 유지하고 금액에서만 뺍니다. 배송비와 쿠폰을 포함했는지 정산표와 맞춰 보세요.',[
 ['/solutions/industries/ecommerce/','상품 정보와 결제 조건 맞추기'],['/solutions/industries/dining/','매장 방문과 예약 확인'],['/solutions/industries/fitness/','체험 신청과 실제 방문 비교'],['/solutions/industries/hospitality/','숙박 예약 전 이용 조건 안내'],['/solutions/industries/wedding/','피팅 일정과 상담 신청 연결']]],
 '/services/website':['처음 만드는 홈페이지와 리뉴얼은 무엇부터 다를까요?','처음이라면 고객이 확인할 정보와 마지막에 누를 버튼부터 정합니다. 기존 사이트는 검색으로 들어오는 주소와 광고 도착지, 문의 기록을 먼저 보존합니다. 한 화면의 문제가 원인이라면 그 부분만 고친 뒤 다시 확인합니다.',[
 ['/solutions/new-business/','첫 홈페이지의 메뉴와 문의 경로 정하기'],['/insights/website-renewal-url-checklist/','리뉴얼 전에 보존할 주소 목록'],['/contact/?service=website#project-brief','홈페이지 제작 비용과 일정 문의']]],
 '/services/geo':['어떤 자료가 실제로 인용됐는지 확인할 수 있나요?','답변 본문에 등장한 이름과 실제 출처 주소를 구분합니다. 출처를 열어 문장의 근거와 적용 날짜를 대조하고, 답변에 링크가 없으면 출처를 확인하지 못했다고 기록합니다.',[
 ['/insights/modu-ai-website-checklist/','AI 검색에 공개되는 홈페이지 정보 점검'],['/insights/naver-briefing-source-overlap/','네이버 웹 결과와 AI 브리핑 출처 대조 기록']]],

 '/services/3eo':['검색 결과에 예전 주소가 보이면 무엇부터 확인하나요?','예전 주소를 열어 같은 내용의 새 페이지로 이동하는지 확인하세요. 이어서 새 페이지의 표준 URL과 사이트맵 주소를 비교합니다. 두 주소가 일치해도 검색엔진의 마지막 수집일이 변경 전이면 이전 주소가 보일 수 있습니다.',[
 ['/tools/checklist/','페이지별 제목과 본문 점검하기'],['/tools/share-preview/','검색 제목과 공유 문구 비교하기'],['/services/consulting/','여러 페이지에 걸친 수정 순서 정하기']]],
 '/tools/checklist':['체크한 항목이 실제로 작동하는지 어떻게 확인하나요?','모바일에서 고객이 자주 묻는 질문 하나를 골라 보세요. 첫 방문자가 답을 찾은 뒤 문의 화면까지 갈 수 있는지 확인하고, 막힌 화면의 주소와 빠진 정보를 기록하세요.',[
 ['/tools/share-preview/','링크를 열기 전 보이는 문구 확인하기'],['/solutions/growth/','방문은 있지만 상담으로 이어지지 않는 경로 점검하기']]],
 '/tools/share-preview':['공유 카드가 예상과 다르면 어디를 확인하나요?','최종 도착 주소의 og:title과 og:image를 확인하세요. 이미지 주소가 로그아웃 상태에서도 열리는지 확인한 뒤, 기존 대화에 남은 카드와 새로 공유한 링크를 비교하세요.',[
 ['/tools/checklist/','도착 페이지의 제목과 설명 점검하기'],['/tools/utm-builder/','외부 채널별 공유 링크 만들기']]],
 '/tools/utm-builder':['링크가 제대로 기록되는지 어떻게 시험하나요?','예를 들어 같은 뉴스레터의 상단과 하단 버튼을 비교한다면 출처와 매체, 캠페인은 같게 두고 소재만 top과 bottom으로 구분하세요. 두 링크를 각각 열어 이동 후에도 utm_content 값이 유지되는지 확인합니다.',[
 ['/services/analytics/','링크 클릭과 실제 문의 기록 대조하기'],['/tools/share-preview/','링크에 표시될 제목과 이미지 확인하기']]],
 '/solutions/growth':['방문 수가 같은데 문의가 줄었다면 무엇을 비교하나요?','유입이 가장 많은 페이지에서 같은 기간의 모바일 방문, 문의 버튼 클릭, 접수 완료 건수를 차례로 대조하세요. 클릭만 줄었다면 안내 문구와 버튼 위치를, 접수만 줄었다면 입력 오류와 완료 화면을 먼저 살펴보세요.',[
 ['/tools/checklist/','모바일에서 문의까지 직접 점검하기'],['/services/consulting/','개선할 화면과 측정 기준 정하기']]],

 '/resources':['어떤 자료부터 보면 좋을까요?','고객이 검색한 뒤 어디에서 결정을 멈췄는지에 따라 확인할 자료가 달라집니다.',[
 ['/services/3eo/','홈페이지가 검색과 AI 답변에 어떻게 나오는지 진단하기'],
 ['/insights/industry-ai-search-casebook/','제조·커머스·지역 서비스 등 12개 업종의 구매 질문 비교하기'],
 ['/insights/search-to-content-casebook/','고객의 질문을 제품 설명과 콘텐츠로 바꾸는 사례 보기'],
 ['/insights/utm-campaign-naming/','광고 링크의 출처와 캠페인 이름 통일하기'],
 ['/tools/break-even-roas/','광고비를 늘리기 전에 주문당 비용 계산하기'],
 ['/tools/share-preview/','검색과 SNS에 표시되는 제목·이미지 미리 보기'],['/faq/','의뢰 전에 확인할 서비스 범위와 준비 자료']]],
 '/services':['의뢰 범위를 어떻게 정하나요?','원인을 아직 모른다면 상담 기록과 유입 경로부터 검토하세요. 원인이 명확하다면 해당 단계만 골라 의뢰할 수 있습니다.',[
 ['/services/consulting/','우선순위가 불분명할 때 받는 마케팅 컨설팅'],
 ['/services/journey/','고객이 브랜드를 알기 전에 하는 질문 찾기'],
 ['/services/3eo/','검색 노출과 AI 인용을 따로 진단하는 방법'],
 ['/services/performance/','광고 클릭과 실제 접수를 비교하는 운영 방식']]],
 '/insights/category/aeo-geo':['AI가 업체 이름을 말하면 출처로 인용된 걸까요?','답변에 브랜드가 등장해도 연결된 자료는 다른 회사의 글일 수 있습니다. 답변 문장과 링크를 같이 저장하고 원문이 그 설명을 뒷받침하는지 확인하세요.',[
 ['/insights/ai-citation-measurement/','브랜드 언급과 자사 URL 인용을 구분하는 기록법'],
 ['/insights/korean-ai-citation-field-study/','한국어 질문 12개 응답의 출처 표시 관측'],
 ['/insights/industry-ai-search-casebook/','업종별 구매 질문에 맞춰 어떤 자료를 공개할지 고르기'],
 ['/insights/search-to-content-casebook/','발견 단계의 질문을 실제 콘텐츠로 바꾸는 방법'],
 ['/services/3eo/','검색 색인과 AI 답변 인용을 함께 검증하는 3EO 진단'],
 ['/services/consulting/','검색·콘텐츠·광고 중 먼저 해결할 일을 정하는 컨설팅']]],
 '/insights/category/analytics':['문의 버튼 클릭과 실제 상담이 다르면 어디부터 볼까요?','먼저 같은 기간을 정해 접수 성공 건수와 중복을 제외한 문의 기록을 비교하세요. 이후 유입 채널별로 나눠야 특정 광고나 AI 검색의 기여를 과대평가하지 않습니다.',[
 ['/insights/utm-campaign-naming/','채널별 캠페인 링크를 구분하는 규칙'],
 ['/solutions/ad-leads/','광고 클릭부터 상담 접수까지 대조하는 방법'],
 ['/services/performance/','유효 상담과 광고비를 함께 판단하는 퍼포먼스 마케팅']]],
 '/insights/category/content':['고객이 같은 질문을 반복하면 새 글을 써야 할까요?','이미 서비스 소개를 본 고객도 묻는 질문이라면 해당 페이지에서 먼저 답하세요. 여러 제품을 비교하거나 실제 적용 과정을 찾는 질문에는 별도 사례가 유용합니다.',[
 ['/insights/search-to-content-casebook/','질문에 맞춰 글과 영상의 형식을 선택한 12가지 예시'],
 ['/insights/skincare-refill-price-ai-report/','용량이 다른 제품을 같은 기준으로 비교한 자료'],
 ['/insights/service-page-answers/','상담 전에 고객이 비교하는 다섯 가지 답변을 서비스 페이지에 담기'],
 ['/insights/industry-ai-search-casebook/','업종별 구매 질문과 공개할 자료를 비교하기'],
 ['/services/journey/','구매 단계별 질문을 찾고 홈페이지의 답변과 연결하는 방법']]],
 '/services/journey':['고객의 질문을 어떤 페이지로 연결할까요?','견적을 문의하는 고객에게는 최소 수량과 납기 조건이, 서비스 비교 단계에는 포함 범위와 결과물 예시가 먼저 필요합니다.',[
 ['/insights/service-page-answers/','서비스 소개에서 먼저 답할 다섯 질문'],
 ['/insights/manufacturing-rfq-search-questions/','소량 생산과 견적 질문을 정리한 제조업 예시'],
 ['/insights/category/content/','기존 글을 보강할지 새로 쓸지 판단하기']]],
 '/services/consulting':['검색과 광고 중 무엇부터 개선할까요?','고객이 우리를 처음 발견하는 경로가 부족한지, 방문 후 비교할 정보가 부족한지 구분합니다. 최근 질문과 접수 기록을 함께 보면 다음 작업을 정하기 쉽습니다.',[
 ['/services/journey/','검색 질문과 상담 전 검토 단계 연결하기'],
 ['/services/3eo/','검색·AI 진단에서 받는 결과물'],
 ['/insights/category/analytics/','상담 접수와 채널별 유입 비교하기']]],
 '/services/performance':['광고를 늘리기 전에 어떤 숫자를 확인하나요?','제품 판매가 목적이면 원가와 배송비를 제외한 공헌이익을, 문의가 목적이면 중복을 제외한 유효 상담당 비용을 먼저 확인하세요.',[
 ['/tools/roas/','같은 기간의 매체별 광고수익률 비교하기'],
 ['/tools/utm-builder/','광고 소재별 추적 링크 만들기'],
 ['/tools/break-even-roas/','광고비를 회수할 수 있는 매출 기준 계산하기'],
 ['/insights/utm-campaign-naming/','광고 소재별 유입을 구분하는 UTM 작성법'],
 ['/solutions/ad-leads/','클릭과 실제 문의를 연결하는 방법']]],
 '/solutions/industries/fashion':['상품 사진을 본 뒤 구매를 망설이는 이유는 무엇일까요?','착용 사진 속 색상과 구매 화면의 기본 옵션이 다르면 같은 상품인지 확인하기 어렵습니다. 사진에 연결한 옵션의 재고와 가격, 모델 착용 사이즈와 제품 실측을 함께 확인하세요.',[
 ['/insights/product-variant-price-stock-audit/','색상을 바꿀 때 가격과 재고가 맞는지 확인하기'],
 ['/insights/skincare-refill-price-ai-report/','상품 구성에 따라 달라지는 단위 가격 비교 사례']]],
 '/tools/roas':['광고 매출이 늘었는데 이익은 왜 줄었을까요?','광고 수익률이 같아도 할인과 배송비로 주문당 남는 금액이 줄면 이익이 줄 수 있습니다. 실제 판매가와 주문당 비용으로 가능한 광고비를 다시 계산해 보세요.',[
 ['/tools/break-even-roas/','손익분기 ROAS 계산하기'],['/services/performance/','매출과 이익을 함께 보는 광고 운영 범위']]],
 '/tools/break-even-roas':['손익분기 ROAS를 계산한 다음 무엇을 확인할까요?','계산값은 목표 설정의 출발점입니다. 실제 광고에서 어떤 방문이 주문이나 유효 상담으로 이어졌는지 확인하고 매출·변동비·광고 지출을 같은 기준으로 대조하세요.',[
 ['/services/performance/','수익성 기준에 맞춰 광고를 운영하고 검증하는 방법'],
 ['/services/consulting/','광고 효율과 판매 구조를 함께 점검해야 할 때의 컨설팅'],
 ['/insights/category/analytics/','전환과 유입 측정을 검증하는 실무 가이드']]],
 '/services/content':['콘텐츠의 역할은 어떻게 정할까요?','첫 구매 전 비교와 구매 후 사용법은 필요한 설명이 다릅니다. 고객이 해결하려는 문제와 글을 읽은 뒤 할 행동을 먼저 정하세요.',[
 ['/insights/category/content/','고객 질문을 콘텐츠로 바꾸는 기준'],['/insights/search-to-content-casebook/','제품·서비스·미디어의 콘텐츠 기획 사례'],['/insights/service-page-answers/','서비스 소개에 필요한 답변']]],
 '/services/analytics':['유입 경로가 사라질 때 무엇을 대조하나요?','외부 링크에 붙인 캠페인 이름이 최종 방문 주소까지 유지되는지 확인하고, 같은 기간의 분석 도구와 실제 접수 내역을 비교합니다.',[
 ['/tools/ad-budget/','목표 문의 수와 가용 예산 비교하기'],
 ['/tools/ad-metrics/','CPM·CTR·전환율과 목표 CPA 비교하기'],['/insights/category/analytics/','측정 오류를 발견하는 데이터 분석 가이드'],['/insights/ai-referral-qualified-leads-ga4/','AI 추천 방문과 유효 문의 구분하기'],['/insights/utm-campaign-naming/','캠페인 이름 표준화하기']]],
 '/services/onpage':['검색 제목과 공유 이미지도 함께 점검할까요?','대표 주소, 검색 결과의 제목, SNS 공유에 사용하는 설명과 이미지는 각각 확인해야 합니다.',[
 ['/tools/share-preview/','검색 결과와 SNS 공유 카드 미리 보기'],['/tools/audit/','페이지의 대표 주소와 메타 정보 점검하기']]],
 '/solutions/local':['업종별로 어떤 지역 검색 정보를 공개해야 할까요?','업종에 따라 고객이 확인할 이용 조건과 예약 방식이 다릅니다. 실제 지점 정보와 홈페이지를 맞춰 검토하세요.',[
 ['/solutions/industries/dining/','카페와 음식점 검색·방문 안내'],['/solutions/industries/fitness/','필라테스·피트니스 수업과 예약 안내'],['/solutions/industries/hospitality/','숙박·공간 대여 조건 비교'],['/solutions/industries/wedding/','맞춤정장·웨딩 상담 및 피팅 일정'],['/solutions/industries/professional-care/','병의원·전문직 상담과 방문 안내'],['/insights/local-seo-reviews-booking-conversion/','지역 검색과 실제 예약 전환을 비교하는 방법']]],
 '/solutions/brand-check':['AI 답변의 어느 부분부터 검증하나요?','가격과 제공 지역처럼 구매에 영향을 주는 문장을 먼저 고릅니다. 답변이 링크한 페이지에서 같은 옵션과 조건을 설명하는지 확인하세요.',[
 ['/insights/category/aeo-geo/','AI 검색과 출처 확인 방법'],['/insights/ai-citation-measurement/','반복 측정할 때 보관할 항목']]]
};
export function ReadingPaths({path}:{path:string}){
 const guide=guides[path];
 if(!guide)return null;
 const [title,answer,links]=guide;
 return <aside className="fn-section fn-reading" aria-labelledby="reading-title"><h2 id="reading-title">{title}</h2><p>{answer}</p><ul>{links.map(([href,label])=><li key={href}><a href={href}>{label} →</a></li>)}</ul></aside>;
}
