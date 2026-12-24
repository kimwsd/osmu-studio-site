export const searchServices = [
  {
    key: 'aeo', code: 'AEO', name: '답변 엔진 최적화', href: '/services/aeo/',
    question: 'AI가 가격이나 이용 조건을 잘못 설명하나요?',
    action: '고객이 묻는 말에 맞춰 상품 설명과 FAQ에 답과 예외 조건을 함께 적습니다.',
    prepare: '반복되는 고객 질문과 최신 요금표나 운영 정책',
    output: '질문별 답변 원고와 근거표',
    check: '바꾼 문장을 실제 정책과 대조하고, 같은 질문에 대한 답변이 정확해졌는지 확인합니다.',
    guide: '/insights/service-page-answers/', read: '서비스 소개에 꼭 필요한 다섯 가지 답'
  },
  {
    key: 'seo', code: 'SEO', name: '검색엔진 최적화', href: '/services/seo/',
    question: '구글과 네이버에서 제품 페이지가 안 보이나요?',
    action: '검색엔진이 페이지를 읽고 등록할 수 있는지 확인한 뒤 검색어와 제목, 본문을 맞춥니다.',
    prepare: '검색에 노출할 페이지 주소와 고객이 쓰는 검색어',
    output: '주소별 수집·색인 진단표와 수정 순서',
    check: '수정한 주소가 검색에 등록됐는지 먼저 보고, 검색어별 노출과 클릭 변화를 비교합니다.',
    guide: '/insights/seo-indexing-versus-ranking/', read: '색인 문제와 검색 순위 문제 구별하기'
  },
  {
    key: 'geo', code: 'GEO', name: '생성형 엔진 최적화', href: '/services/geo/',
    question: 'AI가 우리 브랜드를 소개해도 다른 사이트를 인용하나요?',
    action: 'ChatGPT와 Gemini가 인용한 페이지를 열어 보고 공식 사이트에서 빠진 근거를 찾습니다.',
    prepare: 'AI에 물어본 질문과 공식 제품·서비스 안내 주소',
    output: '브랜드 언급·추천·인용 출처 비교표',
    check: '같은 질문과 검색 설정으로 다시 확인하고, 회사 이름이 나온 경우와 공식 링크가 붙은 경우를 구분합니다.',
    guide: '/insights/ai-citation-measurement/', read: '브랜드 언급과 공식 사이트 인용 구분하기'
  }
] as const;
