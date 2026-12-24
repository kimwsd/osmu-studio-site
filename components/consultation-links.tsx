'use client';
import {Headset,ArrowUp,X,MessageCircle} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import {officialChannels} from '@/lib/business';
import './consultation-links.css';

export function ConsultationLinks({contact,onNavigate}:{contact:boolean;onNavigate:()=>void}){
 return <div className="os-direct">
  <a className="os-contact" href={contact?'#project-brief':'/contact/'} onClick={onNavigate} aria-label="프로젝트 문의하기">
   <span lang="en">Contact us</span><span>문의</span>
  </a>
 </div>;
}

// Observe the shortcut footprint, including a small clearance for focus rings.
const interactive='a,button,input,textarea,select,label,summary,[role="button"],table,img,.ar-window,.ar-analysis figure,.proof-chart,.case-measures,.od-grid>div,.od-note,.od-query';
const protectedContent=interactive+',h1,h2,h3,h4,p,li,dt,dd,figcaption,blockquote,address,small,time,strong,span,legend,output,.os-platforms>div>div';

const faqs=[
 {question:'비용은 어떻게 정해지나요?',match:/가격|요금|얼마|비용|예산|견적|단가/,answer:'진단할 페이지 수와 콘텐츠 제작, 광고 운영 등 맡기실 업무에 따라 달라집니다. 사이트 주소와 목표를 알려주시면 필요한 작업을 나눠 견적을 안내합니다.',href:'/pricing/',label:'비용 안내'},
 {question:'무료 진단은 어떻게 받나요?',match:/진단|무료|사이트|주소|분석/,answer:'무료 진단 페이지에서 업체명과 연락처, 진단할 홈페이지를 알려주세요. 검색 노출과 AI 인용 출처를 비교해 이메일로 안내해 드립니다.',href:'/free-audit/',label:'무료 진단 열기'},
 {question:'어떤 업종을 맡나요?',match:/업종|병원|의원|법률|변호|b2[bc]|전문/i,answer:'병의원은 진료 예약, 법률은 사건 상담, B2C는 구매, B2B는 견적 문의까지 고객이 어떤 질문을 거쳐 결정하는지 살펴봅니다.',href:'/contact/',label:'우리 업종 문의하기'},
 {question:'AI 검색은 어떻게 개선하나요?',match:/검색|노출|인용|순위|ai|[asg]eo|지피티/i,answer:'고객이 자주 묻는 질문으로 검색하고 AI 답변이 인용한 출처를 확인해요. 공식 페이지에 빠진 조건과 근거를 보완한 뒤 같은 질문으로 변화를 비교합니다.',href:'/services/geo/',label:'AI 검색 최적화 보기'},
 {question:'마케팅 실행도 맡길 수 있나요?',match:/마케팅|광고|제작|대행|실행|운영|콘텐츠/,answer:'네. 홈페이지 개선부터 콘텐츠 제작, 광고 운영과 데이터 분석까지 필요한 범위를 정해 함께 진행합니다.',href:'/services/',label:'서비스 살펴보기'},
];
const unknown={answer:'이 질문은 담당자 확인이 필요해요. 아래 상담하기로 카카오톡을 열거나 상담 신청에 내용을 남겨 주세요. 여기 적은 질문은 전달되지 않아요.'};

