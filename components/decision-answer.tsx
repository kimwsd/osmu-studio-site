import {searchIntents} from '@/lib/search-intents';

export function DecisionAnswer({path}:{path:string}){
 const entry=searchIntents[path];
 if(!entry)return null;
 const [topic,question,answer,href,label]=entry;
 return <section className="decision-answer" id="decision-guide" aria-labelledby="decision-title">
  <div>
   <span>{topic}</span>
   <h2 id="decision-title">{question}</h2>
  </div>
  <div>
   <p>{answer}</p>
   <a href={href}>{label} <span aria-hidden="true">↗</span></a>
   {path==='/'&&<a href="/cheonan/">천안 기업의 마케팅 대행사 선택 기준 ↗</a>}
  </div>
 </section>;
}

export function SearchComparison(){
 return <section className="intent-compare" aria-labelledby="compare-search">
  <h2 id="compare-search">SEO·AEO·GEO, 어떤 작업을 맡기면 될까요?</h2>
  <p>한 제품에 대한 고객의 질문으로 진단 범위와 결과물을 비교해 보세요.</p>
  <div>
   <a href="/services/3eo/"><strong>SEO</strong><span>검색엔진 최적화</span><p>제품명을 검색해도 해당 페이지가 나오지 않나요?</p><b>주소별 수집·색인 진단표 ↗</b></a>
   <a href="/services/aeo/"><strong>AEO</strong><span>답변 엔진 최적화</span><p>배송은 무료인데 설치까지 무료로 안내되나요?</p><b>질문별 답변 수정 전후 ↗</b></a>
   <a href="/services/geo/"><strong>GEO</strong><span>생성형 엔진 최적화</span><p>AI가 제품을 추천하며 다른 판매자의 조건을 인용하나요?</p><b>브랜드 언급·추천·인용 보고서 ↗</b></a>
  </div>
 </section>;
}
