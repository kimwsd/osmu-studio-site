'use client';
import {packages} from "@/lib/search-brief";
import {submissionFields,TransferSubmit} from './transfer-confirmation';
import {LinkArrow} from './link-arrow';
import {useEffect,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {auditAddressHint,auditUrl,withoutWww} from '@/lib/audit-url';
import {readAttribution} from '@/lib/attribution';
import {trackEvent,trackLead} from '@/lib/tracking';
import {CalculatorDiagnosis} from './calculator-diagnosis';
import {takeCalculatorBrief,type CalculatorBrief} from '@/lib/calculator-diagnosis';
import {usePathname} from 'next/navigation';
import {business,officialChannels} from '@/lib/business';
import {specialties} from '@/lib/specialties';
import {cases,resources,topics} from '@/lib/funnel-catalog';

import {StudioNavigation} from './studio-navigation';
import {phonePattern,validEmail,sectors,auditApplicant} from '@/lib/lead-contact';

function auditReady(form:HTMLFormElement){
 const data=new FormData(form);
 return !form.querySelector(':invalid')&&!!String(data.get('site')||'').trim()&&validEmail(String(data.get('contact')||''));
}

function projectMemo(data:FormData){
 const details=[['담당자','person'],['업종·주요 제품','industry'],['운영 사이트·채널','channel'],['예상 예산','budget'],['희망 착수 시점','timeline']]
  .map(([label,name])=>{const value=String(data.get(name)||'').trim();return value?label+' · '+value:''}).filter(Boolean);
 return [String(data.get('memo')||'').trim(),...details].join('\n');
}

type Magnet=keyof typeof resources;
export type AuditContext={url:string;partial?:string;checks:{name:string;state:'확인'|'주의'|'누락';detail:string}[]};
export function DeckButton({children='소개서 받기'}:{children?:React.ReactNode}){
 return <button type="button" className="fn-button alt" onClick={()=>window.dispatchEvent(new Event('osmu-deck'))}>{children}</button>;
}
export function ChecklistButton({banner=false}:{banner?:boolean}={}){
 return <button type="button" className={banner?"os-promo":"os-check"} aria-haspopup="dialog" onClick={()=>window.dispatchEvent(new Event('osmu-checklist'))}><span>우리 웹사이트는 ChatGPT·Gemini 답변에 추천될까?</span>{!banner&&<br/>}<strong><span>2026 3EO·고객검색여정 병목 </span>자가진단 체크리스트 무료 받기 <span aria-hidden="true">→</span></strong></button>;
}
export function FunnelHeader(){
 const path=usePathname();
 const [magnet,setMagnet]=useState<Magnet|null>(null);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const open=()=>setMagnet('deck');window.addEventListener('osmu-deck',open);return()=>window.removeEventListener('osmu-deck',open)},[]);
 useEffect(()=>{
   const open=()=>setMagnet('checklist');
   window.addEventListener('osmu-checklist',open);
   return ()=>window.removeEventListener('osmu-checklist',open);
 },[]);
 useEffect(()=>{if(magnet)dialog.current?.showModal()},[magnet]);
 useEffect(()=>{setMagnet(null)},[path]);
 return <><header className="fn-head os-head">
 <ChecklistButton banner/>
 <StudioNavigation home contactPage={path==='/contact/'||path==='/contact'} key={path} onDeck={()=>setMagnet('deck')}/></header>
 {magnet&&<dialog ref={dialog} className="fn-dialog" onClose={()=>setMagnet(null)} aria-labelledby="magnet-title"><button className="fn-close" aria-label="닫기" onClick={()=>dialog.current?.close()}>×</button><h2 id="magnet-title">{resources[magnet].title}</h2><LeadForm kind={magnet}/></dialog>}</>;
}
function BriefChoice({name,title,options,onClear}:{name:string;title:string;options:string[];onClear:()=>void}){
 const [value,setValue]=useState('');
 return <fieldset className="brief-choice">
   <legend>{title} <small>선택</small></legend>
   <div className="fn-chips">
    {options.map(option=><label key={option}>
      <input name={name} type="radio" value={option} checked={value===option} onChange={()=>setValue(option)}/>
      {option}
    </label>)}
    {value&&<button type="button" onClick={e=>{
      setValue('');
      const group=e.currentTarget.parentElement;
      group?.querySelector('input')?.focus();
      onClear();
    }}>선택 해제</button>}
   </div>
 </fieldset>
}

