'use client';

import {useId,type FormEvent} from 'react';
import {business} from '@/lib/business';
import './transfer-confirmation.css';

// Each submission needs its own explicit decision, including retries.
export function confirmTransfer(event:FormEvent<HTMLFormElement>){
 const dialog=event.currentTarget.querySelector<HTMLDialogElement>('dialog[data-transfer]');
 if(!dialog)return false;
 if(!dialog.open){dialog.showModal();return false}
 const submitter=(event.nativeEvent as SubmitEvent).submitter;
 if(submitter!==dialog.querySelector('button[name="transfer"]'))return false;
 dialog.close();
 return true;
}

export function TransferConfirmation(){
 const title=useId();
 return <dialog data-transfer="" aria-labelledby={title}>
  <h3 id={title}>국외 이전 동의</h3>
  <p>신청 정보는 Vercel을 거쳐 싱가포르의 Supabase에 최대 1년간 보관됩니다. 이메일 발송은 미국의 Resend가 처리합니다.</p>
  <a href="/privacy/transfer/" target="_blank" rel="noreferrer">이전 항목·처리 업체·보관 기간 보기 ↗</a>
  <p>동의하지 않으면 온라인 접수가 어렵습니다. <a href={'mailto:'+business.email}>{business.email}</a>으로도 문의할 수 있습니다.</p>
  <section>
   <button type="button" onClick={e=>e.currentTarget.closest('dialog')?.close()}>취소</button>
   <button type="submit" name="transfer" value="agree">국외 이전에 동의하고 제출</button>
  </section>
 </dialog>
}
