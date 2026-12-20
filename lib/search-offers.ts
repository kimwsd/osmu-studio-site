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
    description:'AI가 회사를 추천한 답변과 공식 홈페이지를 인용한 답변을 나눠 봅니다. 한국어 응답 12건의 관측 자료와 천안 업체 검색 예시로 보고서 검증법을 확인하세요.',
    output:'질문별 답변·출처 비교표, 수정 권고와 재관측 기록',
    scope:'질문 수, 비교할 AI 서비스와 관측 횟수를 정합니다. 공식 페이지 수정과 정기 보고를 포함할지는 별도로 협의합니다.'
  }
];

export const searchRevision = new Set([
  '/', '/about', '/services', '/services/3eo', '/services/ax', '/tools/audit',
  '/solutions/brand-check', '/services/website', '/services/onpage', ...searchOffers.map(item=>item.path)
]);
