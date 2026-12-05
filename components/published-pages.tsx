import {AboutStudio} from './customer-journey';
import {industryDecisions,solutionDecisions,serviceExamples} from '@/lib/buyer-decisions';
import {solutionDetails} from '@/lib/solution-details';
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
  if(path==='/about')return <AboutStudio/>;
  const slug=path.split('/').pop()!;
  const sector=workCases.find(s=>path==='/solutions/'+s.slug);
  const service=path.startsWith('/services/')?serviceExamples[slug]:undefined;
  const reference=service&&<aside className="fn-section buyer-example"><h2>내 사업에 적용하면 어떤 모습일까요?</h2><p>가상 프로젝트에서 실제로 검토할 정보와 고객사가 인계받는 결과물을 살펴보세요.</p><a href={'/work/'+service[1]+'/'}>{service[0]} →</a></aside>;
  if(path==='/solutions')return <article className="fn-section"><h1>우리 회사에 맞는 마케팅 솔루션 찾기</h1><p>“AI가 우리 가격을 잘못 알려줘요”처럼 막힌 일이 분명하면 업무별 솔루션부터 살펴보세요. 무엇이 문제인지 아직 모른다면 아래에서 우리 업종을 골라 고객이 비교하는 조건과 신청 과정을 확인할 수 있습니다.</p><h2>지금 해결할 업무로 찾기</h2>
    <DirectoryCards paths={platformSolutions.map(([id])=>'/solutions/'+id)}/>
    <h2>업종과 사업 단계로 찾기</h2><DirectoryCards paths={solutions.map(s=>'/solutions/'+s.slug)}/>
    <h2>업종별 적용 예시</h2><DirectoryCards paths={Object.keys(edition).filter(p=>p.startsWith('/solutions/industries/'))}/>
  </article>;
  if(bodies[path]){
    if(path.startsWith('/tools/'))return <ArchiveCalculator html={bodies[path]}/>;
    const product=platformSolutions.some(([id])=>path==='/solutions/'+id);
    const decision=product?solutionDecisions[slug]:undefined;
    const industry=path.startsWith('/solutions/industries/')?industryDecisions[slug]:undefined;
    return <><div className={'restored-page '+(product?'sp-page':'')} dangerouslySetInnerHTML={{__html:bodies[path]}}/>
      {industry&&<section className="fn-section fn-row buyer-context"><h2>고객은 무엇을 알아본 뒤 결정할까요?</h2><div><ol className="buyer-journey">{['첫 검색','조건 비교','신청 전 확인'].map((label,i)=><li key={label}><div><strong>{label}</strong><p>{industry[i]}</p></div></li>)}</ol><p>{industry[3]}</p><a href="/contact/">우리 업종의 작업 범위 문의 →</a></div></section>}
      {decision&&<section className="fn-section fn-row buyer-context"><h2>{decision[0]}</h2><div><h3>함께 볼 자료</h3><p>{decision[1]}</p><h3>결과를 받으면</h3><p>{decision[2]}</p><a href={decision[3]}>관련 서비스의 작업 범위 보기 →</a></div></section>}
      {offer&&<OfferGuide offer={offer} hasHero/>}{reference}</>;
  }
  return <>{path==='/services/consulting'&&offer?<><PageContent path={path}/><OfferGuide offer={offer} hasHero/></>:offer?<OfferGuide offer={offer}/>:<PageContent path={path}/>}
    {sector&&<aside className="fn-section buyer-example"><h2>이 과정을 우리 팀에 적용하면 무엇이 달라질까요?</h2><p>{sector.before}</p><a href={'/work/'+sector.slug+'/'}>{sector.title} · 가상 사례 읽기 →</a></aside>}{reference}</>;
}

const serviceNames:Record<string,string>={'3eo':'검색·AI 브랜드 점검',journey:'고객 검색 여정',website:'홈페이지 제작',performance:'퍼포먼스 마케팅',analytics:'데이터 분석·측정',ax:'AX 업무 자동화',content:'콘텐츠 제작'};
export function WorkPage({path}:{path:string}){
  if(path==='/work')return <article className="fn-section"><h1>업종별 작업 사례</h1><p>우리 업종과 비슷한 상황에서 어떤 서비스를 함께 쓰고 무엇을 받는지 살펴보세요. 아래 사례와 수치는 가상 예시입니다. 비슷한 사례에서 고객이 처음 묻는 질문, 선택을 망설이는 이유, 프로젝트를 마친 담당자에게 어떤 자료가 남는지 차례로 확인하세요.</p>
    <div className="fn-grid" id="blueprints">{workCases.map(s=><a className="fn-card" key={s.slug} href={'/work/'+s.slug+'/'}>
      <small>{s.sector}</small><h2>{s.title}</h2><p>{s.before}</p></a>)}</div></article>;
  const item=workCases.find(s=>path==='/work/'+s.slug)!;
  const minutes=item.volume*(item.minutes_before-item.minutes_after);
  const operatingCost=item.tooling_manwon*10000;
  const value=(minutes/60)*30000-operatingCost;
  return <article className="fn-section fn-page fn-offer-guide"><a href="/work/">← 작업 사례 전체 보기</a><header><p>{item.sector} · 가상 사례</p>
    <h1>{item.title}</h1><p>{item.outcome}</p></header>
    <section className="fn-grid two"><div className="fn-card"><h2>개선 전</h2><p>{item.before}</p></div><div className="fn-card"><h2>개선 후 설계</h2><p>{item.after}</p></div></section>
    <section className="fn-row"><h2>문의 전 고객은 무엇을 확인하나요?</h2><ol className="buyer-journey">{solutionDetails[item.slug].journey.map(([stage,question,answer])=><li key={stage}><div><strong>{stage}</strong><h3>{question}</h3><p>{answer}</p></div></li>)}</ol></section>
    <section className="fn-row"><h2>적용 서비스와 결과물</h2><dl>{Object.entries(item.services).map(([key,output])=><div key={key}><dt><a href={'/services/'+key+'/'}>{serviceNames[key]}</a></dt><dd>{output}</dd></div>)}</dl></section>
    <section className="fn-row"><h2>담당자는 어디에서 확인하나요?</h2><div><p>{item.workflow}</p><a href={'/solutions/'+item.solution+'/'}>{publishedMeta['/solutions/'+item.solution].title} 보기 →</a></div></section>
    <section className="fn-row"><h2>무엇으로 개선을 판단하나요?</h2><div><strong>{item.kpi}</strong><p>{item.definition}. 가정한 비교 기준은 {item.baseline}건이고 설계 목표는 {item.target}건입니다.</p>
      <p>월 {item.volume}건을 처리하고 건당 작업 시간이 {item.minutes_before}분에서 {item.minutes_after}분으로 줄어든다고 가정하면 월 {Number((minutes/60).toFixed(1))}시간을 확보합니다.</p>
      <p>시간당 3만 원을 적용하고 월 도구비 {operatingCost.toLocaleString('ko-KR')}원을 뺀 시간의 환산 가치는 약 {Math.round(value).toLocaleString('ko-KR')}원입니다. 도입 비용은 별도이며 예시 수치는 실제 고객 실적이 아닙니다.</p></div></section>
    <div className="fn-actions"><a className="fn-button" href="/contact/">유사 프로젝트 문의</a><a href="/work/">다른 업종 사례 보기 →</a></div>
  </article>;
}
