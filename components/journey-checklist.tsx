'use client';
import {LinkArrow} from './link-arrow';
import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Copy, Printer, RotateCcw, Search, MessageCircle, Sparkles, Columns2, Send, Inbox} from 'lucide-react';
import {assess, items, options, parseAnswers, stages, storageKey, type Answers, type Choice} from '@/lib/journey-checklist';
import './journey-checklist.css';
import {ChecklistSubmit} from './checklist-submit';

const icons=[Search,MessageCircle,Sparkles,Columns2,Send,Inbox];
const choices=Object.keys(options) as Choice[];
const pad=(n:number)=>String(n).padStart(2,'0');
const last=stages.length;

export function JourneyChecklist({title}:{title:string}){
 const [answers,setAnswers]=useState<Answers>({});
 const [step,setStep]=useState(0);
 const [storage,setStorage]=useState(true);
 const [ready,setReady]=useState(false);
 const [email,setEmail]=useState('');
 const [busy,setBusy]=useState(false);
 const [receipt,setReceipt]=useState('');
 const [missing,setMissing]=useState(false);
 const [copied,setCopied]=useState<'done'|'manual'|''>('');
 const pane=useRef<HTMLDivElement>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 const report=assess(answers);
 const current=stages[step];
 const firstBlank=items.find(item=>!answers[item.id]);
 const completed=stages.map(stage=>stage.items.filter(item=>answers[item.id]).length);
 const issue=report.no[0], verify=report.unsure[0];
 const verdict=issue?stages[issue.stage].name+' 단계부터 개선해 보세요':verify?stages[verify.stage].name+' 단계부터 확인해 보세요':'모든 항목을 확인했어요';
 const advice=issue?.action||verify?.hint||'다음에 홈페이지를 수정한 뒤에도 검색 결과부터 문의 접수까지 다시 확인해 보세요.';

 useEffect(()=>{
  try {
   const saved=parseAnswers(localStorage.getItem(storageKey));
   setAnswers(saved);
   setStep(items.find(item=>!saved[item.id])?.stage??last);
   const sent=localStorage.getItem(storageKey+':sent');
   if(sent&&/^[a-f0-9]{8}$/.test(sent)&&assess(saved).complete)setReceipt(sent);
  }catch{setStorage(false)}
  try{
   const value=sessionStorage.getItem('osmu:checklist-contact');
   sessionStorage.removeItem('osmu:checklist-contact');
   if(value){const contact=JSON.parse(value);if(contact.expires>Date.now()&&typeof contact.email==='string')setEmail(contact.email)}
  }catch{}
  setReady(true);
 },[]);

 function save(next:Answers){
  if(busy)return;
  setReceipt('');
  if(!Object.keys(next).length)setEmail('');
  setAnswers(next);
  try {
   localStorage.removeItem(storageKey+':sent');
   if(Object.keys(next).length)localStorage.setItem(storageKey,JSON.stringify(next));
   else localStorage.removeItem(storageKey);
   setStorage(true);
  }catch{setStorage(false)}
 }
 function go(n:number, warn=false){
  setMissing(warn);setCopied('');setStep(n);
  requestAnimationFrame(()=>{
   const target=warn?pane.current?.querySelector<HTMLInputElement>('fieldset[data-empty=true] input'):pane.current;
   target?.focus({preventScroll:true});
   (target?.closest('fieldset')||target)?.scrollIntoView({block:warn?'center':'start',behavior:'instant'});
  });
 }
 function advance(){
  if(current.items.some(q=>!answers[q.id]))return go(step,true);
  if(!firstBlank)return go(last);
  const next=items.find(q=>q.stage>step&&!answers[q.id])||firstBlank;
  go(next.stage);
 }
 const summary=[title,verdict,advice,'양호 '+report.yes.length+'개 · 개선 '+report.no.length+'개 · 확인 필요 '+report.unsure.length+'개',
  ...stages.flatMap(s=>['','['+s.name+']',...s.items.map(q=>options[answers[q.id]!]+' · '+q.question+(answers[q.id]==='no'?'\n→ '+q.action:answers[q.id]==='unsure'?'\n→ '+q.hint:''))])].join('\n');
 async function copy(){
  try{await navigator.clipboard.writeText(summary);setCopied('done')}catch{setCopied('manual')}
 }
 function sent(id:string){
  setReceipt(id);
  try{localStorage.setItem(storageKey+':sent',id)}catch{}
  go(last);
 }
 const submission=report.complete?<ChecklistSubmit key={JSON.stringify(answers)} answers={answers} email={email} onEmail={setEmail} onSent={sent}
   busy={busy} onBusy={setBusy} receipt={receipt}/>:null;

 return <article className="jc">
  <div className="jc-intro">
   <h1>{title}</h1>
   <p>대표 서비스 하나를 정해 고객처럼 따라가 보세요. 18개 질문에 답하면 먼저 고칠 곳을 알려드려요.</p>
  </div>
  <div className="jc-layout">
   <aside className="jc-side" inert={busy}>
    <div className="jc-meter">
     <strong>진행 상황</strong><span aria-live="polite"><b>{report.count}</b> / {items.length} 문항</span>
     <progress aria-label="답변한 문항" value={report.count} max={items.length}/>
    </div>
    <nav aria-label="자가진단 단계">
     {stages.map((s,i)=>{
      const done=completed[i]===s.items.length;
      const Icon=done?Check:icons[i];
      return <button type="button" key={s.name} onClick={()=>go(i)} aria-current={step===i?'step':undefined}
        aria-label={s.name+' 단계 '+completed[i]+'개 응답'} data-done={done}>
        <Icon size={18} aria-hidden="true"/><strong>{s.name}</strong><small>{completed[i]} / {s.items.length}</small>
      </button>
     })}
    </nav>
    {report.complete&&step!==last&&<button className="jc-return" onClick={()=>go(last)}>진단 결과 보기 <ArrowRight size={16}/></button>}
   </aside>

   <div className="jc-pane" tabIndex={-1} ref={pane} aria-labelledby="jc-title">
    {current?<section>
     <div className="jc-label">{pad(step+1)} / {pad(last)}　{['검색 노출 · SEO','답변 구성 · AEO','AI 인용 · GEO','선택 기준','문의 과정','접수와 회신'][step]}</div>
     <h2 id="jc-title">{current.title}</h2>
     {current.items.map((q,i)=><fieldset key={q.id} data-empty={!answers[q.id]} disabled={!ready||busy}>
      <legend><span>{pad(step*3+i+1)}</span>{q.question}</legend>
      <p id={'hint-'+q.id}>{q.hint}</p>
      <div className="jc-choices">
       {choices.map(value=><label key={value}>
        <input type="radio" name={q.id} value={value} checked={answers[q.id]===value}
         aria-describedby={'hint-'+q.id} onChange={()=>{save({...answers,[q.id]:value});setMissing(false)}}/>
        <span>{answers[q.id]===value&&<Check aria-hidden="true" size={16} strokeWidth={3}/>}{options[value]}</span>
       </label>)}
      </div>
     </fieldset>)}
     {missing&&<p className="jc-warning" role="alert">답하지 않은 문항이 있어요. 확인이 어렵다면 ‘잘 모르겠어요’를 선택하세요.</p>}
     {submission}
     <div className="jc-bottom" inert={busy}>
      {step>0&&<button onClick={()=>go(step-1)}><ArrowLeft size={17}/>이전</button>}
      <button className="jc-primary" disabled={!ready} onClick={advance}>
       {report.complete?(receipt?'진단 결과 보기':'제출 없이 결과만 보기'):step===last-1&&firstBlank&&firstBlank.stage<step?'남은 문항 확인':step===last-1?'답변 확인하기':'다음 단계'}<ArrowRight size={18}/>
      </button>
     </div>
    </section>:<section className="jc-results">
     <div className="jc-label">자가진단 결과　·　{receipt?'제출 완료':'작성 완료 · 아직 미제출'}</div>
     <h2 id="jc-title">{verdict}</h2>
     <p className="jc-advice">{(issue||verify)&&<strong>{(issue||verify)?.question}</strong>}{advice}</p>
     <div className="jc-stats">{[['양호',report.yes.length],['개선',report.no.length],['확인 필요',report.unsure.length]].map(([label,n])=>
      <div key={label}>{label}<strong>{n}개</strong></div>)}</div>
     {submission}
     {report.no.length>1&&<div className="jc-list">
      <h3>이어서 고칠 항목</h3>
      <p>검색 링크, 문의 제출, 접수 기록에서 막힌 곳을 우선하고 나머지는 고객이 겪는 순서로 정리했습니다.</p>
      {report.no.slice(1).map(q=><div key={q.id}><strong>{stages[q.stage].name} · {q.question}</strong><p>{q.action}</p></div>)}
     </div>}
     {report.unsure.length>(issue?0:1)&&<div className="jc-list">
      <h3>추가로 확인할 항목</h3>
      {report.unsure.slice(issue?0:1).map(q=><div key={q.id}><strong>{stages[q.stage].name} · {q.question}</strong><p>{q.hint}</p></div>)}
     </div>}
     <div className="jc-review" inert={busy}>
      <h3>단계별 답변</h3>
      {stages.map((s,i)=><div key={s.name}>
        <button onClick={()=>go(i)} aria-label={s.name+' 답변 수정'}><strong>{s.name}</strong><span>{s.items.filter(q=>answers[q.id]==='yes').length} / {s.items.length} 양호　 수정 <LinkArrow/></span></button>
        <div className="jc-print">{s.items.map(q=><p key={q.id}>{options[answers[q.id]!]} · {q.question}</p>)}</div>
      </div>)}
     </div>
     <p>입력한 답변을 기준으로 정리한 결과입니다. 실제 검색 순위나 AI 추천 여부는 직접 확인해 주세요.</p>
     <div className="jc-actions">
      <button className="jc-primary" onClick={()=>window.print()}><Printer size={17}/>인쇄 / PDF 저장</button>
      <button onClick={copy}><Copy size={17}/>결과 복사</button>
     </div>
     <p role="status">{copied==='done'?'진단 결과를 복사했습니다.':copied==='manual'?'아래 내용을 선택해 복사하세요.':''}</p>
     {copied==='manual'&&<textarea aria-label="진단 결과 복사용" rows={6} readOnly value={summary} onFocus={e=>e.currentTarget.select()}/>}
     <a className="jc-audit" href="/free-audit/">오스무스튜디오에 무료 1차 진단 신청하기 <LinkArrow/></a>
    </section>}
   </div>
   <div className="jc-note" inert={busy}>
    <span>{storage?'작성 중에는 이 브라우저에 저장됩니다. 제출한 답변만 담당자가 볼 수 있습니다.':'브라우저 저장이 제한되어 페이지를 닫으면 답변이 사라질 수 있습니다.'}</span>
    {report.count>0&&<button onClick={()=>dialog.current?.showModal()}><RotateCcw size={14}/>처음부터 다시</button>}
   </div>
  </div>
  <dialog ref={dialog} aria-labelledby="jc-reset"><h3 id="jc-reset">이 브라우저의 답변을 지울까요?</h3><p>이미 제출한 답변은 삭제되지 않습니다.</p>
   <div className="jc-actions"><button onClick={()=>dialog.current?.close()}>취소</button>
    <button className="jc-primary" onClick={()=>{dialog.current?.close();save({});go(0)}}>지우고 다시 시작</button></div>
  </dialog>
 </article>
}
