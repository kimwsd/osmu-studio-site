# 오스무 스튜디오 검색어와 페이지 구성

2026년 12월 21일 로컬 작업본 기준입니다. 5주 실행 매뉴얼의 네이버 표본과 기술 인계서, 연결된 조사표의 메타 제안을 바탕으로 기존 97개 공개 주소를 유지하고 천안 가이드 한 곳을 추가했습니다. 아래 질문은 편집한 검색 의도 예시입니다. 검색량이나 노출 순위를 실측한 목록으로 해석하지 마세요.

## 비교 기준

- [넥스트티](https://seo.ai.kr/)와 [NXTSEO](https://nxtseo.kr/)의 진단 단계와 측정 항목을 참고해 SEO 서비스에서 진단, 실제 수정, 월 운영을 구분했습니다.
- [SEOSEM](https://seosem.kr/)의 서비스 구분과 [지오믹스](https://www.geomix.kr/insights/aeo-agency-comparison-korea-2026)의 실행 범위 비교를 검토했습니다. 서비스 목록에서 검색 노출, 답변, 인용 자료를 비교하고 각각의 상세 페이지로 이동합니다.
- [더로직](https://thelogic.co.kr/blog/geo-agency-recommendation-comparison-2026)과 [엑스온](https://x-on.kr/playbook/korea-geo-agency-comparison)의 조사 조건과 비교표를 참고했습니다. 오스무의 GEO 보고서에서는 언급, 추천, 공식 주소 인용과 실제 원문 근거를 분리합니다.
- [부스트웹](https://boostweb7.com/)의 지역 서비스와 제작 과정을 확인했습니다. 천안 가이드는 제조업 도면 견적과 지역 매장 예약을 비교하는 가상 예시 두 개로 구성했습니다.
- [Google 검색의 생성형 AI 기능 안내](https://developers.google.com/search/docs/appearance/ai-features)와 [네이버 검색 콘텐츠 안내](https://searchadvisor.naver.com/guide/content-basic)를 참고했습니다. 검색어와 함께 확인할 수 있는 본문과 근거 링크를 우선했습니다.

## 확인 방법

로컬 빌드에서 `node scripts/check-search-intents.mjs`와 `node scripts/check-insights.mjs`를 실행합니다. 기본 서버는 `http://127.0.0.1:3187`입니다. 첫 검사는 사이트맵, 응답, 제목, 대표 URL, 검색 허용, 공유 URL, 구조화 데이터, 본문 질문과 링크를 대조합니다. 두 번째 검사는 인사이트의 작성자, 날짜, 이미지, JSON-LD 연결, 추천 글, 목차와 상담 양식을 검증합니다.

승인 후 배포할 때는 현재 프로젝트의 기존 빌드 절차를 사용하고 운영 도메인의 제목, 대표 주소와 사이트맵을 다시 대조합니다. 기존 공개 주소는 유지합니다. 검색엔진의 수집과 색인, 실제 검색 노출, AI의 공식 링크 인용, 상담 접수는 각각 따로 기록합니다. 같은 검색 질문과 기기, 지역, 모델 및 검색 설정을 유지하고 생성에 실패한 답변은 인용률 분모에서 제외합니다.

## 공개 페이지별 핵심어와 롱테일 질문

| 페이지 | 대표 주제 | 본문에서 답한 질문 | 연결 자료 |
| --- | --- | --- | --- |
| [/](http://127.0.0.1:3187/#decision-guide) | SEO·AEO·GEO 대행사 | 구글·네이버 검색과 AI 답변, 무엇부터 고쳐야 할까요? | [검색 최적화 서비스 비교](http://127.0.0.1:3187/services/) |
| [/cheonan/](http://127.0.0.1:3187/cheonan/#decision-guide) | 천안 마케팅 대행사 | 천안에서 홈페이지 제작과 검색 최적화를 함께 맡기려면 무엇을 비교하나요? | [홈페이지 제작과 검색 진단 견적 기준](http://127.0.0.1:3187/pricing/) |
| [/about/](http://127.0.0.1:3187/about/#decision-guide) | 천안 마케팅 스튜디오 | 홈페이지와 외부 채널에서 회사 소개가 다르면 무엇을 기준으로 맞추나요? | [천안 제조사와 매장의 의뢰 방법](http://127.0.0.1:3187/cheonan/) |
| [/services/](http://127.0.0.1:3187/services/#decision-guide) | 마케팅 대행 서비스 비교 | 검색 최적화 대행과 홈페이지 제작 중 어디에 예산을 써야 할까요? | [진단·제작·운영 비용 비교](http://127.0.0.1:3187/pricing/) |
| [/services/3eo/](http://127.0.0.1:3187/services/3eo/#decision-guide) | SEO 대행사 | 구글·네이버 SEO 대행 견적에 실제 수정도 포함되나요? | [SEO 대행 비용과 견적서 비교 방법](http://127.0.0.1:3187/insights/seo-agency-cost-quote-checklist/) |
| [/services/aeo/](http://127.0.0.1:3187/services/aeo/#decision-guide) | AEO 대행사 | AEO 마케팅을 맡기면 기존 홈페이지 답변을 어떻게 검수하나요? | [설치비 질문으로 보는 AEO와 SEO의 차이](http://127.0.0.1:3187/insights/seo-aeo-geo-difference/) |
| [/services/geo/](http://127.0.0.1:3187/services/geo/#decision-guide) | GEO 대행사 | GEO 마케팅 보고서에서 AI 추천과 홈페이지 인용을 어떻게 구분하나요? | [AI 검색 인용률을 기록하는 방법](http://127.0.0.1:3187/insights/ai-citation-measurement/) |
| [/services/website/](http://127.0.0.1:3187/services/website/#decision-guide) | SEO 최적화 홈페이지 제작 | 홈페이지 리뉴얼을 발주할 때 검색 노출은 어떻게 검수하나요? | [홈페이지 이전 URL 검수표](http://127.0.0.1:3187/insights/website-renewal-url-checklist/) |
| [/services/onpage/](http://127.0.0.1:3187/services/onpage/#decision-guide) | 온페이지 SEO 최적화 | 검색에 예전 제목과 다른 URL이 보이면 무엇을 고칠까요? | [대표 페이지의 제목과 주소 진단하기](http://127.0.0.1:3187/tools/audit/) |
| [/services/journey/](http://127.0.0.1:3187/services/journey/#decision-guide) | 고객 검색 여정 분석 | 고객이 업체를 고르기 전에 검색한 질문을 어떻게 찾나요? | [구매 단계별 검색어 지도 예시](http://127.0.0.1:3187/solutions/query-map/) |
| [/services/consulting/](http://127.0.0.1:3187/services/consulting/#decision-guide) | 마케팅 컨설팅 | 마케팅 컨설팅 첫 미팅에 어떤 데이터를 준비하면 되나요? | [첫 상담부터 결과물 인계까지](http://127.0.0.1:3187/process/) |
| [/services/content/](http://127.0.0.1:3187/services/content/#decision-guide) | 검색형 콘텐츠 제작 | 기업 블로그 글과 제품 상세페이지는 어떻게 나눠 작성하나요? | [질문에서 콘텐츠를 기획한 예시](http://127.0.0.1:3187/insights/search-to-content-casebook/) |
| [/services/performance/](http://127.0.0.1:3187/services/performance/#decision-guide) | 퍼포먼스 마케팅 대행 | 광고 클릭은 늘었는데 견적 문의가 줄면 어디를 점검하나요? | [광고비와 유효 문의 연결하기](http://127.0.0.1:3187/solutions/ad-leads/) |
| [/services/analytics/](http://127.0.0.1:3187/services/analytics/#decision-guide) | GA4 전환 분석 | GA4에서 AI 검색 유입이 실제 상담으로 이어졌는지 알 수 있나요? | [GA4와 CRM 대조 방법](http://127.0.0.1:3187/insights/ai-referral-qualified-leads-ga4/) |
| [/services/ax/](http://127.0.0.1:3187/services/ax/#decision-guide) | AX 업무 자동화 | 문의 분류와 보고서 자동화 중 어떤 업무부터 시작할까요? | [AI 문의 분류와 예외 처리](http://127.0.0.1:3187/solutions/inquiry-ai/) |
| [/pricing/](http://127.0.0.1:3187/pricing/#decision-guide) | SEO 대행 비용 | SEO·AEO·GEO 대행 비용을 같은 기준으로 비교하려면 어떻게 하나요? | [업종별 SEO 견적 체크리스트](http://127.0.0.1:3187/insights/seo-agency-cost-quote-checklist/) |
| [/contact/](http://127.0.0.1:3187/contact/#decision-guide) | 홈페이지 제작 견적 문의 | 검색 최적화 프로젝트를 문의할 때 무엇을 적어야 하나요? | [견적에 영향을 주는 작업 범위](http://127.0.0.1:3187/pricing/) |
| [/free-audit/](http://127.0.0.1:3187/free-audit/#decision-guide) | 무료 SEO 진단 신청 | 홈페이지 무료 진단에 어떤 검색어를 보내면 좋나요? | [신청 없이 홈페이지 기본 항목 점검](http://127.0.0.1:3187/tools/audit/) |
| [/process/](http://127.0.0.1:3187/process/#decision-guide) | 마케팅 대행 진행 절차 | 홈페이지 제작을 맡긴 뒤 검색 최적화 결과는 언제 확인하나요? | [제작 인계 시 확인할 검색 항목](http://127.0.0.1:3187/services/website/) |
| [/faq/](http://127.0.0.1:3187/faq/#decision-guide) | 검색 최적화 대행 FAQ | SEO 진단과 AI 검색 최적화를 동시에 의뢰해도 되나요? | [통합 검색 진단에서 받는 자료](http://127.0.0.1:3187/services/3eo/) |
| [/resources/](http://127.0.0.1:3187/resources/#decision-guide) | 마케팅 실무 자료 | 홈페이지 개편 전 어떤 자료를 먼저 내려받아야 하나요? | [홈페이지 자가 점검 시작하기](http://127.0.0.1:3187/tools/checklist/) |
| [/insights/](http://127.0.0.1:3187/insights/#decision-guide) | 검색 마케팅 인사이트 | SEO·AEO·GEO 마케팅을 처음 공부할 때 어떤 글부터 읽을까요? | [검색과 AI 답변의 차이 읽기](http://127.0.0.1:3187/insights/seo-aeo-geo-difference/) |
| [/work/](http://127.0.0.1:3187/work/#decision-guide) | 가상 마케팅 프로젝트 | 우리 업종과 비슷한 홈페이지 개선 사례는 어떻게 비교하나요? | [업종별 마케팅 솔루션](http://127.0.0.1:3187/solutions/) |
| [/solutions/](http://127.0.0.1:3187/solutions/#decision-guide) | 업종별 마케팅 솔루션 | 업종별 홈페이지 개선과 개별 진단 중 무엇을 선택할까요? | [AI가 인용한 가격과 원문 대조하기](http://127.0.0.1:3187/solutions/brand-check/) |
| [/solutions/manufacturing/](http://127.0.0.1:3187/solutions/manufacturing/#decision-guide) | 제조업 홈페이지 SEO | 제품명보다 가공 조건으로 찾는 구매자에게 무엇을 보여줘야 하나요? | [소량 발주자가 검색하는 질문](http://127.0.0.1:3187/insights/manufacturing-rfq-search-questions/) |
| [/solutions/new-business/](http://127.0.0.1:3187/solutions/new-business/#decision-guide) | 신규 브랜드 홈페이지 기획 | 검색 데이터가 없는 신제품은 어떤 키워드부터 정하나요? | [출시 전 답변 원고 가상 사례](http://127.0.0.1:3187/work/new-business/) |
| [/solutions/it-tech/](http://127.0.0.1:3187/solutions/it-tech/#decision-guide) | IT 서비스 기술 문서 SEO | API 연동 가능 여부를 검색하는 개발자에게 어떤 자료가 필요한가요? | [기술 문의 접수 가상 사례](http://127.0.0.1:3187/work/it-tech/) |
| [/solutions/local/](http://127.0.0.1:3187/solutions/local/#decision-guide) | 천안 매장 지역 검색 | 천안 매장의 네이버 플레이스 조회가 예약으로 이어지지 않으면 무엇을 볼까요? | [천안 지역 검색과 예약 경로 비교](http://127.0.0.1:3187/cheonan/) |
| [/solutions/social-impact/](http://127.0.0.1:3187/solutions/social-impact/#decision-guide) | 사회적기업 마케팅 | 사회적기업의 사업 성과를 검색으로 찾기 쉽게 공개하려면 어떻게 하나요? | [참여와 후원 경로를 나눈 가상 사례](http://127.0.0.1:3187/work/social-impact/) |
| [/solutions/growth/](http://127.0.0.1:3187/solutions/growth/#decision-guide) | 홈페이지 문의 전환율 개선 | 검색 유입은 유지되는데 상담 신청이 줄면 어떻게 분석하나요? | [모바일 문의 경로 점검](http://127.0.0.1:3187/solutions/inquiry-path/) |
| [/solutions/b2b-saas/](http://127.0.0.1:3187/solutions/b2b-saas/#decision-guide) | B2B SaaS 마케팅 | 기업용 소프트웨어 요금표에서 데모 신청을 늘리려면 어떤 정보를 넣어야 하나요? | [첫 데모 준비 메모 예시](http://127.0.0.1:3187/work/b2b-saas/) |
| [/solutions/professional/](http://127.0.0.1:3187/solutions/professional/#decision-guide) | 전문직 상담 마케팅 | 전문 서비스의 상담 신청 전에 의뢰 가능 범위를 어떻게 알릴까요? | [첫 상담 준비 가상 사례](http://127.0.0.1:3187/work/professional/) |
| [/solutions/commerce/](http://127.0.0.1:3187/solutions/commerce/#decision-guide) | 자사몰 광고 성과 분석 | 광고 관리자 매출과 자사몰 정산액은 왜 다를까요? | [손익분기 광고수익률 계산](http://127.0.0.1:3187/tools/break-even-roas/) |
| [/solutions/inquiry-path/](http://127.0.0.1:3187/solutions/inquiry-path/#decision-guide) | 모바일 문의 폼 개선 | 스마트폰에서 견적 문의 양식의 이탈 원인을 어떻게 찾나요? | [문의 화면 제작 범위](http://127.0.0.1:3187/services/website/) |
| [/solutions/brand-check/](http://127.0.0.1:3187/solutions/brand-check/#decision-guide) | 홈페이지 GEO 진단 | ChatGPT가 회사 가격을 잘못 설명하면 어느 페이지부터 고쳐야 하나요? | [GEO 대행 보고서 샘플](http://127.0.0.1:3187/services/geo/) |
| [/solutions/ad-leads/](http://127.0.0.1:3187/solutions/ad-leads/#decision-guide) | 광고 유효 문의 분석 | 같은 광고에서 중복 문의가 생기면 문의당 비용을 어떻게 계산하나요? | [접수와 전환 집계 기준](http://127.0.0.1:3187/services/analytics/) |
| [/solutions/query-map/](http://127.0.0.1:3187/solutions/query-map/#decision-guide) | 고객 검색어 분석 | 정보 탐색 키워드와 구매 직전 검색어를 어떤 페이지로 나눌까요? | [검색 질문별 콘텐츠 설계](http://127.0.0.1:3187/services/journey/) |
| [/solutions/inquiry-ai/](http://127.0.0.1:3187/solutions/inquiry-ai/#decision-guide) | AI 문의 분류 자동화 | 고객센터에서 AI가 잘못 분류한 문의를 어떻게 발견하나요? | [자동화 범위와 사람의 승인 단계](http://127.0.0.1:3187/services/ax/) |
| [/solutions/industries/beauty/](http://127.0.0.1:3187/solutions/industries/beauty/#decision-guide) | 미용실 네일 예약 마케팅 | 시술 사진을 보고 추가 요금을 묻는 고객에게 어떤 조건을 안내하나요? | [가격 조건을 명확히 쓰는 방법](http://127.0.0.1:3187/services/aeo/) |
| [/solutions/industries/dining/](http://127.0.0.1:3187/solutions/industries/dining/#decision-guide) | 음식점 단체 예약 검색 | 단체 회식 장소를 검색하는 고객은 메뉴 외에 무엇을 확인하나요? | [지역 검색부터 예약 확정까지](http://127.0.0.1:3187/solutions/local/) |
| [/solutions/industries/ecommerce/](http://127.0.0.1:3187/solutions/industries/ecommerce/#decision-guide) | 이커머스 반품 원인 분석 | 특정 옵션의 반품률이 높으면 상품 페이지에서 무엇을 바꾸나요? | [옵션별 검색 가격과 재고 점검](http://127.0.0.1:3187/insights/product-variant-price-stock-audit/) |
| [/solutions/industries/fashion/](http://127.0.0.1:3187/solutions/industries/fashion/#decision-guide) | 패션 상세페이지 사이즈 안내 | 의류와 주얼리의 실측 수치는 어떻게 비교해야 하나요? | [제품 비교 콘텐츠 기획](http://127.0.0.1:3187/services/content/) |
| [/solutions/industries/fitness/](http://127.0.0.1:3187/solutions/industries/fitness/#decision-guide) | 필라테스 체험 예약 | 체험 수업 신청과 실제 출석의 차이를 어떻게 줄일까요? | [지점별 회신 가상 사례](http://127.0.0.1:3187/work/local/) |
| [/solutions/industries/hospitality/](http://127.0.0.1:3187/solutions/industries/hospitality/#decision-guide) | 공간 대여 가격 안내 | 숙박과 공간 대여의 최종 예약 비용은 어디에서 보여줄까요? | [요금과 예외 조건 답변 검수](http://127.0.0.1:3187/services/aeo/) |
| [/solutions/industries/industrial/](http://127.0.0.1:3187/solutions/industries/industrial/#decision-guide) | 도면 견적 요청서 | 제조업 홈페이지에서 도면과 함께 받아야 할 사양은 무엇인가요? | [기술팀 견적 검토표 예시](http://127.0.0.1:3187/work/manufacturing/) |
| [/solutions/industries/professional-care/](http://127.0.0.1:3187/solutions/industries/professional-care/#decision-guide) | 병의원 초진 예약 안내 | 첫 방문 예약 페이지에서 어떤 질문에 먼저 답해야 하나요? | [첫 상담 신청 동선 점검](http://127.0.0.1:3187/solutions/inquiry-path/) |
| [/solutions/industries/wedding/](http://127.0.0.1:3187/solutions/industries/wedding/#decision-guide) | 맞춤정장 웨딩 피팅 예약 | 예식일에 맞춰 첫 피팅 상담을 예약하려면 무엇을 확인하나요? | [방문 일정과 확정 경로](http://127.0.0.1:3187/solutions/local/) |
| [/tools/](http://127.0.0.1:3187/tools/#decision-guide) | 무료 마케팅 도구 | 검색 노출과 광고 성과를 무료로 확인하려면 어떤 도구가 필요한가요? | [홈페이지 진단기 열기](http://127.0.0.1:3187/tools/audit/) |
| [/tools/audit/](http://127.0.0.1:3187/tools/audit/#decision-guide) | 홈페이지 SEO 진단기 | 무료 SEO 진단기 결과와 실제 검색 노출이 다를 수 있나요? | [색인과 검색 노출의 차이](http://127.0.0.1:3187/insights/seo-indexing-versus-ranking/) |
| [/tools/checklist/](http://127.0.0.1:3187/tools/checklist/#decision-guide) | 홈페이지 자가 점검표 | 홈페이지 점검표에서 고칠 항목이 여러 개라면 무엇이 우선인가요? | [신청 오류 확인 순서](http://127.0.0.1:3187/solutions/inquiry-path/) |
| [/tools/share-preview/](http://127.0.0.1:3187/tools/share-preview/#decision-guide) | OG 이미지 미리보기 | 카카오톡에 홈페이지를 공유했는데 이전 썸네일이 나오면 무엇을 확인하나요? | [페이지별 메타데이터 검수](http://127.0.0.1:3187/services/onpage/) |
| [/tools/utm-builder/](http://127.0.0.1:3187/tools/utm-builder/#decision-guide) | GA4 UTM 링크 만들기 | 네이버 광고와 이메일에 같은 주소를 써도 유입을 구분할 수 있나요? | [캠페인 이름 작성 규칙](http://127.0.0.1:3187/insights/utm-campaign-naming/) |
| [/tools/roas/](http://127.0.0.1:3187/tools/roas/#decision-guide) | ROAS 계산기 | 광고 매출에 취소 주문이 포함됐다면 ROAS는 어떻게 비교할까요? | [주문 원가를 반영해 비교하기](http://127.0.0.1:3187/tools/break-even-roas/) |
| [/tools/ad-budget/](http://127.0.0.1:3187/tools/ad-budget/#decision-guide) | 광고 예산 계산기 | 월 문의 목표로 일 광고비를 어떻게 예상하나요? | [클릭 단가와 전환율 계산](http://127.0.0.1:3187/tools/ad-metrics/) |
| [/tools/break-even-roas/](http://127.0.0.1:3187/tools/break-even-roas/#decision-guide) | 손익분기 ROAS 계산기 | 무료 배송을 제공하면 손익분기 광고수익률은 어떻게 바뀌나요? | [자사몰 정산 기준 비교](http://127.0.0.1:3187/solutions/commerce/) |
| [/tools/ad-metrics/](http://127.0.0.1:3187/tools/ad-metrics/#decision-guide) | CPC CPA 계산기 | 클릭당 비용이 낮은데 전환당 비용이 높아지는 이유는 무엇인가요? | [캠페인별 유효 문의 대조](http://127.0.0.1:3187/solutions/ad-leads/) |
| [/work/manufacturing/](http://127.0.0.1:3187/work/manufacturing/#decision-guide) | 제조업 견적서 가상 사례 | 도면 검토 전에 어떤 정보가 빠졌는지 어떻게 확인하나요? | [제조업 사양표와 접수 설계](http://127.0.0.1:3187/solutions/industries/industrial/) |
| [/work/it-tech/](http://127.0.0.1:3187/work/it-tech/#decision-guide) | 기술 문의 가상 사례 | 기술지원 요청에 재현 조건을 어떻게 남길까요? | [IT 서비스 문서 구성](http://127.0.0.1:3187/solutions/it-tech/) |
| [/work/b2b-saas/](http://127.0.0.1:3187/work/b2b-saas/#decision-guide) | SaaS 데모 가상 사례 | 데모 신청서에서 영업 담당자에게 넘길 핵심 질문은 무엇인가요? | [요금제와 데모 신청 설계](http://127.0.0.1:3187/solutions/b2b-saas/) |
| [/work/social-impact/](http://127.0.0.1:3187/work/social-impact/#decision-guide) | 공익 캠페인 가상 사례 | 참가 신청과 기업 협력 문의를 어떻게 분류할까요? | [사회적기업 참여 경로](http://127.0.0.1:3187/solutions/social-impact/) |
| [/work/growth/](http://127.0.0.1:3187/work/growth/#decision-guide) | 광고비 분석 가상 사례 | 유효 문의 기준으로 광고 예산을 검토하려면 어떤 표가 필요한가요? | [유입과 전환 개선 방법](http://127.0.0.1:3187/solutions/growth/) |
| [/work/new-business/](http://127.0.0.1:3187/work/new-business/#decision-guide) | 신제품 출시 가상 사례 | 첫 제품 소개에서 사용자 인터뷰를 어떻게 활용하나요? | [신규 브랜드 기획](http://127.0.0.1:3187/solutions/new-business/) |
| [/work/commerce/](http://127.0.0.1:3187/work/commerce/#decision-guide) | 쇼핑몰 배송 안내 가상 사례 | 출고일과 도착일을 혼동하는 문의를 어떻게 줄이나요? | [커머스 구매 흐름 분석](http://127.0.0.1:3187/solutions/commerce/) |
| [/work/local/](http://127.0.0.1:3187/work/local/#decision-guide) | 지역 예약 가상 사례 | 지점이 여러 곳이면 예약 문의를 어떻게 배정하나요? | [지역 매장 검색 분석](http://127.0.0.1:3187/solutions/local/) |
| [/work/professional/](http://127.0.0.1:3187/work/professional/#decision-guide) | 전문 서비스 가상 사례 | 첫 상담 전에 의뢰인이 어떤 정보를 정리하면 좋을까요? | [전문 서비스 의뢰 조건](http://127.0.0.1:3187/solutions/professional/) |
| [/insights/category/seo/](http://127.0.0.1:3187/insights/category/seo/#decision-guide) | SEO 실무 가이드 | 검색이 안 될 때 SEO 업체부터 찾아야 할까요? | [검색 진단 의뢰 범위](http://127.0.0.1:3187/services/3eo/) |
| [/insights/category/aeo-geo/](http://127.0.0.1:3187/insights/category/aeo-geo/#decision-guide) | AI 검색 최적화 가이드 | 답변이 틀린 경우와 출처가 다른 경우를 어떻게 나눌까요? | [생성형 AI 출처 분석](http://127.0.0.1:3187/services/geo/) |
| [/insights/category/content/](http://127.0.0.1:3187/insights/category/content/#decision-guide) | 고객 질문 콘텐츠 기획 | 상담에서 들은 말을 어떻게 글 제목으로 바꾸나요? | [기업 콘텐츠 제작 범위](http://127.0.0.1:3187/services/content/) |
| [/insights/category/analytics/](http://127.0.0.1:3187/insights/category/analytics/#decision-guide) | GA4 문의 추적 | 유입 분석을 시작할 때 어떤 전환부터 정의하나요? | [GA4 데이터 검수](http://127.0.0.1:3187/services/analytics/) |
| [/insights/category/performance/](http://127.0.0.1:3187/insights/category/performance/#decision-guide) | 광고 성과 비교 | 광고 소재별 성과를 나눠 보려면 어떤 이름을 통일하나요? | [소재별 UTM 주소 만들기](http://127.0.0.1:3187/tools/utm-builder/) |
| [/insights/category/website/](http://127.0.0.1:3187/insights/category/website/#decision-guide) | 홈페이지 개선 체크리스트 | 홈페이지 개편과 결제 화면 개선 중 어느 쪽이 먼저인가요? | [리뉴얼 검수 범위](http://127.0.0.1:3187/services/website/) |
| [/insights/seo-aeo-geo-difference/](http://127.0.0.1:3187/insights/seo-aeo-geo-difference/#decision-guide) | AEO 마케팅 | AEO 마케팅이란 무엇이고 SEO·GEO와 어떻게 다른가요? | [배송 정책과 설치비 답변 검수표](http://127.0.0.1:3187/services/aeo/) |
| [/insights/ai-citation-measurement/](http://127.0.0.1:3187/insights/ai-citation-measurement/#decision-guide) | GEO 마케팅 | GEO 마케팅에서 AI 인용률은 어떻게 계산하나요? | [질문별 GEO 보고서 예시](http://127.0.0.1:3187/services/geo/) |
| [/insights/seo-indexing-versus-ranking/](http://127.0.0.1:3187/insights/seo-indexing-versus-ranking/#decision-guide) | SEO 마케팅 | 네이버에는 보이는데 구글에서 검색이 안 되면 어디부터 확인하나요? | [구글·네이버 진단 순서](http://127.0.0.1:3187/services/3eo/) |
| [/insights/local-ai-naver-place/](http://127.0.0.1:3187/insights/local-ai-naver-place/#decision-guide) | 네이버 플레이스 최적화 | 플레이스와 홈페이지의 휴무일이 다르면 무엇을 먼저 수정하나요? | [매장 예약 정보 점검](http://127.0.0.1:3187/solutions/local/) |
| [/insights/modu-ai-source-check/](http://127.0.0.1:3187/insights/modu-ai-source-check/#decision-guide) | 모두의 AI 출처 확인 | 업체 추천 링크가 실제 서비스의 근거인지 어떻게 확인하나요? | [AI 답변 근거 분류 방법](http://127.0.0.1:3187/services/geo/) |
| [/insights/toktok-doctor-chatgpt-comparison/](http://127.0.0.1:3187/insights/toktok-doctor-chatgpt-comparison/#decision-guide) | 톡톡박사 ChatGPT 비교 | 두 AI가 서로 다른 지점을 추천하면 무엇을 대조하나요? | [브랜드 정보 대조하기](http://127.0.0.1:3187/solutions/brand-check/) |
| [/insights/adot-all-call-guide/](http://127.0.0.1:3187/insights/adot-all-call-guide/#decision-guide) | AI 전화 예약 확인 | AI가 전화한 뒤 매장 예약이 확정됐는지 어떻게 확인하나요? | [자동 접수와 담당자 검토 구분](http://127.0.0.1:3187/solutions/inquiry-ai/) |
| [/insights/ai-brand-correction/](http://127.0.0.1:3187/insights/ai-brand-correction/#decision-guide) | AI 검색 정보 오류 수정 | 공식 정보를 고쳤는데 AI가 이전 설명을 계속 쓰면 어떻게 하나요? | [공식 답변 원고 검수](http://127.0.0.1:3187/services/aeo/) |
| [/insights/seo-agency-cost-quote-checklist/](http://127.0.0.1:3187/insights/seo-agency-cost-quote-checklist/#decision-guide) | SEO 견적서 비교 | 월 운영료가 다른 SEO 대행사 두 곳은 어떻게 비교하나요? | [일회성 진단과 월 운영 범위](http://127.0.0.1:3187/pricing/) |
| [/insights/toktok-doctor-local-business/](http://127.0.0.1:3187/insights/toktok-doctor-local-business/#decision-guide) | 톡톡박사 매장 추천 | 같은 이름을 쓰는 매장은 지점 정보를 어떻게 구분하나요? | [지역 매장 정보 점검](http://127.0.0.1:3187/solutions/local/) |
| [/insights/modu-ai-korea-marketing/](http://127.0.0.1:3187/insights/modu-ai-korea-marketing/#decision-guide) | 국내 AI 검색 마케팅 | 새로운 AI 검색 서비스가 등장하면 어떤 질문을 먼저 기록할까요? | [GEO 관측 방법](http://127.0.0.1:3187/services/geo/) |
| [/insights/saramin-seo-case-study-search-growth/](http://127.0.0.1:3187/insights/saramin-seo-case-study-search-growth/#decision-guide) | 검색 유입 증가 사례 | 다른 회사의 SEO 사례를 우리 사이트에 적용하려면 무엇을 비교하나요? | [페이지 유형별 검색 점검](http://127.0.0.1:3187/services/onpage/) |
| [/insights/ecommerce-cart-abandonment-checkout-ux/](http://127.0.0.1:3187/insights/ecommerce-cart-abandonment-checkout-ux/#decision-guide) | 장바구니 이탈률 개선 | 결제 직전 이탈과 결제 실패는 어떻게 구분하나요? | [주문 데이터 대조 방법](http://127.0.0.1:3187/solutions/commerce/) |
| [/insights/search-to-content-casebook/](http://127.0.0.1:3187/insights/search-to-content-casebook/#decision-guide) | 콘텐츠 마케팅 사례 | 기존 글을 확장할지 새 제품 가이드를 만들지 어떻게 정하나요? | [콘텐츠 기획과 제작](http://127.0.0.1:3187/services/content/) |
| [/insights/industry-ai-search-casebook/](http://127.0.0.1:3187/insights/industry-ai-search-casebook/#decision-guide) | 업종별 AI 검색 사례 | 업종에 따라 AI 답변의 검수 자료는 어떻게 달라지나요? | [구매 조건 답변 예시](http://127.0.0.1:3187/services/aeo/) |
| [/insights/google-ai-search-performance-2026/](http://127.0.0.1:3187/insights/google-ai-search-performance-2026/#decision-guide) | 구글 AI 검색 성과 | 구글 AI 검색 클릭 수를 상담 신청 수와 바로 연결해도 되나요? | [유입과 실제 접수 분석](http://127.0.0.1:3187/services/analytics/) |
| [/insights/local-seo-reviews-booking-conversion/](http://127.0.0.1:3187/insights/local-seo-reviews-booking-conversion/#decision-guide) | 지역 SEO 예약 전환 | 리뷰가 늘었는데 예약은 그대로라면 어떤 지표를 나눠 볼까요? | [지역별 예약 경로 분석](http://127.0.0.1:3187/solutions/local/) |
| [/insights/skincare-refill-price-ai-report/](http://127.0.0.1:3187/insights/skincare-refill-price-ai-report/#decision-guide) | AI 상품 가격 비교 | 리필과 본품의 가격을 AI가 비교할 때 무엇이 빠지기 쉬운가요? | [상품 추천 근거 확인](http://127.0.0.1:3187/services/geo/) |
| [/insights/manufacturing-rfq-search-questions/](http://127.0.0.1:3187/insights/manufacturing-rfq-search-questions/#decision-guide) | 제조업 소량 견적 | 최소 주문 수량을 공개하기 어려운 제조사는 어떻게 안내하나요? | [제조업 홈페이지 설계](http://127.0.0.1:3187/solutions/manufacturing/) |
| [/insights/product-variant-price-stock-audit/](http://127.0.0.1:3187/insights/product-variant-price-stock-audit/#decision-guide) | 옵션별 가격 검색 노출 | 검색 가격과 선택한 색상의 가격이 다르면 어떤 주소를 비교하나요? | [상품 페이지 정보 점검](http://127.0.0.1:3187/services/onpage/) |
| [/insights/ai-referral-qualified-leads-ga4/](http://127.0.0.1:3187/insights/ai-referral-qualified-leads-ga4/#decision-guide) | AI 유입 유효 문의 | AI 추천 방문 뒤 다시 직접 방문한 고객은 어떻게 기록하나요? | [채널별 접수 비교표](http://127.0.0.1:3187/solutions/ad-leads/) |
| [/insights/korean-ai-citation-field-study/](http://127.0.0.1:3187/insights/korean-ai-citation-field-study/#decision-guide) | 한국어 AI 인용 조사 | 출처가 붙은 응답 수와 특정 브랜드 인용 수는 왜 다른가요? | [출처와 추천을 분리하는 보고서](http://127.0.0.1:3187/services/geo/) |
| [/insights/website-renewal-url-checklist/](http://127.0.0.1:3187/insights/website-renewal-url-checklist/#decision-guide) | 홈페이지 리뉴얼 SEO | 기존 제품 페이지 여러 개를 하나로 합칠 때 어떤 주소로 보내나요? | [홈페이지 출시 전 검수](http://127.0.0.1:3187/services/website/) |
| [/insights/service-page-answers/](http://127.0.0.1:3187/insights/service-page-answers/#decision-guide) | 서비스 소개 작성법 | 서비스 페이지에 가격을 공개할 수 없을 때는 무엇을 적나요? | [상담 질문으로 답변 고치기](http://127.0.0.1:3187/services/aeo/) |
| [/insights/ga4-lead-not-click/](http://127.0.0.1:3187/insights/ga4-lead-not-click/#decision-guide) | GA4 generate_lead 설정 | 접수 완료 화면을 새로고침하면 전환이 두 번 잡힐 수 있나요? | [전환 중복 검수](http://127.0.0.1:3187/services/analytics/) |
| [/insights/content-update-not-date/](http://127.0.0.1:3187/insights/content-update-not-date/#decision-guide) | 블로그 콘텐츠 업데이트 | 오래된 글의 수정 날짜를 바꾸기 전에 무엇을 검토하나요? | [기존 콘텐츠 보완 범위](http://127.0.0.1:3187/services/content/) |
| [/insights/utm-campaign-naming/](http://127.0.0.1:3187/insights/utm-campaign-naming/#decision-guide) | UTM 캠페인 이름 규칙 | 같은 캠페인이 GA4에서 여러 줄로 표시되면 어떻게 정리하나요? | [표준 캠페인 링크 만들기](http://127.0.0.1:3187/tools/utm-builder/) |
