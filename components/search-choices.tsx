const choices = [
  ['/services/3eo/', 'SEO 대행', '제품명을 검색해도 우리 페이지가 안 보일 때'],
  ['/services/aeo/', 'AEO 대행', '홈페이지를 읽고도 같은 질문을 다시 할 때'],
  ['/services/geo/', 'GEO 대행', 'AI가 다른 회사의 자료를 출처로 소개할 때'],
  ['/tools/audit/', '홈페이지 SEO 진단', '공개된 주소의 제목과 검색 설정을 바로 확인할 때'],
  ['/solutions/brand-check/', '홈페이지 GEO 점검', 'AI가 설명한 가격과 실제 조건이 다를 때'],
  ['/services/ax/', 'AX 대행', '문의 분류와 보고서 초안에 시간이 오래 걸릴 때']
];

export function SearchChoices(){
  return <section className="fn-section home-search-choices" aria-labelledby="search-choice">
    <h2 id="search-choice">어디에서 막히고 있나요?</h2>
    <div>{choices.map(([href,label,problem])=><a key={href} href={href}>
      <strong>{label} <span aria-hidden="true">↗</span></strong>{problem}
    </a>)}</div>
  </section>
}

