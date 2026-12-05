import {ArchiveCalculator} from './archive-calculator';
import edition from '@/lib/edition-bodies.json';
import {publishedMeta,workCases} from '@/lib/published-pages';
import {platformSolutions} from '@/lib/solution-links';
import {solutions} from '@/lib/content';
import type {offerGuides} from '@/lib/offer-guides';
import {OfferGuide} from './offer-guide';
import {PageContent} from './pages';
import './published-pages.css';

const bodies:Record<string,string>=edition;
type Offer=typeof offerGuides[number];
function DirectoryCards({paths}:{paths:string[]}){
  return <div className="fn-grid">{paths.map(path=><a className="fn-card" key={path} id={path.split('/').pop()} href={path+'/'}>
    <h3>{publishedMeta[path].title}</h3><p>{publishedMeta[path].description}</p></a>)}</div>;
}
export function DirectoryPage({path,offer}:{path:string;offer?:Offer}){
  if(path==='/solutions')return <article className="fn-section"><h1>솔루션</h1><h2>지금 해결할 업무로 찾기</h2>
    <DirectoryCards paths={platformSolutions.map(([id])=>'/solutions/'+id)}/>
    <h2>업종과 사업 단계로 찾기</h2><DirectoryCards paths={solutions.map(s=>'/solutions/'+s.slug)}/>
    <h2>업종별 적용 예시</h2><DirectoryCards paths={Object.keys(edition).filter(p=>p.startsWith('/solutions/industries/'))}/>
  </article>;
  if(bodies[path]){
    if(path.startsWith('/tools/'))return <ArchiveCalculator html={bodies[path]}/>;
    const product=platformSolutions.some(([id])=>path==='/solutions/'+id);
    return <><div className={'restored-page '+(product?'sp-page':'')} dangerouslySetInnerHTML={{__html:bodies[path]}}/>
      {offer&&<OfferGuide offer={offer} hasHero/>}</>;
  }
  if(offer)return <OfferGuide offer={offer}/>;
  return <PageContent path={path}/>;
}

const serviceNames:Record<string,string>={'3eo':'검색·AI 브랜드 점검',journey:'고객 검색 여정',website:'홈페이지 제작',performance:'퍼포먼스 마케팅',analytics:'데이터 분석·측정',ax:'AX 업무 자동화',content:'콘텐츠 제작'};
export function WorkPage({path}:{path:string}){
  if(path==='/work')return <article className="fn-section"><h1>업종별 작업 사례</h1><p>우리 업종과 비슷한 상황에서 어떤 서비스를 함께 쓰고 무엇을 받는지 살펴보세요. 아래 사례와 수치는 업무 설계를 설명하기 위한 가상 예시입니다.</p>
    <div className="fn-grid" id="blueprints">{workCases.map(s=><a className="fn-card" key={s.slug} href={'/work/'+s.slug+'/'}>
      <small>{s.sector}</small><h2>{s.title}</h2><p>{s.before}</p></a>)}</div></article>;
  const item=workCases.find(s=>path==='/work/'+s.slug)!;
  const minutes=item.volume*(item.minutes_before-item.minutes_after);
  const operatingCost=item.tooling_manwon*10000;
  const value=(minutes/60)*30000-operatingCost;
  return <article className="fn-section fn-page fn-offer-guide"><a href="/work/">← 작업 사례 전체 보기</a><header><p>{item.sector} · 가상 사례</p>
    <h1>{item.title}</h1><p>{item.outcome}</p></header>
    <section className="fn-grid two"><div className="fn-card"><h2>개선 전</h2><p>{item.before}</p></div><div className="fn-card"><h2>개선 후 설계</h2><p>{item.after}</p></div></section>
    <section className="fn-row"><h2>적용 서비스와 결과물</h2><dl>{Object.entries(item.services).map(([key,output])=><div key={key}><dt><a href={'/services/'+key+'/'}>{serviceNames[key]}</a></dt><dd>{output}</dd></div>)}</dl></section>
    <section className="fn-row"><h2>담당자는 어디에서 확인하나요?</h2><div><p>{item.workflow}</p><a href={'/solutions/'+item.solution+'/'}>{publishedMeta['/solutions/'+item.solution].title} 보기 →</a></div></section>
    <section className="fn-row"><h2>무엇으로 개선을 판단하나요?</h2><div><strong>{item.kpi}</strong><p>{item.definition}. 가정한 비교 기준은 {item.baseline}건이고 설계 목표는 {item.target}건입니다.</p>
      <p>월 {item.volume}건을 처리하고 건당 작업 시간이 {item.minutes_before}분에서 {item.minutes_after}분으로 줄어든다고 가정하면 월 {Number((minutes/60).toFixed(1))}시간을 확보합니다.</p>
      <p>시간당 3만 원을 적용하고 월 도구비 {operatingCost.toLocaleString('ko-KR')}원을 뺀 시간의 환산 가치는 약 {Math.round(value).toLocaleString('ko-KR')}원입니다. 도입 비용은 별도이며 예시 수치는 실제 고객 실적이 아닙니다.</p></div></section>
    <div className="fn-actions"><a className="fn-button" href="/contact/">유사 프로젝트 문의</a><a href="/work/">다른 업종 사례 보기 →</a></div>
  </article>;
}
