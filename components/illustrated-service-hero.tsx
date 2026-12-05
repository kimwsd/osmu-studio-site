const heroes = {
  consulting: {
    label: 'Consulting', title: '마케팅 컨설팅',
    intro: '홈페이지, 콘텐츠, 광고 중 어디부터 바꿀지 고민되나요? 고객이 결정을 멈추는 지점을 찾고, 우리 팀이 먼저 실행할 일과 확인 기준을 정리합니다.',
    alt: '갈라지는 경로 위에서 방향을 가리키는 로즈빛 유리 나침반',
  },
  onpage: {
    label: 'On-page SEO', title: '온페이지 최적화',
    intro: '검색 결과에 오래된 제목이나 다른 주소가 보이나요? 페이지의 제목·본문·대표 주소·내부 링크를 점검하고, 어디를 어떻게 고칠지 정리합니다.',
    alt: '제목과 본문이 층으로 정렬된 녹색 유리 페이지와 두 페이지를 잇는 금속 링크',
  },
} as const;

export function IllustratedServiceHero({service}:{service:keyof typeof heroes}) {
  const {label,title,intro,alt}=heroes[service];
  return <div className="restored-page"><section className="service-stage" data-service={service} aria-labelledby="sd-name">
    <div className="stage-frame">
      <div className="stage-copy">
        <p className="stage-title" lang="en">{label}</p>
        <h1 id="sd-name">{title}</h1><p className="stage-intro">{intro}</p>
        <a href="#project-scope">받을 결과물 보기 ↓</a>
      </div>
      <div className="stage-plate"><img className="stage-art" src={'/funnel-media/archive/services/sculptures/'+service+'.webp'} width={1104} height={736} fetchPriority="high" alt={alt}/></div>
    </div>
  </section></div>;
}
