import type {FormEvent,ReactNode} from 'react';
import './transfer-confirmation.css';

export function TransferSubmit({children,className,disabled}:{
 children:ReactNode;className?:string;disabled:boolean
}){
 return <button type="submit" name="transfer" value="agree" className={className} disabled={disabled}>
  <span>국외 이전에 동의하고 {children}</span>
 </button>
}

// FormData(form) omits submit buttons. Only include an explicit, enabled submitter.
export function submissionFields(event:FormEvent<HTMLFormElement>){
 const form=event.currentTarget;
 const fields=new FormData(form);
 fields.delete('transfer');
 const button=(event.nativeEvent as SubmitEvent).submitter;
 if(button instanceof HTMLButtonElement && button.form===form && button.type==='submit'
    && !button.matches(':disabled') && button.name==='transfer' && button.value==='agree'){
  fields.set(button.name,button.value);
 }
 return fields;
}
