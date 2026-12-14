import edition from './edition-index.json';
import scenarios from '../scripts/work-scenarios.json';
import {solutions} from './content';
export const insightCategories=[['seo','SEO'],['aeo-geo','AEO · GEO'],['website','웹사이트'],['content','콘텐츠'],['performance','퍼포먼스'],['analytics','데이터 분석']] as const;
export const workCases=scenarios;
export const publishedMeta:Record<string,{title:string;description:string}>={
  ...edition,
  '/faq':{title:'자주 묻는 질문',description:'일정과 견적, 프로젝트 시작 전에 준비할 자료를 확인하세요.'},
  '/resources':{title:'실무 자료와 가이드',description:'서비스 선택과 웹사이트 점검에 필요한 자료를 모았습니다.'},
  ...Object.fromEntries(insightCategories.map(([slug,label])=>['/insights/category/'+slug,{title:label+' 인사이트',description:label+'에 관한 오스무스튜디오 실무 가이드입니다.'}])),
  '/work':{title:'업종별 작업 사례',description:'아홉 업종의 가상 프로젝트에서 적용 서비스, 결과물, 개선 전후의 판단 기준을 확인하세요.'},
  '/solutions':{title:'솔루션',description:'검색·광고·문의 운영 과제와 업종에 맞는 솔루션을 찾아보세요.'},
  '/services/consulting':{title:'마케팅 컨설팅',description:'고객 질문과 현재 운영 자료를 바탕으로 우선순위와 실행 범위를 정합니다.'},
  '/process':{title:'일하는 방식',description:'상담부터 설계·실행·검수까지 오스무스튜디오의 작업 과정을 확인하세요.'},
  ...Object.fromEntries(solutions.map(s=>['/solutions/'+s.slug,{title:s.name+' 솔루션',description:s.desc}])),
  '/solutions/commerce':{title:'자사몰 광고 솔루션 · 광고 운영부터 구매 전환까지',description:'광고 클릭은 많은데 구매가 적다면 상품 페이지와 결제 흐름부터 확인하세요. 자체 운영과 대행의 선택 기준, 오스무가 제공하는 개선안을 안내합니다.'},
  ...Object.fromEntries(scenarios.map(s=>['/work/'+s.slug,{title:s.title+' | '+s.sector+' 작업 사례',description:'가상 설계 사례. '+s.after}])),
};
