import {industries} from './industry-solutions';
import {searchOffers} from './search-offers';
import edition from './edition-index.json';
import scenarios from '../scripts/work-scenarios.json';
import {solutions} from './content';
export const insightCategories=[['seo','SEO'],['aeo-geo','AEO · GEO'],['website','웹사이트'],['content','콘텐츠'],['performance','퍼포먼스'],['analytics','데이터 분석']] as const;
export const categoryGuides:Record<string,{description:string;href:string;label:string}>={
  seo:{description:'검색 결과에 페이지가 없다면 수집과 색인부터 확인하세요. 이미 노출된다면 검색어와 제목이 고객의 질문에 맞는지 살펴보세요.',href:'/services/seo/',label:'SEO 검색엔진 최적화 진단 범위'},
  'aeo-geo':{description:'AI가 브랜드를 언급한 답변과 공식 페이지를 출처로 연결한 답변을 구분해 보세요. 질문별 인용 기록과 제품 정보 비교 사례를 모았습니다.',href:'/solutions/brand-check/',label:'검색·AI 브랜드 진단'},
  website:{description:'홈페이지를 개편할 때 지켜야 할 기존 주소와 고객이 구매를 멈추는 단계를 점검하세요. 공개 전후에 확인할 항목을 정리했습니다.',href:'/services/website/',label:'홈페이지 제작과 검수 과정'},
  content:{description:'상담에서 반복되는 질문을 어느 페이지에서 어떻게 답할지 정해 보세요. 견적 조건과 서비스 범위, 기존 글을 고칠 기준을 다룹니다.',href:'/services/journey/',label:'고객 검색 여정 설계'},
  performance:{description:'캠페인 링크를 구분하고 광고비와 매출을 같은 기준으로 비교하세요. 예산을 늘리기 전에 유효 문의와 구매를 추적하는 방법을 확인하세요.',href:'/services/performance/',label:'퍼포먼스 마케팅 운영 방식'},
  analytics:{description:'상담 버튼을 누른 횟수와 실제 접수 건수가 다를 때는 측정 시점부터 확인하세요. GA4 유입 기록과 고객 접수 내역을 대조하는 방법을 다룹니다.',href:'/services/analytics/',label:'데이터 분석과 전환 측정'}
};
export const workCases=scenarios;
export const publishedMeta:Record<string,{title:string;description:string}>={
  ...edition,
  ...Object.fromEntries(searchOffers.map(item=>[item.path,{title:item.title,description:item.description}])),
  '/faq':{title:'자주 묻는 질문',description:'일정과 견적, 프로젝트 시작 전에 준비할 자료를 확인하세요.'},
  '/resources':{title:'실무 자료와 가이드',description:'서비스 선택과 웹사이트 점검에 필요한 자료를 모았습니다.'},
  ...Object.fromEntries(insightCategories.map(([slug,label])=>['/insights/category/'+slug,{title:label+' 인사이트',description:categoryGuides[slug].description}])),
  '/work':{title:'업종별 작업 사례',description:'고객 문의 한 건을 따라가며 견적 검토표, 예약 회신, 광고 비교표 등 결과물 예시와 준비 자료, 비용과 일정을 정하는 기준을 살펴보세요.'},
  ...Object.fromEntries(Object.entries(industries).map(([id,{title,description}])=>['/solutions/'+id,{title,description}])),
  '/solutions':{title:'솔루션',description:'검색·광고·문의 운영 과제와 업종에 맞는 솔루션을 찾아보세요.'},
  '/services/consulting':{title:'마케팅 컨설팅',description:'고객 질문과 현재 운영 자료를 바탕으로 우선순위와 실행 범위를 정합니다.'},
  '/process':{title:'일하는 방식',description:'상담부터 설계·실행·검수까지 오스무스튜디오의 작업 과정을 확인하세요.'},
  ...Object.fromEntries(solutions.map(s=>['/solutions/'+s.slug,{title:s.name+' 솔루션',description:s.desc}])),
  '/solutions/commerce':{title:'자사몰 광고 솔루션 · 광고 운영부터 구매 전환까지',description:'광고 클릭은 많은데 구매가 적다면 상품 페이지와 결제 흐름부터 확인하세요. 자체 운영과 대행의 선택 기준, 오스무가 제공하는 개선안을 안내합니다.'},
  ...Object.fromEntries(scenarios.map(s=>['/work/'+s.slug,{title:s.title+' | '+s.sector+' 작업 사례',description:'설계 예시. '+s.after}])),
};
