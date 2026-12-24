'use client';
import {confirmTransfer,TransferConfirmation} from './transfer-confirmation';
import {LinkArrow} from './link-arrow';
import {useRef,useState,type FormEvent} from 'react';
import {type Answers} from '@/lib/journey-checklist';

type Props={answers:Answers; email:string; onEmail:(email:string)=>void; onSent:(id:string)=>void;
  busy:boolean; onBusy:(value:boolean)=>void; receipt:string};

export function ChecklistSubmit({answers,email,onEmail,onSent,busy,onBusy,receipt}:Props){
 const [error,setError]=useState('');
 const lock=useRef(false);
 const pending=useRef({email:'',id:''});
 async function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(lock.current||busy)return;
  const fields=new FormData(event.currentTarget,(event.nativeEvent as SubmitEvent).submitter);
  const address=email.trim();
  if(!fields.has('consent')||!confirmTransfer(event))return;
  lock.current=true;onBusy(true);setError('');
  try{
   if(pending.current.email!==address||!pending.current.id)pending.current={email:address,id:crypto.randomUUID()};
   const id=pending.current.id;
   const response=await fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({request_id:id,lead_type:'checklist_result',version:'journey-v1',answers,contact_value:address,
      source_path:'/guides/checklist/',consent:true,transfer_consent:fields.get('transfer')==='agree'}),signal:AbortSignal.timeout(30000)});
   const result=await response.json();
   if(!response.ok||result.ok!==true){
    setError(response.status===429?'접수 요청이 많습니다. 잠시 후 다시 시도해 주세요.':response.status===400?'이메일과 18개 답변을 확인해 주세요.':'접수를 확인하지 못했습니다. 답변을 유지한 채 다시 시도해 주세요.');
    return;
   }
   onSent(id.slice(-8));
  }catch{setError('제출을 확인하지 못했습니다. 연결을 확인하고 다시 시도해 주세요.')}
  finally{onBusy(false);lock.current=false}
 }
 if(receipt)return <div className="jc-submit" role="status"><strong>18개 답변을 오스무스튜디오에 제출했습니다.</strong><p>접수번호 {receipt} · 수정한 답변은 다시 제출해야 전달됩니다.</p></div>;
 return <form className="jc-submit" aria-label="자가진단 답변 제출" onSubmit={submit}>
  <h3>답변을 보내고 개선안 받기</h3>
  <p>오스무스튜디오 담당자가 18개 답변을 검토해 개선 방법과 필요한 경우 관련 서비스를 이메일로 한 번 안내합니다.</p>
  <label className="jc-mail">회신받을 이메일<input type="email" name="email" required autoComplete="email" maxLength={254}
    placeholder="hello@company.com" value={email} disabled={busy} onChange={e=>onEmail(e.target.value)}/></label>
  <p>자료를 신청한 이메일과 같으면 최근 신청 건에 연결됩니다. 답변과 이메일은 접수일부터 최대 1년 보관하며, 동의하지 않아도 결과를 볼 수 있습니다.</p>
  <label><input type="checkbox" name="consent" required disabled={busy}/>이메일과 18개 답변의 수집·이용에 동의합니다.</label>
  <p><a href="/privacy/#collection" target="_blank" rel="noreferrer">수집·이용 안내 <LinkArrow/></a></p>
  {error&&<p role="alert" className="jc-warning">{error}</p>}
  <button className="jc-primary" aria-haspopup="dialog" disabled={busy} type="submit">{busy?'제출 중…':'완료 · 18개 답변 제출하기'}</button>
  <TransferConfirmation/>
 </form>;
}