const budgets=['상담 후 결정','300만 원 미만','300만~1,000만 원 미만','1,000만~3,000만 원 미만','3,000만 원 이상'];
const timelines=['가능한 한 빨리','1개월 이내','1~3개월 이내','3개월 이후','일정 협의'];

function InsightBrief(){
 const [selected,setSelected]=useState<string[]>([]);
 return <>
  <div className="brief-title"><h2>오스무에 문의하기</h2><img src="/logo.svg" width="72" height="10" alt="OSMU STUDIO"/></div>
  <p>궁금한 점을 남겨주시면 담당자가 이메일로 답변드립니다. 첨부 파일은 <a href={'mailto:'+business.email}>{business.email}</a>으로 보내주세요.</p>
  <div className="insight-pair">
   <label>이름<input name="person" autoComplete="name" maxLength={50}/></label>
   <label>이메일 <span aria-label="필수">*</span><input required name="contact" maxLength={254} type="email" autoComplete="email"/></label>
   <label>업종<input name="industry" maxLength={80}/></label>
   <label>소속(회사명) <span aria-label="필수">*</span><input name="site" required pattern={String.raw`.*\S.*`} maxLength={500} autoComplete="organization"/></label>
  </div>
  <fieldset>
   <legend>관심 분야 (중복 선택)</legend>
   <details className="insight-topics">
    <summary aria-label={'관심 분야 선택'+(selected.length?' · '+selected.join(', '):'')}>{selected.join(', ')}</summary>
    {topics.slice(0,-1).map(t=><label key={t}>
     <input name="topic" type="checkbox" value={t} onChange={e=>setSelected(e.currentTarget.checked?[...selected,t]:selected.filter(s=>s!==t))}/>{t}
    </label>)}
   </details>
  </fieldset>
  <label>문의 내용 <span aria-label="필수">*</span><textarea name="memo" required rows={3} maxLength={1350}/></label>
  <details className="insight-extra">
   <summary>사이트·예산·일정 추가 (선택)</summary>
   <label>운영 사이트·채널<input name="channel" maxLength={400}/></label>
   <label>예상 예산<select name="budget"><option value="">선택 사항</option>{budgets.map(v=><option key={v}>{v}</option>)}</select></label>
   <label>희망 착수 시점<select name="timeline"><option value="">선택 사항</option>{timelines.map(v=><option key={v}>{v}</option>)}</select></label>
   <div className="insight-options"><a href="/contact/">전체 문의 페이지</a><a href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer">카카오톡 상담 <LinkArrow/></a></div>
  </details>
  <fieldset className="insight-consent">
   <legend><a href="/privacy/#collection" target="_blank" rel="noreferrer">개인정보 수집·이용 동의 <LinkArrow/></a> <span aria-label="필수">*</span></legend>
   <p>문의 검토와 회신에 사용하며 접수일부터 최대 1년간 보관합니다.</p>
   <div><label><input type="radio" name="consent" value="agree" required/>동의합니다</label>
   <label><input type="radio" name="consent" value="decline"/>동의하지 않습니다</label></div>
  </fieldset>
 </>;
}

export function LeadForm({kind,context,insight=false}:{insight?:boolean;kind:'contact'|'project_inquiry'|Magnet|'tool_audit';context?:AuditContext}){
 const [busy,setBusy]=useState(false),[done,setDone]=useState(false),[error,setError]=useState('');
 const requestId=useRef(''),inFlight=useRef(false);
 const started=useRef(false);
 function startContact(){
  if(started.current||!['contact','project_inquiry'].includes(kind))return;
  started.current=true;
  trackEvent('contact_start',{content_slug:sector?.id||'general',page_path:location.pathname,contact_method:kind==='contact'?'free_audit':'project_inquiry'});
 }
 const project=kind==='project_inquiry';
 const [calculatorBrief,setCalculatorBrief]=useState<CalculatorBrief|null>(null),[briefAttached,setBriefAttached]=useState(false);
 const [sector,setSector]=useState<typeof specialties[number]>();
 useEffect(()=>{
  if(!project||insight)return;
  const q=new URLSearchParams(location.search);
  const match=specialties.find(item=>item.id===q.get('industry'));
  setSector(match);
  const field=formRef.current?.querySelector<HTMLInputElement>('input[name=industry]');
  if(field&&match&&!field.value)field.value=match.name;
  const service=q.get('service');
  const index=['3eo','website','journey','content','performance','ax'].indexOf(service||'');
  const box=formRef.current?.querySelectorAll<HTMLInputElement>('input[name=topic]')[index];
  if(box)box.checked=true;
  const options=formRef.current?.querySelector<HTMLDetailsElement>('details.brief-options');
  if(options&&(box||match))options.open=true;
  const chosen=service==='3eo'&&packages.find(p=>p.id===q.get('scope'));
  const memo=formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name=memo]');
  if(chosen&&memo&&!memo.value)memo.value=chosen.memo;
 },[project,insight]);
 const briefRead=useRef(false);
 useEffect(()=>{if(project&&!insight&&!briefRead.current){briefRead.current=true;setCalculatorBrief(takeCalculatorBrief())}},[project,insight]);
 const audit=kind==='contact';
 const needsApplicant=kind==='deck'||audit;
