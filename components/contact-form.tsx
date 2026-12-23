"use client";
import {LinkArrow} from './link-arrow';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {ArrowRight,CheckCircle2} from 'lucide-react';
const services=[
 {slug:'journey',name:'고객 검색 여정 최적화'}, {slug:'website',name:'홈페이지 제작'},
 {slug:'content',name:'콘텐츠 제작'}, {slug:'3eo',name:'3EO (AEO · GEO · SEO)'},
 {slug:'performance',name:'퍼포먼스 마케팅'}, {slug:'ax',name:'AX 구축'}, {slug:'analytics',name:'데이터 측정·분석'}
];
import {readAttribution} from '@/lib/attribution';
import {trackEvent,trackLead} from '@/lib/tracking';
import {fileProblem,uploadInquiryFile} from '@/lib/inquiry-file';
import {contactConfig} from '@/lib/contact-config';
function RequiredMark(){return <span className="required-mark" aria-label="필수">*</span>}

export function ContactForm(){
 const [file,setFile]=useState<File>();
 const [fileError,setFileError]=useState('');
 const pendingFile=useRef<{file:File;inquiry:string;request:string;offset:number}|null>(null);

 async function finishFile(){
  const pending=pendingFile.current;
  if(!pending)return;
  setState('sending');
  setMessage('첨부파일을 전송하고 있습니다.');
  try {
   await uploadInquiryFile(pending.file,pending.inquiry,pending.request,pending.offset,bytes=>{
    pending.offset=bytes;
    setMessage('첨부파일 전송 중 · '+Math.floor(100*bytes/pending.file.size)+'%');
   });
   pendingFile.current=null;
   setState('success');setMessage('첨부파일까지 접수되었습니다. 입력하신 이메일로 연락드리겠습니다.');
  } catch {
   setState('partial');setMessage('문의는 접수되었고 파일 전송은 완료되지 않았습니다. 이어 보내거나 접수번호와 함께 이메일로 보내주세요.');
  }
 }
 const [selected,setSelected]=useState<string[]>([]),[state,setState]=useState<'idle'|'sending'|'success'|'error'|'partial'>('idle'),[message,setMessage]=useState(''),[reference,setReference]=useState('');
 useEffect(()=>{const slug=new URLSearchParams(location.search).get('service');if(slug&&services.some(s=>s.slug===slug))setSelected([slug])},[]);
 const notes=services.filter(s=>selected.includes(s.slug)&&['ax','journey'].includes(s.slug)).map(s=>s.name);
 const serviceNote=notes.length?'[상담 분야] '+notes.join(', ')+'\n':'';
 const [fieldErrors,setFieldErrors]=useState<Record<string,string>>({});
 const [brief,setBrief]=useState({industry:'',goal:'',budget:'',start:''});
 const briefLabels={industry:'업종',goal:'사업 고민',budget:'예상 예산',start:'희망 시작 시기'};
 const briefNote=(Object.keys(brief) as Array<keyof typeof brief>).filter(key=>brief[key]).map(key=>'['+briefLabels[key]+'] '+brief[key]+'\n').join('');
 const request=useRef({payload:'',id:''});const busy=useRef(false);const started=useRef(false);const status=useRef<HTMLDivElement>(null);
 async function submit(event:React.FormEvent<HTMLFormElement>){
  event.preventDefault();if(busy.current)return;
  if(!contactConfig.enabled){setState('error');setMessage('온라인 접수를 준비 중입니다. osmu_studio@naver.com으로 문의해 주세요.');return;}
  const form=event.currentTarget;
  const fields=new FormData(form);
  if(fileError||fileProblem(file)){form.querySelector<HTMLInputElement>('[type=file]')?.focus();return;}
  const errors:Record<string,string>={};
  for(const [key,label] of [['name','이름을'],['company','회사 / 브랜드를'],['email','이메일을']])if(!String(fields.get(key)||'').trim())errors[key]=label+' 입력해 주세요.';
  if(!errors.email&&!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(String(fields.get('email')||'').trim()))errors.email='올바른 이메일 주소를 입력해 주세요.';
  setFieldErrors(errors);
  const first=Object.keys(errors)[0];
  if(first){setState('error');setMessage('필수 항목을 확인해 주세요.');(form.elements.namedItem(first) as HTMLInputElement)?.focus();return;}
  if(!selected.length){setState('error');setMessage('서비스를 한 가지 이상 선택해 주세요.');form.querySelector<HTMLInputElement>('.choice-list input')?.focus();return;}
  if(!form.reportValidity())return;
  const message=serviceNote+briefNote+String(fields.get('message')||'');
  if(message.length>4000){setState('error');setMessage('상담 항목과 문의 내용을 합쳐 4,000자 이내로 작성해 주세요.');return;}
  const data={attribution:readAttribution(),name:String(fields.get('name')||''),company:String(fields.get('company')||''),email:String(fields.get('email')||''),phone:String(fields.get('phone')||''),website:String(fields.get('website')||''),message,services:[...new Set(selected.map(s=>s==='ax'||s==='journey'?'consulting':s))].sort(),consent:fields.get('consent')==='on',transferConsent:fields.get('transferConsent')==='on',consentVersion:contactConfig.consentVersion,fax:String(fields.get('fax')||'')};
  const payload=JSON.stringify(data);if(request.current.payload!==payload)request.current={payload,id:crypto.randomUUID()};
  busy.current=true;setState('sending');setMessage('상담 내용을 접수하고 있습니다.');
  const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),25000);
  try{
   const response=await fetch(contactConfig.endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey:contactConfig.publicAnonKey,Authorization:'Bearer '+contactConfig.publicAnonKey},body:JSON.stringify({...data,requestId:request.current.id}),signal:controller.signal});
   const result=await response.json();
   if(!response.ok||result.ok!==true||typeof result.reference!=='string')throw new Error(result.error||'접수 결과를 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.');
   trackLead(result.reference);setReference(result.reference);
   if(file){
    pendingFile.current={file,inquiry:result.reference,request:request.current.id,offset:0};
    await finishFile();return;
   }
   setState('success');setMessage('상담이 접수되었습니다. 내용을 확인한 뒤 입력하신 이메일로 연락드리겠습니다.');
  }catch(error){setState('error');setMessage(error instanceof Error&&error.name==='AbortError'?'접수 결과 확인이 지연되고 있습니다. 같은 내용으로 다시 시도하면 중복 접수를 방지합니다.':error instanceof Error?error.message:'접수에 실패했습니다. 잠시 후 다시 시도해 주세요.');}
  finally{clearTimeout(timer);busy.current=false;setTimeout(()=>status.current?.focus(),0)}
 }
 if(state==='partial'||(state==='sending'&&pendingFile.current))return <div className="contact-success" ref={status} tabIndex={-1}><h2>문의가 접수되었습니다.</h2><p role="status">{message}</p><p>접수번호 {reference}</p>{state==='partial'&&<><button className="button" type="button" onClick={()=>{if(busy.current)return;busy.current=true;void finishFile().finally(()=>{busy.current=false})}}>파일 이어 보내기</button><p><a href={'mailto:osmu_studio@naver.com?subject='+encodeURIComponent('문의 첨부파일 · '+reference)}>osmu_studio@naver.com으로 보내기</a></p></>}</div>;
 if(state==='success')return <div className="contact-success" ref={status} role="status" tabIndex={-1}><CheckCircle2 size={36}/><span className="eyebrow">REQUEST RECEIVED</span><h2>상담이 접수되었습니다.</h2><p>{message}</p><dl><dt>접수번호</dt><dd>{reference}</dd></dl><p>추가 자료는 <a href="mailto:osmu_studio@naver.com">osmu_studio@naver.com</a>으로 접수번호와 함께 보내주세요.</p><button className="button outline" type="button" onClick={()=>{setState('idle');setFile(undefined);setFileError('');setSelected([]);setBrief({industry:'',goal:'',budget:'',start:''});setReference('');setMessage('');request.current={payload:'',id:''}}}>새 문의 작성</button></div>;
 return <form onFocusCapture={()=>{if(!started.current){started.current=true;trackEvent('contact_start',{content_group:'contact'})}}} noValidate className="contact-form" onSubmit={submit} onInvalidCapture={event=>{const field=event.target;if(field instanceof HTMLInputElement){const labels:Record<string,string>={name:'이름을',company:'회사 / 브랜드를',email:'이메일을'};if(labels[field.name])field.setCustomValidity(field.name==='email'&&field.value?'올바른 이메일 주소를 입력해 주세요.':labels[field.name]+' 입력해 주세요.');else if(field.name==='phone')field.setCustomValidity('전화번호를 숫자와 +, -, 괄호로 입력해 주세요.')}}} onInputCapture={event=>{const field=event.target;if(field instanceof HTMLInputElement){field.setCustomValidity('');setFieldErrors(current=>({...current,[field.name]:''}))}}} aria-busy={state==='sending'}>
 {!contactConfig.enabled&&<div className="preview-note">온라인 접수를 준비 중입니다. 실제 상담은 <a href="mailto:osmu_studio@naver.com">osmu_studio@naver.com</a>으로 보내주세요.</div>}
 <fieldset disabled={state==='sending'} className="contact-fields">
 <p className="required-key"><RequiredMark/> 필수 항목</p>
 <div className="form-grid"><label>이름 <RequiredMark/><input required pattern={String.raw`.*\S.*`} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name?'name-error':undefined} name="name" autoComplete="name" placeholder="담당자 이름" maxLength={80}/>{fieldErrors.name&&<small className="field-error" id="name-error">{fieldErrors.name}</small>}</label><label>회사 / 브랜드 <RequiredMark/><input required pattern={String.raw`.*\S.*`} aria-invalid={Boolean(fieldErrors.company)} aria-describedby={fieldErrors.company?'company-error':undefined} name="company" autoComplete="organization" placeholder="회사 또는 브랜드명" maxLength={120}/>{fieldErrors.company&&<small className="field-error" id="company-error">{fieldErrors.company}</small>}</label><label>이메일 <RequiredMark/><input required pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`} type="email" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email?'email-error':undefined} name="email" autoComplete="email" placeholder="hello@company.com" maxLength={254}/>{fieldErrors.email&&<small className="field-error" id="email-error">{fieldErrors.email}</small>}</label><label>전화번호 <small>선택</small><input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="010-0000-0000" maxLength={30} pattern={String.raw`\+?[0-9 \(\)\-]{7,29}`}/></label><label>웹사이트 또는 SNS <small>선택</small><input type="url" name="website" placeholder="https://" maxLength={500}/></label></div>
 <fieldset><legend>상담 희망 분야 <RequiredMark/> <small>복수 선택</small></legend><div className="choice-list">{services.map(s=><label key={s.slug}><input type="checkbox" value={s.slug} checked={selected.includes(s.slug)} onChange={()=>{if(!selected.includes(s.slug))trackEvent('select_service',{service:s.slug});setSelected(current=>current.includes(s.slug)?current.filter(x=>x!==s.slug):[...current,s.slug])}}/><span>{s.name}</span></label>)}</div></fieldset>
 <div className="inquiry-brief">
   <label>업종 <small>선택</small><input value={brief.industry} onChange={e=>setBrief({...brief,industry:e.target.value})} maxLength={80} placeholder="예: 필라테스 센터, 의류 쇼핑몰"/></label>
   <label>현재 가장 큰 고민 <small>선택</small><select value={brief.goal} onChange={e=>setBrief({...brief,goal:e.target.value})}><option value="">고민을 선택해 주세요</option>{['검색 노출 개선','홈페이지 제작·개선','이미지·영상 콘텐츠 제작','광고 성과 개선','고객 관리·업무 자동화','사업 데이터 통합','어디서 시작할지 상담'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>예상 예산 <small>선택</small><input value={brief.budget} onChange={e=>setBrief({...brief,budget:e.target.value})} maxLength={60} placeholder="미정이거나 범위로 입력해도 됩니다"/></label>
   <label>희망 시작 시기 <small>선택</small><input value={brief.start} onChange={e=>setBrief({...brief,start:e.target.value})} maxLength={60} placeholder="예: 다음 달, 일정 협의"/></label>
 </div>
 <label>문의 내용 <RequiredMark/><textarea required name="message" rows={5} placeholder="예: 광고로 방문하는 분은 많은데 견적 문의가 드뭅니다. 모바일 문의 화면부터 점검하고 싶습니다." maxLength={4000-serviceNote.length-briefNote.length}/></label>
 <div className="inquiry-attachment">
  <label htmlFor="inquiry-file">파일 첨부 <small>선택</small></label>
  <input id="inquiry-file" type="file" aria-invalid={Boolean(fileError)} aria-describedby="file-help file-error" onChange={event=>{
    const input=event.currentTarget;
    const next=input.files?.[0];
    setFile(next);setFileError(fileProblem(next));
  }}/>
  {file&&<button type="button" className="remove-file" onClick={event=>{
    const input=event.currentTarget.form?.querySelector<HTMLInputElement>('#inquiry-file');
    if(input)input.value='';setFile(undefined);setFileError('');
  }}>첨부 취소</button>}
  <p id="file-help">파일 1개를 첨부할 수 있습니다. 100MB 이상은 <a href="mailto:osmu_studio@naver.com">osmu_studio@naver.com</a>으로 보내주세요.</p>
  <p id="file-error" role="alert">{fileError}</p>
 </div>
 <div className="contact-honeypot" aria-hidden="true"><label>팩스<input name="fax" autoComplete="off" tabIndex={-1}/></label></div>
 <div className="inquiry-consents">
   <div><label><input required type="checkbox" name="consent"/><span><RequiredMark/> 개인정보 수집·이용에 동의합니다.</span></label>
     <details><summary>수집·이용 안내</summary><p>이름·회사·이메일·문의 내용과 선택한 서비스를 상담 접수와 회신에 사용합니다. 전화번호, 웹사이트 주소와 첨부파일은 선택이며 첨부자료는 문의 검토에 사용합니다. 접수일로부터 최대 1년간 보관하며, 목적 달성 또는 삭제 요청 시 관련 법령에 따라 삭제합니다.</p><Link href="/privacy/" target="_blank">개인정보처리방침 보기 <LinkArrow/></Link></details></div>
   <div><label><input required type="checkbox" name="transferConsent"/><span><RequiredMark/> 문의 정보의 국외 이전·보관에 동의합니다.</span></label>
     <details><summary>국외 이전 안내</summary><p>문의는 Supabase의 싱가포르 저장공간으로 접수 시 암호화 전송되어 위 기간 동안 보관됩니다. 동의를 거부하면 온라인 접수가 제한되며 이메일로 상담할 수 있습니다.</p></details></div>
 </div>
 <button className="button" type="submit" disabled={!contactConfig.enabled||state==='sending'}>{state==='sending'?'접수 중…':'문의하기'}<ArrowRight size={17}/></button></fieldset>
 <div ref={status} role={state==='error'?'alert':'status'} tabIndex={-1} className={'contact-status '+state}>{message}</div>
 </form>
}
