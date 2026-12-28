export const searchOffers = [
  {
    key:'aeo', path:'/services/aeo', name:'AEO 답변 최적화',
    title:'AEO 대행사 · 구매 질문과 홈페이지 답변 개선',
    description:'고객이 가격과 설치 조건을 다시 묻는 이유를 찾아 서비스 소개와 FAQ를 고칩니다. 천안 설치 업체 예시로 답변 수정 전후와 검수표를 확인하세요.',
    output:'질문별 수정 원고, 조건과 예외를 확인할 근거표',
    scope:'상담 질문 수와 고칠 페이지 수, 정책 검수 담당자를 정합니다. 원고 전달과 실제 사이트 반영 범위는 견적에서 구분합니다.'
  },
  {
    key:'geo', path:'/services/geo', name:'GEO 생성형 검색 최적화',
    title:'GEO 대행사 · AI 브랜드 언급과 공식 출처 분석',
    description:'AI가 회사를 추천한 답변과 공식 홈페이지를 인용한 답변을 나눠 봅니다. 천안 지역 상담 예시와 질문별 기록 양식으로 출처를 검증하고 공식 안내를 고치는 과정을 확인하세요.',
    output:'질문별 답변·출처 비교표, 수정 권고와 재관측 기록',
    scope:'질문 수, 비교할 AI 서비스와 관측 횟수를 정합니다. 공식 페이지 수정과 정기 보고를 포함할지는 별도로 협의합니다.'
  },
  {
    key:'seo', path:'/services/seo', name:'SEO 검색엔진 최적화',
    title:'SEO 대행사 · 구글·네이버 검색엔진 최적화와 색인 진단',
    description:'구글과 네이버에서 제품과 서비스 페이지가 보이지 않는 이유를 찾습니다. 수집·색인 진단, 검색어별 제목과 본문 개선, 변경 후 노출과 클릭을 확인하는 방법을 살펴보세요.',
    output:'주소별 수집·색인 진단표, 검색어별 수정안과 검증 기록',
    scope:'진단할 주소와 검색어 수를 정합니다. 제목과 본문 수정, 개발자가 필요한 이동 설정과 사이트맵 변경, 반영 후 재점검을 구분해 견적에 담습니다.'
  }
];

export const searchRevision = new Set([
  '/', '/about', '/services', '/services/3eo', '/services/ax', '/tools/audit',
  '/solutions/brand-check', '/services/website', '/services/onpage', ...searchOffers.map(item=>item.path)
]);
