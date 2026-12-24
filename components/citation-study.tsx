import {LinkArrow} from './link-arrow';

// The three columns of the published 2026-11-29 question-by-model table.
const questions = ['제조사 견적 문의','옵션별 가격·재고','AI 유입과 상담'];
const sources = [
  [1,0,1], // ChatGPT
  [1,1,1], // Gemini
  [1,1,1], // Perplexity
  [1,1,1], // Claude
];
const counts = questions.map((_,i)=>sources.reduce((n,row)=>n+row[i],0));
const total = questions.length*sources.length;
const hits = counts.reduce((a,b)=>a+b,0);

export function CitationStudy(){
 return <section className="os-proof" aria-label="오스무스튜디오 자체 관측">
  <div className="proof-copy">
   <small>OSMU RESEARCH　·　2026.11.29</small>
   <h2>AI가 답할 때,<br/>어떤 페이지를 근거로 쓸까요?</h2>
   <p>오스무는 한국어 질문 {questions.length}개를 ChatGPT, Gemini, Perplexity, Claude의 웹 검색 API에 각각 한 번씩 보냈습니다. 응답 {total}건 중 {hits}건에서 출처 링크를 확인했습니다.</p>
   <a href="/insights/korean-ai-citation-field-study/">질문 원문과 관측표 보기 <LinkArrow/></a>
  </div>
  <figure>
   <figcaption>출처 링크가 붙은 응답</figcaption>
   <div className="proof-chart">
    <div className="proof-ring" style={{background:`conic-gradient(#254ee8 ${hits/total*100}%,#dbe3f4 0)`}}><strong>{(hits/total*100).toFixed(1)}<small>%</small></strong></div>
    <div className="proof-bars">{questions.map((q,i)=><div key={q}><span>{q}</span><b>{counts[i]} / {sources.length}</b><i aria-hidden="true"><i style={{width:counts[i]/sources.length*100+'%'}}/></i></div>)}</div>
   </div>
   <p>이 표본에서 출처 URL이 표시된 비율입니다. 특정 브랜드의 추천율이나 고객사의 성과를 뜻하지 않습니다.</p>
  </figure>
 </section>
}
