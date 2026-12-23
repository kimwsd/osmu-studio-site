import {LinkArrow} from './link-arrow';
import {HeroSequence} from './hero-sequence';
import {services,servicePaths} from '@/lib/funnel-catalog';
import {PlatformMarquee} from './platform-marquee';
import {SearchOrbit} from './home-motion';
import {SearchComparison} from './search-choices';

export function HomeShowcase(){
  return <>
    <HeroSequence/>
    <div id="vision"><SearchComparison home/>
    <section className="os-vision" aria-label="검색부터 문의 전환까지">
      <SearchOrbit/>
      <div className="os-display" lang="en"><span>Search</span><span>Discovery</span><span>Conversion</span></div>
    </section></div>
    <nav className="os-services" aria-label="서비스 바로가기">
      <h2>진단한 뒤에는 무엇을 바꿀까요?</h2>
      {services.map(([id,name,,output])=><a key={id} href={servicePaths[id]+'/'}>
        <strong>{id==='3eo'?'검색·AI 통합 진단':name}</strong>
        <span>{output}</span><i aria-hidden="true"><LinkArrow/></i>
      </a>)}
    </nav>
    <PlatformMarquee/>
  </>;
}
