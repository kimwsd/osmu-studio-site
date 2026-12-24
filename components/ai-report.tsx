'use client';

import {useState} from 'react';
import {ArrowUpRight,Download,Link2} from 'lucide-react';
import {counts,file,hits,models,percent,prompts,questions,study,total} from '@/lib/citation-study';
import './ai-report.css';

const checks=[
 ['구매 담당자가 견적을 요청하려면 어떤 정보를 공개해야 할까요?', '제품의 공식 규격과 최소 주문 수량을 찾을 수 있는지 확인합니다.', '견적 페이지에 도면·재질·수량 입력 예시를 넣습니다.', '첫 접수에서 사양이 갖춰진 견적 요청을 셉니다.'],
 ['색상별 가격과 재고를 AI가 구분할 수 있을까요?', '검색 결과의 가격과 링크를 열었을 때 선택된 옵션을 비교합니다.', '색상별 가격과 재고를 상품 페이지에 따로 표시하고 품절 상태를 맞춥니다.', '같은 옵션을 다시 물어 가격·재고가 공식 정보와 일치하는지 기록합니다.'],
 ['AI에서 온 방문자가 실제 상담까지 이어졌을까요?', 'GA4의 유입 출처와 상담 양식의 접수 완료 기록을 대조합니다.', '문의 버튼 클릭과 제출 성공을 별도 이벤트로 구분합니다.', '접수번호로 중복을 제외한 뒤 실제 상담으로 이어진 건수를 셉니다.']
];
const stages=[
 ['AI별 비교','같은 질문에 출처가 붙었나요?', '세 가지 질문을 각 모델에 한 번씩 보냈습니다. 답변에 URL이 하나 이상 표시된 경우를 한 건으로 셌습니다.', '모델별 출처 표시 비율'],
 ['질문별 분석','어떤 질문에서 차이가 났나요?', '같은 질문에 출처를 표시한 모델 수를 비교합니다. 차이가 난 질문은 답변과 원문을 다시 살펴볼 출발점입니다.', '질문별 출처 표시 비율'],
 ['페이지 개선','고객이 확인할 근거를 어디에 둘까요?', '위에서 고른 질문을 기준으로 원문과 실제 화면을 대조합니다. 아래는 주제별 개선 방법의 예시입니다.', '페이지 수정 예시'],
 ['성과 확인','수정한 뒤 무엇을 다시 볼까요?', '같은 질문을 같은 조건으로 다시 묻고, 사이트에서 고객이 끝낸 행동을 별도로 기록합니다.', '수정 후 점검 기준']
];