const formRef=useRef<HTMLFormElement>(null);
const [ready,setReady]=useState(false);
 useEffect(()=>{if(audit&&done)document.getElementById('audit-request')?.scrollIntoView({block:'start'})},[audit,done]);
 useEffect(()=>{
  if(!audit)return;
  const sync=()=>{if(formRef.current)setReady(auditReady(formRef.current))};
  sync();window.addEventListener('pageshow',sync);
  return()=>window.removeEventListener('pageshow',sync);
 },[audit]);
 const material=kind==='deck'||kind==='checklist'?resources[kind]:null;
 const purpose=material?'신청하신 자료의 열람 링크를 이메일로 보내는 데 사용합니다.':project?'문의하신 프로젝트를 검토하고 이메일로 답변하는 데 사용합니다.':'사이트를 점검하고 신청하신 진단 결과를 보내는 데 사용합니다.';
 const action=kind==='deck'?'서비스 소개서 받기':material?'체크리스트 받기':project?'상담 요청하기':context?'리포트 신청하기':'무료 진단 신청하기';
 async function send(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(inFlight.current)return;
  if(audit&&!auditReady(e.currentTarget)){setReady(false);return}
  const form=submissionFields(e);
  if(insight){
    if(form.get('consent')!=='agree'){
      setError('온라인 접수에는 개인정보 수집·이용 동의가 필요합니다. 이메일로도 문의하실 수 있습니다.');
      return;
    }
    if(!String(form.get('memo')||'').trim()){setError('문의 내용을 적어주세요.');return}
  }
  if(material && String(form.get('site')||'').trim()){
    const website=auditUrl(form.get('site'));
    if(!website){setError(auditAddressHint);return}
    form.set('site',website.href);
  }
  if(form.get('transfer')!=='agree')return;
  const values={request_id:requestId.current||crypto.randomUUID(),lead_type:kind,...(needsApplicant?{person:form.get('person'),company:form.get('company'),phone:form.get('phone')}:{}),contact_value:form.get('contact'),website_url:form.get('site')||'',memo:project?projectMemo(form):form.get('memo')||'',selected_topics:form.getAll('topic'),audit_context:context,...(audit?{audit_focus:{region:form.get('region'),keywords:form.get('keywords'),competitors:form.get('competitors')}}:{}),source_path:location.pathname,attribution:readAttribution(),consent:insight?form.get('consent')==='agree':form.has('consent'),transfer_consent:form.get('transfer')==='agree'};
  requestId.current=values.request_id;inFlight.current=true;setBusy(true);setError('');
  try{const res=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(values)});const reply=await res.json();if(!res.ok||reply?.ok!==true)throw Error(reply.error||'접수하지 못했습니다. 다시 시도해 주세요.');if(kind==='contact'||project)trackLead(values.request_id,project&&briefAttached&&calculatorBrief&&String(form.get('memo')||'').includes(calculatorBrief.summary)?{tool_id:calculatorBrief.tool,result_type:calculatorBrief.result,recommended_service:calculatorBrief.service}:undefined,sector?.id);if(kind==='checklist'){try{sessionStorage.setItem('osmu:checklist-contact',JSON.stringify({email:values.contact_value,expires:Date.now()+15*60*1000}))}catch{}}setDone(true)}
  catch(err){setError(err instanceof Error?err.message:'연결을 확인하고 다시 시도해 주세요.')}
  finally{inFlight.current=false;setBusy(false)}
 }
 const receipt=useRef<HTMLElement>(null);
 useEffect(()=>{if(context&&done){receipt.current?.focus({preventScroll:true});receipt.current?.scrollIntoView({block:'center'})}},[context,done]);
 if(done)return <section ref={receipt} tabIndex={-1} className="fn-success" role="status"><h3>{project?'프로젝트 문의를 접수했습니다':kind==='contact'?'무료 진단 신청을 접수했습니다':context?'리포트 신청을 접수했습니다':'접수 완료!'}</h3>{material?<><p>{kind==='deck'?'103쪽 서비스 소개서를 바로 열 수 있습니다. 같은 링크를 입력하신 이메일로 보내드립니다.':'18문항 자가진단을 바로 시작할 수 있습니다. 같은 체크리스트 링크를 신청하신 이메일로 보내드립니다.'}</p><a className="fn-button" href={'/guides/'+kind+'/'}>{kind==='deck'?'서비스 소개서 PDF 열기':'체크리스트 시작하기'} →</a></>:<p>{project?'담당자가 문의 내용을 검토한 뒤 남겨주신 이메일로 연락드립니다.':kind==='tool_audit'?'점검 결과와 URL을 접수했습니다. 우선순위 세 가지를 이메일로 보내드립니다.':'영업일 기준 24시간 이내에 지역·검색어별 경쟁사 비교, AI 인용 출처, 문의 경로 점검 결과를 이메일로 보내드립니다. 먼저 고칠 부분과 오스무스튜디오가 맡을 수 있는 작업도 함께 안내합니다.'}</p>}</section>;
 function syncFields(e:FormEvent<HTMLFormElement>){requestId.current='';if(audit)setReady(auditReady(e.currentTarget))}
 return <form ref={formRef} className={insight?"insight-form":"fn-form"} aria-label={project?'프로젝트 문의':audit?'무료 1차 진단 신청':action} aria-busy={busy} onInputCapture={startContact} onSubmit={send} onInput={syncFields} onChange={syncFields}>
 {project&&insight&&<InsightBrief/>}
 {project&&!insight&&<>
  <div className="brief-bar"><strong>PROJECT BRIEF</strong><span>＊ 필수 항목</span></div>
  <div className="brief-heading">
   <h2>{sector?sector.name+' 마케팅 문의':'오스무에 문의하기'}</h2>
   {sector?<p>{sector.goal}  과정에서 어떤 점이 불편한가요? {sector.measure} 등 확인하고 싶은 지표도 알려주세요. 고객 개인정보는 제외해 주세요.</p>:<p>회사명과 이메일, 지금 겪는 문제만 적어주세요. 접수 내용을 검토한 뒤 필요한 작업과 견적 범위를 이메일로 안내하고 일정을 협의합니다.</p>}
  </div>
  <label>회사 또는 브랜드명 *<input name="site" required maxLength={500} autoComplete="organization" placeholder="회사 또는 브랜드명"/></label>
 </>}
 {audit&&<><div className="fa-heading"><h2>진단받을 브랜드를 알려주세요</h2><p>* 표시한 항목만 입력해도 신청할 수 있습니다. 관리자 계정이나 결제 정보는 필요하지 않습니다.</p></div>
  <label>웹사이트 주소 또는 브랜드명 *<input required pattern={String.raw`.*\S.*`} name="site" maxLength={500} placeholder="예: https://example.com 또는 업체명"/></label></>}
 {context&&<label>점검한 URL<input name="site" value={context.url} readOnly/></label>}
 {needsApplicant&&<div className="fn-project-pair">
   <label>이름 *<input name="person" autoComplete="name" required pattern={String.raw`.*\S.*`} maxLength={50}/></label>
   <label>회사명 *<input name="company" autoComplete="organization" required pattern={String.raw`.*\S.*`} maxLength={150}/></label>
 </div>}
 {needsApplicant&&<label>연락처 *<input name="phone" type="tel" autoComplete="tel" required maxLength={20} pattern={phonePattern} placeholder="010-1234-5678" title="숫자 8자리 이상으로 전화번호를 입력해 주세요."/></label>}
  {project?(!insight&&<div className="fn-project-pair">
   <label>답변받을 이메일 *<input required name="contact" maxLength={254} type="email" autoComplete="email" placeholder="hello@company.com"/></label>
   <label>운영 사이트·채널 (선택)<input name="channel" maxLength={400} placeholder="홈페이지 주소 또는 운영 중인 채널 계정"/></label>
  </div>):<label>{kind==='contact'?'진단 결과를 받을 이메일':'이메일 주소'} *<input required name="contact" maxLength={254} type="email" autoComplete="email" placeholder="hello@company.com"/></label>}
 {material&&<label>웹사이트 URL (선택)<input type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} name="site" placeholder="예: example.com 또는 www.example.com" maxLength={500}/></label>}
 {project&&!insight&&<>
  {calculatorBrief&&<section className="calculator-brief"><strong>계산 결과를 문의에 추가할까요?</strong><p>원하는 경우에만 추가한 뒤 직접 수정하거나 삭제할 수 있습니다.</p><pre>{calculatorBrief.summary}</pre><button type="button" onClick={()=>{const memo=formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name="memo"]');if(!memo)return;const next=[memo.value.trim(),calculatorBrief.summary].filter(Boolean).join('\n\n');if(next.length>memo.maxLength){setError('문의 내용을 줄인 다음 계산 결과를 추가해 주세요.');return;}memo.value=next;memo.dispatchEvent(new Event('input',{bubbles:true}));setBriefAttached(true);setError('')}} disabled={briefAttached}>{briefAttached?'문의 내용에 추가됨':'문의 내용에 추가'}</button><button type="button" onClick={()=>{const memo=formRef.current?.querySelector<HTMLTextAreaElement>('textarea[name="memo"]');if(briefAttached&&memo){memo.value=memo.value.replace(calculatorBrief.summary,'').trim();memo.dispatchEvent(new Event('input',{bubbles:true}))}setBriefAttached(false);setCalculatorBrief(null)}}>요약 닫기</button></section>}
  <label>문의 내용 *<textarea aria-describedby="brief-example" required name="memo" maxLength={1350} placeholder="예) 구글에서 제품명을 검색하면 이전 모델만 나옵니다. 새 제품 페이지가 검색되는지 확인하고 싶습니다."/></label>
  <p id="brief-example">고객이 사용한 검색어나 AI에 물어본 질문을 적어주시면 진단 범위를 정하는 데 도움이 됩니다.</p>
  <details className="brief-options">
   <summary style={{cursor:'pointer',fontWeight:600}}>서비스·업종·예산·일정 추가 또는 변경 (선택)</summary>
   <div style={{display:"grid",gap:20,marginTop:20,minWidth:0,gridTemplateColumns:"minmax(0,1fr)"}}>
     <fieldset><legend>의뢰하고 싶은 작업 (선택 · 복수 선택)</legend><div className="fn-chips">{topics.slice(0,-1).map((t,i)=><label key={t}><input name="topic" type="checkbox" value={t}/>{['검색·AI 답변 노출 진단 및 개선','홈페이지 제작·리뉴얼','검색 구조와 문의 경로 개선','글·이미지·영상 제작','광고 운영','반복 업무와 보고서 자동화'][i]??t}</label>)}</div></fieldset>
     <BriefChoice onClear={()=>{requestId.current=''}} name="budget" title="예상 예산" options={budgets}/>
     <BriefChoice onClear={()=>{requestId.current=''}} name="timeline" title="희망 착수 시점" options={timelines}/>
   <div className="fn-project-pair">
       <label>담당자 이름 (선택)<input name="person" autoComplete="name" maxLength={50} placeholder="담당자 이름"/></label>
       <label>업종·주요 제품 (선택)<input name="industry" maxLength={80} placeholder="예: 정형외과, 법률사무소"/></label>
   </div>
   </div>
  </details>
 </>}
 {audit&&<fieldset className="fa-focus">
   <legend>어떤 조건으로 비교할까요? <span>선택</span></legend>
   <p>여러 개라면 쉼표로 구분해 주세요. 비워 두시면 공개된 브랜드 정보를 바탕으로 비교할 대상을 정합니다.</p>
   <label>주요 고객 지역<input name="region" maxLength={120} placeholder="예: 천안, 아산 또는 전국"/></label>
   <label>검색어 또는 고객이 AI에 묻는 질문<input name="keywords" maxLength={300} placeholder="예: 천안 상가 보증금 반환 변호사"/></label>
   <label>비교할 경쟁사 이름 또는 주소<input name="competitors" maxLength={350} placeholder="예: 업체명 또는 경쟁사 홈페이지 주소"/></label>
   <label>특히 궁금한 점<textarea name="memo" maxLength={2000} placeholder="예: 검색에는 나오는데 AI가 다른 업체만 추천하는 이유가 궁금합니다."/></label>
  </fieldset>}
 {insight?<div className="insight-action">
  <TransferSubmit className="insight-submit" disabled={busy}>{busy?'접수 중…':'제출하기'}</TransferSubmit>

 </div>:<>
 <fieldset className="fn-agreements">
   <legend>개인정보 수집·이용 동의 <span aria-label="필수">*</span></legend>
   <p>{purpose} 접수 기록은 최대 1년간 보관합니다.</p>
   {project&&<p>제출 시 Vercel을 통해 접수하고 Supabase(싱가포르)에 저장합니다. 이메일은 Resend(미국)에서 발송합니다. <a href="/privacy/transfer/" target="_blank" rel="noreferrer">국외 이전 항목·보관 기간·거부 방법 보기 <LinkArrow/></a></p>}
   <div><label><input type="checkbox" required name="consent" aria-label="개인정보 수집·이용에 동의합니다"/><span>동의합니다.</span></label><a href={audit?'/privacy/':'/privacy/#collection'} target="_blank" rel="noreferrer">{audit?'개인정보처리방침':'수집 항목·거부 안내'} <LinkArrow/></a></div>
 </fieldset>
 <div className="fn-material-action">
   {project&&!insight&&<a className="brief-work" href="/work/"><span>WORKS</span>← 업종별 작업 예시 보기</a>}
   <TransferSubmit className="fn-button" disabled={busy||(audit&&!ready)}>{busy?'접수 중…':action}</TransferSubmit>
 </div></>}{error&&<p role="alert">{error}</p>}</form>
}
export function SituationTabs(){
 const [index,setIndex]=useState(0);return <><div className="fn-tabs" aria-label="사업 상황 선택">{cases.map(([title],i)=><button key={title} aria-pressed={index===i} aria-controls={'situation-'+i} onClick={()=>setIndex(i)}>{title}</button>)}</div>{cases.map(([title,q,body,output],i)=><div className="fn-situation" id={'situation-'+i} key={title} hidden={index!==i}><h3>{q}</h3><p>{body}</p><strong>{output}</strong></div>)}</>
}
type Check = AuditContext['checks'][number];

function nextAction(check:Check){
 switch(check.name){
  case '페이지 제목':return '페이지 제목에 고객이 검색할 제품이나 서비스 이름을 넣어 보세요. 다른 페이지와 구분되는 제목이 좋습니다.';
  case '페이지 설명':return '누구에게 어떤 서비스를 제공하는지 한두 문장으로 요약해 페이지 설명에 넣어 보세요.';
  case '대표 주소':return '같은 내용이 여러 주소로 열리는지 확인하고 검색에 보여줄 대표 주소를 canonical 태그에 지정하세요.';
  case '대표 제목 H1':return check.state==='누락'?'본문에 페이지의 핵심 주제를 설명하는 H1 제목을 추가하세요.':'페이지를 대표하는 제목은 H1으로 두고 하위 섹션 제목은 H2와 H3로 구분해 보세요.';
  case '구조화 데이터':return check.state==='누락'?'본문과 일치하는 조직·서비스 정보가 있다면 JSON-LD로 제공할 수 있는지 검토하세요.':'구조화 데이터의 JSON 문법과 본문에 표시된 정보가 일치하는지 확인하세요.';
  case 'XML 사이트맵':return 'robots.txt에 적힌 사이트맵이나 /sitemap.xml이 공개 XML 목록으로 열리는지 확인하세요.';
  case 'robots.txt':return '도메인 루트의 /robots.txt에 검색 로봇 규칙과 사이트맵 주소가 있는지 확인하세요.';
  case 'HTTPS 연결':return '보안 인증서와 HTTPS 자동 이동을 확인하세요.';
  case '모바일 화면 설정':return '모바일 기기 폭에 맞도록 viewport 메타 태그를 추가하세요.';
  case '색인 제한':return '검색에 공개하려는 페이지라면 noindex 설정이 의도된 것인지 확인하세요.';
  case '공유 미리보기':return '공유할 때 표시할 제목, 설명, 이미지를 Open Graph 태그에 지정하세요.';
  case '이미지 대체 텍스트':return '정보가 있는 이미지는 설명을 쓰고 장식용 이미지에는 빈 alt 속성을 넣으세요.';
  default:return '상세 결과를 열어 실제 페이지 내용과 비교해 보세요.';
 }
}

function AuditResult({result,reset}:{result:AuditContext;reset:()=>void}){
 const title=useRef<HTMLHeadingElement>(null);
 const issues=result.checks.filter(c=>c.state!=='확인');
 const first=issues.find(c=>c.state==='누락')??issues[0];
 useEffect(()=>{
  title.current?.focus({preventScroll:true});
  title.current?.scrollIntoView({block:'start'});
 },[]);

 return <section className="pa-result" aria-label="온페이지 점검 결과">
  <h2 ref={title} tabIndex={-1}>{result.partial?'공개 파일 점검 결과':result.checks.length+'개 항목 중 '+(result.checks.length-issues.length)+'개 확인'}</h2>
  <p className="pa-site">{result.url}</p>
  <div className="pa-advice">
   <strong>{result.partial|| (first?first.name+'부터 확인하세요':'이제 실제 검색 결과와 비교해 보세요')}</strong>
   <p>{result.partial?'본문은 진단할 수 없어 robots.txt와 사이트맵 접근 결과만 표시합니다. 다른 공개 페이지를 입력하거나 전문가 검토를 신청해 주세요.':first?nextAction(first):'고객이 자주 묻는 질문을 구글과 ChatGPT에 입력해 보세요. 브랜드 이름과 공식 페이지가 함께 나오는지 확인하세요.'}</p>
  </div>
  <p className="pa-scope">실제 검색 순위와 AI 인용 여부는 별도로 확인해야 합니다.</p>
  <details className="pa-checks" open>
   <summary>항목별 결과 보기 · {issues.length?'검토 필요 '+issues.length+'개':'모두 확인'}</summary>
   <dl>{result.checks.map(c=><div key={c.name}><dt>{c.name} <span data-state={c.state}>{c.state}</span></dt><dd>{c.detail}{(result.partial||c!==first)&&c.state!=='확인'&&<p>{nextAction(c)}</p>}</dd></div>)}</dl>
  </details>
  <div className="pa-followup"><h3>진단 리포트 신청을 접수했습니다</h3><p>오스무가 점검 결과를 검토한 후 개선 우선순위 세 가지를 입력하신 이메일로 보내드립니다.</p></div>
  <div className="pa-links">
   <button type="button" onClick={reset}>다른 주소 진단하기</button>
   <a href="/free-audit/">검색·AI 노출 비교 진단 안내 →</a>
  </div>
 </section>;
}

export function AuditTool({hero=false}:{hero?:boolean}={}){
 const [retry,setRetry]=useState<URL|null>(null);
 const [result,setResult]=useState<AuditContext|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const [target,setTarget]=useState<URL|null>(null);
 const [gateError,setGateError]=useState('');
 const auditLock=useRef(false);
 function auditSignal(name:'audit_start'|'audit_success'|'audit_error'){
  trackEvent(name,{page_path:location.pathname,contact_method:'tool_audit',content_group:hero?'home':'tools'});
 }
 function begin(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(busy)return;
  const url=auditUrl(address.current?.value);
  setRetry(null);setResult(null);setError('');
  if(!url){setError(auditAddressHint);address.current?.focus();return}
  setTarget(url);
  dialog.current?.showModal();
  auditSignal('audit_start');
 }
 async function check(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(busy||auditLock.current||!target)return;
  const form=e.currentTarget;
  const fields=submissionFields(e);
  const applicant={...Object.fromEntries(fields),consent:fields.has('consent'),transfer:fields.get('transfer')==='agree'};
  if(!applicant.transfer)return;
  if(!auditApplicant(applicant)){setGateError('업체명과 이메일, 업종, 연락처 형식과 필수 동의를 확인해 주세요.');return}
  auditLock.current=true;setGateError('');setBusy(true);
  try{
   const response=await fetch('/api/page-check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url:target.href,applicant,source_path:location.pathname,attribution:readAttribution()})});
   const data=await response.json().catch(()=>null);
   if(!response.ok||!data?.checks?.length){
    auditSignal('audit_error');
    const message=data?.error||'접수를 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.';
    if(data?.connectionFailed||response.status===422){
     if(data?.connectionFailed)setRetry(withoutWww(target.href));
     dialog.current?.close();setError(message);
    }else setGateError(message);
    return
   }
   form.reset();dialog.current?.close();setResult(data);auditSignal('audit_success');
  }catch{auditSignal('audit_error');setGateError('진단기에 연결하지 못했습니다. 인터넷 연결을 확인해 주세요.')}
  finally{auditLock.current=false;setBusy(false)}
 }
 const address=useRef<HTMLInputElement>(null);
 function reset(){
  setResult(null);
  if(address.current){address.current.value='';address.current.focus({preventScroll:true});address.current.scrollIntoView({block:'center'})}
 }
 return <div className="page-audit">
  <form className="fn-form" onSubmit={begin} aria-busy={busy}>
   <label htmlFor="page-audit-input">점검할 웹사이트 주소</label>
   <div className="pa-entry">
    {hero&&<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>}
    <input ref={address} id="page-audit-input" type="text" inputMode="url" enterKeyHint="go" name="url" autoComplete="url" autoCapitalize="none" autoCorrect="off" spellCheck={false}
     required placeholder={hero?"홈페이지 주소":"www.example.com"} maxLength={500} readOnly={busy}
     onChange={()=>{setResult(null);setError('');setRetry(null)}}/>
    <button type="submit" className="fn-button" disabled={busy}>{busy?(hero?'진단 중…':'페이지를 읽는 중…'):hero?'무료 점검':'점검 시작'}</button>
   </div>
  </form>
  {error&&<p role="alert">{error}</p>}
  <dialog className="pa-gate" ref={dialog} aria-labelledby="audit-gate-title" onCancel={e=>{if(busy)e.preventDefault()}} onClose={()=>setGateError('')}>
   <form onSubmit={check} aria-busy={busy}>
    <header><h2 id="audit-gate-title">무료 홈페이지 즉시 점검</h2>
     <button type="button" disabled={busy} aria-label="진단 신청 닫기" onClick={()=>dialog.current?.close()}>×</button>
    </header>
    <p className="pa-host">{target?.hostname}</p>
    <p>기술 항목은 최대 12개까지 바로 확인하고, 개선 우선순위 세 가지는 이메일로 받습니다. 경쟁사 비교는 전문가 진단에서 신청해 주세요.</p>
    <fieldset disabled={busy}>
     <label>업체명<input required name="company" autoComplete="organization" maxLength={100} placeholder="회사 또는 브랜드 이름"/></label>
     <label>이메일<input required type="email" name="email" autoComplete="email" maxLength={254} placeholder="report@company.com"/></label>
     <label>업종<select required name="industry" defaultValue=""><option value="" disabled>업종 선택</option>{sectors.map(s=><option key={s}>{s}</option>)}</select></label>
     <label>전화번호 (선택)<input type="tel" autoComplete="tel" name="phone" maxLength={20} pattern={phonePattern} placeholder="010-0000-0000"/></label>
    </fieldset>
    <p>진단 및 회신을 위해 입력 정보와 점검 결과를 최대 1년 보관합니다. 필수 동의를 거부하면 진단이 어렵습니다.</p>
    <div><label><input required disabled={busy} type="checkbox" name="consent"/>개인정보 수집·이용 동의 (필수)</label><a href="/privacy/#collection" target="_blank" rel="noreferrer">상세</a></div>
    {gateError&&<p role="alert">{gateError}</p>}
    <TransferSubmit disabled={busy}>{busy?'진단 및 접수 중…':'무료 진단 및 리포트 신청'}</TransferSubmit>

   </form>
  </dialog>
  {retry&&<button type="button" className="pa-retry" onClick={()=>{
    const input=address.current;
    if(!input||busy)return;
    input.value=retry.href;
    input.form?.requestSubmit();
   }}>{retry.hostname} 주소로 다시 진단하기 →</button>}
   {busy&&<p className="pa-loading" role="status">페이지 정보와 robots.txt, 사이트맵을 확인하고 있습니다.</p>}
  {result&&<AuditResult result={result} reset={reset}/>}
 </div>;
}
export function Roas(){
 const [rows,setRows]=useState(()=>['네이버','카카오','구글','메타','유튜브'].map(name=>({name,cost:'',sales:''})));
 const complete=(r:typeof rows[number])=>r.sales!==''&&Number.isFinite(Number(r.sales))&&Number(r.sales)>=0&&Number.isFinite(Number(r.cost))&&Number(r.cost)>0;
 const included=rows.filter(complete);
 const cost=included.reduce((v,r)=>v+Number(r.cost),0),sales=included.reduce((v,r)=>v+Number(r.sales),0);
 return <div className="fn-roas">
  <p>광고비와 광고 기여 매출을 원 단위로 입력하세요. 매출이 없었다면 0을 입력합니다.</p>
  {rows.map((r,i)=><fieldset key={r.name}><legend>{r.name}</legend>
    {(['cost','sales'] as const).map(k=><label key={k}>{k==='cost'?'광고비 (원)':'광고 기여 매출 (원)'}<input type="number" min="0" step="1" value={r[k]} onChange={e=>{const value=e.target.value;setRows(current=>current.map((row,n)=>i===n?{...row,[k]:Number(value)<0?'':value}:row))}}/></label>)}
    <output aria-label={r.name+' ROAS'}>{complete(r)?(100*Number(r.sales)/Number(r.cost)).toFixed(1)+'%':'—'}</output>
  </fieldset>)}
  <p><strong>합산 ROAS</strong> <output aria-label="합산 ROAS">{cost>0?(100*sales/cost).toFixed(1)+'%':'—'}</output></p>
  <p>두 값을 모두 입력하고 광고비가 0원보다 큰 매체만 합산합니다.</p>
  <CalculatorDiagnosis tool="roas" edited={rows.some(row=>row.cost!==''||row.sales!=='')} values={cost>0?{cost,revenue:sales}:null}/>
 </div>
}
