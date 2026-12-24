import {LinkArrow} from './link-arrow';
import {HeroSequence} from './hero-sequence';
import {services,servicePaths} from '@/lib/funnel-catalog';
import {PlatformMarquee} from './platform-marquee';
import {SearchOrbit} from './home-motion';
import {ServiceBoard} from './service-board';
import './home-sections.css';

function HomeServices(){
  return <section id="vision" aria-labelledby="compare-search">
    <div className="home-wrap">
      <header className="home-heading">
        <h2 id="compare-search">고객이 검색한 순간부터 <em>예약·상담·구매까지</em></h2>
        <a href="/services/">모든 서비스 보기 <LinkArrow/></a>
      </header>
      <ServiceBoard process={
        <div className="home-process">
          <SearchOrbit/>
          <h2>오스무의 작업 방식</h2>
          <ol><li>고객의 검색 질문 수집<p>상담 기록에서 가격, 조건, 비교 질문을 뽑습니다.</p></li><li>검색·AI 답변 분석<p>검색 결과와 AI가 인용한 주소를 공식 자료와 대조합니다.</p></li><li>수정 후 변화 확인<p>같은 질문으로 다시 검색하고 문의 기록과 함께 확인합니다.</p></li></ol><a href="/process/">전체 작업 과정 보기 →</a>
        </div>
      }/>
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
