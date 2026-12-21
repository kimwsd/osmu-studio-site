import {HeroSequence} from './hero-sequence';
import {services,servicePaths} from '@/lib/funnel-catalog';
import {originalCases} from '@/lib/work-cms';
import {PlatformMarquee} from './platform-marquee';
import {SearchOrbit, WorkRail} from './home-motion';

import {serviceLabels as labels} from '@/lib/service-labels';
const illustrations: Record<string,string>={
  'b2b-saas':'website', manufacturing:'ax', 'it-tech':'search', 'social-impact':'journey',
  commerce:'performance', professional:'consulting', local:'onpage', 'new-business':'content', growth:'analytics'
};

export function HomeShowcase(){
  return <>
    <section className="os-intro" aria-label="오스무 스튜디오">
      <HeroSequence/>
      <img className="os-wordmark" src="/logo.svg" width="242" height="33" alt="OSMU STUDIO" fetchPriority="high"/>
      <a href="#vision" className="os-scroll" aria-label="다음 섹션으로 스크롤">SCROLL</a>
    </section>
    <section className="os-vision" id="vision" aria-label="검색부터 문의 전환까지">
      <SearchOrbit/>
      <div className="os-display" lang="en"><span>Search</span><span>Discovery</span><span>Conversion</span></div>
    </section>
    <nav className="os-services" aria-label="서비스 바로가기">
      {services.map(([id,name])=><a key={id} href={servicePaths[id]+'/'} aria-label={name}>
        <span className="os-display" lang="en">{labels[id]}</span>
        <span className="os-loop" aria-hidden="true">{Array.from({length:10},(_,i)=><span className="os-display" key={i}>{labels[id]}</span>)}</span>
      </a>)}
    </nav>
    <PlatformMarquee/>
    <a className="os-skip" href="#studio">작업 사례 건너뛰기</a>
    <WorkRail>
      {originalCases.map(({slug,document:doc})=><a key={slug} href={'/work/'+slug+'/'} aria-label={doc.sector+' 가상 사례 · '+doc.title}>
        <div><img src={'/funnel-media/archive/services/sculptures/'+illustrations[slug]+'.webp'} loading="lazy" decoding="async" width="480" height="480" alt=""/></div>
        <strong className="os-display" lang="en">{slug.replaceAll('-',' ')}</strong><small>가상 사례</small>
      </a>)}
      <a href="/work/" className="os-all"><small>WORK ↗</small><strong className="os-display">ALL<br/>CASES</strong><span>업종별 작업 사례 전체 보기 →</span></a>
    </WorkRail>
  </>;
}
