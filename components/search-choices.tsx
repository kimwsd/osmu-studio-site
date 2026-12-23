import {LinkArrow} from './link-arrow';
import {EvidenceReport} from './evidence-report';
import {SearchAudit} from './case-visual';
import {searchServices} from '@/lib/search-services';

export function SearchComparison({home=false}:{home?:boolean}){
 const Heading=home?'h1':'h2';
 return <section className="search-choice" aria-labelledby="compare-search">
  <Heading id="compare-search">{home?'고객이 검색할 때 우리 브랜드가 보이나요?':'어떤 서비스를 먼저 맡길까요?'}</Heading>
  <div className="search-options">
   {searchServices.map(item=><a href={item.href} key={item.key}>
    <div><strong lang="en">{item.code}</strong><span>{item.name}</span></div>
    <div><b>{item.question}</b><p>{item.action}</p></div>
    <span>{item.output} <i aria-hidden="true"><LinkArrow/></i></span>
   </a>)}
  </div>
  <div className="search-next">
    <a href="/free-audit/">어디부터 시작할지 모른다면 무료 진단 신청 →</a>
    <a href={home?'/services/':'/pricing/'}>{home?'전체 서비스 비교':'견적 기준 보기'} →</a>
  </div>
 </section>;
}

export function SearchBrief({path}:{path:string}){
 const current=searchServices.find(item=>item.href===path+'/');
 if(!current)return null;
 return <section className="search-brief" aria-labelledby="search-brief-title">
   <nav aria-label="검색 최적화 분야">{searchServices.map(item=>
    <a key={item.key} href={item.href} aria-current={item===current?'page':undefined}>{item.code}</a>)}</nav>
   <h2 id="search-brief-title">{current.question}</h2>
   <SearchAudit service={current.key}/>
   <EvidenceReport service={current.key} fold/>
   <dl>{[['준비할 자료',current.prepare],['받는 결과물',current.output],['확인 방법',current.check]].map(([term,text])=>
    <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
   <div className="search-next"><a href="/contact/?service=3eo">{current.code} 상담 문의 →</a>
   <a href={current.guide}>{current.read} <LinkArrow/></a></div>
 </section>;
}
