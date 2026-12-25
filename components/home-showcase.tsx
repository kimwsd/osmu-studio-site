import {LinkArrow} from './link-arrow';
import {HeroSequence} from './hero-sequence';
import {services,servicePaths} from '@/lib/funnel-catalog';
import {Deliverables} from './deliverables';
import {HomeProcess} from './home-process';
import {ServiceBoard} from './service-board';
import './home-sections.css';

function HomeServices(){
  return <section id="vision" aria-labelledby="compare-search">
    <div className="home-wrap">
      <header className="home-heading">
        <h2 id="compare-search">고객이 검색한 순간부터 <em>예약·상담·구매까지</em></h2>
        <a href="/services/">모든 서비스 보기 <LinkArrow/></a>
      </header>
      <p><a href="/services/3eo/">SEO·AEO·GEO 통합 진단</a>에서 고객 질문별 검색 결과와 AI 출처를 비교합니다. <a href="/insights/naver-briefing-source-overlap/">네이버 검색어 11개 조사 결과 →</a></p>
      <ServiceBoard process={<HomeProcess/>}/>
      <details className="home-extra">
        <summary>홈페이지 제작·광고·데이터 분석 등 추가 서비스</summary>
        <div className="os-services" aria-label="서비스 바로가기">
          {services.map(([id,name,,output])=><a key={id} rel="nosublink" href={servicePaths[id]+'/'}>
            <strong>{id==='3eo'?'검색·AI 통합 진단':name}</strong>
            <span>{output}</span><i aria-hidden="true"><LinkArrow/></i>
          </a>)}
        </div>
      </details>
    </div>
  </section>;
}

export function HomeShowcase(){
  return <>
    <HeroSequence/>
    <Deliverables/>
    <HomeServices/>
  </>;
}
