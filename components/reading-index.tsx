'use client';

import {useEffect,useRef,type ReactNode} from 'react';

export function ReadingIndex({items}:{items:{id:string;title:string}[]}){
 if(!items.length)return null;
 return <nav className="os-toc" aria-label="인사이트 목차">
  <details>
   <summary>목차</summary>
   {items.map(({id,title})=><a key={id} href={'#'+id} onClick={e=>{
    const target=document.getElementById(id);
    if(!target||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    target.tabIndex=-1;
    e.currentTarget.closest('details')?.removeAttribute('open');
   }}>{title}</a>)}
  </details>
 </nav>;
}

// Keep the form and recommendations reachable when the viewport is short.
export function InsightRail({children}:{children:ReactNode}){
 const rail=useRef<HTMLElement>(null);
 useEffect(()=>{
  const el=rail.current;
  if(!el||typeof ResizeObserver==='undefined')return;
  const header=document.querySelector('header.os-head');
  const measure=()=>el.toggleAttribute('data-fits',el.offsetHeight+(header?.clientHeight??96)+40<=window.innerHeight);
  const observer=new ResizeObserver(measure);
  observer.observe(el);
  if(header)observer.observe(header);
  window.addEventListener('resize',measure);
  return ()=>{observer.disconnect();window.removeEventListener('resize',measure)};
 },[]);
 return <aside className="insight-rail" ref={rail} aria-label="문의와 추천 아티클">{children}</aside>;
}
