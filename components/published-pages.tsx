import {DecisionAnswer} from './decision-answer';
import {SearchBrief} from './search-choices';
import {CheonanExample} from './cheonan-examples';
import {AboutStudio} from './customer-journey';
import {StudyHero,StudyReport} from './solution-study';
import {studyFor} from '@/lib/solution-studies';
import {solutionDecisions,serviceExamples} from '@/lib/buyer-decisions';
import {ArchiveCalculator} from './archive-calculator';
import edition from '@/lib/edition-bodies.json';
import {publishedMeta,workCases} from '@/lib/published-pages';
import {platformSolutions} from '@/lib/solution-links';
import {canonicalContentHref,solutions} from '@/lib/content';
import type {offerGuides} from '@/lib/offer-guides';
import {OfferGuide} from './offer-guide';
import {PageContent} from './pages';
import './published-pages.css';

const bodies:Record<string,string>=edition;
type Offer=typeof offerGuides[number];
function DirectoryCards({paths}:{paths:string[]}){
  return <div className="fn-grid">{paths.map(path=><a className="fn-card" key={path} id={path.split('/').pop()} href={path+'/'}>
    <h3>{studyFor(path)?.title||publishedMeta[path].title}</h3><p>{studyFor(path)?.topic||publishedMeta[path].description}</p></a>)}</div>;
}
export function DirectoryPage({path,offer}:{path:string;offer?:Offer}){
  if(path==='/about')return <AboutStudio/>;
  const slug=path.split('/').pop()!;
  const sector=workCases.find(s=>path==='/solutions/'+s.slug);
  const service=path.startsWith('/services/')?serviceExamples[slug]:undefined;
  const reference=service&&<aside className="fn-section buyer-example"><h2>내 사업에 적용하면 어떤 모습일까요?</h2><p>가상 프로젝트에서 실제로 검토할 정보와 고객사가 인계받는 결과물을 살펴보세요.</p><a href={'/work/'+service[1]+'/'}>{service[0]} →</a></aside>;
  if(path==='/solutions')return <article className="fn-section"><h1>검색부터 문의까지, 어디에서 고객을 놓치고 있나요?</h1>
    <p>고객이 쓰는 검색어를 모르거나 AI가 잘못된 가격을 알려준다면 아래에서 해당 문제를 골라보세요. 업종을 선택하면 실제로 어떤 정보를 비교해야 하는지 예시를 볼 수 있습니다.</p>
    <nav className="route-links" aria-label="솔루션 찾기"><a href="#by-task">해결할 문제 ↓</a><a href="#by-industry">우리 업종 ↓</a><a href="#by-example">업종별 예시 ↓</a></nav>
    <h2 id="by-task">지금 해결할 문제</h2>
    <DirectoryCards paths={platformSolutions.map(([id])=>'/solutions/'+id)}/>
    <DecisionAnswer path={path}/>
    <h2 id="by-industry">업종과 사업 단계로 찾기</h2><DirectoryCards paths={solutions.map(s=>'/solutions/'+s.slug)}/>
    <h2 id="by-example">업종별 적용 예시</h2><DirectoryCards paths={Object.keys(edition).filter(p=>p.startsWith('/solutions/industries/'))}/>
  </article>;
  const study=studyFor(path);
  if(study&&path.startsWith('/solutions/industries/'))return <><StudyHero slug={slug}/><DecisionAnswer path={path}/><StudyReport slug={slug}/></>;
  if(study&&offer)return <><StudyHero slug={slug}/><DecisionAnswer path={path}/><StudyReport slug={slug} extra={offer.guide.faq}/><OfferGuide offer={offer} hasHero/>{sector&&<aside className="fn-section buyer-example"><h2>{sector.title}</h2><p>{sector.before}</p><a href={'/work/'+sector.slug+'/'}>가상 프로젝트의 작업 범위 보기 →</a></aside>}</>;
  if(bodies[path]){
    if(path.startsWith('/tools/'))return <ArchiveCalculator html={bodies[path]}/>;
    const product=platformSolutions.some(([id])=>path==='/solutions/'+id);
    const decision=product?solutionDecisions[slug]:undefined;

    const markup=bodies[path]
      .replace(/<(div|figure) class="(?:stage-plate|rs-art)">\s*<img\b[^>]*>\s*<\/\1>/gi,'')
      .replace(/(<a\b[^>]*?\shref=)(["'])([^"']*)\2/gi,(_match,prefix,quote,href)=>prefix+quote+canonicalContentHref(href)+quote);
    // These saved service and product pages begin with a standalone introductory section.
    const introEnd=markup.indexOf('</section>');
    const split=(product||service||path.startsWith('/services/'))&&introEnd>=0?introEnd+'</section>'.length:markup.length;
    return <><div className={'restored-page '+(product?'sp-page':'')}>
      <div className="edition-fragment" dangerouslySetInnerHTML={{__html:markup.slice(0,split)}}/>
      <SearchBrief path={path}/>
      <DecisionAnswer path={path}/>
      {split<markup.length&&<div className="edition-fragment" dangerouslySetInnerHTML={{__html:markup.slice(split)}}/>}
     </div>
      <CheonanExample path={path}/>
      {study&&<StudyReport slug={slug}/>}
      {decision&&<section className="fn-section fn-row buyer-context"><h2>{decision[0]}</h2><div><h3>함께 볼 자료</h3><p>{decision[1]}</p>
        {slug==='brand-check'&&<ul>
          <li><a href="/insights/korean-ai-citation-field-study/">한국어 AI 응답 12건에서 출처와 오스무 인용을 확인한 방법</a></li>
          <li><a href="/insights/skincare-refill-price-ai-report/">뷰티 상품의 AI 추천 링크와 실제 판매 옵션 비교</a></li>
        </ul>}
        <h3>결과를 받으면</h3><p>{decision[2]}</p><a href={canonicalContentHref(decision[3])}>관련 서비스의 작업 범위 보기 →</a></div></section>}
      {offer&&<OfferGuide offer={offer} hasHero/>}{reference}</>;
  }
  return <>{path==='/services/consulting'&&offer?<><PageContent path={path}/><OfferGuide offer={offer} hasHero/></>:offer?<OfferGuide offer={offer}/>:<PageContent path={path}/>}
    {sector&&<aside className="fn-section buyer-example"><h2>이 과정을 우리 팀에 적용하면 무엇이 달라질까요?</h2><p>{sector.before}</p><a href={'/work/'+sector.slug+'/'}>{sector.title} · 가상 사례 읽기 →</a></aside>}{reference}</>;
}
