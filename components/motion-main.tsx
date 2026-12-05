'use client';

import {useEffect, useRef, type ReactNode} from 'react';
import './section-motion.css';

const targets = [
  ['.fn-hero > div', 'hero'],
  ['.fn-stage li', 'step'],
  ['.fn-section .fn-card', 'card'],
  ['.fn-row', 'row'],
  ['.fn-bottom > h2', 'heading'],
  ['.fn-contact > div:first-child', 'heading'],
  ['.fn-section > h2, .fn-section > h1', 'heading'],
  ['.fn-section#faq > details', 'row'],
] as const;

export function MotionMain({children}:{children:ReactNode}) {
  const main=useRef<HTMLElement>(null);
  useEffect(()=>{
    const root=main.current;
    if(!root || !('IntersectionObserver' in window)) return;
    const observer=new IntersectionObserver(entries=>{
      const stagger=new Map<Element, number>();
      for(const {target,isIntersecting} of entries){
        if(!isIntersecting)continue;
        const el=target as HTMLElement;
        const parent=el.parentElement!;
        const index=stagger.get(parent)||0;
        el.style.setProperty('--section-delay',Math.min(index,3)*65+'ms');
        el.dataset.motionPlayed='true';
        observer.unobserve(el);
        stagger.set(parent,index+1);
      }
    },{threshold:0.08});
    function register(scope:Element) {
      for(const [selector,kind] of targets){
        const matches=scope.matches(selector)?[scope,...scope.querySelectorAll(selector)]:scope.querySelectorAll(selector);
        for(const node of matches){
          const el=node as HTMLElement;
          if(el.dataset.sectionMotion)continue;
          el.dataset.sectionMotion=kind;
          observer.observe(el);
        }
      }
    }
    register(root);
    const updates=new MutationObserver(records=>{
      for(const record of records)for(const node of record.addedNodes)if(node instanceof Element)register(node);
    });
    updates.observe(root,{childList:true,subtree:true});
    return ()=>{observer.disconnect();updates.disconnect()};
  },[]);
  return <main id="main" ref={main}>{children}</main>;
}
