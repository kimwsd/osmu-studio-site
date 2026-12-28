import hospitalAgencyScope from './editorial/hospital-seo-aeo-geo-agency-scope.json';
import visibilityTools from './editorial/seo-score-search-visibility-tools.json';
import websiteInquiryBudget from './editorial/website-inquiry-budget-field.json';
import {revisedInsights} from "./search-brief";
import adBudgetScenario from './editorial/ad-budget-conversion-scenario.json';
import adRevenueScenario from './editorial/ad-impressions-ctr-cvr-revenue.json';
import {withReaderEdition} from './editorial/reader-edition';
import {withDecisionExample} from './editorial/decision-examples';
import {ga4LeadEditorial,insightArticles,originalGa4LeadSummary,originalGa4LeadTitle} from './insight-guides';
import cmsSnapshot from './cms-snapshot.json';
import moduAiLaunch from './editorial/modu-ai-korea-marketing.json';
import toktokLocalBusiness from './editorial/toktok-doctor-local-business.json';
import moduAiSourceCheck from './editorial/modu-ai-source-check.json';
import localAiNaverPlace from './editorial/local-ai-naver-place.json';
import adotAllCallGuide from './editorial/adot-all-call-guide.json';
import toktokChatgptComparison from './editorial/toktok-doctor-chatgpt-comparison.json';
import aiBrandCorrection from './editorial/ai-brand-correction.json';
import naverBriefing from './editorial/naver-briefing-source-overlap.json';
import gangnamDermatology from './editorial/gangnam-dermatology-booking-information.json';
import cheonanGeoGuide from './editorial/cheonan-geo-agency-selection-guide.json';
import moduAiWebsiteChecklist from './editorial/modu-ai-website-checklist.json';
import type {ContentBlock} from './cms-types';
import b2bSaasPricing from './editorial/b2b-saas-pricing-ai-search.json';
export const services = [
 {"slug": "3eo", "name": "3EO 검색 최적화", "en": "SEO · AEO · GEO", "tag": "검색과 AI를 잇는 기반", "intro": "SEO·AEO·GEO를 함께 설계해 검색엔진이 읽는 페이지, 질문에 답하는 콘텐츠, AI가 참조할 브랜드 근거를 정리합니다.", "audience": "검색과 AI 답변에서 서비스가 정확하게 발견되고 설명될 기반을 만들려는 기업", "problem": "검색 페이지와 AI 답변의 정보가 따로 관리되면 같은 브랜드가 서로 다른 내용으로 설명됩니다.", "deliverables": ["기술·콘텐츠·브랜드 정보 통합 진단표", "검색 의도와 고객 질문별 페이지 설계", "본문·메타·내부 링크·구조화 데이터 개선안", "검색 실적과 AI 언급·인용 관측표"], "included": ["SEO: 접근·색인·정규 URL과 검색 의도 점검", "AEO: 질문에 직접 답하는 문단과 FAQ 설계", "GEO: 공식 정보·출처·브랜드 설명의 일관성 정비", "합의한 페이지 개선과 동일 조건의 재검사"], "excluded": "검색 순위·특정 AI 추천이나 인용 보장은 제공하지 않습니다. 광고 매체비, 별도 웹사이트 재구축과 대량 콘텐츠 제작은 범위를 나누어 협의합니다.", "input": "도메인, 우선 서비스, 공식 자료와 실제 고객 질문, 접근 가능한 검색·분석 자료", "cost": "고객 질문을 몇 개의 검색·AI 서비스에서 확인할지 정합니다. 점검한 페이지의 글이나 기능을 직접 수정하고 다시 확인하는 일까지 맡길지도 비용에 영향을 줍니다.", "measure": "검색 노출·클릭·색인, AI의 브랜드 언급·공식 URL 인용·추천, 실제 문의를 구분해 기록합니다."},
 {"slug": "consulting", "name": "마케팅 컨설팅", "en": "Diagnosis & strategy", "tag": "실행 전에 방향부터", "intro": "현재의 검색·웹사이트·콘텐츠·마케팅을 진단하고, 목표와 자원에 맞는 전략과 실행 우선순위를 함께 정합니다.", "audience": "무엇부터 개선할지 결정하거나 내부 실행팀의 방향과 판단 기준이 필요한 기업", "problem": "채널과 도구는 늘어나는데 지금 해결할 문제와 먼저 투자할 일이 분명하지 않습니다.", "deliverables": ["현재 상황과 근거를 담은 진단 보고서", "목표·고객 질문·채널 역할 정리", "우선순위별 실행 로드맵", "실행 담당자용 가이드와 측정 기준"], "included": ["목표·고객·보유 자산과 운영 제약 확인", "공개 자료와 승인된 자사 데이터 분석", "영향·근거·투입 자원에 따른 개선 순서 설계", "전략 설명과 실행팀 전달을 위한 검토 세션"], "excluded": "콘텐츠 제작·웹 개발·광고 운영 대행은 컨설팅과 별도 범위로 정합니다. 확정되지 않은 성과나 기간을 보장하지 않습니다.", "input": "사업·서비스 소개, 현재 고민, 기존 홈페이지와 운영 채널, 공유 가능한 검색·광고·분석 자료", "cost": "고객이 어디에서 우리를 찾는지 살펴볼 채널과 서비스 수, 확인할 기록, 담당자 인터뷰와 후속 상담 범위를 정합니다.", "measure": "진단 근거, 의사결정 기준, 실행 담당자·우선순위·측정 방법이 명확하게 전달됐는지 확인합니다."},
 {slug:'website',name:'웹사이트 구축',en:'Search-ready websites',tag:'발견에서 문의까지',intro:'SEO·AEO·GEO를 고려해 고객 질문과 검색 수요를 페이지 구조로 만들고, 반응형 개발·콘텐츠·문의 측정까지 연결하는 웹사이트를 구축합니다.',audience:'새 사이트가 필요하거나 기존 홈페이지의 구조와 문의 경로를 개선하려는 기업',problem:'보기 좋은 화면만으로는 서비스 범위와 의뢰 조건을 모두 설명하기 어렵습니다.',deliverables:['검색 의도별 사이트맵·페이지 기획서','반응형 웹사이트·서비스·블로그 템플릿','페이지 원고·메타·구조화 데이터','이벤트 정의서·출시 QA·운영 인수인계'],included:['검색 수요·고객 여정·질문을 반영한 정보 구조','공개 HTML·반응형·접근성을 고려한 개발','본문·FAQ·출처·메타·사이트맵·구조화 데이터','합의한 GA4·GTM·UTM 및 문의 연동 검수'],excluded:'도메인·호스팅·유료 도구 비용과 별도 운영 업무는 계약 범위에서 구분합니다.',input:'브랜드 원본, 서비스 정보, 기존 도메인·URL, 승인된 사례와 이미지',cost:'만들 화면 수와 디자인 범위, 직접 글을 바꾸는 기능이나 신청 양식이 필요한지 확인합니다. 원고와 사진이 준비돼 있는지도 견적에 반영합니다.',measure:'공개 HTML·URL·모바일 문의, 동의 전후 계측과 성공·실패·중복 처리 시나리오를 검수합니다. 검색·AI 노출은 이후 별도 관측합니다.'},
 {slug:'content',name:'콘텐츠 기획 · 발행',en:'Content that answers',tag:'답이 쌓이는 공간',intro:'탐색부터 비교·결정까지, 고객의 질문을 중심으로 콘텐츠를 축적합니다.',audience:'블로그를 운영하지만 글과 실제 서비스의 연결이 부족한 기업',problem:'발행 수가 늘어도 고객이 다음으로 읽을 글과 상담할 서비스를 찾기 어려울 수 있습니다.',deliverables:['질문군·편집 캘린더','질문형 콘텐츠 원고','출처·작성 책임 정보','관련 서비스·글 연결 구조'],included:['고객 의도와 콘텐츠 공백 분석','원자료에 근거한 원고 작성','작성자·검수·변경 이력 설계','콘텐츠 갱신 및 발행 계획'],excluded:'인터뷰·촬영·유료 자료 구매는 필요한 범위를 확인해 별도 협의합니다.',input:'서비스 원자료, 상담 질문, 공개 가능 사례, 검수 담당자',cost:'발행할 글 수와 조사할 내용, 제공할 수 있는 원자료를 확인합니다. 인터뷰가 필요한지, 누가 사실을 확인할지도 함께 정합니다.',measure:'페이지별 노출·클릭·읽기 행동과 관련 문의를 각각 관측합니다.'},
 {slug:'performance',name:'퍼포먼스 마케팅',en:'Performance with context',tag:'실행과 학습',intro:'광고 소재와 랜딩페이지, 전환 정의를 한 흐름으로 설계합니다.',audience:'Meta·Google 광고를 운영하며 유입 이후의 결과를 점검하려는 기업',problem:'광고 클릭은 늘지만 어떤 유입이 실제 문의로 이어지는지 설명하기 어렵습니다.',deliverables:['캠페인·소재 테스트 계획','랜딩 개선안','채널별 UTM 기준','기간·분모를 밝힌 운영 리포트'],included:['목표 행동과 유효 문의 정의','타깃·메시지·소재 가설 설정','랜딩페이지와 캠페인 일치 검토','관측 결과에 따른 개선 실험'],excluded:'광고 매체비와 별도 영상·촬영 제작비는 운영 수수료와 구분합니다.',input:'매체 계정, 제품·서비스 정보, 예산 범위, 기존 전환 데이터',cost:'광고를 게재할 매체, 집행 규모와 운영 기간을 정합니다. 새 광고를 몇 개 만들지, 클릭 후 보이는 페이지도 고칠지 확인합니다.',measure:'클릭·접수·유효 문의·계약을 같은 기간 기준으로 나누어 봅니다.'},
 {slug:'analytics',name:'데이터 측정 · 분석',en:'Measurement & analytics',tag:'판단할 수 있는 데이터',intro:'GA4·GTM·UTM·Meta Pixel·CAPI의 역할을 설계하고 검증해 유입, 고객 행동과 실제 문의·구매를 판단할 수 있는 측정 기반을 만듭니다.',audience:'방문자 수는 알지만 문의·계약으로 이어지는 흐름을 확인하기 어려운 기업',problem:'버튼 클릭을 접수로 세거나 태그가 중복되면 보고서의 숫자가 실제 업무와 달라집니다.',deliverables:['이벤트·전환 정의서','태그 구현 및 QA 기록','UTM 운영 규칙','리포트·대시보드 설계'],included:['측정 목표·이벤트 정의와 UTM 운영 규칙','GA4·GTM 설정 및 중복 검증','Meta Pixel·CAPI 연결 범위 설계와 수신 검수','동의 범위와 개인정보 제외 점검','접수·CRM 집계와 차이 분석'],excluded:'CAPI 서버 호스팅·유료 연결 도구·CRM 구독료·대규모 데이터웨어하우스 개발은 별도 범위입니다.',input:'계정 권한, 테스트 가능한 폼, 유효 문의 기준, CRM 집계',cost:'문의·예약·구매 중 어떤 행동을 집계할지 정합니다. 사이트 구조, 고객관리 장부와 연결할 범위, 보고서를 받을 주기도 견적에 반영합니다.',measure:'테스트 시나리오의 예상 횟수와 수신·저장 결과를 비교합니다.'}
];
export const serviceGroups=[
 {id:'search',name:'검색·AI 최적화',description:'발견되는 기반과 실행의 방향',slugs:['3eo','consulting']},
 {id:'experience',name:'웹·콘텐츠',description:'이해와 선택을 돕는 접점',slugs:['website','content']},
 {id:'growth',name:'마케팅·데이터',description:'유입부터 결과까지 이어지는 실행',slugs:['performance','analytics']}
];
export const solutions=[
 {slug:'b2b-saas',name:'B2B · SaaS',label:'복잡한 서비스를 명확하게',desc:'기능을 나열하는 소개를 넘어, 도입 목적과 비교 기준을 설명해야 합니다.',questions:['누가 어떤 상황에서 도입하나요?','기존 업무와 어떻게 연결되나요?','비교·검토에 어떤 근거가 필요한가요?'],plan:['고객 직무별 질문을 서비스 페이지에 연결','기능·활용 상황·도입 조건을 구분','자료 탐색에서 상담까지의 경로 측정'],service:['3eo','content','analytics']},
 {"slug": "manufacturing", "name": "제조 · 산업", "label": "사양과 공급 조건을 구매 검토로", "desc": "제조 기업의 제품 사양·적용 환경·공급 조건을 구매자가 비교할 수 있는 웹사이트와 기술 콘텐츠로 정리하고, 견적 문의에 필요한 정보를 설계합니다.", "questions": ["우리 현장에 쓸 수 있나요?", "어떤 규격과 공급 조건인가요?", "샘플·견적에는 무엇이 필요한가요?"], "plan": ["제품과 적용 환경 분류", "구매자가 비교할 페이지 구성", "기술 질문을 콘텐츠로 연결"], "service": ["website", "content", "3eo", "analytics"]},
 {"slug": "it-tech", "name": "IT · Tech", "label": "기술의 가치를 도입 판단으로", "desc": "IT·테크 기업의 기술 설명을 사용 환경·도입 조건·운영 책임으로 풀어내고, 기술 담당자와 의사결정자가 각자 필요한 근거를 찾는 페이지와 콘텐츠를 설계합니다.", "questions": ["이 기술이 어떤 업무를 해결하나요?", "현재 시스템과 연결할 수 있나요?", "보안·운영 조건을 확인할 수 있나요?"], "plan": ["도입 환경과 담당자 질문 수집", "기능과 적용 시나리오 연결", "기술 콘텐츠와 내부 링크 구성"], "service": ["website", "content", "3eo", "analytics"]},
 {"slug": "social-impact", "name": "소셜 임팩트", "label": "확인할 수 있는 가치와 참여", "desc": "소셜 임팩트 조직의 사업 목적·활동 방식·확인 가능한 결과를 구분해 설명하고, 참여자·파트너·구매자가 자신의 역할과 다음 행동을 찾는 웹사이트와 콘텐츠를 설계합니다.", "questions": ["어떤 문제와 변화를 다루나요?", "어떤 활동과 근거가 있나요?", "내가 참여할 방법은 무엇인가요?"], "plan": ["사업 목적과 대상별 질문 정리", "참여 목적별 페이지 구성", "근거를 갖춘 활동 기록 제작"], "service": ["website", "content", "3eo", "analytics"]},
 {slug:'commerce',name:'이커머스 · 브랜드',label:'탐색을 구매 판단으로',desc:'고객이 비교하는 기준을 상품과 콘텐츠에 반영하고 구매 전후의 행동을 확인합니다.',questions:['우리 제품은 누구에게 맞나요?','대안과 비교할 때 어떤 조건이 다른가요?','광고 유입이 어디에서 멈추나요?'],plan:['카테고리·상품 정보의 중복과 누락 점검','고객 고민별 콘텐츠와 상품 연결','캠페인·구매 이벤트 정의와 대조'],service:['3eo','content','performance']},
 {slug:'professional',name:'전문 서비스',label:'전문성을 신뢰의 근거로',desc:'고객이 이해할 수 있는 설명과 검증 가능한 정보를 통해 상담 판단을 돕습니다.',questions:['상담 전에 어떤 자료가 필요한가요?','업무의 포함·제외 범위는 어디까지인가요?','누가 내용을 작성하고 검토했나요?'],plan:['서비스 범위와 전문가 책임 정보 정리','질문 중심의 안내·비교 콘텐츠 설계','상담 동선과 유효 문의 정의'],service:['3eo','website','content']},
 {slug:'local',name:'지역 기반 비즈니스',label:'지역의 질문과 만나는 접점',desc:'실제 위치·영업·서비스 정보를 일관되게 정리하고 방문과 예약의 판단을 돕습니다.',questions:['어느 지역에 서비스를 제공하나요?','영업시간과 이용 조건이 정확한가요?','예약으로 연결되는 경로가 있나요?'],plan:['웹사이트와 공식 프로필의 정보 대조','지역·서비스별 실제 고객 질문 정리','예약·전화 클릭을 실제 접수와 구분'],service:['website','3eo','analytics']},
 {slug:'new-business',name:'새롭게 시작하는 기업',label:'처음부터 연결된 기반',desc:'서비스 구조, 웹사이트, 콘텐츠와 측정 기준을 함께 준비합니다.',questions:['무엇을 먼저 공개해야 하나요?','현재 준비된 근거는 무엇인가요?','공개 이후 무엇부터 측정하나요?'],plan:['핵심 서비스·문의 페이지 먼저 구성','근거 있는 콘텐츠와 공식 정보 정리','기준선이 없는 지표는 첫 관측부터 기록'],service:['website','3eo','analytics']},
 {slug:'growth',name:'다음 성장을 준비하는 기업',label:'쌓인 자산의 다음 단계',desc:'기존 유입과 콘텐츠를 검토하고 개선 효과를 확인할 수 있는 순서로 실행합니다.',questions:['어떤 페이지가 유효 문의에 기여하나요?','사이트 변경으로 유입이 줄었나요?','무엇을 유지하고 무엇을 개선하나요?'],plan:['기존 URL·검색·전환 기준선 보존','영향과 근거에 따라 개선 순서 지정','같은 조건으로 재검사와 변화 관측'],service:['3eo','performance','analytics']}
];
export const faqs=[
 {q:'OSMU STUDIO와 3EO는 어떤 관계인가요?',a:'OSMU STUDIO(오스무스튜디오)는 서비스를 제공하는 회사명입니다. 3EO는 SEO·AEO·GEO를 함께 다루는 OSMU STUDIO의 핵심 서비스입니다. 웹사이트, 콘텐츠와 측정을 이 기준으로 연결해 진단, 구축·개선, 월간 운영을 제공합니다.'},
 {q:'3EO 검색 최적화는 무엇을 제공하나요?',a:'3EO 검색 최적화는 SEO·AEO·GEO를 통합한 서비스입니다. 검색엔진의 접근·색인 조건, 질문에 직접 답하는 콘텐츠, AI가 참조할 공식 정보와 근거를 함께 점검하고 개선합니다. 검색 순위나 AI 인용을 보장하는 상품은 아닙니다.'},
 {q:'컨설팅과 실행 서비스는 어떻게 다른가요?',a:'컨설팅은 현황을 진단하고 전략·우선순위·실행 가이드를 정리하는 업무입니다. 실제 페이지 수정, 콘텐츠 제작, 광고 운영은 각 실행 서비스의 범위를 별도로 정합니다. 내부 팀이 실행할 수 있도록 컨설팅만 의뢰할 수도 있습니다.'},
 {q:'SEO, AEO, GEO는 어떻게 다른가요?',a:'SEO는 검색엔진이 콘텐츠를 발견하고 이해할 수 있는 기반을 다룹니다. AEO는 질문에 직접 답하는 정보 구조, GEO는 생성형 검색에서 이해·참조할 수 있는 브랜드 정보와 근거를 다룹니다. 세 영역은 웹사이트와 콘텐츠라는 공통 기반에서 함께 설계합니다.'},
 {q:'기존 홈페이지가 있어도 진행할 수 있나요?',a:'가능합니다. 기존 URL과 콘텐츠, 검색 접근 상태를 먼저 확인합니다. 전체 재구축이 필요한지, 특정 페이지와 문의 경로의 개선으로 충분한지 범위를 나눠 제안합니다.'},
 {q:'AI 답변 노출이나 검색 순위를 보장하나요?',a:'특정 순위·인용·추천은 보장하지 않습니다. 개선할 수 있는 기술·콘텐츠 조건과 실제 관측 결과를 구분하고, 질문과 기간을 정해 변화를 확인합니다.'},
 {q:'비용과 일정은 어떻게 정해지나요?',a:'페이지와 콘텐츠 수, 기존 사이트 상태, 필요한 연동, 자료 준비 및 검수 범위에 따라 결정됩니다. 상담에서 우선순위와 포함·제외 항목을 정한 후 견적과 일정을 안내합니다.'},
 {q:'진행 전에 어떤 자료를 준비해야 하나요?',a:'공식 사이트 주소, 주요 서비스, 현재 고민과 목표를 먼저 알려주세요. 검색·분석 계정은 진단 범위가 정해진 뒤 필요한 권한만 요청합니다. 비밀번호를 공유할 필요는 없습니다.'}
];
export const categories=['전체','SEO','AEO · GEO','웹사이트','콘텐츠','퍼포먼스','데이터 분석'];
export const sourceLinks={google:'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',ai:'https://developers.google.com/search/docs/appearance/ai-features',schema:'https://developers.google.com/search/docs/appearance/structured-data/sd-policies',canonical:'https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls',ga:'https://support.google.com/analytics/answer/9322688',utm:'https://support.google.com/analytics/answer/10917952'};
export type Article={blocks?:ContentBlock[];cover?:string;coverAlt?:string;author?:string;seoTitle?:string;seoDescription?:string;ogImage?:string;modified?:string;cmsId?:string;related?:string[];slug:string;title:string;category:string;summary:string;date:string;service:string;read:string;sections:{title:string;body:string;list?:string[];note?:string;table?:{caption:string;headers:string[];rows:string[][]};links?:{name:string;url:string}[]}[];sources:{name:string;url:string}[]};
export const seedArticles:Article[]=insightArticles;
// Normalize only first-party hosts and routes the public router canonicalizes.
export function canonicalContentHref(value:string){
 const match=value.match(/^https?:\/\/(?:www\.)?osmu-studio\.com(?=\/|[?#]|$)/i);
 const local=match?value.slice(match[0].length):value;
 if(!match&&!/^\/(?![\/\\])/.test(local))return value;
 if(/^\/[\/\\]/.test(local)||local.startsWith('\\'))return value;
 const at=local.search(/[?#]/);
 const path=at<0?local:local.slice(0,at);
 const suffix=at<0?'':local.slice(at);
 const normalized=!path?'/':/^\/(?:about|services|solutions|work|insights|pricing|process|faq|resources|tools|contact|free-audit)(?:\/[a-z0-9-]+)*$/.test(path)?path+'/':path;
 return (match?'https://www.osmu-studio.com':'')+normalized+suffix;
}
// Keep the public casebooks consistent when the CMS snapshot is refreshed.
function casebookCopy(article:Article):Article {
 if(article.slug!=='search-to-content-casebook'&&article.slug!=='industry-ai-search-casebook')return article;
 const revise=(text:string)=>text.replace(/가상\s*사례/g,'예시');
 return {...article,summary:revise(article.summary),seoDescription:article.seoDescription&&revise(article.seoDescription),
  blocks:article.blocks?.map(block=>block.text?{...block,text:revise(block.text)}:block)};
}
const publishedArticles:Article[]=cmsSnapshot.initialized?(cmsSnapshot.articles as Article[]).map(casebookCopy):seedArticles;
const launchArticle=moduAiLaunch as Article;
const missingEditorial=[hospitalAgencyScope as Article,visibilityTools as Article,websiteInquiryBudget as Article,b2bSaasPricing as Article,gangnamDermatology as Article,adBudgetScenario as Article,adRevenueScenario as Article,launchArticle,toktokLocalBusiness as Article,moduAiSourceCheck as Article,localAiNaverPlace as Article,adotAllCallGuide as Article,toktokChatgptComparison as Article,aiBrandCorrection as Article,naverBriefing as Article,cheonanGeoGuide as Article,moduAiWebsiteChecklist as Article].filter(a=>!publishedArticles.some(p=>p.slug===a.slug));
export const articles:Article[]=(missingEditorial.length?[...missingEditorial,...publishedArticles].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)):publishedArticles).map(a=>({
 ...a,
 ...(['industry-ai-search-casebook','search-to-content-casebook'].includes(a.slug)&&Date.parse(a.modified||a.date)<Date.parse('2026-12-28T09:39:00+09:00')
    ?{modified:'2026-12-28T09:39:00+09:00'}:{}),
 ...(a.slug==='ga4-lead-not-click'&&a.title===originalGa4LeadTitle&&a.summary===originalGa4LeadSummary&&!a.seoTitle
   ?{...ga4LeadEditorial,modified:Date.parse(a.modified||a.date)>Date.parse(ga4LeadEditorial.modified)?a.modified||a.date:ga4LeadEditorial.modified}:{}),
 blocks:a.blocks?.filter(block=>!(
  a.slug==='skincare-refill-price-ai-report' && block.type==='links' &&
  ['customer-search-beauty-index','refill-7','nv-beauty-18'].includes(block.id)
 )).map(block=>block.type==='links'&&block.text?{...block,text:block.text.split('\n').map(line=>{
  const at=line.indexOf(' | ');
  return at<0?line:line.slice(0,at+3)+canonicalContentHref(line.slice(at+3));
 }).join('\n')}:block),
 sources:a.sources.map(link=>({...link,url:canonicalContentHref(link.url)})),
 sections:a.sections.map(section=>section.links?{...section,links:section.links.map(link=>({...link,url:canonicalContentHref(link.url)}))}:section)
})).map(withDecisionExample).map(withReaderEdition).map(a=>revisedInsights.includes(a.slug)&&Date.parse(a.modified||a.date)<Date.parse('2026-12-25T17:15:00+09:00')?{...a,modified:'2026-12-25T17:15:00+09:00'}:a);
export const nav=[{name:'Desk',href:'/tools',children:[['3EO Desk 전체 보기','/tools'],['웹사이트 자가 점검','/tools/checklist'],['서비스 시작점 찾기','/tools/plan-finder'],['UTM 링크 만들기','/tools/utm-builder'],['검색·공유 미리보기','/tools/share-preview']]},{name:'About',href:'/about',children:[['회사소개','/about'],['일하는 방식','/process']]},{name:'Services',href:'/services',children:services.map(s=>[s.name,'/services/'+s.slug])},{name:'Solutions',href:'/solutions',children:solutions.map(s=>[s.name,'/solutions/'+s.slug])},{name:'Insights',href:'/insights',children:[['전체 인사이트','/insights'],['실무 가이드','/resources'],['프로젝트 기록','/cases']]},{name:'Resources',href:'/resources',children:[['자료실','/resources'],['서비스 찾아보기','/tools/plan-finder'],['웹사이트 자가 점검','/tools/checklist'],['비용·일정 안내','/pricing']]}];
const deskNav=nav.shift()!;nav.push(deskNav);
export const routes=['/tools','/tools/utm-builder','/tools/share-preview','/','/about','/process','/services','/solutions','/insights','/resources','/cases','/contact','/pricing','/faq','/privacy','/terms','/admin','/tools/plan-finder','/tools/checklist',...services.map(s=>'/services/'+s.slug),...solutions.map(s=>'/solutions/'+s.slug),...articles.map(a=>'/insights/'+a.slug),...categories.slice(1).map((_,i)=>'/insights/category/'+['seo','aeo-geo','website','content','performance','analytics'][i])];
