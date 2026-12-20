'use client';
import {useEffect,useState} from 'react';
import {cmsClient} from '@/lib/cms-client';

export function AdminInquiryAlert({onOpen}:{onOpen:()=>void}){
 const [count,setCount]=useState<number|null>(null);
 useEffect(()=>{
  let active=true;
  async function refresh(){
   if(document.hidden)return;
   const {count:latest,error}=await cmsClient().from('leads').select('id',{head:true,count:'exact'})
    .in('lead_type',['contact','project_inquiry','checklist_result']).eq('status','new').eq('is_test',false);
   if(active)setCount(error?null:latest);
  }
  void refresh();
  const timer=setInterval(refresh,30000);
  document.addEventListener('visibilitychange',refresh);
  return()=>{active=false;clearInterval(timer);document.removeEventListener('visibilitychange',refresh)};
 },[]);
 return <div aria-live="polite">{count!==null&&count>0&&<button className="admin-btn" onClick={onOpen}>새 문의·진단·답변 {count}건 확인하기 →</button>}</div>;
}
