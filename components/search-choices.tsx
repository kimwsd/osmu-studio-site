import {LinkArrow} from './link-arrow';
import {EvidenceReport} from './evidence-report';
import {SearchAudit} from './case-visual';
import {searchServices} from '@/lib/search-services';

export function SearchComparison(){

 return <section className="search-choice" aria-labelledby="compare-search">
  <h2 id="compare-search">어떤 서비스를 먼저 맡길까요?</h2>
  <div className="search-options">
   {searchServices.map(item=><a href={item.href} key={item.key}>
    <div><strong lang="en">{item.code}</strong><span>{item.name}</span></div>
    <div><b>{item.question}</b><p>{item.action}</p></div>
    <span>{item.output} <i aria-hidden="true"><LinkArrow/></i></span>
   </a>)}
  </div>
  <div className="search-next">
    <a href="/free-audit/">어디부터 시작할지 모른다면 무료 진단 신청 →</a>
    <a href="/pricing/">견적 기준 보기 →</a>
  </div>
 </section>;
}

export function SearchBrief({path}:{path:string}){
 const current=path==='/services/3eo' ? {
   key:'3eo' as const, code:'3EO', question:'검색 노출부터 AI의 답변과 인용까지 어떻게 점검하나요?',
   prepare:'대표 페이지, 고객 질문과 공식 안내 자료',
   output:'주소별 수집·색인 진단표와 수정 순서, AI 답변과 출처 비교표',
   check:'같은 검색어와 질문으로 검색 결과, 답변의 정확성, 공식 페이지 인용을 각각 비교합니다.',
   guide:'/insights/seo-aeo-geo-difference/',read:'SEO·AEO·GEO의 차이'
  } : searchServices.find(item=>item.href===path+'/');
 if(!current)return null;
 return <section className="search-brief" aria-labelledby="search-brief-title">
   <nav aria-label="검색 최적화 분야">{searchServices.map(item=>
    <a key={item.key} href={item.href} aria-current={item===current?'page':undefined}>{item.code}</a>)}</nav>
   <h2 id="search-brief-title">{current.question}</h2>
   <SearchAudit service={current.key==='seo'?'3eo':current.key}/>
   <EvidenceReport service={current.key==='seo'?'3eo':current.key} fold/>
   <dl>{[['준비할 자료',current.prepare],['받는 결과물',current.output],['확인 방법',current.check]].map(([term,text])=>
    <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
   <div className="search-next"><a href="/contact/?service=3eo">{current.code} 상담 문의 →</a>
   <a href={current.guide}>{current.read} <LinkArrow/></a></div>
 </section>;
}