export function AiReport(){
 const [model,setModel]=useState(0);
 const [question,setQuestion]=useState(1);
 const [stage,setStage]=useState(0);
 const current=models[model];
 const cited=current.links[question]===1;
 const bars=stage===0?models.map(m=>[m.name,m.links.reduce((a,b)=>a+b,0),questions.length] as const)
  :questions.map((label,i)=>[label,counts[i],models.length] as const);
 return <section className="ai-report" aria-labelledby="ai-report-title">
  <div className="ar-width">
   <header>
    <small>OSMU RESEARCH　·　2026.11.29</small>
    <h2 id="ai-report-title">고객의 질문에 AI는<br/><em>출처를 얼마나 보여줄까요?</em></h2>
    <p>한국어 질문 3개를 4개 AI의 웹 검색 API에 보냈습니다. 응답 {total}건 중 {hits}건에 출처 링크가 있었습니다.</p>
   </header>
   <div className="ar-pair">
    <div className="ar-window">
     <div className="ar-models" role="group" aria-label="검색 모델 선택">{models.map((m,i)=>
      <button key={m.name} type="button" aria-pressed={model===i} onClick={()=>setModel(i)}>{m.name}</button>)}</div>
     <div className="ar-body">
      <small>질문 원문</small>
      <blockquote>{prompts[question]}</blockquote>
      <div className="ar-observed" aria-live="polite">
       <b><Link2 size={18}/>{current.name} 관측 기록</b>
       <p>{cited?'응답의 출처 주석에서 URL을 확인했습니다.':'응답의 출처 주석에서 URL을 확인하지 못했습니다.'}</p>
      </div>
      <div className="ar-questions" role="group" aria-label="비교할 질문 선택">
       {questions.map((q,i)=><button key={q} type="button" aria-pressed={question===i} onClick={()=>setQuestion(i)}>
        <span>0{i+1}</span>{q}<b>{current.links[i]?'출처 있음':'출처 없음'}</b>
       </button>)}
      </div>
     </div>
    </div>
    <aside className="ar-window ar-summary" aria-label="선택한 질문의 출처 비교">
     <h3>{questions[question]}</h3>
     <dl>
      <div><dt>선택한 모델</dt><dd>{current.version}</dd></div>
      <div><dt>출처가 있는 응답</dt><dd>{counts[question]} / {models.length}건</dd></div>
      <div><dt>출처 표시 비율</dt><dd>{percent(counts[question],models.length)}</dd></div>
     </dl>
     <div className="ar-cells" role="group" aria-label="모델별 출처 유무">{models.map((m,i)=>
      <button type="button" key={m.name} aria-pressed={model===i} onClick={()=>setModel(i)}>
       <strong>{m.links[question]?'있음':'없음'}</strong>{m.name}
      </button>)}</div>
     <p>출처 링크 유무만 기록했습니다. 브랜드 추천 순위나 답변 정확도를 측정한 값은 아닙니다.</p>
     <a className="ar-cta" href="/free-audit/">우리 브랜드 무료 진단 신청 <ArrowUpRight size={18}/></a>
    </aside>
   </div>
   <div className="ar-source"><a href={study}>조사 방법과 관측표 보기 ↗</a><a href={file} download><Download size={16}/> 원본 CSV 받기</a></div>
   <h2>AI 답변을 비교하고<br/><em>페이지 개선에 활용하는 법</em></h2>
   <div className="ar-stages" role="group" aria-label="분석 단계">{stages.map(([label],i)=>
    <button key={label} type="button" onClick={()=>setStage(i)} aria-pressed={stage===i}>{label}</button>)}</div>
   <div className="ar-analysis">
    <div className="ar-description">
     <small>{stages[stage][0]}</small>
     <h3>{stages[stage][1]}</h3><p>{stages[stage][2]}</p>
     <div className="ar-topic" role="group" aria-label="개선 예시 주제">{questions.map((q,i)=>
      <button key={q} type="button" onClick={()=>setQuestion(i)} aria-pressed={question===i}>{q}</button>)}</div>
     <p>{checks[question][0]}</p>
    </div>
    <figure aria-live="polite">
     <figcaption>{stages[stage][3]}</figcaption>
     {stage<2?<>
      {bars.map(([label,n,d],i)=><button type="button" key={label} className="ar-bar" aria-pressed={(stage===0?model:question)===i}
        onClick={()=>stage===0?setModel(i):setQuestion(i)}>
        <span>{label}</span><small>{n} / {d}건</small><b>{percent(n,d)}</b>
        <i aria-hidden="true"><i style={{width:percent(n,d)}}/></i>
      </button>)}
      <p>{stage===0?current.name+' · '+questions[question]+' 질문에 출처 '+(cited?'있음':'없음'):questions[question]+' · 4개 모델 중 '+counts[question]+'개에서 출처 확인'}</p>
     </>:<>
      <small>적용 예시　·　{questions[question]}</small>
      <h4>{stage===2?'원문 대조':'수정 항목'}</h4><p>{checks[question][stage-1]}</p>
      <h4>{stage===2?'수정 제안':'다시 확인할 지표'}</h4><p>{checks[question][stage]}</p>
     </>}
    </figure>
   </div>
  </div>
 </section>
}
