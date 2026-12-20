'use client';
import {useState} from 'react';
import {assess,completeAnswers,options,stages,type Answers} from '@/lib/journey-checklist';
import {services} from '@/lib/funnel-catalog';

export type Submitted={id:string;created_at:string;contact_value:string;checklist_request_id?:string|null;
 audit_context?:{version?:string;answers?:Answers;checks?:{name:string;state:string}[]}|null};

export function AdminChecklistAnswers({entry}:{entry:Submitted}){
 const [copy,setCopy]=useState('');
 const a=entry.audit_context?.answers;
 if(entry.audit_context?.version!=='journey-v1'||!completeAnswers(a))return <p role="alert">답변 형식을 확인할 수 없습니다. 접수번호 {entry.id.slice(-8)}</p>;
 const r=assess(a);
 const issue=r.no[0],item=issue||r.unsure[0];
 const key=issue&&['onpage','journey','3eo','journey','website','ax'][issue.stage];
 const service=services.find(([id])=>id===key);
 const advice=issue?.action||item?.hint||'다음에 홈페이지를 수정한 뒤에도 검색부터 문의 접수까지 다시 확인해 보세요.';
 const draft=['안녕하세요. 오스무스튜디오 대표 김시우입니다.','자가진단 결과를 공유해 주셔서 감사합니다.',
  item?'“'+item.question+'”에 ‘'+options[a[item.id]]+'’라고 답해 주셨습니다. '+(issue?stages[item.stage].name+' 단계부터 점검해 보시길 권합니다.':'아직 확인이 필요한 부분이라 아래 방법으로 먼저 살펴보시면 좋겠습니다.'):'18개 문항 모두 ‘예’로 답해 주셨습니다. 현재 답변에서 먼저 개선이 필요한 항목은 보이지 않습니다.',
  advice,service?'오스무스튜디오의 '+service[1]+' 서비스를 통해 다음과 같이 도와드릴 수 있습니다. '+service[2]+'\n제공 자료는 '+service[3]+'입니다.':'',
  '추가로 궁금하신 사항이 있다면 홈페이지 주소와 함께 편하게 답장해 주세요.','감사합니다.\n김시우 | OSMU STUDIO 대표\nosmu_studio@naver.com'].filter(Boolean).join('\n\n');
 return <div className="answer-sheet">
  <h3>제출한 답변 18개</h3>
  <p>{entry.contact_value} · {new Date(entry.created_at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'})} · {entry.id.slice(-8)}</p>
  <div className="answer-totals"><span data-choice="yes">예 {r.yes.length}</span><span data-choice="no">아니요 {r.no.length}</span><span data-choice="unsure">잘 모르겠어요 {r.unsure.length}</span></div>
  <p className="answer-first"><strong>{issue?'우선 개선':item?'추가 확인':'모두 양호'}{item?' · '+stages[item.stage].name:''}</strong><br/>{advice}</p>
  {stages.map((s,i)=><section key={s.name}>
   <h4>{i+1}. {s.name}</h4>
   {s.items.map((q,j)=><div className="answer-item" key={q.id}>
    <span>{String(i*3+j+1).padStart(2,'0')}　{q.question}</span><b data-choice={a[q.id]}>{options[a[q.id]]}</b>
   </div>)}
  </section>)}
  <details className="answer-draft">
   <summary>맞춤 회신 초안 보기{service?' · '+service[1]:''}</summary>
   <p>자동 발송되지 않습니다. 답변을 검토한 뒤 수정해서 보내세요.</p>
   <textarea defaultValue={draft} aria-label="맞춤 개선안 초안" rows={10}/>
   <button className="admin-btn" onClick={async e=>{
    const field=e.currentTarget.parentElement?.querySelector('textarea');if(!field)return;
    try{await navigator.clipboard.writeText(field.value);setCopy('초안을 복사했습니다.')}catch{field.select();setCopy('선택된 초안을 직접 복사해 주세요.')}
   }}>초안 복사</button> <span role="status">{copy}</span>
  </details>
 </div>;
}
