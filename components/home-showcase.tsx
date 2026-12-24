import {LinkArrow} from './link-arrow';
import {HeroSequence} from './hero-sequence';
import {services,servicePaths} from '@/lib/funnel-catalog';
import {PlatformMarquee} from './platform-marquee';
import {SearchOrbit} from './home-motion';
import {searchServices} from '@/lib/search-services';
import './home-sections.css';

const benefits = {
  aeo: 'AI가 가격과 이용 조건을 정확히 답하도록 FAQ를 다듬습니다.',
  '3eo': '구글과 네이버가 제품 페이지를 찾도록 사이트 구조를 고칩니다.',
  geo: 'AI가 인용한 출처를 분석하고 공식 페이지에 근거를 보강합니다.'
} as const;

function HomeServices(){
  return <section id="vision" aria-labelledby="compare-search">
    <div className="home-wrap">
      <header className="home-heading">
        <h1 id="compare-search">검색 노출부터 <em>AI 답변과 인용까지</em></h1>
        <a href="/services/">모든 서비스 보기 <LinkArrow/></a>
      </header>
      <div className="search-choice">
        <div className="home-process">
          <SearchOrbit/>
          <h2>오스무의 작업 방식</h2>
          <ol><li>고객의 검색 질문 수집</li><li>검색·AI 답변 분석</li><li>수정 후 변화 확인</li></ol>
        </div>
        <div className="home-choices">
          <div className="search-options">
            {searchServices.map(item=><a href={item.href} key={item.key}>
              <strong>{item.code}</strong><b>{item.name}</b>
              <p>{benefits[item.key]}</p><i aria-hidden="true"><LinkArrow/></i>
            </a>)}
          </div>
          <div className="search-next">
            <a href="/free-audit/"><strong>무료 진단</strong><b>우선순위 상담</b>
            <p>홈페이지를 검토해 먼저 고칠 곳을 짚어드립니다.</p>
            <i aria-hidden="true"><LinkArrow/></i></a>
          </div>
        </div>
      </div>
      <details className="home-extra">
        <summary>홈페이지 제작·광고·데이터 분석 등 추가 서비스</summary>
        <nav className="os-services" aria-label="서비스 바로가기">
          {services.map(([id,name,,output])=><a key={id} href={servicePaths[id]+'/'}>
            <strong>{id==='3eo'?'검색·AI 통합 진단':name}</strong>
            <span>{output}</span><i aria-hidden="true"><LinkArrow/></i>
          </a>)}
        </nav>
      </details>
    </div>
  </section>;
}

export function HomeShowcase(){
  return <>
    <HeroSequence/>
    <HomeServices/>
    <PlatformMarquee/>
  </>;
}
