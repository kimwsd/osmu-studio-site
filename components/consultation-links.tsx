'use client';
import {useEffect,useRef} from 'react';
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

export function KakaoContact(){
 const link=useRef<HTMLAnchorElement>(null);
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
 return <a ref={link} className="os-kakao" href={officialChannels.kakao+'/chat'} target="_blank" rel="noopener noreferrer"
    aria-label="카카오톡 상담 (새 창)" title="카카오톡 상담">
   <svg viewBox="0 0 36 34" width="36" height="34" aria-hidden="true">
    <path fill="currentColor" d="M18 2C8.6 2 1 7.9 1 15.2c0 4.6 3 8.7 7.6 11L7 31.6c-.2.8.4 1.1 1 .7l6.7-4.2q1.6.3 3.3.3c9.4 0 17-5.9 17-13.2S27.4 2 18 2Z"/>
    <text x="18" y="18.6" fontFamily="Arial,sans-serif" fontWeight="900" fontSize="9.2" letterSpacing="-.4" textAnchor="middle" fill="#fee500">TALK</text>
   </svg>
  </a>;
}