export function ConsultationWidget(){
 const panel=useRef<HTMLDialogElement>(null);
 const feed=useRef<HTMLDivElement>(null);
 const [draft,setDraft]=useState('');
 const [history,setHistory]=useState<{question:string;answer:string;href?:string;label?:string}[]>([]);
 function ask(question:string){
  if(!question)return;
  const result=faqs.find(item=>item.question===question)??faqs.find(item=>item.match.test(question))??unknown;
  setHistory(list=>[...list.slice(-9),{...result,question}]);
  setDraft('');
 }
 useEffect(()=>{
  const el=feed.current;
  if(el)el.scrollTop=el.scrollHeight;
 },[history]);
 const link=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const anchor=link.current;
  if(!anchor||typeof IntersectionObserver==='undefined')return;
  let observer:IntersectionObserver;
  let frame=0;
  const nearby=new Set<Element>();
  const range=document.createRange();
  let box:DOMRect;
  function update(){
   frame=0;
   const blocked=Array.from(nearby).some(node=>{
    if(node.matches(interactive))return true;
    // Only the actual lines of text need space, not the empty end of a paragraph.
    range.selectNodeContents(node);
    return Array.from(range.getClientRects()).some(r=>
     r.right>box.left-4&&r.left<box.right+4&&r.bottom>box.top-4&&r.top<box.bottom+4);
   });
   anchor?.toggleAttribute('data-covered',blocked);
  }
  function onScroll(){
   if(!frame&&nearby.size)frame=requestAnimationFrame(update);
  }
  function watchCorner(){
   if(!anchor)return;
   observer?.disconnect();
   nearby.clear();
   box=anchor.getBoundingClientRect();
   const root=document.documentElement;
   const offsets=[box.top,root.clientWidth-box.right,root.clientHeight-box.bottom,box.left];
   observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
     if(entry.isIntersecting)nearby.add(entry.target);
     else nearby.delete(entry.target);
    }
    cancelAnimationFrame(frame);
    update();
   },{rootMargin:offsets.map(n=>Math.round(4-n)+'px').join(' ')});
   document.querySelectorAll('main,footer,.os-platforms').forEach(region=>{
    region.querySelectorAll(protectedContent).forEach(node=>observer.observe(node));
   });
  }
  watchCorner();
  // Audit results and lead confirmations are mounted after the initial page render.
  const auditChanges=new MutationObserver(records=>{
   for(const record of records){
    for(const node of Array.from(record.removedNodes))observeTree(node,false);
    for(const node of Array.from(record.addedNodes))observeTree(node,true);
   }
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(update);
  });
  function observeTree(node:Node,added:boolean){
   if(!(node instanceof Element))return;
   function apply(el:Element){
    if(added)observer.observe(el);
    else {observer.unobserve(el);nearby.delete(el)}
   }
   if(node.matches(protectedContent))apply(node);
   node.querySelectorAll(protectedContent).forEach(apply);
  }
  document.querySelectorAll('.page-audit').forEach(el=>auditChanges.observe(el,{childList:true,subtree:true}));
  window.addEventListener('resize',watchCorner);
  window.addEventListener('scroll',onScroll,{passive:true});
  return ()=>{
   auditChanges.disconnect();
   window.removeEventListener('resize',watchCorner);
   window.removeEventListener('scroll',onScroll);
   observer.disconnect();
   cancelAnimationFrame(frame);
  };
 },[]);
 return <>
  <button ref={link} type="button" className="os-help" aria-haspopup="dialog" aria-controls="os-consult" onClick={()=>panel.current?.showModal()}>
   상담하기 <Headset size={20} aria-hidden="true"/>
  </button>
  <dialog id="os-consult" aria-labelledby="os-consult-title" ref={panel}
   onClick={e=>{if(e.target===e.currentTarget)panel.current?.close()}}>
   <div className="oc-wrap">
    <div className="oc-top">
     <div><b id="os-consult-title"><img src="/favicon-logo-192.png" alt="" width="24" height="24"/>오스무 상담</b><small>자주 묻는 질문에 자동으로 답해 드려요</small></div>
     <button type="button" aria-label="상담창 닫기" onClick={()=>panel.current?.close()}><X size={18}/></button>
    </div>
    <div className="oc-feed" ref={feed} role="log" aria-label="상담 내역" tabIndex={0}>
     <div className="oc-text">안녕하세요, 오스무 스튜디오입니다. 비용이나 무료 진단 등 궁금한 점을 물어보세요. 담당자와 바로 대화하려면 아래 ‘상담하기’를 눌러 주세요.</div>
     {history.map(({question,answer,href,label},i)=><div key={i+question}>
      <div className="oc-mine">{question}</div>
      <div className="oc-text">{answer}{href&&<a href={href} onClick={()=>panel.current?.close()}>{label} →</a>}</div>
     </div>)}
     <div className="oc-options">{faqs.map(({question,href})=>href==='/free-audit/'?<a key={question} href={href} onClick={()=>panel.current?.close()}>{question}</a>:<button key={question} type="button" onClick={()=>ask(question)}>{question}</button>)}</div>
    </div>
    <div className="oc-end">
     <form onSubmit={e=>{e.preventDefault();ask(draft.trim())}}>
      <input aria-label="궁금한 점" autoComplete="off" maxLength={250} placeholder="궁금한 점을 적어 주세요" value={draft} onChange={e=>setDraft(e.target.value)}/>
      <button type="submit" disabled={!draft.trim()} aria-label="질문 보내기"><ArrowUp size={19}/></button>
     </form>
     <div className="oc-actions">
      <a className="os-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer" aria-label="상담하기 · 카카오톡 새 창"><MessageCircle size={15} fill="currentColor" aria-hidden="true"/>상담하기</a>
      <a href="/contact/#project-brief" onClick={()=>panel.current?.close()}>상담 신청</a>
     </div>
     <small>자동 답변은 안내용입니다. 개인정보는 입력하지 마세요.</small>
    </div>
   </div>
  </dialog>
 </>;
}
